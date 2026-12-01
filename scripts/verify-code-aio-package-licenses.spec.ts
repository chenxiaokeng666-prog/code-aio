import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, describe, expect, it } from 'vitest'
import { inspectCodeAioPackageLicenses } from './verify-code-aio-package-licenses.ts'

const roots: string[] = []

afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true })
})

function writeManifest(root: string, file: string, manifest: Record<string, unknown>): void {
  const path = join(root, file)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, `${JSON.stringify(manifest, null, 2)}\n`)
}

function createWorkspace(): string {
  const root = mkdtempSync(join(tmpdir(), 'code-aio-package-licenses-'))
  roots.push(root)
  writeManifest(root, 'package.json', {
    name: '@code-aio/code-aio-root',
    license: 'MIT',
    workspaces: ['apps/*', 'packages/*/*', 'vendor/*'],
  })
  return root
}

describe('Code AIO package license gate', () => {
  it('checks root, unhyphenated CLI, and code-aio-prefixed package names while ignoring other families', () => {
    const root = createWorkspace()
    writeManifest(root, 'apps/cli/package.json', { name: '@code-aio/code-aio', license: 'MIT' })
    writeManifest(root, 'packages/core/agent/package.json', {
      name: '@code-aio/code-aio-agent',
      license: 'BSD-3-Clause',
    })
    writeManifest(root, 'vendor/cordis/package.json', {
      name: '@code-aio/cordis',
      license: 'BSD-3-Clause',
    })

    expect(inspectCodeAioPackageLicenses(root)).toEqual({
      packageCount: 3,
      failures: [
        'packages/core/agent/package.json: @code-aio/code-aio-agent must declare "license": "MIT"; found "BSD-3-Clause".',
      ],
    })
  })

  it('requires a listed exception to declare exactly its listed license', () => {
    const root = createWorkspace()
    writeManifest(root, 'packages/web/ported/package.json', { name: '@code-aio/code-aio-ported', license: 'Apache-2.0' })
    writeManifest(root, 'packages/web/other/package.json', { name: '@code-aio/code-aio-other', license: 'MIT' })
    expect(inspectCodeAioPackageLicenses(root, { '@code-aio/code-aio-ported': 'Apache-2.0' }).failures).toEqual([])
    expect(inspectCodeAioPackageLicenses(root, { '@code-aio/code-aio-ported': 'Apache-2.0', '@code-aio/code-aio-other': 'Apache-2.0' }).failures).toEqual([
      'packages/web/other/package.json: @code-aio/code-aio-other must declare "license": "Apache-2.0"; found "MIT".',
    ])
  })

  it('rejects a missing license declaration', () => {
    const root = createWorkspace()
    writeManifest(root, 'packages/core/agent/package.json', { name: '@code-aio/code-aio-agent' })

    expect(inspectCodeAioPackageLicenses(root).failures).toEqual([
      'packages/core/agent/package.json: @code-aio/code-aio-agent must declare "license": "MIT"; found undefined.',
    ])
  })
})
