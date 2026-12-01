/**
 * Enforce the MIT license declaration for repository-owned Code AIO npm packages, except the listed
 * packages that keep the license of the source they port.
 * @module scripts/verify-code-aio-package-licenses
 */

import { globSync, readFileSync } from 'node:fs'
import { resolve, sep } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const CODE_AIO_PACKAGE_NAME = /^@code-aio\/code-aio(?:-|$)/

/** The exact license each listed package declares instead of MIT, with its LICENSE file. */
export const LICENSE_EXCEPTIONS: Readonly<Record<string, string>> = {
  // Ports the Code AIO app's Apache-2.0 tauri-plugin-websearch; packages/web/web-search/LICENSE.
  '@code-aio/code-aio-web-search': 'Apache-2.0',
}

/** Result of checking every Code AIO package reachable through the root workspace list. */
export interface CodeAioPackageLicenseReport {
  /** Number of Code AIO package manifests checked. */
  packageCount: number
  /** Repository-relative diagnostics for declarations other than the expected license. */
  failures: string[]
}

function readManifest(root: string, file: string): Record<string, unknown> {
  const parsed: unknown = JSON.parse(readFileSync(resolve(root, file), 'utf8'))
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error(`verify-code-aio-package-licenses: ${file} must contain a JSON object.`)
  }
  return parsed as Record<string, unknown>
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((entry: unknown) => typeof entry === 'string')
}

function workspaceManifestPaths(root: string): string[] {
  const rootManifest = readManifest(root, 'package.json')
  const workspaces = rootManifest.workspaces
  if (!isStringArray(workspaces)) {
    throw new Error('verify-code-aio-package-licenses: package.json workspaces must be a string array.')
  }

  const files = new Set(['package.json'])
  for (const pattern of workspaces) {
    for (const file of globSync(`${pattern}/package.json`, { cwd: root })) {
      files.add(file)
    }
  }
  return [...files].sort()
}

function printable(value: unknown): string {
  return value === undefined ? 'undefined' : JSON.stringify(value)
}

/**
 * Check every Code AIO npm package declared by the repository workspace.
 * @param root - absolute repository root containing the workspace package.json.
 * @param exceptions - package names mapped to the license they declare instead of MIT.
 * @returns the checked package count and every declaration other than the expected license.
 */
export function inspectCodeAioPackageLicenses(
  root: string,
  exceptions: Readonly<Record<string, string>> = LICENSE_EXCEPTIONS,
): CodeAioPackageLicenseReport {
  let packageCount = 0
  const failures: string[] = []

  for (const file of workspaceManifestPaths(root)) {
    const manifest = readManifest(root, file)
    const name = manifest.name
    if (typeof name !== 'string' || !CODE_AIO_PACKAGE_NAME.test(name)) continue

    packageCount++
    const expected = exceptions[name] ?? 'MIT'
    if (manifest.license !== expected) {
      const normalizedFile = file.split(sep).join('/')
      failures.push(
        `${normalizedFile}: ${name} must declare "license": "${expected}"; found ${printable(manifest.license)}.`,
      )
    }
  }

  return { packageCount, failures }
}

if (process.argv[1] && import.meta.filename === resolve(process.argv[1])) {
  const report = inspectCodeAioPackageLicenses(ROOT)
  if (report.failures.length > 0) {
    process.stderr.write('verify-code-aio-package-licenses: unexpected Code AIO package license declarations found:\n')
    for (const failure of report.failures) process.stderr.write(`  ${failure}\n`)
    process.exitCode = 1
  } else {
    process.stdout.write(
      `verify-code-aio-package-licenses: ${String(report.packageCount)} Code AIO package(s) checked; all declare MIT or their listed exception.\n`,
    )
  }
}
