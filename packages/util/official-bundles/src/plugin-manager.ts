/** The package names the plugin manager protects, hides, orders, or marks experimental. */

/**
 * Plugin packages the plugin manager refuses to disable or remove, because management itself needs them; a bundle that
 * contains one is read-only as well. Removing a name drops only this `management-required` refusal; the manager's own
 * entry, installation-carried bundles, and unaddressable rows stay protected by their own rules.
 */
export const PROTECTED_PLUGINS: ReadonlySet<string> = new Set([
  '@code-aio/code-aio-plugin-manager', '@code-aio/cordis-plugin-loader',
  '@code-aio/cordis-plugin-include', '@code-aio/code-aio-api-gateway',
  '@code-aio/code-aio-host-webserver', '@code-aio/code-aio-client-modules',
  '@code-aio/code-aio-client-ui-settings-plugin-inventory', '@code-aio/code-aio-client-ui-plugin-manager',
  '@code-aio/code-aio-host-plugin-inventory', '@code-aio/code-aio-typert-registry',
  '@code-aio/code-aio-api-remotes', '@code-aio/code-aio-api-remote-access',
  '@code-aio/cordis-plugin-timer', '@code-aio/code-aio-client-connection',
  '@code-aio/code-aio-host-frontend-static', '@code-aio/code-aio-tools',
  '@code-aio/code-aio-hmr',
])

/**
 * Built-in profile bundles, persistent terminals, and the standalone worktree tool, which have no plugin manager page.
 * Their Host availability and activation stay intact.
 */
export const HIDDEN_BUNDLES: ReadonlySet<string> = new Set([
  '@code-aio/code-aio-base',
  '@code-aio/code-aio-web-app',
  '@code-aio/code-aio-desktop-app',
  '@code-aio/code-aio-headless',
  '@code-aio/code-aio-sdk-app',
  '@code-aio/code-aio-acp-app',
  '@code-aio/code-aio-sdk-minimal',
  '@code-aio/code-aio-experimental-terminal-bundle',
  '@code-aio/code-aio-experimental-tool-worktree',
])

/**
 * The optional bundles the plugin manager's main and More lists rank first, in this order. {@link MORE_BUNDLES}, not
 * this list, decides whether a bundle appears on the main list.
 */
export const EXTENSION_BUNDLES: readonly string[] = [
  '@code-aio/code-aio-experimental-voice-input-bundle',
  '@code-aio/code-aio-experimental-plugin-market-bundle',
  '@code-aio/code-aio-experimental-auto-review',
]

/**
 * The optional bundles the plugin manager's main list leaves out until the profile enables them; its More list,
 * which includes every eligible bundle, ranks them last in this order.
 */
export const MORE_BUNDLES: readonly string[] = [
  '@code-aio/code-aio-personalized-recommendations',
  '@code-aio/code-aio-experimental-inspector-profile',
  '@code-aio/code-aio-cua-bundle',
  '@code-aio/code-aio-experimental-cot-translation-bundle',
  '@code-aio/code-aio-experimental-session-search',
  '@code-aio/code-aio-experimental-session-titles-bundle',
  '@code-aio/code-aio-experimental-badge-skill-bundle',
  '@code-aio/code-aio-experimental-ralph-bundle',
  '@code-aio/code-aio-subagent-codex',
  '@code-aio/code-aio-subagent-claude-code',
]

/** Official bundles the plugin manager marks with the Experimental badge. */
export const EXPERIMENTAL_BUNDLES: ReadonlySet<string> = new Set([
  '@code-aio/code-aio-personalized-recommendations',
  '@code-aio/code-aio-cua-bundle',
  '@code-aio/code-aio-experimental-voice-input-bundle',
  '@code-aio/code-aio-experimental-auto-review',
  '@code-aio/code-aio-experimental-inspector-profile',
  '@code-aio/code-aio-experimental-forge-bundle',
  '@code-aio/code-aio-experimental-tool-worktree',
  '@code-aio/code-aio-experimental-cot-translation-bundle',
  '@code-aio/code-aio-experimental-session-search',
  '@code-aio/code-aio-experimental-session-titles-bundle',
  '@code-aio/code-aio-experimental-badge-skill-bundle',
  '@code-aio/code-aio-experimental-ralph-bundle',
  '@code-aio/code-aio-experimental-plugin-market-bundle',
  '@code-aio/code-aio-experimental-liveshare',
])
