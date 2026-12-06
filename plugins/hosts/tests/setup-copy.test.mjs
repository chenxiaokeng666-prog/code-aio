import { test } from 'node:test'
import assert from 'node:assert/strict'
import { copyable, receiveSetup, setupPayload, setupState } from '../setup-copy.mjs'

/** A Code AIO's settings and credentials, as the Host services answer them. */
function codeAio({ providers = {}, user = {}, defaultModel, keys = {} } = {}) {
  const state = { providers: { ...providers }, user, defaultModel, keys: { ...keys } }
  return {
    state,
    settings: {
      describe: () => [
        { ns: 'llm-pi-ai', value: { providers: state.providers }, user: state.user },
        { ns: 'agent-default-model', value: state.defaultModel ?? { provider: 'gateway', model: 'gateway/auto' }, user: state.defaultModel ?? {} },
      ],
      async update(ns, patch) {
        if (ns === 'llm-pi-ai') {
          state.providers = { ...state.providers, ...patch.providers }
          state.user = { providers: { ...state.user.providers, ...patch.providers } }
        } else state.defaultModel = patch
      },
    },
    credentials: {
      describe: async ref => ({ configured: Object.hasOwn(state.keys, ref) }),
      resolve: async ref => Object.hasOwn(state.keys, ref) ? { value: state.keys[ref], source: 'file' } : undefined,
      async set(ref, value) { state.keys[ref] = value },
    },
  }
}

const gateway = { displayName: 'Gateway', apiKeyEnv: 'CODE_AIO_LLM_API_KEY', baseURL: 'https://gateway.example/v1' }
const router = { displayName: '9Router', apiKeyEnv: 'NINEROUTER_API_KEY', api: 'openai-completions', baseURL: 'http://10.0.0.2:20128/v1' }
const local = { displayName: 'Local', baseURLEnv: 'LLAMA_CPP_BASE_URL', apiKeyEnv: 'LLAMA_CPP_API_KEY' }

function here() {
  return codeAio({
    providers: { gateway, ninerouter: router, local },
    user: { providers: { ninerouter: router } },
    defaultModel: { provider: 'ninerouter', model: 'claude-sonnet' },
    keys: { NINEROUTER_API_KEY: 'sk-router', LLAMA_CPP_API_KEY: 'local' },
  })
}

test('a fresh Code AIO is offered the routes it lacks, never this computer\'s own local worker', async () => {
  const remote = codeAio({ providers: { gateway, local } })
  const state = await setupState(remote)
  assert.equal(state.untouched, true)
  const items = await copyable(here(), state)
  // Gateway has no key here, so there is nothing to give; the local worker's address is this computer's.
  assert.deepEqual(items, [{ route: 'ninerouter', name: '9Router', profile: true, key: true, binding: { ref: 'NINEROUTER_API_KEY', endpoint: router.baseURL } }])
})

test('copying adds the route, its key and the default model to a fresh Code AIO', async () => {
  const source = here()
  const remote = codeAio({ providers: { gateway } })
  const items = await copyable(source, await setupState(remote))
  const body = await setupPayload(source, items)
  const result = await receiveSetup(remote, JSON.parse(JSON.stringify(body)))
  assert.deepEqual(result, { added: ['ninerouter'], kept: [], keys: ['NINEROUTER_API_KEY'], defaultModel: true })
  assert.deepEqual(remote.state.providers.ninerouter, router)
  assert.equal(remote.state.keys.NINEROUTER_API_KEY, 'sk-router')
  assert.deepEqual(remote.state.defaultModel, { provider: 'ninerouter', model: 'claude-sonnet' })
})

test('a Code AIO someone already set up is not offered a copy', async () => {
  const picked = codeAio({ providers: { gateway }, defaultModel: { provider: 'gateway', model: 'gateway/auto' } })
  assert.equal((await setupState(picked)).untouched, false)
  const added = codeAio({ providers: { gateway, mine: router }, user: { providers: { mine: router } } })
  assert.equal((await setupState(added)).untouched, false)
})

test('the receiving Code AIO keeps its own route, key and default model', async () => {
  const theirs = { ...router, baseURL: 'http://their-router/v1' }
  const remote = codeAio({
    providers: { ninerouter: theirs }, user: { providers: { ninerouter: theirs } },
    defaultModel: { provider: 'ninerouter', model: 'their-model' }, keys: { NINEROUTER_API_KEY: 'sk-theirs' },
  })
  const result = await receiveSetup(remote, {
    providers: { ninerouter: router },
    keys: { ninerouter: { ref: 'NINEROUTER_API_KEY', endpoint: router.baseURL, value: 'sk-router' } },
    defaultModel: { provider: 'ninerouter', model: 'claude-sonnet' },
  })
  assert.deepEqual(result, { added: [], kept: ['ninerouter'], keys: [], defaultModel: false })
  assert.equal(remote.state.providers.ninerouter.baseURL, 'http://their-router/v1')
  assert.equal(remote.state.keys.NINEROUTER_API_KEY, 'sk-theirs')
  assert.deepEqual(remote.state.defaultModel, { provider: 'ninerouter', model: 'their-model' })
})

test('a bundled route that lacks only its key there receives just the key', async () => {
  const source = codeAio({ providers: { gateway }, keys: { CODE_AIO_LLM_API_KEY: 'sk-tok' } })
  const remote = codeAio({ providers: { gateway } })
  const items = await copyable(source, await setupState(remote))
  assert.deepEqual(items, [{ route: 'gateway', name: 'Gateway', profile: false, key: true, binding: { ref: 'CODE_AIO_LLM_API_KEY', endpoint: gateway.baseURL } }])
  const body = await setupPayload(source, items)
  assert.deepEqual(body.providers, {})
  assert.deepEqual(body.keys, { gateway: { ref: 'CODE_AIO_LLM_API_KEY', endpoint: gateway.baseURL, value: 'sk-tok' } })
  assert.deepEqual((await receiveSetup(remote, body)).keys, ['CODE_AIO_LLM_API_KEY'])
})

test('a key is not offered for a same-named route on a different endpoint or reference', async () => {
  const source = codeAio({ providers: { gateway }, keys: { CODE_AIO_LLM_API_KEY: 'sk-tok' } })
  for (const different of [{ baseURL: 'https://other.example/v1' }, { apiKeyEnv: 'OTHER_API_KEY' }, { baseURLEnv: 'OTHER_URL' }]) {
    const remote = codeAio({ providers: { gateway: { ...gateway, ...different } } })
    assert.deepEqual(await copyable(source, await setupState(remote)), [])
  }
})

test('the receiving Code AIO checks the endpoint again before storing the key', async () => {
  const source = codeAio({ providers: { gateway }, keys: { CODE_AIO_LLM_API_KEY: 'sk-tok' } })
  const remote = codeAio({ providers: { gateway } })
  const items = await copyable(source, await setupState(remote))
  const body = await setupPayload(source, items)
  remote.state.providers.gateway = { ...gateway, baseURL: 'https://other.example/v1' }
  assert.deepEqual((await receiveSetup(remote, body)).keys, [])
  assert.deepEqual(remote.state.keys, {})
  source.state.providers.gateway = { ...gateway, baseURL: 'https://third.example/v1' }
  assert.deepEqual((await setupPayload(source, items)).keys, {})
})

test('catalog defaults can match a fixed endpoint when neither side overrides it', async () => {
  const profile = { apiKeyEnv: 'EXAMPLE_API_KEY' }
  const llm = { listConfigurableProviders: () => [{ settingsNs: 'llm-pi-ai', provider: 'example', defaultBaseURL: 'https://example.com/v1' }] }
  const source = { ...codeAio({ providers: { example: profile }, keys: { EXAMPLE_API_KEY: 'sk-example' } }), llm }
  const remote = { ...codeAio({ providers: { example: profile } }), llm }
  const items = await copyable(source, await setupState(remote))
  assert.deepEqual((await receiveSetup(remote, await setupPayload(source, items))).keys, ['EXAMPLE_API_KEY'])
})

test('a key that would also activate a different endpoint is not stored', async () => {
  const source = codeAio({ providers: { gateway }, keys: { CODE_AIO_LLM_API_KEY: 'sk-tok' } })
  const remote = codeAio({ providers: { gateway } })
  const body = await setupPayload(source, await copyable(source, await setupState(remote)))
  remote.state.providers.other = { ...gateway, baseURL: 'https://other.example/v1' }
  assert.deepEqual((await receiveSetup(remote, body)).keys, [])
  assert.deepEqual(remote.state.keys, {})
})

test('a route written with a !!js field is sent as this computer resolved it', async () => {
  const written = { ...router, baseURL: { __jsExpr: 'process.env.ROUTER_URL' } }
  const source = codeAio({
    providers: { ninerouter: router }, user: { providers: { ninerouter: written } }, keys: { NINEROUTER_API_KEY: 'sk-router' },
  })
  const body = await setupPayload(source, await copyable(source, await setupState(codeAio())))
  assert.equal(body.providers.ninerouter.baseURL, 'http://10.0.0.2:20128/v1')
})
