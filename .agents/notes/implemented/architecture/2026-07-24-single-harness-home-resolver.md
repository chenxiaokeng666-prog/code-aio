# Agent Note: One harness home resolver

Status: implemented

## Problem

The harness had two inconsistent conventions for "where does Code AIO user data live":

- `@code-aio/code-aio-home` resolved `configured ?? $CODE_AIO_HOME ?? <default home>`.
- `@code-aio/code-aio-home-paths` shipped a **second** `resolveCodeAioHome` with the same precedence plus tilde expansion — a near-duplicate of `code-aio-home` that no gate flagged because the two lived in different packages and had already drifted (only one expanded tildes).

Two resolvers for the same cross-cutting fact meant there was no single home policy.

## Decision

One resolver owns the harness home, in `@code-aio/code-aio-home-paths`, single-root:

```
explicit configured path  >  $CODE_AIO_HOME  >  ~/.config/code-aio-alpha
```

An empty or whitespace-only `$CODE_AIO_HOME` is treated as unset; otherwise `resolve('')` would silently place the home at the current working directory. The harness keeps all user data under one root; there is no XDG config/data/cache split. `codeAioHomePath(...segments)` joins deployment-owned children onto that root, and `code-aio-app-boot` exposes it to Loader `!!js` config expressions before mounting entries, so shipped compositions derive `sessions` and `storages` without copying the resolver. `codeAioHomeDisplay()` names a resolved root symbolically for user-facing paths — `~/.config/code-aio-alpha` for the default home, `$CODE_AIO_HOME` for any configured home — so the user-global `AGENTS.md` label never leaks an absolute machine path. It replaces agent-instructions's bespoke default-vs-`$CODE_AIO_HOME` check. Home is process policy rather than row configuration: `code-aio-agent-instructions` accepts no home override, so a composition cannot point instruction loading at a root that sessions, skills, and storage would not read. `resolveAgentsHome()` and `agentsHomeDisplay()` apply the same precedence, tilde expansion, and symbolic labelling to the shared agent configuration root (`$CODE_AIO_AGENTS_HOME` or `~/.agents`), which stays outside the harness home because other agent tools share it ([shared agents root](2026-10-05-shared-agents-root-instructions.md)); `code-aio-skill-filesystem` still accepts its own `codeAioHome` and `agentsHome` fields, which select its own skill roots and resolve through the shared resolver in the instruction-loading change.

`codeAioCachePath(...segments)` derives paths below the resolved home's `cache` directory. An initial `{ codeAioHome }` option preserves a provider's explicit home override. It resolves paths without creating directories; callers own directory creation. `attachment-local` uses this helper for regenerable request-image variants while retaining durable attachment objects in their versioned storage tree, so clearing the cache cannot remove Session attachments. Existing request-image cache entries are left in place and are not read or copied; a cache miss regenerates the variant from its durable attachment.

`@code-aio/code-aio-home` is deleted. Home-owning providers and boot packages import `resolveCodeAioHome` from `code-aio-home-paths`; composition bundles contain only the resolved configuration rows.

`code-aio-telemetry` and its separate home policy are absent, leaving this resolver as the sole home policy.

## Alternatives considered

**Leave the two `resolveCodeAioHome` copies in place.** They had already drifted (one expands tildes, one didn't) and encode the same cross-cutting fact twice. Consolidation is the point of the `util/` layer; a duplicate resolver is a latent divergence bug.

**Adopt XDG (honor `$XDG_CONFIG_HOME`, or split config/data/cache into separate trees).** Considered and dropped in favor of one obvious root. A single `$CODE_AIO_HOME || ~/.config/code-aio-alpha` ground truth, identical on every platform, needs no per-kind reclassification of every home consumer and leaves no resolver asymmetry to reconcile. The default sits under `~/.config`, but `$XDG_CONFIG_HOME` is not consulted.

## Consequences

- One home fact, one resolver. `code-aio-home-paths` is the sole owner; the `util/` group loses the `home` package.
