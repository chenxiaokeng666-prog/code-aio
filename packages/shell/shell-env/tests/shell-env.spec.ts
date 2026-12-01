/**
 * Registry tests for `@code-aio/code-aio-shell-env`: built-in facts, contributor
 * ownership and validation, collection ordering, effect-scoped disposal, and
 * the explicit disposer contract.
 */

import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { Context } from '@code-aio/cordis'
import { ToolCallId } from '@code-aio/code-aio-llm'
import type { Agent } from '@code-aio/code-aio-agent'
import { SESSION_FORMAT_VERSION } from '@code-aio/code-aio-session'
import type { ToolExecution } from '@code-aio/code-aio-tools'
import { ShellEnvRegistry } from '@code-aio/code-aio-shell-env'
import * as BashEnvPlugin from '@code-aio/code-aio-shell-env'

const testToolSignal = new AbortController().signal

afterEach(() => vi.unstubAllEnvs())

function execution(sessionId?: string): ToolExecution {
  return {
    signal: testToolSignal,
    token: Symbol('bash-env-test') as ToolExecution['token'],
    callId: ToolCallId('bash-env-call'),
    rootCallId: ToolCallId('bash-env-call'),
    name: 'bash',
    arguments: { command: 'true' },
    ...(sessionId === undefined
      ? {}
      : {
        agent: {
          session: {
            header: { version: SESSION_FORMAT_VERSION, id: sessionId, createdAt: 0, isSeeded: false },
          },
        } as unknown as Agent,
      }),
  }
}

describe('ShellEnvRegistry', () => {
  it('collects unconditional shell facts and the current agent session id', () => {
    const ctx = new Context()
    const registry = new ShellEnvRegistry(ctx, { codeAioHome: './test-code-aio-home' })

    expect(registry.collect(execution())).toEqual({
      CODE_AIO_HOME: resolve('./test-code-aio-home'),
      CODE_AIO_SHELL: '1',
    })
    expect(registry.collect(execution('session-a'))).toEqual({
      CODE_AIO_HOME: resolve('./test-code-aio-home'),
      CODE_AIO_SESSION_ID: 'session-a',
      CODE_AIO_SHELL: '1',
    })
  })

  it('collects the launcher-provided profile name and directory when a profile context exists', () => {
    const ctx = new Context()
    ctx.provide('profileContext', {
      name: 'web', dir: '/profiles/web', patchPath: '/profiles/web/cordis.patch.yml', installAnchor: '/code-aio/package.json',
      cwd: '/work', home: '/home', startedBundles: [], overlays: [], telemetryDisabledEnv: undefined,
    })
    const registry = new ShellEnvRegistry(ctx, { codeAioHome: './test-code-aio-home' })
    expect(registry.collect(execution())).toMatchObject({ CODE_AIO_PROFILE: 'web', CODE_AIO_PROFILE_DIR: '/profiles/web' })
    expect(() => registry.register({
      name: 'profile-claimer',
      variables: { CODE_AIO_PROFILE: { description: 'Reserved key.' } },
      resolve: () => ({}),
    })).toThrow(/reserved key "CODE_AIO_PROFILE"/)
  })

  it('resolves CODE_AIO_HOME from the ambient override or the user-home default', () => {
    vi.stubEnv('CODE_AIO_HOME', './ambient-code-aio-home')
    const fromEnvironment = new ShellEnvRegistry(new Context())
    expect(fromEnvironment.collect(execution()).CODE_AIO_HOME).toBe(resolve('./ambient-code-aio-home'))

    vi.stubEnv('CODE_AIO_HOME', undefined)
    const fromDefault = new ShellEnvRegistry(new Context())
    expect(fromDefault.collect(execution()).CODE_AIO_HOME).toBe(join(homedir(), '.config', 'code-aio-alpha'))
  })

  it('collects declared contributor variables and omits unavailable values', () => {
    const ctx = new Context()
    const registry = new ShellEnvRegistry(ctx, { codeAioHome: './test-code-aio-home' })
    registry.register({
      name: 'optional-session-fact',
      variables: {
        CODE_AIO_SESSION_OPTIONAL: { description: 'Optional session-scoped test fact.' },
      },
      resolve: exec => exec.agent === undefined ? {} : { CODE_AIO_SESSION_OPTIONAL: exec.agent.session.header.id },
    })
    registry.register({
      name: 'always-available-fact',
      variables: {
        CODE_AIO_ALWAYS_AVAILABLE: { description: 'Always-available test fact.' },
      },
      resolve: () => ({ CODE_AIO_ALWAYS_AVAILABLE: 'yes' }),
    })

    expect(registry.collect(execution())).not.toHaveProperty('CODE_AIO_SESSION_OPTIONAL')
    expect(registry.collect(execution()).CODE_AIO_ALWAYS_AVAILABLE).toBe('yes')
    expect(registry.collect(execution('session-b')).CODE_AIO_SESSION_OPTIONAL).toBe('session-b')
    expect(registry.list()).toEqual([
      {
        contributor: 'always-available-fact',
        description: 'Always-available test fact.',
        key: 'CODE_AIO_ALWAYS_AVAILABLE',
      },
      {
        contributor: 'optional-session-fact',
        description: 'Optional session-scoped test fact.',
        key: 'CODE_AIO_SESSION_OPTIONAL',
      },
    ])
  })

  it('rejects duplicate variable ownership at registration time', () => {
    const ctx = new Context()
    const registry = new ShellEnvRegistry(ctx, { codeAioHome: './test-code-aio-home' })
    registry.register({
      name: 'first',
      variables: { CODE_AIO_SHARED: { description: 'First owner.' } },
      resolve: () => ({ CODE_AIO_SHARED: 'first' }),
    })

    expect(() => registry.register({
      name: 'second',
      variables: { CODE_AIO_SHARED: { description: 'Second owner.' } },
      resolve: () => ({ CODE_AIO_SHARED: 'second' }),
    })).toThrow(/CODE_AIO_SHARED.*first.*second|CODE_AIO_SHARED.*second.*first/)
  })

  it('rejects duplicate contributor names and malformed declarations', () => {
    const registry = new ShellEnvRegistry(new Context(), { codeAioHome: './test-code-aio-home' })
    registry.register({
      name: 'declared',
      variables: { CODE_AIO_DECLARED: { description: 'Declared fact.' } },
      resolve: () => ({}),
    })

    expect(() => registry.register({
      name: 'declared',
      variables: { CODE_AIO_ANOTHER: { description: 'Another fact.' } },
      resolve: () => ({}),
    })).toThrow(/already registered/)
    expect(() => registry.register({
      name: ' ',
      variables: { CODE_AIO_BLANK_NAME: { description: 'Blank owner.' } },
      resolve: () => ({}),
    })).toThrow(/name must be non-empty/)
    expect(() => registry.register({
      name: 'invalid-key',
      variables: { code_aio_invalid: { description: 'Invalid key.' } } as unknown as Record<'CODE_AIO_INVALID', { description: string }>,
      resolve: () => ({}),
    })).toThrow(/invalid key/)
    expect(() => registry.register({
      name: 'reserved-key',
      variables: { CODE_AIO_HOME: { description: 'Reserved key.' } },
      resolve: () => ({}),
    })).toThrow(/reserved key/)
    expect(() => registry.register({
      name: 'blank-description',
      variables: { CODE_AIO_BLANK_DESCRIPTION: { description: ' ' } },
      resolve: () => ({}),
    })).toThrow(/must describe/)
  })

  it('rejects undeclared variables returned by a contributor', () => {
    const ctx = new Context()
    const registry = new ShellEnvRegistry(ctx, { codeAioHome: './test-code-aio-home' })
    registry.register({
      name: 'drifted-provider',
      variables: { CODE_AIO_DECLARED: { description: 'Declared fact.' } },
      resolve: () => ({ CODE_AIO_UNDECLARED: 'bad' }),
    })

    expect(() => registry.collect(execution())).toThrow(/drifted-provider.*CODE_AIO_UNDECLARED/)
  })

  it('rejects non-string values returned by a contributor', () => {
    const registry = new ShellEnvRegistry(new Context(), { codeAioHome: './test-code-aio-home' })
    registry.register({
      name: 'wrong-value-type',
      variables: { CODE_AIO_STRING: { description: 'String fact.' } },
      resolve: () => ({ CODE_AIO_STRING: 42 }) as unknown as Record<'CODE_AIO_STRING', string>,
    })

    expect(() => registry.collect(execution())).toThrow(/wrong-value-type.*non-string.*CODE_AIO_STRING/)
  })

  it('removes an effect-scoped contributor when its plugin is disposed', async () => {
    const ctx = new Context()
    const registry = new ShellEnvRegistry(ctx, { codeAioHome: './test-code-aio-home' })
    const fiber = await ctx.plugin({
      inject: ['shellEnv'],
      apply(inner: Context) {
        inner.shellEnv.register({
          name: 'temporary',
          variables: { CODE_AIO_TEMPORARY: { description: 'Temporary fact.' } },
          resolve: () => ({ CODE_AIO_TEMPORARY: 'present' }),
        })
      },
    })

    expect(registry.collect(execution()).CODE_AIO_TEMPORARY).toBe('present')
    await fiber.dispose()
    expect(registry.collect(execution())).not.toHaveProperty('CODE_AIO_TEMPORARY')
  })

  it('returns an explicit contributor disposer', () => {
    const registry = new ShellEnvRegistry(new Context(), { codeAioHome: './test-code-aio-home' })
    const dispose = registry.register({
      name: 'explicit-disposal',
      variables: { CODE_AIO_EXPLICIT_DISPOSAL: { description: 'Explicitly disposed fact.' } },
      resolve: () => ({ CODE_AIO_EXPLICIT_DISPOSAL: 'present' }),
    })

    expect(registry.collect(execution()).CODE_AIO_EXPLICIT_DISPOSAL).toBe('present')
    dispose()
    expect(registry.collect(execution())).not.toHaveProperty('CODE_AIO_EXPLICIT_DISPOSAL')
  })

  it('the plugin registers the service with no contributors on load', async () => {
    const ctx = new Context()
    await ctx.plugin(BashEnvPlugin)
    expect(ctx.shellEnv).toBeInstanceOf(ShellEnvRegistry)
    expect(ctx.shellEnv.list()).toEqual([])
  })
})
