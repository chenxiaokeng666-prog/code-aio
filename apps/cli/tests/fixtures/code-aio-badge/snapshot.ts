import { executeToolFixture } from '@code-aio/code-aio-tool-testkit'
import { fileURLToPath } from 'node:url'
import { agentEvents, type Agent } from '@code-aio/code-aio-agent'
import { ToolCallId } from '@code-aio/code-aio-llm'
import { boot, loadOverlayPatches } from '@code-aio/code-aio-app-boot'
import { SessionId } from '@code-aio/code-aio-session'
import type {} from '@code-aio/code-aio-skill'
import type {} from '@code-aio/code-aio-tools'
import { unsupportedModel, unsupportedInbox } from '@code-aio/code-aio-agent-loop-testkit'

const overlayPath = process.argv[2]
if (overlayPath === undefined) throw new Error('code-aio-badge snapshot requires an overlay path')
const rootConfigPath = fileURLToPath(new URL('../../../../../packages/bundle/base/tests/fixtures/root.cordis.yml', import.meta.url))
const basePatchPath = fileURLToPath(new URL('../../../../../packages/bundle/base/cordis.patch.yml', import.meta.url))
// The fixture owns the optional provider; the base bundle has no dependency on it.
const overlays = loadOverlayPatches('code-aio-badge-snapshot', overlayPath).map(patch => patch.insert === undefined ? patch : {
  ...patch,
  insert: patch.insert.map(row => row.name === '@code-aio/code-aio-skill-badge'
    ? { ...row, name: import.meta.resolve('@code-aio/code-aio-skill-badge') }
    : row),
})
const ctx = await boot('code-aio-badge-snapshot', rootConfigPath, [
  ...loadOverlayPatches('code-aio-badge-snapshot', basePatchPath),
  ...overlays,
])

try {
  const agentId = SessionId('code-aio-badge-snapshot')
  const session = ctx.sessions.create(agentId, { meta: { cwd: process.cwd() } })
  const agent: Agent = {
    ctx,
    id: agentId,
    options: {},
    session,
    model: unsupportedModel(),
    inbox: unsupportedInbox(),
    status: 'idle',
    send: () => {},
    followup: () => {},
    steer: () => {},
    inject: () => { throw new Error('code-aio-badge snapshot must receive the catalog at the step boundary') },
    cancel: () => {},
    runMaintenance: job => job(new AbortController().signal),
    whenIdle: () => Promise.resolve(),
  }
  const decision = await agentEvents(ctx, agent).waterfall(
    'agent/pre-step',
    { modelSelection: { provider: 'mock', model: 'mock' }, messages: [], turn: 1, step: 1, signal: new AbortController().signal },
    () => Promise.resolve({ kind: 'enter' as const, messages: [] }),
  )
  const catalog = decision.kind === 'enter'
    ? decision.messages.find(message => message.role === 'user'
      && message.source.kind === 'skill-catalog')?.content
    : undefined
  const summary = (await ctx.skills.list()).find(skill => skill.name === 'code-aio-badge')
  const result = await executeToolFixture(ctx, {
    callId: ToolCallId('code-aio-badge-snapshot'),
    name: 'skill',
    arguments: { name: 'code-aio-badge' },
    signal: new AbortController().signal,
  })
  process.stdout.write(`${JSON.stringify({ catalog: catalog ?? null, summary: summary ?? null, result })}\n`)
} finally {
  await ctx.fiber.dispose()
}
