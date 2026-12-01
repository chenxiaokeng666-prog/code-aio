import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, expect, it } from 'vitest'
import { DESKTOP_HOST_PACKAGE, DESKTOP_HOST_RUNTIME_FILES } from '../src/core-package-set.ts'
import { DESKTOP_RUNTIME_FILE, readDesktopRuntime, runtimePath, verifyDesktopRuntime, writeDesktopRuntime, writeDesktopRuntimeAsync } from '../src/runtime-tree.ts'
import { runtimeFixture } from './runtime-fixture.ts'

const roots: string[] = []
function fixture(): string {
  const root = mkdtempSync(join(tmpdir(), 'desktop-runtime-'))
  roots.push(root)
  runtimeFixture(join(root, 'code-aio'))
  return root
}
afterEach(() => { for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true }) })

it('seals final file bytes identically with concurrent and synchronous inventory', async () => {
  const codeAio = join(fixture(), 'code-aio')
  const original = readDesktopRuntime(codeAio)
  const names = original.sharedPackages.map(entry => entry.name)
  writeFileSync(join(codeAio, 'extra.bin'), Buffer.from([0, 1, 255]))
  writeFileSync(join(codeAio, 'package.json'), '{"type":"module","private":true}\n')
  const expected = writeDesktopRuntime(codeAio, original.release, names)
  const expectedBytes = readFileSync(join(codeAio, DESKTOP_RUNTIME_FILE))
  expect(await writeDesktopRuntimeAsync(codeAio, original.release, names)).toEqual(expected)
  expect(readFileSync(join(codeAio, DESKTOP_RUNTIME_FILE))).toEqual(expectedBytes)
  expect(await verifyDesktopRuntime(codeAio, original.release.version)).toEqual(expected)
})

it.each(['manifest', 'link'])('leaves the descriptor unchanged when concurrent sealing rejects a %s', async (failure) => {
  const codeAio = join(fixture(), 'code-aio')
  const original = readDesktopRuntime(codeAio)
  const before = readFileSync(join(codeAio, DESKTOP_RUNTIME_FILE))
  if (failure === 'manifest') writeFileSync(join(codeAio, 'node_modules', DESKTOP_HOST_PACKAGE, 'package.json'), '{}')
  else symlinkSync(join(codeAio, 'node_modules'), join(codeAio, 'outside'), process.platform === 'win32' ? 'junction' : 'dir')
  await expect(writeDesktopRuntimeAsync(codeAio, original.release, original.sharedPackages.map(entry => entry.name))).rejects.toThrow()
  expect(readFileSync(join(codeAio, DESKTOP_RUNTIME_FILE))).toEqual(before)
})

it('verifies a runtime after relocation without depending on build paths', async () => {
  const root = fixture()
  const before = await verifyDesktopRuntime(join(root, 'code-aio'), '1.0.0')
  cpSync(join(root, 'code-aio'), join(root, 'moved'), { recursive: true })
  expect(await verifyDesktopRuntime(join(root, 'moved'), '1.0.0')).toEqual(before)
})
it.each(['changed', 'same-size', 'extra', 'missing'])('checks %s runtime bytes only during build verification', async (operation) => {
  const codeAio = join(fixture(), 'code-aio')
  const before = readDesktopRuntime(codeAio)
  if (operation === 'changed') writeFileSync(join(codeAio, 'package.json'), '{}')
  if (operation === 'same-size') writeFileSync(join(codeAio, 'package.json'), '{"type":"Module"}\n')
  if (operation === 'extra') writeFileSync(join(codeAio, 'extra'), '')
  if (operation === 'missing') rmSync(join(codeAio, 'package.json'))
  expect(readDesktopRuntime(codeAio)).toEqual(before)
  await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow(/integrity/u)
})
it('rejects filesystem links and incompatible targets', async () => {
  const codeAio = join(fixture(), 'code-aio')
  await expect(verifyDesktopRuntime(codeAio, '1.0.0', { platform: process.platform, arch: 'wrong' })).rejects.toThrow(/incompatible/u)
  symlinkSync(join(codeAio, 'node_modules'), join(codeAio, 'outside'), process.platform === 'win32' ? 'junction' : 'dir')
  expect(readDesktopRuntime(codeAio).release.version).toBe('1.0.0')
  await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow(/unsupported filesystem/u)
})
it('reads file inventory records unchanged during startup', () => {
  const codeAio = join(fixture(), 'code-aio')
  const path = join(codeAio, DESKTOP_RUNTIME_FILE)
  const descriptor = JSON.parse(readFileSync(path, 'utf8')) as { files: unknown[] }
  descriptor.files.unshift({ path: '../outside', bytes: -1.5, sha256: 'unchecked', executable: 'unchecked' })
  writeFileSync(path, JSON.stringify(descriptor))
  expect(readDesktopRuntime(codeAio).files).toEqual(descriptor.files)
})
it.each(['missing', 'directory'])('checks a %s Host entry only during build verification', async (operation) => {
  const codeAio = join(fixture(), 'code-aio')
  const path = join(codeAio, 'node_modules', DESKTOP_HOST_PACKAGE, DESKTOP_HOST_RUNTIME_FILES[0])
  rmSync(path)
  if (operation === 'directory') mkdirSync(path)
  expect(readDesktopRuntime(codeAio).release.version).toBe('1.0.0')
  await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow(/integrity/u)
})
it('checks the bundled version only during build verification', async () => {
  const codeAio = join(fixture(), 'code-aio')
  expect(readDesktopRuntime(codeAio).release.version).toBe('1.0.0')
  await expect(verifyDesktopRuntime(codeAio, '2.0.0')).rejects.toThrow(/bundled 1\.0\.0 is not the expected 2\.0\.0/u)
})
it.each([
  { schemaVersion: 2 },
  { platform: 'other' },
  { arch: 'other' },
  { release: { schemaVersion: 2 } },
  { release: { hostProtocolVersion: 999 } },
  { release: { nodeVersion: 'invalid' } },
  { release: { pnpmVersion: 'invalid' } },
])('checks release compatibility only during build verification: %j', async (patch) => {
  const codeAio = join(fixture(), 'code-aio')
  const path = join(codeAio, DESKTOP_RUNTIME_FILE)
  const original = readDesktopRuntime(codeAio)
  const descriptor = { ...original, ...patch, release: { ...original.release, ...patch.release } }
  writeFileSync(path, JSON.stringify(descriptor))
  expect(readDesktopRuntime(codeAio)).toEqual(descriptor)
  await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow(/invalid|incompatible/u)
})
it.each(['missing', 'invalid-json', 'mismatched'])('checks %s shared manifests only during build verification', async (operation) => {
  const codeAio = join(fixture(), 'code-aio')
  const before = readDesktopRuntime(codeAio)
  const path = join(codeAio, 'node_modules', DESKTOP_HOST_PACKAGE, 'package.json')
  if (operation === 'missing') rmSync(path)
  else writeFileSync(path, operation === 'invalid-json' ? '{' : '{}')
  expect(readDesktopRuntime(codeAio)).toEqual(before)
  await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow()
})
it('rejects a descriptor that maps a shared package outside node_modules', async () => {
  const codeAio = join(fixture(), 'code-aio')
  const path = join(codeAio, DESKTOP_RUNTIME_FILE)
  const descriptor = JSON.parse(readFileSync(path, 'utf8')) as { sharedPackages: { path: string }[] }
  descriptor.sharedPackages[0]!.path = '../outside'
  writeFileSync(path, JSON.stringify(descriptor))
  await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow(/shared package record/u)
})
it('verifies recorded executable permissions only on Unix', async () => {
  const codeAio = join(fixture(), 'code-aio')
  const path = join(codeAio, DESKTOP_RUNTIME_FILE)
  const descriptor = JSON.parse(readFileSync(path, 'utf8')) as { files: { executable: boolean }[] }
  descriptor.files[0]!.executable = !descriptor.files[0]!.executable
  writeFileSync(path, JSON.stringify(descriptor))
  if (process.platform === 'win32') await expect(verifyDesktopRuntime(codeAio, '1.0.0')).resolves.toMatchObject(descriptor)
  else await expect(verifyDesktopRuntime(codeAio, '1.0.0')).rejects.toThrow(/integrity/u)
})
it.each(['../outside', '/absolute', 'C:/absolute', 'a\\b', 'a//b', './a'])('rejects nonportable path %s', (path) => {
  expect(() => runtimePath('/runtime', path)).toThrow(/invalid relative path/u)
})
