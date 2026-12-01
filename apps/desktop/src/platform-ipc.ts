/** Shared names for the desktop Platform bridge. */
/** Private desktop channels; the Platform renderer receives bootstrap and locale updates. */
export const PLATFORM_IPC = {
  bootstrap: 'code-aio-platform:bootstrap',
  localeChanged: 'code-aio-platform:locale-changed',
  open: 'code-aio-platform:open',
  bounds: 'code-aio-platform:bounds',
  close: 'code-aio-platform:close',
} as const

/** Resolved Platform language; Desktop resolves the system preference before sending it. */
export type PlatformLocale = 'en_US' | 'zh_CN'
