import type { HeroBrandMarkOwnerProps } from '@code-aio/code-aio-client-ui-conversation/client'
import { Tag } from '@code-aio/code-aio-client-ui-primitives'
import type { PropsLocale } from '@code-aio/code-aio-client-ui-slots'
import codeAioLogoUrl from './assets/code-aio-logo.png'
import type { NS } from './locales.ts'
import css from './Brand.module.css'

/** Product name shown beside the mark. */
export const BRAND_NAME = 'Code'

/**
 * Render the Code AIO waving-hand mark at the requested square size.
 * Serves both the sidebar mark (size only) and the conversation hero mark (size and host class).
 * @param props - Host-supplied mark presentation.
 * @returns the decorative Code AIO logo image.
 */
export function OfficialBrandMark({ size, className }: HeroBrandMarkOwnerProps) {
  return <img src={codeAioLogoUrl} width={size} height={size} alt="" draggable={false} className={className} data-brand-mark="code-aio" />
}

/**
 * Render the product name and its release stage, without the independently slotted mark.
 * @param props - the slot's translator for this plugin's namespace.
 * @returns the Code AIO name followed by a stage tag.
 */
export function OfficialBrandName({ t }: PropsLocale<typeof NS>) {
  return (
    <span data-brand-name="code-aio" className={css.name}>
      {BRAND_NAME}
      <Tag tone="neutral">{t('stage')}</Tag>
    </span>
  )
}
