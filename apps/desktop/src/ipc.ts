import type { DesktopFileActions } from '@code-aio/code-aio-client-ui-file-actions/types'
/** Typed preload operations exposed only by the Electron shell. */

export type { DesktopChannelState, DesktopChannelChangeResult } from '@code-aio/code-aio-client-ui-settings-general/types'
import type { DesktopChannelBridge, DesktopChannelState } from '@code-aio/code-aio-client-ui-settings-general/types'
import type { DesktopKeyboardApi, DesktopShortcutsApi } from '@code-aio/code-aio-client-shortcuts/protocol'
import type { IpcMainInvokeEvent } from 'electron'
import type { DesktopBrowserBridge } from '@code-aio/code-aio-client-ui-sidebar-browser/types'
import type { DesktopFileDrag } from '@code-aio/code-aio-util-file-drag'

/** Preload argument carrying a secondary conversation window's id. */
export const CONVERSATION_WINDOW_ARG = '--code-aio-conversation-window='
/** Preload argument carrying the Session a new secondary window opens first. */
export const CONVERSATION_SESSION_ARG = '--code-aio-conversation-session='

/** IPC channel names kept private to the desktop application bundle. */
export const DESKTOP_IPC = {
  fileSave: 'code-aio-desktop:file-save',
  clipboardImageRead: 'code-aio-desktop:clipboard-image-read',
  captureRegion: 'code-aio-desktop:capture-region',
  shortcutsInput: 'code-aio-desktop:shortcuts-input',
  shortcutsCloseWindow: 'code-aio-desktop:shortcuts-close-window',
  shortcutsGet: 'code-aio-desktop:shortcuts-get',
  shortcutsEdit: 'code-aio-desktop:shortcuts-edit',
  shortcutsChanged: 'code-aio-desktop:shortcuts-changed',
  shortcutsRecording: 'code-aio-desktop:shortcuts-recording',
  boot: 'code-aio-desktop:boot',
  enterWorkspace: 'code-aio-desktop:enter-workspace',
  onboardingActive: 'code-aio-desktop:onboarding-active',
  conversationWindowMove: 'code-aio-desktop:conversation-window-move',
  onboardingApiKey: 'code-aio-desktop:onboarding-api-key',
  bootFailed: 'code-aio-desktop:boot-failed',
  browserAcquire: 'code-aio-desktop:browser-acquire',
  browserRelease: 'code-aio-desktop:browser-release',
  browserOpenRequested: 'code-aio-desktop:browser-open-requested',
  directoryPick: 'code-aio-desktop:directory-pick',
  fileDragPrepare: 'code-aio-desktop:file-drag-prepare',
  fileDragCancel: 'code-aio-desktop:file-drag-cancel',
  fileDragStart: 'code-aio-desktop:file-drag-start',
  fileDragRelease: 'code-aio-desktop:file-drag-release',
  deviceInfo: 'code-aio-desktop:device-info',
  factoryReset: 'code-aio-desktop:factory-reset',
  localeBootstrap: 'code-aio-desktop:locale-bootstrap',
  localeChanged: 'code-aio-desktop:locale-changed',
  updatesChannelGet: 'code-aio-desktop:updates-channel-get',
  updatesChannelSet: 'code-aio-desktop:updates-channel-set',
  updatesChannelChanged: 'code-aio-desktop:updates-channel-changed',
  updatesStatus: 'code-aio-desktop:updates-status',
  updatesOpen: 'code-aio-desktop:updates-open',
  updatesPresentation: 'code-aio-desktop:updates-presentation',
  nativeThemeSet: 'code-aio-desktop:native-theme-set',
  windowFullscreen: 'code-aio-desktop:window-fullscreen',
  windowsAppearance: 'code-aio-desktop:windows-appearance',
  windowsMenu: 'code-aio-desktop:windows-menu',
  notificationShow: 'code-aio-desktop:notification-show',
  notificationClicked: 'code-aio-desktop:notification-clicked',
  notificationWindowActive: 'code-aio-desktop:notification-window-active',
} as const

/** Desktop release update state rendered by desktop-owned UI. */
export type DesktopUpdatePreparationFailureKind = 'stop-failed' | 'tasks-changed' | 'tasks-unavailable' | 'fullscreen-timeout'

export interface DesktopUpdateState {
  readonly phase: 'idle' | 'checking' | 'available' | 'downloading' | 'verifying' | 'installing' | 'ready' | 'error'
  readonly version?: string
  readonly message?: string
  /** Main-owned diagnostics without subprocess output or credentials; hidden until expanded. */
  readonly technicalDetails?: string
  readonly percent?: number
  readonly failedOperation?: 'check' | 'download' | 'install' | 'configuration'
  /** Main-owned preparation cause; UI wording is selected by the active locale. */
  readonly preparationFailure?: DesktopUpdatePreparationFailureKind
  /** Current filesystem failure, independent of previous cache cleanup attempts. */
  readonly downloadFailure?: 'space' | 'permission' | 'busy'
}

/** Classified failure copy selected by the Web locale without exposing raw updater diagnostics. */
export type DesktopUpdateFailureKind =
  | 'configuration'
  | 'check'
  | 'check-network'
  | 'download'
  | 'download-network'
  | 'download-space'
  | 'download-permission'
  | 'download-busy'
  | 'install'
  | 'install-network'
  | 'stop-failed'
  | 'tasks-changed'
  | 'tasks-unavailable'
  | 'fullscreen-timeout'

/** Semantic status content; actions open main-process confirmation dialogs only. */
export interface DesktopUpdatePresentation {
  readonly phase: DesktopUpdateState['phase']
  readonly version?: string
  readonly percent?: number
  readonly failure?: DesktopUpdateFailureKind
  readonly configurationError?: DesktopChannelState['error']
}

/** Product documents cannot supply update versions, package URLs, or installation authorization. */
export interface CodeAioDesktopProductApi {
  readonly fileActions: DesktopFileActions
  /** @param bounds - rectangle in main-renderer CSS pixels. @returns a PNG of visible application content. */
  captureRegion(bounds: { x: number; y: number; width: number; height: number }): Promise<Uint8Array>
  readonly protocolVersion: 1
  readonly browser: DesktopBrowserBridge
  readonly fileDrag: DesktopFileDrag
  readonly keyboard: DesktopKeyboardApi
  readonly shortcuts: DesktopShortcutsApi
  /**
   * Local machine description for the feedback questionnaire.
   * @returns `name=value` fields separated by `; `, with no hostname, user name, or serial number.
   */
  deviceInfo(): Promise<string>
  /**
   * Stop Code AIO, remove the chosen data, and relaunch. Invalid selections reject before removal.
   * The shell warns before relaunching if it cannot start or finish removing the selected data.
   * @param categories - nonempty subset of chats, settings, plugins, credentials, skills and logs.
   */
  factoryReset(categories: readonly string[]): Promise<void>
  readonly notifications: {
    /**
     * @param request - `id` is echoed to click listeners; `title` and `body` are display text.
     * @returns whether the platform accepted the notification.
     */
    show(request: { id: string; title: string; body: string }): Promise<boolean>
    /**
     * Native window state; the document's own visibility and focus stay true while a Linux window is minimized.
     * @returns whether the main window is shown, not minimized, and focused.
     */
    windowActive(): Promise<boolean>
    /** @param listener - receives the id of a clicked notification after the window is focused. @returns the unsubscribe function. */
    subscribe(listener: (id: string) => void): () => void
  }
  readonly updates: {
    readonly channels: DesktopChannelBridge
    status(): Promise<DesktopUpdatePresentation>
    open(): Promise<void>
    subscribe(listener: (state: DesktopUpdatePresentation) => void): () => void
  }
}

/** Scheme of Desktop-owned application documents. */
export const SCHEME = 'code-aio-app'

/**
 * Reject IPC outside the allowed Desktop document origins.
 * @param event - IPC caller whose frame URL supplies the origin.
 * @param hostnames - Desktop document hosts allowed for this operation.
 */
export function assertDesktopSender(event: IpcMainInvokeEvent, hostnames: readonly string[]): void {
  const senderFrame = event.senderFrame
  if (senderFrame === null) throw new Error('code-aio desktop: rejected IPC without a sender frame')
  const url = new URL(senderFrame.url)
  if (url.protocol !== `${SCHEME}:` || !hostnames.includes(url.hostname)) {
    throw new Error('code-aio desktop: rejected IPC from an unowned renderer')
  }
}
