---
kind: upgrade-guide
description: "The Tokamak account, `tokamak` model route, Tokamak web search backend, and Tokamak media plugin are gone; the default model is `local`/`local` and real-API variables use the `CODE_AIO_LLM_` prefix."
---

# The Tokamak cloud integration is removed

## Change

Before, Code AIO shipped a Tokamak account with sign-in in the Web app and the Desktop welcome window, an embedded Platform account view, the `tokamak` route of the `llm-pi-ai` row (`baseURL: https://api.tokamak.sh/v1`, `apiKeyEnv: TOKAMAK_API_KEY`, default model `tokamak/auto`), a `tokamak` search and fetch backend in `code-aio-web-search`, and the `@code-aio/code-aio-tokamak` media and voice plugin. The packages `@code-aio/code-aio-tokamak-account`, `@code-aio/code-aio-api-account-controller`, `@code-aio/code-aio-client-ui-settings-account`, and `@code-aio/code-aio-tokamak` no longer exist.

Now no cloud model ships. The base bundle registers only the `local` route, which serves the managed llama.cpp model. The default model is `provider: local`, `model: local` in the `agent-default-model` row, the `acp` row of `code-aio-acp-app`, the TypeScript SDK's `CodeAio`, the Python SDK's `CodeAioConfig`, and `subagent-code-aio-sdk`. The `sdk-minimal` bundle registers one `custom` route, an OpenAI-compatible endpoint read from `CODE_AIO_LLM_BASE_URL` and `CODE_AIO_LLM_API_KEY`. The base bundle's `web` row sets `searchProvider: [exa]` and `fetchProvider: [http]`. The Desktop welcome window offers **Download a local model** or **Set up later**.

Affected: users who signed in to Tokamak, profiles and SDK callers that select `provider: tokamak`, patches that name the `tokamak` web provider or the removed packages, and scripts that export `TOKAMAK_*` variables.

## Migration

1. Replace `provider: tokamak` and `tokamak/*` model ids. Either add your own provider in **Settings → Models** (OpenAI-compatible endpoint, Ollama, LM Studio, or another listed provider), or declare an `llm-pi-ai` route in your `cordis.patch.yml`, then select that provider and model. Omit both to use `local`/`local`.
2. Rename environment variables: `TOKAMAK_API_KEY` → `CODE_AIO_LLM_API_KEY`, `TOKAMAK_BASE_URL` → `CODE_AIO_LLM_BASE_URL`, `TOKAMAK_LISTING_KEY` → `CODE_AIO_LLM_LISTING_KEY`, `TOKAMAK_LISTING_URL` → `CODE_AIO_LLM_LISTING_URL`. Real-API tests also read an optional `CODE_AIO_LLM_MODEL`.
3. Remove `tokamak` from `searchProvider` and `fetchProvider` in the `web` row or the `web` settings namespace. Search defaults to Exa; set `EXA_API_KEY`, or select `tavily`, `searxng`, or `you`.
4. Delete patch rows that mount `tokamak-account`, `api-account-controller`, `ui-settings-account`, or `code-aio-tokamak`.
5. Confirm: open the model picker and check that your provider or the local model is listed, then run one turn.
