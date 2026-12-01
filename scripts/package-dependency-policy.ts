/** Explicit exceptions and Host packages for the published dependency policy. */

/** Packages treated as Client/Host packages without declaring `code-aio.client`. */
const CLIENT_FACE_INCLUDE: readonly string[] = []

/** Packages exempted from automatic Client/Host treatment despite declaring `code-aio.client`. */
const CLIENT_FACE_EXCLUDE: readonly string[] = [
  '@code-aio/code-aio-api-session-controller',
  '@code-aio/code-aio-api-workspace-controller',
]

/** Host-only packages whose peer relays are deliberately flattened. */
const HOST_DEPENDENCY_PACKAGES: readonly string[] = [
  '@code-aio/code-aio-llm',
  '@code-aio/code-aio-session',
]

/** Required Cordis services whose Host imports are type-only. */
const REQUIRED_SERVICE_PEERS = {
  '@code-aio/code-aio-api-terminal-controller': ['@code-aio/code-aio-subprocess'],
} as const satisfies Readonly<Record<string, readonly string[]>>

/** Development-only package relationships not represented by source imports. */
const CONFIGURATION_ONLY_DEV_DEPENDENCIES = {
  '@code-aio/code-aio-client-locale': ['@code-aio/code-aio-api-remotes'],
  '@code-aio/code-aio-client-ui-conversation': [
    '@code-aio/code-aio-api-remotes',
    '@code-aio/code-aio-client-ui-workspace',
  ],
  '@code-aio/code-aio-client-ui-model-selection': ['@code-aio/code-aio-client-ui-input-trigger'],
  '@code-aio/code-aio-client-ui-sidebar': ['@code-aio/code-aio-client-ui-workspace'],
  '@code-aio/code-aio-client-ui-subagent': ['@code-aio/code-aio-client-ui-input-trigger'],
  '@code-aio/code-aio-client-ui-theme': ['@code-aio/code-aio-api-remotes'],
  '@code-aio/code-aio-client-ui-tool': ['@code-aio/code-aio-api-remotes'],
} as const satisfies Readonly<Record<string, readonly string[]>>

/** Workspace packages whose complete runtime surface is safe across duplicate installations. */
const DUPLICATE_SAFE_PACKAGES: readonly string[] = [
  '@code-aio/code-aio-brand',
  '@code-aio/code-aio-lazy-require',
  '@code-aio/code-aio-package-manifest',
  '@code-aio/code-aio-typert-protocol',
  '@code-aio/code-aio-util-code-language',
  '@code-aio/code-aio-util-crypto',
  '@code-aio/code-aio-util-values',
]

/**
 * Runtime exports whose values remain valid when npm installs another package copy.
 * New entries are forbidden by default. Automated agents must not add an
 * exception; every addition requires explicit human review and a dedicated,
 * prominent heading in the pull request description.
 */
const SAFE_HOST_DEPENDENCY_EXPORTS = {
  '@code-aio/code-aio-atomic-write': ['withFileLock', 'writeFileAtomic'],
  '@code-aio/code-aio-computer-use/brand': ['ComputerUseProviderName'],
  '@code-aio/code-aio-credentials': ['credentialKey'],
  '@code-aio/code-aio-deque': ['Deque'],
  // Builds a dispatcher from the resolved proxy policy; the caller owns and closes it.
  '@code-aio/code-aio-http-proxy': ['createRouteDispatcher'],
  // The Liveshare wire codec and identity helpers are stateless functions over caller-owned values.
  '@code-aio/code-aio-experimental-liveshare-protocol': [
    'LIVESHARE_CAPABILITIES', 'LIVESHARE_PROTOCOL_VERSION', 'parseRelayFrame', 'parseShareAccessState',
    'parseTunnelWorkerCommand', 'parseTunnelWorkerEvent', 'rawText', 'sendFrame', 'unsupportedFrameRefusal',
    'viewerRequestFields', 'identityFromKey', 'identityKeyOf',
  ],
  // The shipped profile templates are plain data; a consumer reads their bundle names only.
  '@code-aio/code-aio-official-bundles': ['PROFILE_TEMPLATES'],
  '@code-aio/code-aio-llm': ['callConfigEquals'],
  '@code-aio/code-aio-session': ['SessionId'],
  '@code-aio/code-aio-session-format': ['sessionFormatLogFilename'],
  '@code-aio/code-aio-storage-domain': ['defineDomain'],
  '@code-aio/code-aio-timeout': ['MAX_TIMER_DELAY_MS'],
  '@code-aio/schemastery': ['default'],
} as const satisfies HostDependencyExports

/** Runtime exports that require every consumer to resolve the provider's shared peer instance. */
const PEER_REQUIRED_HOST_EXPORTS = {
  // Profile settings must match the installed Node provider's configuration schema.
  '@code-aio/code-aio-ptc-runtime-node/configuration': ['resolvePersistentExecution'],
  // CUA checks UserQuestionError and preserves AttachmentError from image admission.
  '@code-aio/code-aio-attachment': ['admitEncodedImages'],
  '@code-aio/code-aio-user-questions': ['UserQuestionError'],
  // `instanceof` checks need the translator's own class instance.
  '@code-aio/code-aio-experimental-translator': ['TranslationError'],
  // Stateless; a safe classification would turn the forge panel's forge and worktree peers into dependencies.
  '@code-aio/code-aio-experimental-forge': ['changeRequestKey'],
  '@code-aio/code-aio-experimental-worktree': ['generatedWorktreeName'],
  // The forge panel matches ctx.fs failures with `instanceof FsError`.
  '@code-aio/code-aio-fs': ['FsError'],
  // Stateless; peer resolution keeps Liveshare's default owner-state path on the host's home resolver.
  '@code-aio/code-aio-home-paths': ['codeAioHomePath'],
  '@code-aio/code-aio-scope': ['carrierKeyOf', 'createScope', 'scopeOf', 'scopeTarget'],
  // The launch snapshot belongs to the Host's own instance; remotes reads it to name the local computer.
  '@code-aio/code-aio-launch-environment': ['launchEnvironmentOf', 'launchedThroughSsh'],
  // appendPluginRecord writes through the Session class's private log; pluginRecordOf is stateless.
  '@code-aio/code-aio-session': ['SESSION_FORMAT_VERSION', 'appendPluginRecord', 'pluginRecordOf'],
  '@code-aio/code-aio-session-persistence': ['SessionPersistenceNotFoundError'],
  // Readers recognize a deadline's TimeoutReason only by `instanceof` against their own copy.
  '@code-aio/code-aio-timeout': ['deadline'],
} as const satisfies HostDependencyExports

/** Exact import specifier to reviewed runtime exports. */
type HostDependencyExports = Readonly<Record<string, readonly string[]>>

/** Complete configurable input to package dependency classification. */
export interface PackageDependencyPolicy {
  readonly clientFaceInclude: readonly string[]
  readonly clientFaceExclude: readonly string[]
  readonly hostPackages: readonly string[]
  readonly requiredServicePeers?: Readonly<Record<string, readonly string[]>>
  readonly configurationOnlyDevDependencies: Readonly<Record<string, readonly string[]>>
  readonly duplicateSafePackages?: readonly string[]
  readonly safeHostDependencyExports: HostDependencyExports
  readonly peerRequiredHostExports: HostDependencyExports
}

/** Repository dependency policy consumed by verification and benchmarking. */
export const PACKAGE_DEPENDENCY_POLICY: PackageDependencyPolicy = {
  clientFaceInclude: CLIENT_FACE_INCLUDE,
  clientFaceExclude: CLIENT_FACE_EXCLUDE,
  hostPackages: HOST_DEPENDENCY_PACKAGES,
  requiredServicePeers: REQUIRED_SERVICE_PEERS,
  configurationOnlyDevDependencies: CONFIGURATION_ONLY_DEV_DEPENDENCIES,
  duplicateSafePackages: DUPLICATE_SAFE_PACKAGES,
  safeHostDependencyExports: SAFE_HOST_DEPENDENCY_EXPORTS,
  peerRequiredHostExports: PEER_REQUIRED_HOST_EXPORTS,
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Whether a package manifest declares a dynamically loaded Client entry. */
export function hasClientDeclaration(codeAioField: unknown): boolean {
  return isRecord(codeAioField) && Object.hasOwn(codeAioField, 'client')
}
