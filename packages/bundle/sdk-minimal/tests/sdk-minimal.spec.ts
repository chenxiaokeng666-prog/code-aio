/** The standalone SDK-minimal bundle's complete declared Cordis tree. */

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as yaml from 'js-yaml'
import { describe, expect, it } from 'vitest'
import { entryListSchema } from '@code-aio/cordis-plugin-include'

function packageName(specifier: string): string {
  return specifier.startsWith('@') ? specifier.split('/').slice(0, 2).join('/') : specifier.split('/')[0]!
}

describe('code-aio-sdk-minimal bundle', () => {
  it('declares one standalone allowlisted tree with every row dependency', () => {
    const root = fileURLToPath(new URL('..', import.meta.url))
    const manifest = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as {
      dependencies?: Record<string, string>
      codeAio?: { bundle?: { patch?: string } }
    }
    expect(manifest.codeAio?.bundle?.patch).toBe('./cordis.patch.yml')
    const patches = yaml.load(
      readFileSync(resolve(root, manifest.codeAio!.bundle!.patch!), 'utf8'),
      { schema: entryListSchema },
    ) as Array<{ insert?: Array<{ id?: string; inject?: string[]; name?: string; config?: Record<string, unknown>; disabled?: unknown }> }>
    expect(patches).toHaveLength(1)
    const rows = patches[0]?.insert ?? []
    expect(rows.map(row => [row.id, row.name])).toEqual([
      ['sdk-app-startup', '@code-aio/code-aio-sdk-app'],
      ['sdk-jsonrpc-server', '@code-aio/code-aio-sdk-jsonrpc-server'],
      ['llm-pi-ai', '@code-aio/code-aio-llm-pi-ai'],
      ['sandbox', '@code-aio/code-aio-sandbox-local'],
      ['filesystem', '@code-aio/code-aio-fs-local'],
      ['attachment-local', '@code-aio/code-aio-attachment-local'],
      ['tool-fs', '@code-aio/code-aio-tool-fs'],
      ['working-directory', '@code-aio/code-aio-working-directory'],
      ['tool-working-directory', '@code-aio/code-aio-tool-working-directory'],
      ['session-projection', '@code-aio/code-aio-session-projection'],
      ['token-meter', '@code-aio/code-aio-token-meter'],
      ['compaction-basic', '@code-aio/code-aio-compaction-basic'],
      ['image-offload', '@code-aio/code-aio-compaction-image-offload'],
      ['sandbox-policy', '@code-aio/code-aio-sandbox-policy'],
      ['subprocess', '@code-aio/code-aio-subprocess-local'],
      ['pty', '@code-aio/code-aio-terminal'],
      ['terminal-bash', '@code-aio/code-aio-terminal-bash'],
      ['terminal-pwsh', '@code-aio/code-aio-terminal-bash'],
      ['timer', '@code-aio/cordis-plugin-timer'],
      ['llm', '@code-aio/code-aio-llm'],
      ['session', '@code-aio/code-aio-session'],
      ['session-title', '@code-aio/code-aio-session-title'],
      ['system-prompt', '@code-aio/code-aio-system-prompt'],
      ['tools', '@code-aio/code-aio-tools'],
      ['tool-executor-native', '@code-aio/code-aio-tool-executor-native'],
      ['mcp-resources', '@code-aio/code-aio-mcp-resources'],
      ['agent', '@code-aio/code-aio-agent'],
      ['llm-retry', '@code-aio/code-aio-llm-retry'],
      ['jobs', '@code-aio/code-aio-jobs-local'],
      ['agent-loop', '@code-aio/code-aio-agent-loop'],
      ['persistent-bash', '@code-aio/code-aio-tool-bash-persistent'],
      ['persistent-pwsh', '@code-aio/code-aio-tool-pwsh-persistent'],
      ['sessions', '@code-aio/code-aio-session-persistence-jsonl'],
      ['session-checkpoint-policy', '@code-aio/code-aio-session-checkpoint-policy'],
    ])
    expect(rows.find(row => row.id === 'sdk-app-startup')?.config).toEqual({ profile: 'sdk-minimal' })
    expect(rows.find(row => row.id === 'sdk-jsonrpc-server')).toMatchObject({
      inject: ['sdkAppStartup', 'loader'],
      config: { maxTokensAsSuccess: false },
    })
    const providers = rows.find(row => row.id === 'llm-pi-ai')?.config?.providers as Record<string, Record<string, unknown>>
    expect(Object.keys(providers)).toEqual(['tokamak'])
    expect(providers.tokamak).toMatchObject({
      api: 'openai-completions',
      apiKeyEnv: 'TOKAMAK_API_KEY',
      defaultContextWindow: { __jsExpr: 'Number(process.env.CODE_AIO_CONTEXT_WINDOW ?? 200000)' },
      streamIdleTimeoutMs: 172800000,
    })
    expect(providers.tokamak?.modelListing).toEqual({ refreshIntervalMs: 600000, timeoutMs: 15000, preferredDefaults: ['tokamak/auto'], exclude: ['openai/gpt-image-*'] })
    expect(providers.tokamak?.models).toBeUndefined()
    expect(rows.find(row => row.id === 'system-prompt')?.config).toEqual({
      includeHarnessIdentity: false,
      includeRuntimeContext: false,
      personaPrefix: { __jsExpr: "process.env.CODE_AIO_SYSTEM_PROMPT ?? 'You are a helpful software engineer assistant.'" },
    })
    expect(rows.find(row => row.id === 'agent-loop')?.config).toEqual({ agents: [] })
    expect(rows.find(row => row.id === 'tool-fs')?.config).toEqual({ read: false, readImage: true, write: false, edit: false })
    expect(rows.find(row => row.id === 'compaction-basic')?.config).toBeUndefined()
    expect(rows.find(row => row.id === 'terminal-bash')).toMatchObject({
      disabled: { __jsExpr: "process.platform === 'win32'" },
    })
    expect(rows.find(row => row.id === 'terminal-pwsh')).toMatchObject({
      disabled: { __jsExpr: "process.platform !== 'win32'" },
      config: { shellDialect: 'pwsh', timeoutMs: 300000 },
    })
    expect(Object.keys(manifest.dependencies ?? {}).sort()).toEqual(
      [...new Set(rows.map(row => row.name).filter((name): name is string => name !== undefined).map(packageName))].sort(),
    )
  })
})
