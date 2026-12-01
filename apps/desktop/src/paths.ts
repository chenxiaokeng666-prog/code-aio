/** Filesystem ownership for the Electron-managed desktop installation. */

import { join } from 'node:path'
import { resolveCodeAioHome } from '@code-aio/code-aio-home-paths'

/** Stable desktop installation paths under the shared Harness home. */
export interface DesktopPaths {
  readonly profile: string
  readonly lock: string
}

/**
 * Resolve every Electron-owned path without changing the shared data roots.
 * @param codeAioHome - Harness home shared with npm-installed code-aio.
 * @returns immutable desktop path set.
 */
export function resolveDesktopPaths(codeAioHome: string = resolveCodeAioHome()): DesktopPaths {
  return {
    profile: join(codeAioHome, 'profiles', 'desktop'),
    lock: join(codeAioHome, 'profiles', 'desktop', 'lock'),
  }
}
