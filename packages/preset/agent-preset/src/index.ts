/** A declarative preset row in an ordinary Cordis composition. */
import { Context, Service } from '@code-aio/cordis'
import { EntryGroup } from '@code-aio/cordis-plugin-loader'
import z from '@code-aio/schemastery'
import type { PresetDefinition } from '@code-aio/code-aio-agent-preset-registry'
import type {} from '@code-aio/code-aio-agent-preset-registry'

/** Definition submitted to the preset registry. */
export type Config = PresetDefinition

/** Registers child plugin configuration without owning Agents using older revisions. */
export default class AgentPreset {
  static inject = ['agentPresets']
  /** Preserve child expressions until their own plugins activate. */
  static readonly [EntryGroup.key] = true
  static Config: z<Config> = z.object({
    id: z.string().required(),
    name: z.string(),
    description: z.string(),
    // A product glyph name (`code-outline`) or one emoji; unknown glyph names render as text.
    icon: z.string().max(32),
    order: z.number(),
    toolAllowlist: (z.array(z.string().min(1)) as z<string[] | undefined>).default(undefined),
    readOnlyDelegation: z.boolean(),
    // Cordis owns individual plugin schemas; the registry validates entry structure.
    plugins: z.array(z.any()).required(),
  }) as z<Config>

  constructor(private readonly ctx: Context, private readonly config: Config) {}

  async* [Service.init]() {
    yield await this.ctx.agentPresets.register(this.config)
  }
}
