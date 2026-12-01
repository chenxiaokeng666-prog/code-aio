---
kind: upgrade-guide
description: "Plugin compatibility checks read engines.codeAio before Code AIO peerDependencies, and refusals report requirements instead of peers."
---

# Plugin compatibility reads `engines.codeAio` first

## Change

In v0.2.1-alpha.3, installation and profile startup judged a plugin or bundle only by its `peerDependencies` on `@code-aio/code-aio` and `@code-aio/code-aio-*`, and ignored `engines.codeAio`. In the next release, an own `engines.codeAio` range decides alone and those peers are ignored; the peer rule applies only when `engines.codeAio` is absent. `workspace:` values are valid only in peers; in `engines.codeAio` they are incompatible. A non-object `engines` or a non-string `engines.codeAio` makes the manifest unreadable for compatibility, which refuses the package. Plugin authors whose package declares `engines.codeAio`, or declares `engines` as something other than an object, are affected.

The `incompatible-version` refusal record that the plugin manager returns to clients, `IncompatiblePlugin`, and the app-boot `PluginCompatibility` result rename `peers` to `requirements`. Keys are `engines.codeAio` for the engines rule or the peer package name for the fallback. Code that reads these records is affected.

## Migration

1. If your package declares `engines.codeAio`, make that range cover every Code AIO release the package supports, because Code AIO peer ranges no longer widen or narrow it. Remove `engines.codeAio` to keep peer-based checking.
2. Replace `workspace:` values in `engines.codeAio` with a semantic version range.
3. Read `requirements` instead of `peers` from `IncompatiblePlugin` and `PluginCompatibility`.
4. Confirm by installing the package with `code-aio plugin --profile <profile> add <package@version>` or the plugin manager: a mismatch names `engines.codeAio` or the peer package in the refusal.
