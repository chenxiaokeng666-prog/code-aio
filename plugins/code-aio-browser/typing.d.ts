import type { ContextFormed } from '@code-aio/code-aio-llm'
import type {} from '@code-aio/code-aio-browser-use'
import type {} from '../../packages/attachment/attachment/lib/types/index.d.ts'

// The source is accepted by current Session readers without a schema migration.
declare module '@code-aio/code-aio-llm' {
  interface MessageSourceMap {
    'code-aio-browser': { kind: 'code-aio-browser' } & ContextFormed
  }
}
