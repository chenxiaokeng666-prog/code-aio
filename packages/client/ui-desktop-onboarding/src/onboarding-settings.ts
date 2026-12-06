/** Device-local onboarding progress stored in the Host settings document. */
import z from '@code-aio/schemastery'

/** This plugin's settings namespace, which is also its desktop bundle row id. */
export const DESKTOP_ONBOARDING_NAMESPACE = 'ui-desktop-onboarding'

/** Persisted steps: the introduction is pending until the flow finishes it. */
export type OnboardingStep = 'welcome' | 'done'
/** Work-detail mode applied to Chat when onboarding completes. */
export type OnboardingProcess = 'compact' | 'standard' | 'detailed'
/** One installation's terminal outcome. */
export interface OnboardingProgress {
  version: 1
  step: OnboardingStep
  process: OnboardingProcess | null
  completion: 'completed' | 'skipped' | null
}

/** Host values may omit choices that have never been saved. */
export interface OnboardingSettings extends Omit<OnboardingProgress, 'process' | 'completion'> {
  process?: OnboardingProgress['process']
  completion?: OnboardingProgress['completion']
}

/** Validated defaults for a fresh installation. */
export const OnboardingSettingsFields = {
  version: z.const(1).default(1),
  step: z.union(['welcome', 'done']).default('welcome'),
  process: z.union(['compact', 'standard', 'detailed', z.const(null)]),
  completion: z.union(['completed', 'skipped', z.const(null)]),
}
