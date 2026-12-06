/** Resumable desktop onboarding progress over Host settings. */
import type { TranscriptViewMode } from '@code-aio/code-aio-client-ui-chat/client'
import { createSnapshotStore, shallowEqual } from '@code-aio/code-aio-client-store'
import type { SettingsDescribeFace, ConfigForm } from '@code-aio/code-aio-client-ui-settings/client'
import type { OnboardingProgress, OnboardingSettings } from '../onboarding-settings.ts'
import type { DesktopOnboardingState } from './onboarding-contract.ts'

function freshProgress(): OnboardingProgress {
  return { version: 1, step: 'welcome', process: null, completion: null }
}

/** Host-backed progress; finishing writes the transcript preference before the durable done marker. */
export class DesktopOnboardingController {
  /** Private observable projected into the shell overlay's framework hook. */
  readonly state = createSnapshotStore<DesktopOnboardingState>({
    status: 'loading', visible: false, progress: freshProgress(), error: null,
  })
  private readonly disposers: (() => void)[]
  private saving = false
  private disposed = false
  private flow = false
  private error: 'settings' | null = null
  private failedWrite: OnboardingProgress | undefined

  /**
   * @param progress - installation-scoped durable progress.
   * @param chat - existing Chat settings owner.
   * @param settings - shared settings reader exposing initial failures and retry.
   */
  constructor(
    private readonly progress: ConfigForm<OnboardingSettings>,
    private readonly chat: ConfigForm<{ transcriptView?: TranscriptViewMode | null }>,
    private readonly settings: SettingsDescribeFace,
  ) {
    this.disposers = [
      settings.subscribe(() => { this.derive() }),
      progress.subscribe(() => { this.derive() }),
      chat.subscribe(() => { this.derive() }),
    ]
    this.derive()
  }

  /**
   * Show the overlay only while a flow occupies its slot.
   * @param active - whether a flow is registered.
   */
  setFlow(active: boolean): void {
    if (this.flow === active) return
    this.flow = active
    this.derive()
  }

  /**
   * Finish the introduction.
   * @param process - selected transcript detail, or null to skip without changing preferences.
   * @returns whether the preference and completion marker were saved.
   */
  async finish(process: OnboardingProgress['process']): Promise<boolean> {
    if (!this.flow || this.saving || this.disposed) return false
    const current = this.readProgress()
    if (current === undefined || current.step === 'done' || !this.progress.getSnapshot().writable) return false
    return this.save({ ...current, process, step: 'done', completion: process === null ? 'skipped' : 'completed' })
  }

  /**
   * Retry an initial settings read or the last failed write.
   * @returns whether the read or pending write succeeded; false when nothing can be retried.
   */
  async retry(): Promise<boolean> {
    if (this.saving || this.disposed) return false
    if (this.settings.getSnapshot().error !== null && this.progress.getSnapshot().status === 'loading') {
      await this.settings.ensure()
      return this.progress.getSnapshot().status === 'ready'
    }
    const pending = this.failedWrite
    if (pending === undefined) return false
    return this.save(pending)
  }

  /** Remove subscriptions and stop deriving state. */
  dispose(): void {
    this.disposed = true
    for (const dispose of this.disposers) dispose()
  }

  private readProgress(): OnboardingProgress | undefined {
    const value = this.progress.getSnapshot().value
    return value === undefined ? undefined : {
      ...value, process: value.process ?? null, completion: value.completion ?? null,
    }
  }

  private async save(next: OnboardingProgress): Promise<boolean> {
    this.saving = true
    this.error = null
    this.derive()
    try {
      if (next.process !== null) {
        const accepted = await this.chat.mutate([{ op: 'set', path: ['transcriptView'], value: next.process }])
        if (!accepted || this.chat.getSnapshot().value?.transcriptView !== next.process) throw new Error('Chat preferences were not saved')
      }
      if (this.disposed) return false
      const fields = Object.keys(next) as (keyof OnboardingProgress)[]
      const accepted = await this.progress.mutate(
        fields.map(field => ({ op: 'set' as const, path: [field], value: next[field] })),
      )
      const saved = this.readProgress()
      if (!accepted || saved === undefined
        || Object.entries(next).some(([field, value]) => saved[field as keyof OnboardingProgress] !== value)) {
        throw new Error('onboarding progress was not saved')
      }
      this.failedWrite = undefined
      return true
    } catch {
      // Settings mutations report refusal through recovered snapshots or rejected transport promises.
      this.error = 'settings'
      this.failedWrite = next
      return false
    } finally {
      this.saving = false
      this.derive()
    }
  }

  private derive(): void {
    if (this.disposed) return
    const host = this.progress.getSnapshot()
    const progress = this.readProgress() ?? freshProgress()
    const done = progress.step === 'done'
    const unavailable = host.status === 'unavailable' || (host.status === 'ready' && !host.writable)
    const readFailed = host.status === 'loading' && this.settings.getSnapshot().error !== null
    const previous = this.state.getSnapshot()
    const next: DesktopOnboardingState = {
      progress: shallowEqual(previous.progress, progress) ? previous.progress : progress,
      visible: this.flow && !done && !unavailable && (host.status === 'ready' || readFailed),
      status: this.saving ? 'saving' : unavailable || readFailed || this.error !== null ? 'error'
        : host.status === 'loading' ? 'loading' : 'ready',
      error: unavailable || readFailed ? 'settings' : this.error,
    }
    if (!shallowEqual(previous, next)) this.state.set(next)
  }
}
