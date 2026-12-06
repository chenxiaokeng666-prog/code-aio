/** Host configuration for the desktop first-run overlay: live device-local onboarding progress. */
import type { Context, Volatile } from '@code-aio/cordis'
import type {} from '@code-aio/code-aio-settings'
import z from '@code-aio/schemastery'
import { OnboardingSettingsFields, type OnboardingProcess, type OnboardingStep } from './onboarding-settings.ts'

/** Live device-local onboarding progress. */
export interface Config {
  /** Onboarding progress format version. */
  version: Volatile<1>
  /** Whether the introduction is still pending. */
  step: Volatile<OnboardingStep>
  /** Selected transcript detail. */
  process?: Volatile<OnboardingProcess | null | undefined>
  /** Completion reason, absent until completion. */
  completion?: Volatile<'completed' | 'skipped' | null | undefined>
}

/** Configuration projected through this plugin's shared settings form. */
export const Config = z.object({
  version: OnboardingSettingsFields.version.volatile(),
  step: OnboardingSettingsFields.step.volatile(),
  process: OnboardingSettingsFields.process.volatile(),
  completion: OnboardingSettingsFields.completion.volatile(),
})

/**
 * Keep the progress row out of the automatic settings pages; the overlay is its only editor.
 * @param ctx - Host context.
 */
export function apply(ctx: Context): void {
  ctx.inject(['settings'], (scope) => {
    scope.effect(() => scope.settings.configure({ auto: false }, ctx.fiber))
  })
}
