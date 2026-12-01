/** Code AIO brand copy. */
import type {} from '@code-aio/code-aio-client-ui-slots'

/** Locale namespace. */
export const NS = 'ui-brand-official' as const

/** English dictionary. */
export const en = {
  /** Release stage shown beside the product name. */
  stage: 'AIO',
} as const

/** Dictionary keys. */
export type BrandKey = keyof typeof en

declare module '@code-aio/code-aio-client-ui-slots' {
  interface LocaleNamespaceMap {
    /** Code AIO brand name and release stage. */
    'ui-brand-official': BrandKey
  }
}

type Dictionary = Record<BrandKey, string>

// The UI is English-only; the other languages show the English stage name.
/** Chinese dictionary. */
export const zh: Dictionary = { stage: 'AIO' }
/** Japanese dictionary. */
export const ja: Dictionary = { stage: 'AIO' }
/** Spanish dictionary. */
export const es: Dictionary = { stage: 'AIO' }
/** French dictionary. */
export const fr: Dictionary = { stage: 'AIO' }
/** German dictionary. */
export const de: Dictionary = { stage: 'AIO' }
/** Russian dictionary. */
export const ru: Dictionary = { stage: 'AIO' }
/** Portuguese dictionary. */
export const pt: Dictionary = { stage: 'AIO' }
