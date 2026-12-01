import { mkdir, mkdtemp, realpath, rm, symlink, writeFile } from 'node:fs/promises'
import { homedir, tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  AGENTS_HOME_DIR_NAME,
  DEFAULT_AGENTS_HOME_DISPLAY,
  DEFAULT_CODE_AIO_HOME_DISPLAY,
  DEFAULT_CODE_AIO_HOME_SEGMENTS,
  agentsHomeDisplay,
  canonicalizeWatchPath,
  defaultAgentsHome,
  defaultCodeAioHome,
  codeAioCachePath,
  codeAioHomeDisplay,
  codeAioHomePath,
  expandHomePath,
  resolveAgentsHome,
  resolveCodeAioHome,
} from '@code-aio/code-aio-home-paths'

afterEach(() => {
  vi.unstubAllEnvs()
})

describe('code-aio path helpers', () => {
  it('owns the shared default Code AIO home path', () => {
    expect(DEFAULT_CODE_AIO_HOME_SEGMENTS).toEqual(['.config', 'code-aio-alpha'])
    expect(DEFAULT_CODE_AIO_HOME_DISPLAY).toBe('~/.config/code-aio-alpha')
    expect(defaultCodeAioHome()).toBe(join(homedir(), '.config', 'code-aio-alpha'))
  })

  it('expands tilde paths without changing non-tilde paths', () => {
    expect(expandHomePath('~')).toBe(homedir())
    expect(expandHomePath('~/data')).toBe(join(homedir(), 'data'))
    expect(expandHomePath('~\\data')).toBe(join(homedir(), 'data'))
    expect(expandHomePath('/tmp/data')).toBe('/tmp/data')
    expect(expandHomePath('~other/data')).toBe('~other/data')
  })

  it('resolves explicit path before CODE_AIO_HOME and the default', () => {
    const envHome = join(homedir(), 'env-code-aio')

    expect(resolveCodeAioHome('/tmp/explicit-code-aio', { CODE_AIO_HOME: '~/env-code-aio' })).toBe(resolve('/tmp/explicit-code-aio'))
    expect(resolveCodeAioHome(undefined, { CODE_AIO_HOME: '~/env-code-aio' })).toBe(envHome)
    expect(resolveCodeAioHome(undefined, {})).toBe(defaultCodeAioHome())
  })

  it('treats an empty or whitespace-only CODE_AIO_HOME as unset', () => {
    expect(resolveCodeAioHome(undefined, { CODE_AIO_HOME: '' })).toBe(defaultCodeAioHome())
    expect(resolveCodeAioHome(undefined, { CODE_AIO_HOME: '   ' })).toBe(defaultCodeAioHome())
  })

  it('joins child segments onto the resolved CODE_AIO_HOME', () => {
    vi.stubEnv('CODE_AIO_HOME', '~/env-code-aio')
    expect(codeAioHomePath()).toBe(join(homedir(), 'env-code-aio'))
    expect(codeAioHomePath('storages', 'cache')).toBe(join(homedir(), 'env-code-aio', 'storages', 'cache'))
  })

  it('labels a resolved home by whether it is the default root', () => {
    expect(codeAioHomeDisplay(resolve(defaultCodeAioHome()))).toBe('~/.config/code-aio-alpha')
    expect(codeAioHomeDisplay('/some/other/root')).toBe('$CODE_AIO_HOME')
  })

  it('owns the shared default agents home directory name', () => {
    expect(AGENTS_HOME_DIR_NAME).toBe('.agents')
    expect(DEFAULT_AGENTS_HOME_DISPLAY).toBe('~/.agents')
    expect(defaultAgentsHome()).toBe(join(homedir(), '.agents'))
  })

  it('resolves an explicit agents home before CODE_AIO_AGENTS_HOME and the default', () => {
    const envHome = join(homedir(), 'env-agents')

    expect(resolveAgentsHome('/tmp/explicit-agents', { CODE_AIO_AGENTS_HOME: '~/env-agents' })).toBe(resolve('/tmp/explicit-agents'))
    expect(resolveAgentsHome(undefined, { CODE_AIO_AGENTS_HOME: '~/env-agents' })).toBe(envHome)
    expect(resolveAgentsHome(undefined, {})).toBe(defaultAgentsHome())
  })

  it('treats an empty or whitespace-only CODE_AIO_AGENTS_HOME as unset', () => {
    expect(resolveAgentsHome(undefined, { CODE_AIO_AGENTS_HOME: '' })).toBe(defaultAgentsHome())
    expect(resolveAgentsHome(undefined, { CODE_AIO_AGENTS_HOME: '   ' })).toBe(defaultAgentsHome())
  })

  it('labels a resolved agents home by whether it is the default root', () => {
    expect(agentsHomeDisplay(resolve(defaultAgentsHome()))).toBe('~/.agents')
    expect(agentsHomeDisplay('/some/other/root')).toBe('$CODE_AIO_AGENTS_HOME')
  })

  it.each([
    [undefined, join(homedir(), '.config', 'code-aio-alpha')],
    ['', join(homedir(), '.config', 'code-aio-alpha')],
    ['   ', join(homedir(), '.config', 'code-aio-alpha')],
    ['~/env-code-aio', join(homedir(), 'env-code-aio')],
    ['./relative-code-aio', resolve('./relative-code-aio')],
  ] as const)('resolves cache paths with CODE_AIO_HOME=%j', (home, expectedHome) => {
    vi.stubEnv('CODE_AIO_HOME', home)
    try {
      expect(codeAioCachePath()).toBe(join(expectedHome, 'cache'))
      expect(codeAioCachePath('models', 'index.json')).toBe(join(expectedHome, 'cache', 'models', 'index.json'))
    } finally {
      vi.unstubAllEnvs()
    }
  })

  it('resolves configured cache homes before the environment', () => {
    vi.stubEnv('CODE_AIO_HOME', '~/env-code-aio')
    try {
      expect(codeAioCachePath({ codeAioHome: '~/explicit-code-aio' })).toBe(join(homedir(), 'explicit-code-aio', 'cache'))
      expect(codeAioCachePath({ codeAioHome: './explicit-code-aio' }, 'attachments', 'request-images'))
        .toBe(resolve('./explicit-code-aio/cache/attachments/request-images'))
      expect(codeAioCachePath({}, 'attachments')).toBe(join(homedir(), 'env-code-aio', 'cache', 'attachments'))
    } finally {
      vi.unstubAllEnvs()
    }
  })

  it('canonicalizes a watcher ancestor while preserving a missing suffix', async () => {
    const root = await mkdtemp(join(tmpdir(), 'code-aio-watch-path-'))
    const target = join(root, 'target')
    const alias = join(root, 'alias')
    try {
      await mkdir(target)
      await symlink(target, alias, process.platform === 'win32' ? 'junction' : 'dir')
      await expect(canonicalizeWatchPath(alias)).resolves.toBe(await realpath(target))
      await expect(canonicalizeWatchPath(join(alias, 'later', 'config.yml'))).resolves.toBe(
        join(await realpath(target), 'later', 'config.yml'),
      )
      const file = join(root, 'file')
      await writeFile(file, 'not a directory')
      await expect(canonicalizeWatchPath(join(file, 'child'))).rejects.toMatchObject({ code: 'ENOTDIR' })
    } finally {
      await rm(root, { recursive: true, force: true })
    }
  })
})
