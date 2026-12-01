/** Platform-neutral assembly of generated Host Remote contributions. */

import type { Context } from '@code-aio/cordis'
import productAnalyticsRemote from '@code-aio/code-aio-client-product-analytics/remote'
export type {} from '@code-aio/code-aio-client-product-analytics/remote'
import agentPresetsRemote from '@code-aio/code-aio-agent-preset-registry/remote'
import userQuestionsRemote from '@code-aio/code-aio-user-questions/remote'
import commandsRemote from '@code-aio/code-aio-commands/remote'
import agentTeamsRemote from '@code-aio/code-aio-agent-team/remote'
export type {} from '@code-aio/code-aio-agent-team/remote'
import accountRemote from '@code-aio/code-aio-api-account-controller/remote'
import settingsControllerRemote from '@code-aio/code-aio-api-settings-controller/remote'
import officeToPdfRemote from '@code-aio/code-aio-office-to-pdf/remote'
import goalsRemote from '@code-aio/code-aio-goal/remote'
import scheduleRemote from '@code-aio/code-aio-schedule/remote'
import llmRemote from '@code-aio/code-aio-llm/remote'
import dynamicRemote from '@code-aio/code-aio-cordis-host-runner/remote'
import pluginManagerRemote from '@code-aio/code-aio-plugin-manager/remote'
import mcpManagerRemote from '@code-aio/code-aio-mcp-manager/remote'
import toolResultsRemote from '@code-aio/code-aio-client-ui-trajectory/remote'
import pluginRegistryProbeRemote from '@code-aio/code-aio-client-ui-plugin-manager/remote'
import pluginMarketRemote from '@code-aio/code-aio-plugin-market/remote'
import pluginInventoryRemote from '@code-aio/code-aio-host-plugin-inventory/remote'
import pluginI18nRemote from '@code-aio/code-aio-host-plugin-i18n/remote'
import messageFeedbackRemote from '@code-aio/code-aio-message-feedback/remote'
import permissionPresetsRemote from '@code-aio/code-aio-permission-presets/remote'
import sessionFeedbackRemote from '@code-aio/code-aio-command-feedback/remote'
import fileUploadsRemote from '@code-aio/code-aio-client-file-upload/remote'
import sessionReferencesRemote from '@code-aio/code-aio-session-reference/remote'
import subagentsRemote from '@code-aio/code-aio-subagent/remote'
import sessionRemote from '@code-aio/code-aio-api-session-controller/remote'
import jobRemote from '@code-aio/code-aio-api-job-controller/remote'
import workspaceRemote from '@code-aio/code-aio-api-workspace-controller/remote'
import terminalRemote from '@code-aio/code-aio-api-terminal-controller/remote'
import workspaceFilesRemote from '@code-aio/code-aio-api-workspace-files/remote'
import webRemote from '@code-aio/code-aio-web/remote'
import type { ClientRemote } from '@code-aio/code-aio-api-gateway/client'

export type { ClientRemote } from '@code-aio/code-aio-api-gateway/client'
export type {
  BundleDetail, BundleInfo, BundleRowInfo, ChangeResult, IncompatiblePlugin, InspectOptions, InstallBundleOptions, InstallSpecKind,
  ManagementError, PackageResult,
  PluginChange, PluginEntryId, PluginInfo, PluginInspectProblem, PluginInstallCancellation, PluginInstallFailureKind,
  PluginInstallLogChunk, PluginInstallProgress, PluginInstallRequestId, PluginRegistries, PluginSpecInspection,
  PluginUpdateProgress, PluginUpdateResult, PluginUpdateStep, PluginVersion, PluginVersionList, RegistryAttempt,
  ReadOnlyReason, Registry, RestartReason,
} from '@code-aio/code-aio-plugin-manager/types'
export type { McpManagedServerStatus, McpManagedServerView } from '@code-aio/code-aio-mcp-manager/types'
export type {} from '@code-aio/code-aio-plugin-manager/remote'
export type {} from '@code-aio/code-aio-mcp-manager/remote'
export type {} from '@code-aio/code-aio-client-ui-plugin-manager/remote'
export type {} from '@code-aio/code-aio-client-ui-trajectory/remote'
export type {} from '@code-aio/code-aio-plugin-market/remote'
export type {
  MarketCompatibility, MarketIndexSummary, MarketInstallation, MarketInstallationStatus, MarketListingEntry, MarketListingVersion,
  MarketQuery, MarketSearchResult, MarketSort, PluginDetail, PluginDetailDocumentId, PluginDetailOrigin,
} from '@code-aio/code-aio-plugin-market/types'
export type { PluginInventorySnapshot } from '@code-aio/code-aio-host-plugin-inventory/types'
export type {
  PluginI18nChange, PluginI18nConsent, PluginI18nEntries, PluginI18nEntry, PluginI18nJob, PluginI18nLocaleStatus,
  PluginI18nRoute, PluginI18nSources, PluginI18nStatus, PluginI18nTables,
} from '@code-aio/code-aio-host-plugin-i18n/types'
export type {} from '@code-aio/code-aio-agent-preset-registry/remote'
export type {} from '@code-aio/code-aio-user-questions/remote'
export type {} from '@code-aio/code-aio-commands/remote'
export type {} from '@code-aio/code-aio-web/remote'
export type {} from '@code-aio/code-aio-api-settings-controller/remote'
export type {} from '@code-aio/code-aio-api-account-controller/remote'
export type {} from '@code-aio/code-aio-goal/remote'
export type {} from '@code-aio/code-aio-schedule/remote'
export type {} from '@code-aio/code-aio-office-to-pdf/remote'
export type {} from '@code-aio/code-aio-llm/remote'
export type {} from '@code-aio/code-aio-host-plugin-inventory/remote'
export type {} from '@code-aio/code-aio-host-plugin-i18n/remote'
export type {} from '@code-aio/code-aio-message-feedback/remote'
export type {} from '@code-aio/code-aio-permission-presets/remote'
export type {} from '@code-aio/code-aio-command-feedback/remote'
export type {} from '@code-aio/code-aio-client-file-upload/remote'
export type {} from '@code-aio/code-aio-session-reference/remote'
export type {} from '@code-aio/code-aio-subagent/remote'
export type * from '@code-aio/code-aio-subagent/client'
export type {} from '@code-aio/code-aio-api-session-controller/remote'
export type * from '@code-aio/code-aio-api-session-controller/types'
export type {} from '@code-aio/code-aio-api-job-controller/remote'
export type * from '@code-aio/code-aio-api-job-controller/types'
export type {} from '@code-aio/code-aio-api-workspace-controller/remote'
export type * from '@code-aio/code-aio-api-workspace-controller/types'
export type {} from '@code-aio/code-aio-api-workspace-files/remote'
export type * from '@code-aio/code-aio-api-workspace-files/types'
export type {} from '@code-aio/code-aio-api-terminal-controller/remote'
export type * from '@code-aio/code-aio-api-terminal-controller/types'
// The forwarded-event allowlist's selection seat: without it in the consumer's
// compilation face `TypertRemoteEvent` is `never` and every `$on` call fails.
export type { ApiRemoteForwardedEvent } from '../types.ts'
// The owner packages' client-safe `./types` exports supply the `Events`
// signatures `$on` hands to a listener, so a consumer reads the very
// declaration the Host emits rather than a flattened restatement of it.
export type {} from '@code-aio/code-aio-commands/types'
export type {} from '@code-aio/code-aio-web/types'
export type {} from '@code-aio/code-aio-cordis-host-runner/types'
export type {} from '@code-aio/code-aio-credentials/types'
export type {} from '@code-aio/code-aio-llm/types'
export type {} from '@code-aio/code-aio-agent-preset-registry/types'
export type {} from '@code-aio/code-aio-permission-presets/types'
export type {} from '@code-aio/code-aio-settings/types'
export type {} from '@code-aio/code-aio-user-approval/types'
export type {} from '@code-aio/code-aio-user-questions/types'
export type {} from '@code-aio/code-aio-api-session-controller/types'

/**
 * The carrier's Client-facing types, re-exported so a business package names one
 * assembly package instead of both this facade and the Connection plugin. Type-only:
 * the carrier's runtime values stay behind their own module edge.
 */
export type {
  ConnectionHandle, ConnectionSinks, ContentBlock,
  MessageId,
  RpcId, RpcRequest, RpcResponse, RpcResult, SessionId,
  StreamChunk,
} from '@code-aio/code-aio-client-connection/client'
export type {} from '@code-aio/code-aio-api-gateway/client'
export type {} from '@code-aio/code-aio-cordis-host-runner/remote'

// The payload vocabulary of the selected namespaces, re-exported so a Client
// contribution can name what it sends and receives without importing a Host
// package: this assembly is the one place both planes legitimately meet.
export type {
  ApprovalRequestId,
  CordisHalfState,
  CordisDynamicPackageId,
  CordisDynamicPluginId,
  CordisDynamicPluginRunId,
  CordisDynamicRunMode,
  CordisInspectMethodManifest,
  CordisInspectPlatform,
  CordisInspectProviderManifest,
  CordisInspectProviderView,
  CordisInspectQueryRequest,
  CordisInspectQueryResolution,
  CordisInspectQueryResolved,
  CordisInspectRequestId,
  CordisInspectResolveAck,
  CordisRunDiagnostic,
  CordisRunStatus,
  DynamicCordisClientSource,
  DynamicCordisHostHalfResult,
  DynamicCordisInventoryRow,
  DynamicCordisInvokeResult,
  DynamicCordisPackage,
  DynamicCordisRequestResolved,
  DynamicCordisResolveAck,
  DynamicCordisRetracted,
  DynamicCordisRunRequest,
  DynamicCordisRunResolution,
  DynamicCordisRunAttempt,
  DynamicCordisRunResponse,
  DynamicCordisStopResponse,
  DynamicCordisUndefineReceipt,
  RequestRunOutcome,
} from '@code-aio/code-aio-cordis-host-runner/types'
// Credential state vocabulary for the credentials namespace (values never ride it).
export type { CredentialInfo } from '@code-aio/code-aio-credentials/types'
// Redacted namespace vocabulary for the settings namespace (secrets never ride
// it). It travels with its seam, whose `./types` the Client face already reads.
export type {
  SettingsDescribeValue, SettingsNamespaceView, SettingsPathOpView, SettingsSecretView,
} from '@code-aio/code-aio-settings/types'
// Provider registry and discovery vocabulary for the llm namespace.
export type {
  LlmConfigurableProvider, LlmDiscoveredModel,
  LlmModelDiscoveryRequest, LlmNativeAuth, LlmProviderInfo,
} from '@code-aio/code-aio-llm/types'
// Reference-discovery result vocabulary for the fileReferences and
// sessionReferenceResolver namespaces.
export type { FileReferenceCandidate } from '@code-aio/code-aio-file-reference/types'
export type { SessionReferenceMentionCandidate } from '@code-aio/code-aio-session-reference/types'

// The Remote failure vocabulary, re-exported so business packages keep naming
// this assembly alone. Types only: a value export would make spec imports load
// this module's owner /remote artifacts; specs take RemoteError from
// code-aio-client-test-runtime instead.
export type {
  RemoteErrorCode, RemoteErrorDetailsMap, RemoteFailure, RemoteResult,
} from '@code-aio/code-aio-typert-protocol'
export type { RemoteHostFacts } from '@code-aio/code-aio-api-gateway/client'

declare module '@code-aio/cordis' {
  interface Context {
    /** Generated Remote namespaces selected by this Client assembly. */
    remote: ClientRemote
  }
}

/** Required service: the typed Client Remote contribution mount. */
export const inject = ['remote']

/**
 * Mount the Host capabilities explicitly selected for this Client assembly.
 * @param ctx - Client Cordis root carrying the typed API service.
 * @returns disposer after every selected Remote namespace is ready.
 */
export async function apply(ctx: Context): Promise<() => Promise<void>> {
  const disposers: Array<() => Promise<void>> = []
  try {
    for (const contribution of [
      productAnalyticsRemote, agentPresetsRemote, commandsRemote, agentTeamsRemote, settingsControllerRemote, accountRemote,
      goalsRemote, llmRemote, dynamicRemote, scheduleRemote,
      pluginInventoryRemote, pluginI18nRemote, pluginManagerRemote, mcpManagerRemote, pluginMarketRemote, pluginRegistryProbeRemote,
      toolResultsRemote,
      messageFeedbackRemote, sessionFeedbackRemote,
      fileUploadsRemote, sessionReferencesRemote,
      permissionPresetsRemote, subagentsRemote, sessionRemote, jobRemote, workspaceRemote, workspaceFilesRemote, terminalRemote,
      officeToPdfRemote, userQuestionsRemote, webRemote,
    ]) {
      disposers.push(await ctx.remote.$mount(contribution))
    }
  } catch (error) {
    for (const dispose of disposers.reverse()) await dispose()
    throw error
  }
  // Unwound in reverse mount order, so a namespace never outlives one mounted
  // after it.
  return async () => {
    for (const dispose of disposers.reverse()) await dispose()
  }
}
