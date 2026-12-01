/** Shipped profile templates, and the offline catalog that does not depend on installed provider packages or registry requests. */

import { describe, expect, it } from 'vitest'
import { INSTALLATION_OWNED_PROFILE_TUPLES, OFFICIAL_ON_DEMAND_CATALOG, ON_DEMAND_BUNDLES, PROFILE_TEMPLATES } from '../src/index.ts'

describe('Official on-demand catalog', () => {
  it('offers exactly the two native subagent integrations with offline localized metadata', () => {
    expect(ON_DEMAND_BUNDLES).toEqual(['@code-aio/code-aio-subagent-claude-code', '@code-aio/code-aio-subagent-codex'])
    expect(OFFICIAL_ON_DEMAND_CATALOG.map(entry => entry.packageName)).toEqual(ON_DEMAND_BUNDLES)
    for (const entry of OFFICIAL_ON_DEMAND_CATALOG) {
      expect(entry.meta.icon).toMatch(/^data:image\/svg\+xml;base64,/)
      for (const text of [entry.meta.title, entry.meta.description]) {
        if (typeof text === 'string') throw new Error('Official metadata requires both shipped languages')
        expect(text.en).toMatch(/\S/)
        expect(text.zh).toMatch(/\S/)
      }
      expect(entry).not.toHaveProperty('version')
    }
  })
})

describe('Shipped profile templates', () => {
  it('stack each mode bundle on base except the standalone minimal SDK', () => {
    expect(PROFILE_TEMPLATES).toEqual({
      acp: { bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-acp-app'] },
      web: { bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app'] },
      desktop: { bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app', '@code-aio/code-aio-desktop-app'] },
      headless: { bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-headless'] },
      edge: { bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-web-app', '@code-aio/code-aio-edge-app'] },
      sdk: { bundles: ['@code-aio/code-aio-base', '@code-aio/code-aio-sdk-app'] },
      'sdk-minimal': { bundles: ['@code-aio/code-aio-sdk-minimal'] },
    })
  })

  it('keeps the former Desktop default separate from the current Desktop template', () => {
    expect(INSTALLATION_OWNED_PROFILE_TUPLES.desktop).toEqual(['@code-aio/code-aio-base', '@code-aio/code-aio-web-app'])
  })
})
