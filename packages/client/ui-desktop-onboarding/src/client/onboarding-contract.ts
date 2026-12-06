/** Slot contract and render state of the desktop first-run overlay. */
import type { OnboardingProcess, OnboardingProgress } from '../onboarding-settings.ts'

declare module '@code-aio/code-aio-client-ui-slots' {
  interface SlotMap {
    /** The first-run flow the overlay hosts; without an occupant the overlay stays hidden. */
    'settings.onboarding.flow': { kind: 'single'; scope: 'root'; owner: OnboardingFlowOwner }
  }
  interface SlotFactoryMap {
    /** The shared transcript detail selector rendered in a caller-owned flow. */
    'settings.onboarding.detail': { scope: 'root'; props: OnboardingDetailProps; locale: 'settings.onboarding' }
  }
}

/** Inputs for reusing the shared detail selector. */
export interface OnboardingDetailProps {
  busy: boolean
  process: OnboardingProcess | null
  continueLabel: string
  onSelect: (value: OnboardingProcess) => void
  onContinue: () => void
}

/** Operations and write state for the hosted first-run flow. */
export interface OnboardingFlowOwner {
  /** True while settings are being written or the overlay is exiting. */
  busy: boolean
  /** The onboarding settings read or write failed. */
  settingsError: boolean
  /** @param detail - selected transcript detail, or null to skip. @returns whether completion was saved. */
  finish(this: void, detail: OnboardingProcess | null): Promise<boolean>
  /** @returns whether the settings read or write succeeded on retry. */
  retry(this: void): Promise<boolean>
}

/** Render state over durable Host progress. */
export interface DesktopOnboardingState {
  status: 'loading' | 'ready' | 'saving' | 'error'
  visible: boolean
  progress: OnboardingProgress
  error: 'settings' | null
}
