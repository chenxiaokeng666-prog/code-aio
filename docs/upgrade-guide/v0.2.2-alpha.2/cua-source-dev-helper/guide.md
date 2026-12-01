---
kind: upgrade-guide
description: "Source-built Computer Use helpers use a separate development bundle identifier and need one new macOS permission grant."
---

# Source-built Computer Use helper identity

## Change

Source checkouts previously built `Code AIO Computer Use.app` with the release bundle identifier `com.codeaio.harness.computer-use` and an ad-hoc signature. They now build `Code AIO Computer Use Dev.app` with bundle identifier `com.codeaio.harness.computer-use.dev`. Accessibility and Screen Recording grants for the old entry do not apply to it. Desktop and npm installations are unchanged. Source builds still default to ad-hoc signing; developers generate and maintain fixed identities outside Code AIO home and select them through configuration.

## Migration

1. Keep the default `sourceSigning: ad-hoc` for temporary signatures. To reduce repeated grants after rebuilds and across worktrees, follow the [developer signing skill](../../../../.agents/skills/code-aio-cua-macos-signing/SKILL.md) to generate or reuse a certificate, then write `sourceSigning: { identity, keychain }` into the Code AIO home’s `cordis.patch.yml`; `keychain` must be an absolute path.
2. Start Code AIO from the source checkout, call Computer Use, and grant Accessibility and Screen Recording to `Code AIO Computer Use Dev` in System Settings.
3. Confirm that `getCapabilities` reports both permissions as `true`. With a fixed signature, check again after changing and rebuilding Swift code and from another worktree. Remove an old `Code AIO Computer Use` entry only when no installed Code AIO uses it.
4. After the keychain locks, rerun setup as described in the skill to unlock and reuse the identity. To stop using it, select `ad-hoc` or remove the configuration, then remove the identity through the skill; deleting Code AIO home does not delete the developer keychain.
