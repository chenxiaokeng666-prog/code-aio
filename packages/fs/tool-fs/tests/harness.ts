import { Context } from '@code-aio/cordis'
import WorkingDirectory from '@code-aio/code-aio-working-directory'
import type { Agent } from '@code-aio/code-aio-agent'
import AgentLoop from '@code-aio/code-aio-agent-loop'
import { mountAgentLoopTestDependencies } from '@code-aio/code-aio-agent-loop-testkit'
import LocalFileSystem from '@code-aio/code-aio-fs-local'
import * as FsPolicy from '@code-aio/code-aio-fs-observation-policy'
import * as ToolFs from '@code-aio/code-aio-tool-fs'
import * as LlmPiAi from '@code-aio/code-aio-llm-pi-ai'

/**
 * Build the real fs-tool stack for with-key e2e tests. Agents have no session
 * cwd, so `fsCwd` is their workspace; `persona` configures the deployment prompt.
 * This helper lives outside the e2e glob so imports do not register tests.
 */
export async function fsHarness(fsCwd: string, persona = ''): Promise<Context> {
  const ctx = new Context()
  await mountAgentLoopTestDependencies(ctx, { systemPrompt: { personaPrefix: persona } })
  await ctx.plugin(AgentLoop, { agents: [] })
  await ctx.plugin(LlmPiAi, { providers: { gateway: { api: 'openai-completions', baseURL: process.env.CODE_AIO_LLM_BASE_URL ?? 'https://gateway.example/v1', apiKeyEnv: 'CODE_AIO_LLM_API_KEY', models: [{ id: 'replay-1-preview' }] } } })
  await ctx.plugin(LocalFileSystem, { cwd: fsCwd })
  await ctx.plugin(WorkingDirectory, { defaultDirectory: fsCwd })
  await ctx.plugin(FsPolicy)
  await ctx.plugin(ToolFs)
  return ctx
}

export function waitForIdle(ctx: Context, agent: Agent): Promise<void> {
  return new Promise((resolve) => {
    const dispose = ctx.on('agent/status', ({ agent: subject, status }) => {
      if (subject === agent && status === 'idle') {
        dispose()
        resolve()
      }
    })
  })
}
