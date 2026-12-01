/** The bundle package names the code-aio installation selects, offers, installs on demand, or retires. */

/** Installation-owned defaults used when a shipped profile is first opened. */
export interface ProfileTemplate {
  /** Ordered bundle layer list. */
  bundles: readonly string[]
}

/** The shipped profile templates auto-initialized on first use, by name. */
export const PROFILE_TEMPLATES: Record<string, ProfileTemplate> = {
  acp: {
    bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-acp-app'],
  },
  web: {
    bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app'],
  },
  // The desktop app's Web surface plus Code AIO's theme, legacy chat import, and preset catalog.
  desktop: {
    bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app', '@code-aio/code-aio-desktop-app'],
  },
  headless: {
    bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-headless'],
  },
  // The Web surface for a Raspberry Pi or another small board: no local models or developer tools, plus Hosts.
  edge: {
    bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app', '@code-aio/code-aio-edge-app'],
  },
  sdk: {
    bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-sdk-app'],
  },
  'sdk-minimal': {
    bundles: ['@code-aio/code-aio-sdk-minimal'],
  },
}

/**
 * Installation-owned bundle tuples that an earlier release wrote into a shipped profile; app-boot replaces an exact
 * match with the {@link PROFILE_TEMPLATES} entry of the same name and leaves every other list untouched.
 */
export const INSTALLATION_OWNED_PROFILE_TUPLES: Readonly<Record<string, readonly string[]>> = {
  headless: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app', '@code-aio/code-aio-headless'],
  // Former Desktop default, not the current template. App-boot checks this tuple only once per profile.
  desktop: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app'],
}

/** Bundles an earlier release shipped and the installation no longer carries; app-boot removes them from profiles. */
export const RETIRED_BUNDLES: ReadonlySet<string> = new Set([
  // The Web composition mounts Schedule itself
  // ([upgrade guide](../../../../docs/upgrade-guide/v0.2.0-rc.2/schedule-bundle-retired/guide.md)).
  '@code-aio/code-aio-experimental-schedule-bundle',
  '@code-aio/code-aio-experimental-agent-team-profile',
])

/** The bundle list a `code-aio plugin` init uses for a name with no shipped template. */
export const DEFAULT_PROFILE_BUNDLES: readonly string[] = ['@code-aio/code-aio-base']

/**
 * The bundles the code-aio installation ships for a person to switch on: each a
 * runtime dependency of the installation that declares `code-aio.bundle.patch`,
 * an `icon`, and `./locale/*.json` display metadata, selected by no shipped
 * template, and offered switched off by the plugin manager except persistent
 * terminals, which have no page switch
 * ([rationale](../../../../.agents/notes/implemented/process/2026-09-15-shipped-optional-bundles.md),
 * [admission](../../../../.agents/notes/implemented/architecture/2026-09-21-experimental-capabilities-as-optional-bundles.md)).
 */
export const OPTIONAL_BUNDLES: readonly string[] = [
  '@code-aio/code-aio-personalized-recommendations',
  '@code-aio/code-aio-cua-bundle',
  '@code-aio/code-aio-experimental-session-search',
  '@code-aio/code-aio-experimental-ralph-bundle',
  '@code-aio/code-aio-experimental-terminal-bundle',
  '@code-aio/code-aio-experimental-badge-skill-bundle',
  '@code-aio/code-aio-experimental-session-titles-bundle',
  '@code-aio/code-aio-experimental-voice-input-bundle',
  '@code-aio/code-aio-experimental-cot-translation-bundle',
  '@code-aio/code-aio-experimental-auto-review',
  '@code-aio/code-aio-experimental-inspector-profile',
  '@code-aio/code-aio-experimental-liveshare',
  '@code-aio/code-aio-experimental-plugin-market-bundle',
  '@code-aio/code-aio-experimental-tool-worktree',
  '@code-aio/code-aio-experimental-forge-bundle',
]

/** Public Code AIO release members available through the ordinary on-demand bundle installer. */
export const ON_DEMAND_BUNDLES: readonly string[] = [
  '@code-aio/code-aio-subagent-claude-code',
  '@code-aio/code-aio-subagent-codex',
]
