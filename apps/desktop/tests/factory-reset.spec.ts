import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { expect, it, onTestFinished } from 'vitest'
import { parseFactoryResetRequest, performFactoryReset } from '../src/factory-reset.ts'

/** A populated installation: Code AIO home, desktop profile, userData, and a workspace folder beside them. */
function installation() {
  const root = mkdtempSync(join(tmpdir(), 'desktop-factory-reset-'))
  onTestFinished(() => { rmSync(root, { recursive: true, force: true }) })
  const codeAioHome = join(root, 'home')
  const profile = join(codeAioHome, 'profiles', 'desktop')
  const userData = join(root, 'user-data')
  const desktopLogs = join(root, 'desktop-logs')
  const files = {
    chat: join(codeAioHome, 'sessions', 'workspace', 'session.jsonl'),
    attachment: join(codeAioHome, 'attachments', 'v1', 'image.png'),
    slot: join(codeAioHome, 'llama-cpp', 'slots', 'thread.kv'),
    model: join(codeAioHome, 'llama-cpp', 'models', 'model.gguf'),
    patch: join(profile, 'cordis.patch.yml'),
    profileRoot: join(profile, 'cordis.yml'),
    manifest: join(profile, 'package.json'),
    plugin: join(profile, 'node_modules', 'plugin', 'index.js'),
    credentials: join(codeAioHome, '.credentials.yaml'),
    pairedDevices: join(codeAioHome, 'hosts', 'devices.json'),
    connections: join(codeAioHome, 'hosts', 'connections.json'),
    skill: join(codeAioHome, 'skills', 'mine', 'SKILL.md'),
    log: join(codeAioHome, 'logs', 'code-aio.log'),
    desktopLog: join(desktopLogs, 'crash.log'),
    zoom: join(userData, 'desktop', 'zoom-level'),
    keybindings: join(userData, 'keybindings.json'),
    agents: join(codeAioHome, 'AGENTS.md'),
    workspace: join(root, 'workspace', 'notes.md'),
  }
  for (const file of Object.values(files)) {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, 'x')
  }
  return { roots: { codeAioHome, profile, userData, desktopLogs }, files }
}

it('removes only the chosen data and never the workspace or the profile root', async () => {
  const { roots, files } = installation()
  await performFactoryReset(parseFactoryResetRequest(['settings', 'chats']), roots, async () => {})
  const left = Object.entries(files).filter(([, path]) => existsSync(path)).map(([name]) => name)
  expect(left.sort()).toEqual([
    'agents', 'connections', 'credentials', 'desktopLog', 'log', 'manifest', 'model', 'pairedDevices', 'plugin', 'profileRoot', 'skill', 'workspace',
  ])
})

it('resets everything on the list while the workspace and the profile root stay', async () => {
  const { roots, files } = installation()
  await performFactoryReset(parseFactoryResetRequest(['logs', 'skills', 'credentials', 'plugins', 'settings', 'chats']), roots, async () => {})
  const left = Object.entries(files).filter(([, path]) => existsSync(path)).map(([name]) => name)
  expect(left.sort()).toEqual(['agents', 'connections', 'model', 'profileRoot', 'workspace'])
})

it('rejects an empty or unknown selection before anything is removed', () => {
  expect(() => parseFactoryResetRequest([])).toThrow()
  expect(() => parseFactoryResetRequest(['chats', 'workspace'])).toThrow()
  expect(() => parseFactoryResetRequest('chats')).toThrow()
  expect(parseFactoryResetRequest(['logs', 'chats', 'logs'])).toEqual(['chats', 'logs'])
})
