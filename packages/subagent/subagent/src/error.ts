/**
 * Typed failures shared by subagent service and provider operations.
 *
 * @module @code-aio/code-aio-subagent
 */

import { HarnessError } from '@code-aio/code-aio-llm'

/** Typed failure for the subagent seam. */
export class SubagentError extends HarnessError {
  constructor(message: string, code: string, options?: ErrorOptions) {
    super(message, code, options)
    this.name = 'SubagentError'
  }
}
