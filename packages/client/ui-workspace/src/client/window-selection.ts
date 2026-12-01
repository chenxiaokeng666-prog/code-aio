/** Local navigation preferences are shared only by reloads of the same native window. */
import { createSnapshotStore, type SnapshotStore } from '@code-aio/code-aio-client-store'
import type { SessionId } from '@code-aio/code-aio-session/types'
import type { SubagentAddress } from '@code-aio/code-aio-subagent/client'

/** Desktop window identity; the main window has no id and keeps the unscoped keys. */
interface ConversationWindowSeed {
  readonly id?: string | undefined
  readonly sessionId?: SessionId | undefined
}

interface MainSelection {
  readonly sessionId?: SessionId
  readonly subagentAddress?: SubagentAddress
}

/**
 * Restore the main selection independently for each native window.
 * @param window - Desktop-supplied window identity and its first Session, if moved from another window.
 * @returns the persisted main selection; the seed is used only for a new window.
 */
export function createMainSelection(
  window = (globalThis as { codeAioConversationWindow?: ConversationWindowSeed }).codeAioConversationWindow,
): SnapshotStore<MainSelection> {
  const key = window?.id === undefined ? 'code-aio.sessions.current' : `code-aio.sessions.current.${window.id}`
  return createSnapshotStore<MainSelection>(window?.sessionId === undefined ? {} : { sessionId: window.sessionId },
    { persist: { name: key } })
}
