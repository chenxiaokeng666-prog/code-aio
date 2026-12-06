/** Desktop first-run overlay: hosts the `settings.onboarding.flow` occupant and stores its progress. */
import type { TranscriptViewMode } from '@code-aio/code-aio-client-ui-chat/client'
import type { Context } from '@code-aio/cordis'
import type {} from '@code-aio/code-aio-client-locale/client'
import type {} from '@code-aio/code-aio-client-ui-settings/client'
import type {} from '@code-aio/code-aio-client-ui-renderer/client'
import type {} from '@code-aio/code-aio-client-ui-layout/client'
import { createSnapshotStore } from '@code-aio/code-aio-client-store'
import { DESKTOP_ONBOARDING_NAMESPACE, type OnboardingSettings } from '../onboarding-settings.ts'
import { DesktopOnboardingController } from './onboarding-state.ts'
import { DesktopOnboardingEntry, type DesktopOnboardingInjected } from './DesktopOnboardingEntry.tsx'
import { OnboardingDetailFactory } from './OnboardingProcessStep.tsx'
import { en, ja, es, fr, de, ru, pt, zh } from './locales.ts'
export type { DesktopOnboardingState, OnboardingDetailProps, OnboardingFlowOwner } from './onboarding-contract.ts'
export type { OnboardingKey } from './locales.ts'

/** Services required by the overlay. */
export const inject = ['slots', 'locale', 'configForms']

/**
 * Register the first-run overlay in the Desktop client; plain Web clients get nothing.
 * @param ctx - client plugin context.
 */
export function apply(ctx: Context): void {
  if (!('codeAioDesktop' in globalThis)) return
  ctx.effect(() => ctx.locale.register('settings.onboarding', { en, zh, ja, es, fr, de, ru, pt }), 'onboarding: dictionaries')
  ctx.slots.registerFactory({ name: 'settings.onboarding.detail', scope: 'root', locale: 'settings.onboarding' }, OnboardingDetailFactory)
  const controller = new DesktopOnboardingController(
    ctx.configForms.get<OnboardingSettings>(DESKTOP_ONBOARDING_NAMESPACE),
    ctx.configForms.get<{ transcriptView?: TranscriptViewMode | null }>('ui-chat'),
    ctx.configForms.describe(),
  )
  ctx.effect(() => () => { controller.dispose() }, 'onboarding: progress lifetime')
  const flow = createSnapshotStore(false)
  ctx.effect(() => ctx.slots.subscribe('settings.onboarding.flow', () => {
    const active = ctx.slots.entriesOfSlot('settings.onboarding.flow').length !== 0
    controller.setFlow(active)
    flow.set(active)
  }), 'onboarding: hosted flow lifetime')
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: 'desktop-onboarding', locale: 'settings.onboarding',
    children: { 'settings.onboarding.flow': { kind: 'single', scope: 'root' } },
    inject: (): DesktopOnboardingInjected => ({
      hooks: { onboarding: controller.state, flow },
      finish: detail => controller.finish(detail),
      retry: () => controller.retry(),
    }),
  }, DesktopOnboardingEntry))
}
