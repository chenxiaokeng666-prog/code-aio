import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { expect, it } from 'vitest'
import type {} from '@code-aio/code-aio-skill'
import { SessionId } from '@code-aio/code-aio-session'
import type {} from '@code-aio/code-aio-agent-preset-registry'
import { launchWebScaffold, type WebScaffold } from './scaffold.ts'

async function writeSkill(root: string, name: string): Promise<void> {
  const bundle = join(root, name)
  await mkdir(bundle, { recursive: true })
  await writeFile(join(bundle, 'SKILL.md'), `---
name: ${name}
description: Must not enter the Web replay scaffold
---

Ambient host state.
`)
}

it('isolates replay skill discovery from every ambient host root', async () => {
  const ambient = await mkdtemp(join(tmpdir(), 'code-aio-web-ambient-skills-'))
  const codeAioHome = join(ambient, 'code-aio-home')
  const agentsHome = join(ambient, 'agents-home')
  const bundled = join(ambient, 'bundled')
  await Promise.all([
    writeSkill(join(codeAioHome, 'skills'), 'ambient-code-aio'),
    writeSkill(join(agentsHome, 'skills'), 'ambient-agents'),
    writeSkill(bundled, 'ambient-bundled'),
  ])

  const originalCodeAioHome = process.env.CODE_AIO_HOME
  const originalAgentsHome = process.env.CODE_AIO_AGENTS_HOME
  const originalBundled = process.env.CODE_AIO_BUNDLED_SKILL_DIR
  process.env.CODE_AIO_HOME = codeAioHome
  process.env.CODE_AIO_AGENTS_HOME = agentsHome
  process.env.CODE_AIO_BUNDLED_SKILL_DIR = bundled
  let scaffold: WebScaffold | undefined
  try {
    scaffold = await launchWebScaffold()
    const ctx = scaffold.ctx
    // Local skill discovery belongs to the agent's preset LAYER of the host
    // registry, so the roots under test are only reachable through a composed
    // agent's view — the same scope the `skills/list` Remote resolves for a
    // browser request about a session.
    const handle = await ctx.agents.create({
      sessionId: SessionId('hermetic-skills'),
      setup: agentCtx => ctx.agentPresets.mount(agentCtx).then(() => undefined),
    })
    try {
      const skills = ctx.get('skills')
      if (skills === undefined) throw new Error('the composition mounts no skill registry')
      const names = (await skills.list({ cwd: scaffold.workspaceCwd, scope: handle.agent })).map(skill => skill.name)
      expect(names).not.toContain('ambient-code-aio')
      expect(names).not.toContain('ambient-agents')
      expect(names).not.toContain('ambient-bundled')
    } finally {
      await handle.dispose()
    }
  } finally {
    try {
      await scaffold?.close()
    } finally {
      if (originalCodeAioHome === undefined) delete process.env.CODE_AIO_HOME
      else process.env.CODE_AIO_HOME = originalCodeAioHome
      if (originalAgentsHome === undefined) delete process.env.CODE_AIO_AGENTS_HOME
      else process.env.CODE_AIO_AGENTS_HOME = originalAgentsHome
      if (originalBundled === undefined) delete process.env.CODE_AIO_BUNDLED_SKILL_DIR
      else process.env.CODE_AIO_BUNDLED_SKILL_DIR = originalBundled
      await rm(ambient, { recursive: true, force: true })
    }
  }
})
