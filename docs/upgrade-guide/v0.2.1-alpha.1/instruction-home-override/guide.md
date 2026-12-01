---
kind: upgrade-guide
description: "The `agent-instructions` row no longer accepts `codeAioHome`; instruction loading always resolves the harness home from `$CODE_AIO_HOME` or `~/.code-aio`."
---

# Instruction loading resolves one harness home

## Change

`@code-aio/code-aio-agent-instructions` removed its `codeAioHome` config field. The plugin resolves the harness home through `resolveCodeAioHome()` from `@code-aio/code-aio-home-paths`, like every other harness consumer: the home is `$CODE_AIO_HOME` when it is set and non-blank, otherwise `~/.code-aio`, with tilde expansion.

A `cordis.yml`, profile patch, or `--patch` overlay that still sets `codeAioHome` on the `agent-instructions` row has no effect: the row keeps the stray key and the plugin ignores it, so instruction loading follows the process home. Other providers, such as `code-aio-skill-filesystem` and `code-aio-shell-env`, keep their own home fields; this removal covers the instruction loader only.

## Migration

1. Delete `codeAioHome` from the `agent-instructions` row in `cordis.yml`, `$CODE_AIO_HOME/cordis.patch.yml`, `$CODE_AIO_HOME/profiles/<profile>/cordis.patch.yml`, and any `--patch` overlay.
2. Where the override pointed at a non-default home, export `CODE_AIO_HOME` for the process instead, so every harness consumer reads that home.
3. Confirm with `code-aio --profile <profile> --dump-config` that the `agent-instructions` row lists only its remaining fields, and that a new session's first request shows `Instructions from: $CODE_AIO_HOME/AGENTS.md` (or `~/.code-aio/AGENTS.md`) when that file exists.
