/**
 * Test-only client roster of the assembled viewer page.
 *
 * A served viewer page is the owner's own Web shell with the owner's client plugins; this roster is the
 * subset the viewer page specs need: the wire plugin, the Gateway, remote access, the Session/Workspace controllers,
 * the menu service, presentation plugins, and the Liveshare `./client` face, which mounts the viewer surfaces when the
 * carrier names a share. Every row is the package's own `/client` face registered as a module-table
 * factory. It must be imported only after {@link prepareViewerRemoteFaces} answered the generated
 * `/remote` faces these plugins import.
 *
 * @module @code-aio/code-aio-experimental-liveshare/tests/viewer-page-roster
 */

import * as apiGateway from '@code-aio/code-aio-api-gateway/client'
import * as apiRemoteAccess from '@code-aio/code-aio-api-remote-access/client'
import * as apiRemotes from '@code-aio/code-aio-api-remotes/client'
import * as apiSessionController from '@code-aio/code-aio-api-session-controller/client'
import * as apiWorkspaceController from '@code-aio/code-aio-api-workspace-controller/client'
import * as clientConnection from '@code-aio/code-aio-client-connection/client'
import * as clientFileUpload from '@code-aio/code-aio-client-file-upload/client'
import * as clientLocale from '@code-aio/code-aio-client-locale/client'
import * as clientModules from '@code-aio/code-aio-client-modules/client'
import * as clientResources from '@code-aio/code-aio-client-resources/client'
import * as clientShortcuts from '@code-aio/code-aio-client-shortcuts/client'
import * as uiAttachment from '@code-aio/code-aio-client-ui-attachment/client'
import * as uiChat from '@code-aio/code-aio-client-ui-chat/client'
import * as uiContextMenu from '@code-aio/code-aio-client-ui-context-menu/client'
import * as uiConversation from '@code-aio/code-aio-client-ui-conversation/client'
import * as uiDeliverables from '@code-aio/code-aio-client-ui-deliverables/client'
import * as uiFileDrag from '@code-aio/code-aio-client-ui-file-drag/client'
import * as uiLayout from '@code-aio/code-aio-client-ui-layout/client'
import * as uiRenderer from '@code-aio/code-aio-client-ui-renderer/client'
import * as uiSession from '@code-aio/code-aio-client-ui-session/client'
import * as uiSettings from '@code-aio/code-aio-client-ui-settings/client'
import * as uiSidebar from '@code-aio/code-aio-client-ui-sidebar/client'
import * as uiSidebarRight from '@code-aio/code-aio-client-ui-sidebar-right/client'
import * as uiTheme from '@code-aio/code-aio-client-ui-theme/client'
import * as uiTool from '@code-aio/code-aio-client-ui-tool/client'
import * as uiTrajectory from '@code-aio/code-aio-client-ui-trajectory/client'
import * as uiWorkspace from '@code-aio/code-aio-client-ui-workspace/client'
import * as typertRegistry from '@code-aio/code-aio-typert-registry/client'
import * as liveshare from '../src/client/index.ts'

/** One module-table row: the entry id the Loader creates, and that plugin's client exports. */
export interface ViewerPageRosterRow {
  readonly id: string
  readonly exports: Readonly<Record<string, unknown>>
}

/** Entry id of the module-system bootstrap whose exports the facade hands to the module system. */
export const VIEWER_PAGE_BOOTSTRAP_ID = '@code-aio/code-aio-client-modules'

/** The viewer page roster; Cordis composes these entries by service injection, so order is irrelevant. */
export const VIEWER_PAGE_ROSTER: readonly ViewerPageRosterRow[] = [
  { id: '@code-aio/code-aio-typert-registry', exports: typertRegistry },
  { id: '@code-aio/code-aio-experimental-liveshare', exports: liveshare },
  { id: VIEWER_PAGE_BOOTSTRAP_ID, exports: clientModules },
  { id: '@code-aio/code-aio-client-connection', exports: clientConnection },
  { id: '@code-aio/code-aio-api-gateway', exports: apiGateway },
  { id: '@code-aio/code-aio-api-remote-access', exports: apiRemoteAccess },
  { id: '@code-aio/code-aio-api-remotes', exports: apiRemotes },
  { id: '@code-aio/code-aio-api-session-controller', exports: apiSessionController },
  { id: '@code-aio/code-aio-api-workspace-controller', exports: apiWorkspaceController },
  { id: '@code-aio/code-aio-client-file-upload', exports: clientFileUpload },
  { id: '@code-aio/code-aio-client-locale', exports: clientLocale },
  { id: '@code-aio/code-aio-client-resources', exports: clientResources },
  { id: '@code-aio/code-aio-client-shortcuts', exports: clientShortcuts },
  { id: '@code-aio/code-aio-client-ui-renderer', exports: uiRenderer },
  { id: '@code-aio/code-aio-client-ui-theme', exports: uiTheme },
  { id: '@code-aio/code-aio-client-ui-settings', exports: uiSettings },
  { id: '@code-aio/code-aio-client-ui-layout', exports: uiLayout },
  { id: '@code-aio/code-aio-client-ui-session', exports: uiSession },
  { id: '@code-aio/code-aio-client-ui-sidebar', exports: uiSidebar },
  { id: '@code-aio/code-aio-client-ui-conversation', exports: uiConversation },
  { id: '@code-aio/code-aio-client-ui-chat', exports: uiChat },
  { id: '@code-aio/code-aio-client-ui-context-menu', exports: uiContextMenu },
  { id: '@code-aio/code-aio-client-ui-tool', exports: uiTool },
  { id: '@code-aio/code-aio-client-ui-attachment', exports: uiAttachment },
  { id: '@code-aio/code-aio-client-ui-file-drag', exports: uiFileDrag },
  { id: '@code-aio/code-aio-client-ui-sidebar-right', exports: uiSidebarRight },
  { id: '@code-aio/code-aio-client-ui-trajectory', exports: uiTrajectory },
  { id: '@code-aio/code-aio-client-ui-deliverables', exports: uiDeliverables },
  { id: '@code-aio/code-aio-client-ui-workspace', exports: uiWorkspace },
]
