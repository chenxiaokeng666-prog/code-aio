import { describe, expect, it } from 'vitest'
import type { NpmPackageLock, RegistryIndex } from './benchmark-npm-resolution.ts'
import {
  assertDualCodeAioInstallLayout,
  assertResolutionWorkBudget,
  buildDualCodeAioRegistry,
  MAX_RESOLUTION_WORK_UNITS,
} from './verify-npm-install-layout.ts'

function validLayout(): NpmPackageLock {
  return {
    lockfileVersion: 3,
    packages: {
      '': { dependencies: { '@code-aio/code-aio': '0.2.0', 'code-aio-previous': 'npm:@code-aio/code-aio@0.1.0' } },
      'node_modules/@code-aio/cordis': { version: '4.0.1' },
      'node_modules/@code-aio/code-aio': {
        version: '0.2.0',
        dependencies: { '@code-aio/code-aio-child': '^0.2.0' },
        peerDependencies: { '@code-aio/cordis': '^4.0.1' },
      },
      'node_modules/@code-aio/code-aio-child': {
        version: '0.2.0',
        dependencies: { '@code-aio/code-aio-leaf': '^0.2.0' },
      },
      'node_modules/@code-aio/code-aio-leaf': { version: '0.2.0' },
      'node_modules/code-aio-previous': {
        name: '@code-aio/code-aio',
        version: '0.1.0',
        dependencies: { '@code-aio/code-aio-child': '^0.1.0' },
        peerDependencies: { '@code-aio/cordis': '^4.0.1' },
      },
      'node_modules/code-aio-previous/node_modules/@code-aio/code-aio-child': {
        version: '0.1.0',
        dependencies: { '@code-aio/code-aio-leaf': '^0.1.0' },
      },
      'node_modules/code-aio-previous/node_modules/@code-aio/code-aio-leaf': { version: '0.1.0' },
    },
  }
}

describe('npm install layout verifier', () => {
  it('creates two incompatible versions of every Code AIO package', () => {
    const index: RegistryIndex = new Map([
      ['@code-aio/code-aio', new Map([['0.1.1-rc.2', {
        name: '@code-aio/code-aio',
        version: '0.1.1-rc.2',
        dependencies: { '@code-aio/code-aio-child': '^0.1.1-rc.2' },
        peerDependencies: { '@code-aio/cordis': '^4.0.1' },
      }]])],
      ['@code-aio/code-aio-child', new Map([['0.1.1-rc.2', {
        name: '@code-aio/code-aio-child',
        version: '0.1.1-rc.2',
      }]])],
      ['@code-aio/cordis', new Map([['4.0.1', {
        name: '@code-aio/cordis',
        version: '4.0.1',
      }]])],
    ])

    const dual = buildDualCodeAioRegistry(index, '0.1.1-rc.2')

    expect([...dual.get('@code-aio/code-aio')?.keys() ?? []]).toEqual(['0.1.0', '0.2.0'])
    expect(dual.get('@code-aio/code-aio')?.get('0.1.0')).toMatchObject({
      version: '0.1.0',
      dependencies: { '@code-aio/code-aio-child': '^0.1.0' },
      peerDependencies: { '@code-aio/cordis': '^4.0.1' },
    })
    expect(dual.get('@code-aio/code-aio')?.get('0.2.0')).toMatchObject({
      version: '0.2.0',
      dependencies: { '@code-aio/code-aio-child': '^0.2.0' },
    })
    expect(dual.get('@code-aio/cordis')).toBe(index.get('@code-aio/cordis'))
  })

  it('accepts isolated Code AIO releases with one shared Cordis installation', () => {
    expect(assertDualCodeAioInstallLayout(validLayout())).toEqual({
      codeAioPackagesPerVersion: 3,
      checkedCodeAioEdges: 4,
    })
  })

  it.each([
    ['react', 'node_modules/react'],
    ['react-dom', 'node_modules/react-dom'],
    ['react', 'node_modules/code-aio-previous/node_modules/react'],
    ['react-dom', 'node_modules/code-aio-previous/node_modules/react-dom'],
  ])('rejects browser runtime %s installed at %s in the Code AIO-only consumer', (name, path) => {
    const layout = validLayout()
    const packages = { ...layout.packages, [path]: { version: '18.3.1' } }
    expect(() => assertDualCodeAioInstallLayout({ ...layout, packages })).toThrow(
      `${path}: ${name} is a browser build input`,
    )
  })

  it('rejects an internal edge that crosses release versions', () => {
    const layout = validLayout()
    const packages = { ...layout.packages }
    Reflect.deleteProperty(packages, 'node_modules/code-aio-previous/node_modules/@code-aio/code-aio-leaf')

    expect(() => assertDualCodeAioInstallLayout({ ...layout, packages })).toThrow(
      'node_modules/code-aio-previous/node_modules/@code-aio/code-aio-child: dependencies '
      + '@code-aio/code-aio-leaf resolves to node_modules/@code-aio/code-aio-leaf@0.2.0, expected 0.1.0',
    )
  })

  it('rejects a second Cordis installation', () => {
    const layout = validLayout()
    const packages = {
      ...layout.packages,
      'node_modules/code-aio-previous/node_modules/@code-aio/cordis': { version: '4.0.1' },
    }

    expect(() => assertDualCodeAioInstallLayout({ ...layout, packages })).toThrow(
      'expected one shared @code-aio/cordis',
    )
  })
})

describe('resolution work budget', () => {
  it.each([
    [277, 2524, 699_148],
    [316, 2780, 878_480],
    [316, 2786, 880_376],
    [317, 2786, 883_162],
    [320, 2836, 907_520],
  ])('accepts the measured dual-release graph with %i packages and %i edges', (packages, edges, units) => {
    expect(assertResolutionWorkBudget({ codeAioPackagesPerVersion: packages, checkedCodeAioEdges: edges }))
      .toBe(units)
  })

  it('accepts a graph exactly at the budget and rejects one internal edge above it', () => {
    const packages = 320
    const edgesAtBudget = Math.floor(MAX_RESOLUTION_WORK_UNITS / packages)

    expect(packages * edgesAtBudget).toBe(MAX_RESOLUTION_WORK_UNITS)
    expect(assertResolutionWorkBudget({ codeAioPackagesPerVersion: packages, checkedCodeAioEdges: edgesAtBudget }))
      .toBe(MAX_RESOLUTION_WORK_UNITS)
    expect(() => assertResolutionWorkBudget({
      codeAioPackagesPerVersion: packages,
      checkedCodeAioEdges: edgesAtBudget + 1,
    })).toThrow(`= ${String(MAX_RESOLUTION_WORK_UNITS + packages)} unit(s), budget ${String(MAX_RESOLUTION_WORK_UNITS)} unit(s)`)
  })

  it('accepts the headroom and rejects a runaway graph with its own measured counts', () => {
    expect(assertResolutionWorkBudget({ codeAioPackagesPerVersion: 350, checkedCodeAioEdges: 3200 }))
      .toBe(1_120_000)
    expect(() => assertResolutionWorkBudget({ codeAioPackagesPerVersion: 400, checkedCodeAioEdges: 3000 }))
      .toThrow(`400 package(s) per release x 3000 internal edge(s) = 1200000 unit(s), budget ${String(MAX_RESOLUTION_WORK_UNITS)} unit(s)`)
  })
})
