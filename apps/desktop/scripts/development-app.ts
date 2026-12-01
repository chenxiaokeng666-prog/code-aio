/** macOS development bundle that loads the current workspace through Electron. */
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

/** tokamak-harness: Code AIO logo the development bundle uses as its Dock and Finder icon. */
const CODE_AIO_LOGO = fileURLToPath(new URL('../../../packages/client/ui-brand-official/src/client/assets/code-aio-logo.png', import.meta.url))

/** Edges of a macOS iconset; each also gets an @2x variant. */
const ICONSET_EDGES = [16, 32, 128, 256, 512] as const

/** Workspace and runtime settings captured for Launch Services cold starts. */
export interface DevelopmentAppOptions {
  readonly electron: string
  readonly appRoot: string
  readonly directory: string
  readonly home: string
  readonly userData: string
  readonly mainPort: number
  readonly rendererPort: number
  readonly hostPort: number
  readonly openDevtools: string
}

function quote(value: string): string { return `'${value.replaceAll("'", "'\\''")}'` }

/**
 * Prepare and register a disposable .app without changing the installed Electron package.
 * @param options - Current workspace, Electron binary, and private development locations.
 * @returns executable used by the supported desktop development launcher.
 */
export function prepareDevelopmentApp(options: DevelopmentAppOptions): string {
  const source = dirname(dirname(dirname(options.electron)))
  // The Dock and the launch bounce show the bundle's file name, not CFBundleDisplayName.
  const bundle = join(options.directory, 'Code AIO Dev.app')
  const executable = join(bundle, 'Contents', 'MacOS', 'CodeAIODev')
  // Bundles from before the rename stay registered with Launch Services under the old name.
  rmSync(join(options.directory, 'Harness Dev.app'), { recursive: true, force: true })
  const stamp = join(bundle, 'Contents', 'Resources', 'code-aio-development.json')
  const launcher = developmentLauncher(options, bundle)
  const identity = JSON.stringify({
    ...options, launcher, plist: readFileSync(join(source, 'Contents', 'Info.plist'), 'utf8'),
    logo: createHash('sha256').update(readFileSync(CODE_AIO_LOGO)).digest('hex'),
  })
  if (!existsSync(stamp) || readFileSync(stamp, 'utf8') !== identity) {
    rmSync(bundle, { recursive: true, force: true })
    execFileSync('/usr/bin/ditto', [source, bundle])
    const plist = join(bundle, 'Contents', 'Info.plist')
    const values = {
      CFBundleIdentifier: `com.codeaio.harness.dev.${createHash('sha256').update(options.appRoot).digest('hex').slice(0, 12)}`,
      CFBundleName: 'Code AIO Dev',
      CFBundleDisplayName: 'Code AIO Dev',
      CFBundleExecutable: 'CodeAIODev',
      CFBundleURLTypes: [{ CFBundleURLName: 'Code AIO', CFBundleURLSchemes: ['code-aio'], CFBundleTypeRole: 'Viewer' }],
    }
    for (const [key, value] of Object.entries(values)) {
      execFileSync('/usr/bin/plutil', ['-replace', key, '-json', JSON.stringify(value), plist])
    }
    writeCodeAioIcon(join(bundle, 'Contents', 'Resources', 'electron.icns'))
    writeFileSync(executable, launcher, { mode: 0o755 })
    writeFileSync(stamp, identity, { mode: 0o600 })
    execFileSync('/usr/bin/codesign', ['--force', '--deep', '--sign', '-', bundle], { stdio: 'pipe' })
  }
  execFileSync('/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister', ['-f', bundle])
  return executable
}

/**
 * Replace the bundle's Electron icon with the Code AIO logo, built through `sips` and `iconutil`.
 * @param icns - Icon file named by the bundle's `CFBundleIconFile`.
 */
function writeCodeAioIcon(icns: string): void {
  const iconset = join(tmpdir(), `code-aio-dev-${String(process.pid)}.iconset`)
  rmSync(iconset, { recursive: true, force: true })
  mkdirSync(iconset)
  try {
    for (const edge of ICONSET_EDGES) {
      for (const [scale, suffix] of [[1, ''], [2, '@2x']] as const) {
        const pixels = String(edge * scale)
        execFileSync('/usr/bin/sips', ['-z', pixels, pixels, CODE_AIO_LOGO, '--out', join(iconset, `icon_${String(edge)}x${String(edge)}${suffix}.png`)], { stdio: 'pipe' })
      }
    }
    execFileSync('/usr/bin/iconutil', ['-c', 'icns', iconset, '-o', icns], { stdio: 'pipe' })
  } finally {
    rmSync(iconset, { recursive: true, force: true })
  }
}

/**
 * Create the development executable used by both the CLI and Launch Services.
 * @param options - Persisted development locations and debugging settings.
 * @param bundle - Generated application bundle.
 * @returns shell program with literal arguments and environment values.
 */
export function developmentLauncher(options: DevelopmentAppOptions, bundle: string): string {
  const environment = {
    CODE_AIO_HOME: options.home,
    CODE_AIO_DESKTOP_DEV_APP: '1',
    CODE_AIO_DESKTOP_HOST_INSPECT_PORT: String(options.hostPort),
    CODE_AIO_DESKTOP_OPEN_DEVTOOLS: options.openDevtools,
    ELECTRON_ENABLE_LOGGING: '1',
  }
  const args = [
    join(bundle, 'Contents', 'MacOS', 'Electron'),
    `--inspect=127.0.0.1:${String(options.mainPort)}`,
    `--remote-debugging-port=${String(options.rendererPort)}`,
    `--user-data-dir=${options.userData}`,
    options.appRoot,
  ]
  return [
    '#!/bin/sh',
    ...Object.entries(environment).map(([key, value]) => `export ${key}=${quote(value)}`),
    `cd ${quote(options.appRoot)}`,
    `exec ${args.map(quote).join(' ')} "$@"`,
    '',
  ].join('\n')
}
