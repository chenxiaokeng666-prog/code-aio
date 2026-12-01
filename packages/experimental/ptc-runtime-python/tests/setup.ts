import { Context } from '@code-aio/cordis'
import Sandbox from '@code-aio/code-aio-sandbox-local'
import SandboxPolicy from '@code-aio/code-aio-sandbox-policy'
import SessionProjections from '@code-aio/code-aio-session-projection'
import { onTestFinished } from 'vitest'
import type { SandboxMode } from '@code-aio/code-aio-sandbox'

/** Mount the Python runtime's policy and confinement providers with owned teardown. */
export async function createRuntimeContext(policy: { mode?: SandboxMode; workspaceRoot?: string } = {}): Promise<Context> {
  const ctx = new Context()
  onTestFinished(async () => { await ctx.fiber.dispose() })
  await ctx.plugin(Sandbox, {})
  await ctx.plugin(SessionProjections)
  await ctx.plugin(SandboxPolicy, { mode: 'danger-full-access', ...policy })
  return ctx
}
