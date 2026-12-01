import * as NativeToolExecutor from '@code-aio/code-aio-tool-executor-native'
import { Context } from '@code-aio/cordis'
import { afterEach, describe, expect, it } from 'vitest'
import ToolRuntime from '@code-aio/code-aio-tools'
import SystemPrompt from '@code-aio/code-aio-system-prompt'
import UserQuestionService from '@code-aio/code-aio-user-questions'
import { apply, Config } from '../src/index.ts'

let ctx: Context | undefined

afterEach(async () => {
  await ctx?.fiber.dispose()
  ctx = undefined
})

describe('ui-user-questions node plugin', () => {
  it('mounts no model-facing tool', async () => {
    ctx = new Context()
    await ctx.plugin(SystemPrompt)
    await ctx.plugin(ToolRuntime)
    await ctx.plugin(NativeToolExecutor)
    await ctx.plugin(UserQuestionService)

    await ctx.plugin({ apply }).await()

    // Host UI registration must leave each preset's model-facing tool list intact.
    expect(ctx.tools.get('ask_user_question')).toBeUndefined()
    expect(ctx.get('userQuestionSettings')?.autoAnswerSeconds()).toBe(0)
  })

  it('publishes the configured countdown for ask-user presets', async () => {
    ctx = new Context()
    await ctx.plugin({ apply, Config }, { autoAnswerSeconds: 60 }).await()
    expect(ctx.get('userQuestionSettings')?.autoAnswerSeconds()).toBe(60)
  })
})
