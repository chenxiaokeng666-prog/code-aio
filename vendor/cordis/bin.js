#!/usr/bin/env node

import { Context } from '@code-aio/cordis'
import { pathToFileURL } from 'node:url'
import Loader from '@code-aio/cordis-plugin-loader'

const ctx = new Context()
ctx.baseUrl = pathToFileURL(process.cwd()).href + '/'

await ctx.plugin(Loader)
await ctx.loader.create({
  name: '@code-aio/cordis-plugin-include',
  config: {
    path: './cordis.yml',
  },
})
