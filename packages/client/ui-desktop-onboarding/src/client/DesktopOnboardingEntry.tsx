/** Framework-hook projection of the onboarding state into the hosted first-run flow. */
import { useEffect, useLayoutEffect, useState } from 'react'
import type { HostObservable, InjectFace, PropsLocale, PropsRenderSlots, PropsRuntime } from '@code-aio/code-aio-client-ui-slots'
import type {} from '@code-aio/code-aio-client-ui-layout/client'
import type { DesktopOnboardingState, OnboardingFlowOwner } from './onboarding-contract.ts'
import { OnboardingSurface } from './OnboardingSurface.tsx'

/** Observable sources and actions supplied by the plugin's apply closure. */
export interface DesktopOnboardingInjected {
  /** Completion command for the hosted flow. */
  finish: OnboardingFlowOwner['finish']
  /** Retry the last failed settings read or write. */
  retry: OnboardingFlowOwner['retry']
  hooks: {
    onboarding: HostObservable<DesktopOnboardingState>
    flow: HostObservable<boolean>
  }
}

/**
 * Read shared state through framework hooks; sessions do not control activation.
 * @param props - shell overlay bindings and the plugin's actions.
 * @returns the hosted flow while unfinished, retained briefly after completion unless motion is reduced.
 */
export function DesktopOnboardingEntry({ useOnboarding, useFlow, finish, retry, renderSlot, t }:
  PropsRuntime<'shell.overlay'> & PropsLocale<'settings.onboarding'> & PropsRenderSlots<'settings.onboarding.flow'> & InjectFace<DesktopOnboardingInjected>) {
  const state = useOnboarding(value => value)
  const flow = useFlow(value => value)
  useLayoutEffect(() => {
    if (!state.visible) return
    const bridge = (globalThis as typeof globalThis & {
      codeAioOnboarding?: { setActive(active: boolean): void }
    }).codeAioOnboarding
    bridge?.setActive(true)
    return () => { bridge?.setActive(false) }
  }, [state.visible])
  const [lastVisible, setLastVisible] = useState(state.visible ? state : null)
  const done = !state.visible && state.progress.step === 'done' && flow
  const pendingCompletion = done && state.status === 'saving'
  const completed = done && state.status === 'ready'
  const exiting = completed && lastVisible !== null
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useLayoutEffect(() => {
    if (state.visible) setLastVisible(state)
    else if (!completed && !pendingCompletion) setLastVisible(null)
  }, [state, completed, pendingCompletion])
  useEffect(() => {
    if (!exiting) return
    // Matches OnboardingSurface's exit animation.
    const timer = window.setTimeout(() => { setLastVisible(null) }, 180)
    return () => { window.clearTimeout(timer) }
  }, [exiting])

  if (!flow) return null
  const displayed = state.visible ? state : exiting || pendingCompletion ? lastVisible : null
  if (displayed === null) return state.status === 'loading'
    ? <OnboardingSurface><div role="status">{t('onboardingLoading')}</div></OnboardingSurface> : null
  return <OnboardingSurface exiting={exiting}>
    {renderSlot('settings.onboarding.flow', {
      busy: pendingCompletion || exiting || displayed.status === 'saving',
      settingsError: displayed.error !== null, finish, retry,
    })}
  </OnboardingSurface>
}
