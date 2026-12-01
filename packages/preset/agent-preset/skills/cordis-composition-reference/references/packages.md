# Loadable Harness plugin packages

This file is GENERATED from workspace manifests (`scripts/gen-plugin-packages.ts`) and verified fresh by `pnpm run verify-plugin-packages` (part of `doc-sync`); do not edit it by hand.

Every package below exports a Cordis plugin that a bundle patch can name in a Loader row. `Config` marks packages whose row accepts a `config` mapping; query `Config.listConfigs` through `cordis_inspect_query` (filter by `name`, then query the `entry` id) for the mounted schema. Packages under `experimental` are pre-stable.

## acp

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-acp` | yes | Automation-only Agent Client Protocol server for driving Code AIO agents over JSON-RPC stdio |

## api

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-api-account-controller` | no | Expose safe account operations over authenticated Remote |
| `@code-aio/code-aio-api-gateway` | yes | Typert Remote Host dispatcher and Client API endpoint |
| `@code-aio/code-aio-api-job-controller` | yes | Job Remote observation stream and the reference-counted client job-output service |
| `@code-aio/code-aio-api-llama-cpp-controller` | no | Authenticated browser access to the managed local llama.cpp model |
| `@code-aio/code-aio-api-remote-access` | no | Method-level Remote access control for non-owner Peers and the per-Peer access snapshot |
| `@code-aio/code-aio-api-remotes` | no | Remote BFF assembly for application-selected Host capabilities |
| `@code-aio/code-aio-api-session-controller` | yes | Session Remote commands, cold reads, and live control transport |
| `@code-aio/code-aio-api-settings-controller` | yes | Remote owner for the configuration surfaces over the settings-domain seams |
| `@code-aio/code-aio-api-terminal-controller` | yes | Session-owned interactive terminals with shell discovery, screen recovery and typed Remote control |
| `@code-aio/code-aio-api-workspace-controller` | yes | Workspace Remote commands and reconnect-safe state transport |
| `@code-aio/code-aio-api-workspace-files` | yes | Workspace file service and Client resource provider: bounded reads, directory listing, and live metadata over the workspaceFiles Remote namespace |

## attachment

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-attachment-local` | yes | Private content-addressed CODE_AIO_HOME attachment storage |

## boot

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-config-editor` | no | Persist plugin configuration through profile patches and Loader reconciliation |
| `@code-aio/code-aio-hmr` | yes | Coordinated module and profile configuration hot reload |
| `@code-aio/code-aio-plugin-manager` | yes | Current-profile plugin and bundle management shared by code-aio CLI, Web and agent tools |
| `@code-aio/code-aio-plugin-market` | yes | Configured plugin market indexes for the Web Discover page and the plugin_market agent tool |

## browser-use

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-browser-use` | no | Exclusive named browser-use provider registration |

## bundle

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-acp-app` | no | The code-aio ACP profile bundle: automation-only JSON-RPC stdio and process lifecycle over code-aio-base |
| `@code-aio/code-aio-headless` | yes | The code-aio one-shot bundle: a direct core Agent/Session runner over code-aio-base with no Host, HTTP, or browser layer |
| `@code-aio/code-aio-sdk-app` | yes | The code-aio SDK profile bundle: stdio JSON-RPC serving and process lifecycle over code-aio-base |
| `@code-aio/code-aio-web-app` | yes | The code-aio browser-surface bundle: the web patch layer over code-aio-base plus the runtime glue plugin (frontend dist serving, bash runtime variables, URL line) |

## client

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-client-connection` | yes | Authenticated RPC transport and generation lifecycle |
| `@code-aio/code-aio-client-file-upload` | no | Agent-scoped browser file upload, streaming intake, and staged receipt service |
| `@code-aio/code-aio-client-hmr` | yes | Web client graph synchronization and rebuilt-bundle reload transport |
| `@code-aio/code-aio-client-locale` | no | Locale plugin: Host-backed preference, extensible language catalog, browser fallback, and typed built-in dictionaries |
| `@code-aio/code-aio-client-modules` | no | Client module system, dual-face: node half composes the __CODE_AIO_BOOT__ entry graph (incremental code-aio.client scan, bundle route, index tap, webPlugins service); browser half is the lazy-CJS module table the vendored cordis Loader consumes as its internal seam |
| `@code-aio/code-aio-client-product-analytics` | yes | Desktop product event collection and authenticated Host reporting |
| `@code-aio/code-aio-client-resources` | no | Unified client resource model: protocol-registered providers turn URL addresses into live values, consumed through the useResource global standard hook |
| `@code-aio/code-aio-client-shortcuts` | yes | Application keyboard command registry and physical-key routing |
| `@code-aio/code-aio-client-ui-agent-preset` | no | Agent-preset surfaces: the default for later sessions, this session's seat, and the composition editor |
| `@code-aio/code-aio-client-ui-agent-team` | no | Web shared task board for a subagent tree |
| `@code-aio/code-aio-client-ui-approval` | no | Composer dock for tool approval over the scoped Remote Event waterfall |
| `@code-aio/code-aio-client-ui-attachment` | no | Dynamic attachment presentation plugin for conversation input, message-image, and trajectory image slots |
| `@code-aio/code-aio-client-ui-brand-official` | no | Code AIO brand artwork for the sidebar and home hero |
| `@code-aio/code-aio-client-ui-chat` | no | Chat Conversation target, node definitions, renderers, and details surface |
| `@code-aio/code-aio-client-ui-commands` | no | Client command surface: global directory cache, '/' source, three command UI kinds, popupSelect registry |
| `@code-aio/code-aio-client-ui-context-menu` | no | Typed, plugin-extensible context menus with captured targets and shared Web presentation |
| `@code-aio/code-aio-client-ui-conversation` | no | Target-neutral Conversation assembly, shell, composer, queue, and view navigation |
| `@code-aio/code-aio-client-ui-deliverables` | no | Changed-files card with per-file comparison tabs, delivery cards, and clickable final-response file references for Web |
| `@code-aio/code-aio-client-ui-directory-picker-browse` | no | In-app directory browsing surface: the workspace directory-flow owner rendering the host's listing and creation primitives |
| `@code-aio/code-aio-client-ui-directory-picker-native` | no | Native directory-picker surface: the renderless workspace directory-flow occupant driving the local Desktop or Host OS chooser |
| `@code-aio/code-aio-client-ui-entry-customization` | no | Customize plugin entries in the left sidebar, conversation views, and right sidebar, and quickly create new plugins. |
| `@code-aio/code-aio-client-ui-file-actions` | no | Original-file saving and image clipboard actions for Web and Desktop |
| `@code-aio/code-aio-client-ui-file-drag` | no | Application-owned file drag transfers and localized failure feedback |
| `@code-aio/code-aio-client-ui-goal` | no | Session goal surface: GoalBar docked above the composer, read from the goal session projection |
| `@code-aio/code-aio-client-ui-guidance` | no | Optional guided tours and local guidance preferences |
| `@code-aio/code-aio-client-ui-input-trigger` | no | Input trigger pipeline: '/' and '@' detection, candidate menu, pick routing to registered sources |
| `@code-aio/code-aio-client-ui-jobs` | no | Session-header background-job list with on-demand streaming record panels |
| `@code-aio/code-aio-client-ui-layout` | no | Shell plugin: three-column AppFrame with drag handles, ctx.layout viewing-state service (navigation + panels) |
| `@code-aio/code-aio-client-ui-media-capture` | no | Inline browser consent, camera and microphone capture for model requests |
| `@code-aio/code-aio-client-ui-message-feedback` | no | The Web feedback surface: per-message Like/Dislike in the assistant-message action strip and the feedback dialog behind both ratings and /feedback, backed by the messageFeedback and sessionFeedback Host Remotes |
| `@code-aio/code-aio-client-ui-model-selection` | no | Model selection over the shared model catalog, Session projection, and session.selectModel |
| `@code-aio/code-aio-client-ui-open-in-app` | no | Session application submenus and native opening controls for directories and previewed files |
| `@code-aio/code-aio-client-ui-permission-presets` | no | Permission surfaces: a new-session default in General settings and a current-session /permission popup over the permissions projection |
| `@code-aio/code-aio-client-ui-plan` | no | Plan mode controls, persistent transcript plan cards, and sidebar Markdown previews |
| `@code-aio/code-aio-client-ui-plugin-i18n` | no | Plugin translation in the code-aio web client: generated tables, on-screen language detection and offers, runtime tool-title translations, and Plugins settings |
| `@code-aio/code-aio-client-ui-plugin-manager` | yes | Plugin management for the code-aio web client: the sidebar Plugins panel installs, enables, disables, retries, and composes installed plugin packages |
| `@code-aio/code-aio-client-ui-plugin-market` | no | Discover tab of the code-aio web Plugins page: browse configured plugin market indexes and install their bundles |
| `@code-aio/code-aio-client-ui-reference` | no | Unified Web @file and @session reference source |
| `@code-aio/code-aio-client-ui-renderer` | no | Browser UI renderer: React slot bindings, ctx.uiRenderer, and the assembled application root |
| `@code-aio/code-aio-client-ui-schedule` | no | Host task management page and Session reminder catalog |
| `@code-aio/code-aio-client-ui-secret-mask` | no | Web display masking for recognized credentials in sent user text |
| `@code-aio/code-aio-client-ui-session` | no | Session Controller adapter for React and session-scoped slots |
| `@code-aio/code-aio-client-ui-settings` | no | Settings domain base plugin: shared configuration forms and the canonical settings slot-type contract |
| `@code-aio/code-aio-client-ui-settings-account` | yes | Manage Tokamak login and open Platform billing pages |
| `@code-aio/code-aio-client-ui-settings-agent-loop` | no | Settings page of the agent loop on the code-aio web client's Plugins page: the parallel tool-call cap of the agent-loop namespace |
| `@code-aio/code-aio-client-ui-settings-general` | no | Settings ownerless-copy and product onboarding plugin: the General section, shell trigger/header chrome content, settings dictionaries, and the versioned welcome notice |
| `@code-aio/code-aio-client-ui-settings-local-model` | no | Download, start and stop the managed local llama.cpp model from Settings and first-run setup |
| `@code-aio/code-aio-client-ui-settings-model-policy` | no | Agent loop settings page for fallback models, context compaction, and busy send behavior |
| `@code-aio/code-aio-client-ui-settings-models` | yes | Models settings and shared product-onboarding dialogs over existing settings and credential joins |
| `@code-aio/code-aio-client-ui-settings-plugin-inventory` | no | Read-only Cordis Loader inventory tab in Web Plugins settings |
| `@code-aio/code-aio-client-ui-settings-plugins` | no | Built-in plugins settings section for the code-aio web client: the Settings navigation entry and the tab chrome feature-owned tabs register into |
| `@code-aio/code-aio-client-ui-settings-shell` | no | Settings page of the shell executor on the code-aio web client's Plugins page: the command timeout and the per-stream output cap of the shell namespace |
| `@code-aio/code-aio-client-ui-settings-subagent` | no | Settings page of Subagent delegation on the code-aio web client's Plugins page: recursion depth, parallel capacity, and the models agents may choose for subagents |
| `@code-aio/code-aio-client-ui-settings-web-search` | no | Settings page for web search and fetch on the code-aio web client's Plugins page: the Search and Fetch provider menus |
| `@code-aio/code-aio-client-ui-shortcuts` | no | Keyboard shortcut reference, recording, and local preference editing |
| `@code-aio/code-aio-client-ui-sidebar` | no | Sidebar plugin: session multi-level tree, search, grouping, state dots |
| `@code-aio/code-aio-client-ui-sidebar-browser` | no | Sandboxed Web browser tabs for the right Sidebar |
| `@code-aio/code-aio-client-ui-sidebar-documentpreview` | yes | Extensible Sidebar previews for Office documents, spreadsheets, Markdown, code, images, PDF, HTML, and plain text |
| `@code-aio/code-aio-client-ui-sidebar-files` | no | The workspace files page and one workspace directory tree per pane beside docked and floating file previews, listed lazily over the workspaceFiles Remote namespace |
| `@code-aio/code-aio-client-ui-sidebar-right` | no | Right Sidebar: the docking surface's session-bound state, its panel and header expand control, and the navigation service over it |
| `@code-aio/code-aio-client-ui-sidebar-terminal` | no | Interactive shell tabs for the right Sidebar |
| `@code-aio/code-aio-client-ui-skill` | no | Web skill references and the dedicated skill tool row |
| `@code-aio/code-aio-client-ui-subagent` | no | Subagent conversation catalog, continuation routing UI, and '@' reference source |
| `@code-aio/code-aio-client-ui-theme` | yes | Theme plugin: Host bootstrap for the pre-plugin palette; ThemeRuntime for light/dark/system state and icon replacements; --dsw-* token styles and Appearance settings row |
| `@code-aio/code-aio-client-ui-tool` | no | Client Tool call-tree renderer and keyed per-tool presentation slot |
| `@code-aio/code-aio-client-ui-trajectory` | yes | Trajectory event ledger and timing overview with live tool-result inspection |
| `@code-aio/code-aio-client-ui-user-questions` | yes | Web ask_user_question composer takeover and plan-review presentation UI |
| `@code-aio/code-aio-client-ui-workflow-run` | no | Durable workflow-run Conversation Node and nested member disclosure for code-aio web |
| `@code-aio/code-aio-client-ui-workspace` | no | Workspace picker plugin: one WorkspacePicker registered into the sidebar and empty-state workspace slots |

## compaction

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-command-compact` | no | Human-facing slash command for explicit session compaction |
| `@code-aio/code-aio-compaction-basic` | yes | Token-meter-driven compaction policy and LLM summarization backend for Code AIO |
| `@code-aio/code-aio-compaction-image-offload` | no | Durable image offload for image-capable routes: replace over-budget request images with placeholders and retry |
| `@code-aio/code-aio-compaction-tool-result-pruner` | yes | Replay-safe model-free head/middle/tail pruning for tool-result surface nodes |

## computer-use

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-computer-use` | no | Exclusive named computer-use provider registration |

## context

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-agent-instructions` | yes | Workspace context loader for AGENTS.md/CLAUDE.md instruction files |
| `@code-aio/code-aio-file-reference-local` | yes | Local-filesystem ctx.fileReferences provider with bounded fuzzy indexes |
| `@code-aio/code-aio-harness-dev-context` | no | Model context naming the Code AIO checkout and Web GUI URL without letting either change the system prompt |
| `@code-aio/code-aio-session-reference` | yes | Cross-session snapshot references and durable untrusted model context (ctx.sessionReferenceResolver) |
| `@code-aio/code-aio-time-context` | yes | Durable per-step context with the current time and elapsed time |
| `@code-aio/code-aio-tmux-context` | yes | Opt-in durable per-step context with this agent's tmux pane and window location |

## core

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-agent` | no | Agent interface, registry, initiator scope, and event vocabulary for Code AIO |
| `@code-aio/code-aio-agent-default-model` | yes | Default model selection shared by Agent entry points |
| `@code-aio/code-aio-agent-loop` | yes | The concrete agent loop plugin for Code AIO |
| `@code-aio/code-aio-agent-tool-presentation` | yes | Deprecated tool presentation selector; use code-aio-tool-executor-native or code-aio-tool-executor-ptc directly |
| `@code-aio/code-aio-session` | no | Event-sourced session store for Code AIO |
| `@code-aio/code-aio-system-prompt` | yes | System prompt assembly registry for Code AIO |
| `@code-aio/code-aio-tool-executor-native` | no | Native tool execution plugin |
| `@code-aio/code-aio-tool-executor-ptc` | yes | PTC program execution, tool bindings, and generated SDK prompts |
| `@code-aio/code-aio-tools` | no | Tool registry and execution pipeline for Code AIO |

## credentials

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-authorization` | no | Authorization seam (ctx.authorization): plugin-owned flows that obtain a credential through a conversation with the human |
| `@code-aio/code-aio-credentials-local` | yes | File-backed credentials provider ($CODE_AIO_HOME/.env under the live process environment) for Code AIO |
| `@code-aio/code-aio-tokamak-account` | yes | Authorize Tokamak accounts through the CLI device sign-in and store the minted API key |

## deliverables

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-deliverable-file-references` | no | Shared model guidance for file links and deliverables across Code AIO hosts |
| `@code-aio/code-aio-tool-present` | yes | Explicit workspace file delivery declarations for Code AIO |
| `@code-aio/code-aio-workspace-changes` | yes | Per-turn workspace file changes recorded from git working-tree snapshots and whole-file captures, with per-file comparisons, for Code AIO |

## document

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-office-to-pdf` | yes | Shared Office-to-PDF conversion with bounded queues and caching |

## experimental

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-action-cards` | yes | Optional action cards below answers: one shared proposal tool, card state, user actions and status notices |
| `@code-aio/code-aio-client-ui-action-cards` | no | Action cards below completed answers: the shared card frame, kind bodies and the compact tool row |
| `@code-aio/code-aio-client-ui-creation-recommendations` | no | Body of the personalized page card: location choice, creation progress, Undo and Restore |
| `@code-aio/code-aio-client-ui-plugin-recommendations` | no | Official plugin card body with catalog text and enabling |
| `@code-aio/code-aio-creation-recommendations` | no | Create persistent removable interface plugins from explicit conversation needs |
| `@code-aio/code-aio-cua` | no | Shared Computer Use application objects, authorization, and logged tool execution |
| `@code-aio/code-aio-experimental-api-speech-to-text` | yes | Authenticated experimental speech transcription for browser clients |
| `@code-aio/code-aio-experimental-auto-review` | no | Per-tool LLM authorization review for the Code AIO Auto permission preset |
| `@code-aio/code-aio-experimental-browser-use-chrome-devtools-mcp` | yes | Experimental per-Session Chromium browser tools through chrome-devtools-mcp |
| `@code-aio/code-aio-experimental-browser-use-playwright-mcp` | yes | Experimental per-Session Chromium browser tools through @playwright/mcp |
| `@code-aio/code-aio-experimental-browser-use-stagehand-native` | yes | Experimental Stagehand browser tools with separately configured native models |
| `@code-aio/code-aio-experimental-claude-code-mods` | yes | Experimental bridge: load Claude Code mods (hooks modules) and run their hook chains on Code AIO extension points |
| `@code-aio/code-aio-experimental-client-ui-claude-code-mods` | no | Web band above the prompt for Claude Code mods: draws each session's mod tree and sends button presses back to the bridge |
| `@code-aio/code-aio-experimental-client-ui-cot-translation` | yes | Optional machine translation of expanded reasoning, preserving original Session text |
| `@code-aio/code-aio-experimental-client-ui-forge` | yes | Sidebar panel for a Session's change requests, with a worktree option for new Sessions and its Host Remote |
| `@code-aio/code-aio-experimental-client-ui-stats` | no | Per-turn and per-step context, timing, cache, and tool-cost table contributed as an experimental conversation View |
| `@code-aio/code-aio-experimental-client-ui-voice-input` | no | Record speech and insert editable text into the conversation draft |
| `@code-aio/code-aio-experimental-computer-use-cua-driver-mcp` | yes | Experimental computer use through an installed Cua Driver MCP executable |
| `@code-aio/code-aio-experimental-computer-use-cua-driver-native` | no | Experimental computer-use provider embedding the Cua Driver native npm SDK |
| `@code-aio/code-aio-experimental-cua-macos` | yes | macOS native provider for shared Computer Use application and window objects |
| `@code-aio/code-aio-experimental-forge` | yes | Provider-neutral change request registry with shared status polling |
| `@code-aio/code-aio-experimental-forge-github` | yes | GitHub provider for the experimental forge registry, read through the GitHub CLI on the host |
| `@code-aio/code-aio-experimental-forge-session` | yes | Binds change requests to the Session that created, pushed, or tracked them |
| `@code-aio/code-aio-experimental-inspector` | yes | Experimental cross-realm CDP hub for Host debugging and Client Runtime inspection |
| `@code-aio/code-aio-experimental-ptc-runtime-python` | yes | CPython subprocess implementation of the Code AIO PTC execution seam |
| `@code-aio/code-aio-experimental-session-inspector` | no | Experimental virtualized Session log and live Chat group/node inspectors |
| `@code-aio/code-aio-experimental-speech-to-text` | yes | Experimental speech recognition with independently selectable providers |
| `@code-aio/code-aio-experimental-speech-to-text-sensevoice` | yes | Local SenseVoice ONNX transcription with a managed sherpa-onnx process |
| `@code-aio/code-aio-experimental-subagent-oar` | yes | Experimental one-shot subagents through OAR runtimes |
| `@code-aio/code-aio-experimental-tool-subagent-oar` | yes | Delegate standalone tasks to configured external subagent providers |
| `@code-aio/code-aio-experimental-tool-worktree` | no | Model tool that creates and enters a new Git worktree |
| `@code-aio/code-aio-experimental-translator` | yes | Machine translation with reusable Session results |
| `@code-aio/code-aio-experimental-worktree` | yes | Creates a named Git worktree and changes the calling Session working directory |
| `@code-aio/code-aio-hooks-claude-code` | yes | Bridge plugin: run a Claude Code hooks.json / settings hook config on the Code AIO interception seams |
| `@code-aio/code-aio-hooks-codex` | yes | Bridge plugin: run a Codex hooks.json hook config on the Code AIO interception seams |
| `@code-aio/code-aio-plugin-recommendations` | no | Official plugin suggestions with explicit user activation and persistent conversation decisions |
| `@code-aio/code-aio-session-title-all-prompts-llm` | yes | All-user-messages LLM provider plugin for Code AIO session titles |
| `@code-aio/code-aio-skill-badge` | no | Bundled code-aio badge skill provider for Code AIO |
| `@code-aio/code-aio-tool-ralph` | yes | Model-facing fresh-agent Ralph loop over the workflow and subagent seams |
| `@code-aio/code-aio-tool-session-query` | yes | Workspace-authorized model-facing session history search, trace, and event read tools |
| `@code-aio/code-aio-tool-terminal` | yes | Six model-facing persistent PTY tools with owner isolation and generic background-job integration |
| `@code-aio/code-aio-webhook` | no | Fire-and-forget webhook rule runtime that creates Workspace-backed Code AIO Sessions |
| `@code-aio/code-aio-webhook-github` | yes | Signed GitHub HTTP webhook adapter for the Code AIO webhook runtime |

## extensions

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-client-ui-cordis` | no | Cordis dynamic-plugin definition card: the keyed cordis_define tool row with its run/stop switch |
| `@code-aio/code-aio-cordis-client-runner` | no | Browser half of dynamic dual-half plugin packages: event subscription, closure evaluation, guard facade, and loader entries |
| `@code-aio/code-aio-cordis-host-runner` | yes | Dynamic package definition registry, host-half sandbox lifecycle, and invoke handler table for model-mounted dual-half packages |
| `@code-aio/code-aio-tool-cordis` | no | Read-only runtime API inspection for Harness plugin development |

## feedback

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-command-feedback` | no | Log-only session feedback: the record event, the sessionFeedback Host Remote, and the human-facing slash command |
| `@code-aio/code-aio-message-feedback` | yes | Canonical Session-log ratings and notes for finalized assistant messages |

## fs

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-fs-local` | yes | Local-filesystem implementation of the Code AIO filesystem seam (ctx.fs) |
| `@code-aio/code-aio-fs-observation-policy` | no | File-context policy plugin for the Code AIO — observed-state, read-before-edit, and version-guarded write/edit added over the ctx.fs provider seam through the fs/* event gate (no service API) |
| `@code-aio/code-aio-fs-sandbox` | yes | Sandbox-enforcing implementation of the Code AIO filesystem seam: fences write/edit by the per-call sandbox mode (read-only denies mutation, workspace-write contains it to the workspace + temp roots) while reads pass through |
| `@code-aio/code-aio-tool-fs` | yes | Model-facing filesystem tools (read, write, edit) over the Code AIO filesystem seam (ctx.fs) |
| `@code-aio/code-aio-tool-fs-search` | yes | Model-facing filesystem discovery tools (glob, grep) backed by the packaged ripgrep binary (@vscode/ripgrep) |
| `@code-aio/code-aio-tool-str-replace-editor` | yes | Model-facing view, create, literal replace, and line insert tool over the Harness filesystem service |

## goal

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-command-goal` | no | Human-facing slash command for persisted same-session goals |
| `@code-aio/code-aio-goal` | yes | Event-sourced same-session goal state and lifecycle service for Code AIO |
| `@code-aio/code-aio-goal-round-driver` | no | Race-fenced same-session goal-round driver |
| `@code-aio/code-aio-tool-goal` | yes | Model-facing same-session goal tools with execution-time authority checks |

## guard

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-repeat-tool-reminder` | yes | Repeat-tool-call guard plugin: advisory reminders when an agent loops on identical tool calls |
| `@code-aio/code-aio-tool-call-timeout-policy` | no | Tool-call timeout policy: a tools/execute wrapper that arms a per-tool deadline on exec.signal and returns TOOL_TIMEOUT when it wins |

## host

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-host-directory-picker-auto` | no | Adaptive chooser of the directory-picker seam: resolves the host situation at boot and mounts the native or browse backend for the Code AIO web GUI host |
| `@code-aio/code-aio-host-directory-picker-browse` | yes | In-app browsing backend of the directory-picker seam (listing/creation primitives over the host filesystem) |
| `@code-aio/code-aio-host-directory-picker-native` | no | Native-OS-chooser backend of the directory-picker seam for the Code AIO web GUI host |
| `@code-aio/code-aio-host-frontend-static` | yes | SPA dist server for the Web shell: owns the webserver fallback seat, serving explicit index entries and static assets with traversal rejection and 404 misses |
| `@code-aio/code-aio-host-open-in-app` | yes | Host half of open-in-app: resolved application catalog, icons, and the launch endpoint as three webServer routes |
| `@code-aio/code-aio-host-plugin-i18n` | yes | Translates plugin UI text and tool titles with the default model, caches the results on disk, and serves them over the pluginI18n Remote |
| `@code-aio/code-aio-host-plugin-inventory` | no | Read-only Remote projection of current Cordis Loader plugin state |
| `@code-aio/code-aio-host-product-telemetry-otel` | yes | Explicit product usage events exported through OpenTelemetry HTTP logs |
| `@code-aio/code-aio-host-webserver` | yes | Web route-registration plugin: HTTP and upgrade routes, per-Peer index transform taps, and static dist fallback |

## interaction

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-commands` | no | Plugin-owned human command registry for Code AIO UIs |
| `@code-aio/code-aio-permission-presets` | yes | User-facing permission presets (ctx.permissionPresets) for the Code AIO: one product-level Permissions select bundling the sandbox-mode and approval-policy knobs, written through to their own session events |
| `@code-aio/code-aio-tool-ask-user` | yes | Model-facing ask_user_question tool over the ctx.userQuestions seam |
| `@code-aio/code-aio-tool-capture-media` | no | User-approved camera and microphone capture tools and Host intake |
| `@code-aio/code-aio-user-approval` | yes | User-approval seam (ctx.approval) for the Code AIO: one-shot permission decisions dispatched to composed answerers over the approval/request waterfall, fail-closed by default |
| `@code-aio/code-aio-user-questions` | no | Abstract user-questions seam (ctx.userQuestions) for asking the human during agent runs |

## jobs

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-jobs-local` | yes | Process-local implementation of the Code AIO background job registry seam |
| `@code-aio/code-aio-tool-jobs` | yes | Model-facing background job control tools (job_output, job_list, job_kill) over the ctx.jobs registry |

## llm

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-llama-cpp` | yes | Download and verify GGUF models and supervise the bundled code-aio-llama-worker that serves them |
| `@code-aio/code-aio-llm` | no | Provider-neutral LLM service interface for Code AIO |
| `@code-aio/code-aio-llm-fallback` | yes | Model fallback chain for Code AIO: continue a failed reply on the next configured model, return to the chosen model when it is cheap to switch |
| `@code-aio/code-aio-llm-pi-ai` | yes | pi-ai-backed multi-provider adapter for the Code AIO LLM seam |
| `@code-aio/code-aio-llm-retry` | yes | Provider-routed LLM request retry policy for Code AIO |
| `@code-aio/code-aio-token-meter` | yes | Replay-aware token measurement service (ctx.tokenMeter) for Code AIO |

## lsp

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-lsp` | no | Abstract LSP capability seam (ctx.lsp) for the Code AIO — language-server provider registry keyed by branded id and extension mapping, order-independent per-query selection, normalized definition/references/implementation/hover requests and results, and the LspError taxonomy |
| `@code-aio/code-aio-lsp-stdio` | yes | Generic stdio language-server provider for the Code AIO LSP capability seam (ctx.lsp) — spawns configured servers, translates JSON-RPC, and serves transient-open goToDefinition/findReferences/goToImplementation/hover queries in the host filesystem namespace |
| `@code-aio/code-aio-tool-lsp` | yes | Model-facing lsp tool over the Code AIO LSP capability seam (ctx.lsp) — one read-only tool with goToDefinition/findReferences/goToImplementation/hover operations, one-based UTF-16 cursor coordinates, bounded location rendering, and hover normalization |

## mcp

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-mcp-client` | yes | MCP client bridge: connects to MCP servers and registers their tools on ctx.tools |
| `@code-aio/code-aio-mcp-manager` | yes | MCP server manager: a settings-driven fleet of mcp-client instances with runtime status, restart, and probe |
| `@code-aio/code-aio-mcp-resources` | no | Scoped MCP resource discovery and reading through shared model tools |

## plan

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-plan-mode` | yes | Logged per-agent plan mode with deployment guidance, a direct slash command, and a user-reviewed exit |

## preset

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-agent-preset` | yes | Declare an Agent capability composition in Cordis YAML |
| `@code-aio/code-aio-agent-preset-registry` | yes | Declarative Agent preset registry and profile-backed editing |
| `@code-aio/code-aio-persona` | yes | Composition-authored deployment persona section for Code AIO |

## ptc-runtime

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-ptc-runtime-node` | yes | Node PTC execution with async function, REPL and VM Script evaluators and optional retained state |

## sandbox

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-sandbox-local` | yes | Local process-sandbox backends for the Code AIO sandbox seam: bwrap, the npm-distributed landlock-run launcher, macOS Seatbelt, or the Windows ACL restricted-token runner — functionally probed, fail-closed |
| `@code-aio/code-aio-sandbox-policy` | yes | Per-call sandbox policy resolver and current model context: deployment fallbacks plus each session's mode and workspace root, shared by every enforcing capability family |

## schedule

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-schedule` | yes | Host-wide durable reminders with shared management and delivery to existing or new Sessions |
| `@code-aio/code-aio-tool-schedule` | no | Model-facing scheduled task tools (schedule_create, schedule_list, schedule_view, schedule_edit) over the Host ctx.schedule service |

## sdk

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-sdk-jsonrpc-server` | yes | Stdio JSON-RPC server plugin for out-of-process Code AIO SDK clients |

## session

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-message-quotes` | no | Selected-text quotation and Markdown blockquote presentation |
| `@code-aio/code-aio-session-checkpoint-policy` | no | Semantic session durability checkpoints before model requests and tool side effects |
| `@code-aio/code-aio-session-persistence-jsonl` | yes | JSONL durable session persistence backend for Code AIO |
| `@code-aio/code-aio-session-projection` | no | Session-projection seam: the merge-extensible projection type table, the provider contract, and the ctx.sessionProjections registry serving whole current values of log-derived per-session state |
| `@code-aio/code-aio-session-projection-cache` | yes | Persisted projection cache (ctx.sessionProjectionCache): durable per-session checkpoint records on the session_projcache storage domain (per-record layout), throttled write-behind, and the cached listing read |
| `@code-aio/code-aio-session-stats` | no | Whole-log conversation counts and wall times projection (sessionStats) for Code AIO |
| `@code-aio/code-aio-session-telemetry-otel` | yes | Feedback-authorized Session logs over byte-bounded OpenTelemetry HTTP requests |
| `@code-aio/code-aio-session-title` | yes | Log-backed session title service and provider registry for Code AIO |
| `@code-aio/code-aio-session-title-first-prompt-llm` | yes | First-message LLM provider plugin for Code AIO session titles |
| `@code-aio/code-aio-session-turn-outline` | no | Whole-log turn outline projection (turnOutline) for Code AIO |
| `@code-aio/code-aio-tool-working-directory` | no | Read and change the active Session working directory |
| `@code-aio/code-aio-working-directory` | yes | Session working directories with durable changes and model context |

## session-query

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-session-log-export` | yes | Web Session-log ZIP export and Session Markdown copy |
| `@code-aio/code-aio-session-query-sqlite` | yes | Concrete ctx.sessionQuery backend with SQLite FTS5 search |

## settings

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-settings` | no | Abstract user-settings seam (ctx.settings) for Code AIO |

## shell

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-bash-local` | yes | Local-subprocess implementation of the Code AIO bash executor seam |
| `@code-aio/code-aio-bash-sandbox` | yes | Sandbox-consuming implementation of the Code AIO bash executor seam (confines every command via ctx.sandbox, reports denial/enforcement result facts) |
| `@code-aio/code-aio-pwsh-local` | yes | Local PowerShell implementation of the Code AIO bash executor seam |
| `@code-aio/code-aio-pwsh-sandbox` | yes | Sandbox-consuming implementation of the Code AIO PowerShell executor seam (confines every command via ctx.sandbox, reports denial/enforcement result facts) |
| `@code-aio/code-aio-shell-env` | yes | Tool-independent managed CODE_AIO_* shell environment registry |
| `@code-aio/code-aio-tool-bash` | yes | Model-facing bash tool with optional generic background-job and sandbox-escalation support |
| `@code-aio/code-aio-tool-bash-persistent` | yes | Model-facing owner-scoped persistent Bash tool backed by the Harness PTY service |
| `@code-aio/code-aio-tool-pwsh` | yes | Model-facing pwsh tool over the bash executor seam |
| `@code-aio/code-aio-tool-pwsh-persistent` | yes | Model-facing owner-scoped persistent PowerShell tool backed by the Harness PTY service |

## skill

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-skill` | yes | Agent skill provider registry for Code AIO |
| `@code-aio/code-aio-skill-filesystem` | yes | Local filesystem skill provider for Code AIO |
| `@code-aio/code-aio-skill-office` | yes | Bundled Word, PowerPoint, and Excel workflows and LibreOffice Kit operations |
| `@code-aio/code-aio-tool-skill` | yes | Model-facing skill loading tool for Code AIO |
| `@code-aio/code-aio-tool-workspace-dependencies` | yes | The load_workspace_dependencies tool: absolute paths into a bundled Python, Node.js, and pnpm payload |

## spill

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-spill-local` | yes | Local-filesystem implementation of the Code AIO spill storage seam (private session-scoped files) |
| `@code-aio/code-aio-spill-policy` | yes | Token-budgeted tool-result retention with recoverable text and image paths |

## ssh

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-fs-ssh` | no | Filesystem provider over the shared POSIX SSH helper |
| `@code-aio/code-aio-sandbox-ssh` | no | Remote POSIX sandbox argv provider over the shared SSH helper |
| `@code-aio/code-aio-ssh` | yes | Shared OpenSSH connection and versioned POSIX remote helper |
| `@code-aio/code-aio-subprocess-ssh` | no | Subprocess and terminal provider over the shared POSIX SSH helper |

## storage

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-storage` | no | Storage hub (ctx.storage): named backend registry plus mounted data-form facilities for Code AIO |
| `@code-aio/code-aio-storage-domain` | yes | Domain data form (ctx.storage.domain): schema-validated, event-emitting KV domains over storage backends for Code AIO |
| `@code-aio/code-aio-storage-json` | yes | JSON file KV storage backend for the Code AIO storage hub |
| `@code-aio/code-aio-storage-sqlite` | yes | SQLite storage backend (kv facet) for the Code AIO storage hub |

## subagent

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-subagent` | yes | Abstract subagent seam (ctx.subagents): named-provider registry for delegating to child agents |
| `@code-aio/code-aio-subagent-acp` | yes | Out-of-process ACP subagent backend: drives a child agent in a spawned subprocess over the Agent Client Protocol |
| `@code-aio/code-aio-subagent-claude-code` | yes | One-shot Claude Code subagent provider over the official Agent SDK |
| `@code-aio/code-aio-subagent-codex` | yes | One-shot Codex subagent provider over the official app-server protocol |
| `@code-aio/code-aio-subagent-fork-in-process` | yes | In-process fork subagent backend: runs a child agent seeded with a prefix of the parent's log |
| `@code-aio/code-aio-subagent-code-aio-sdk` | yes | Out-of-process SDK subagent backend: drives a child Code AIO runtime subprocess over stdio JSON-RPC through the TypeScript SDK client |
| `@code-aio/code-aio-subagent-spawn-in-process` | yes | In-process spawn subagent backend: runs a fresh child agent on ctx.agents |
| `@code-aio/code-aio-tool-subagent` | yes | Model-facing subagent delegation tool over the ctx.subagents seam |
| `@code-aio/code-aio-tool-subagent-control` | yes | Shared messaging, interruption, and child discovery tools for subagents |

## subprocess

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-subprocess-local` | no | Local-subprocess implementation of the Code AIO subprocess seam |

## team

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-agent-team` | yes | Shared task DAG and change waits for subagent trees |
| `@code-aio/code-aio-tool-agent-team` | yes | Scoped model-facing Agent Teams tools over ctx.agentTeams |

## telemetry

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-otel` | no | Cordis service for independent ordinary-event and byte-bounded Session-log OTLP channels |

## terminal

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-terminal` | no | Persistent PTY session seam for the Code AIO — owner-scoped ids, backend registry, interactive sends, reads, signals, and awaited cleanup |
| `@code-aio/code-aio-terminal-bash` | yes | Persistent shell PTY backend over the Code AIO subprocess terminal primitive |

## test-support

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-llm-replay` | yes | Replay LLM plugin: short-circuits llm/stream with model chunks reconstructed from a recorded session JSONL (keyless snapshot tests) |

## todo

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-tool-todo` | yes | Model-facing todo_write tool over the Code AIO event-sourced session log |

## typert

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-typert-loader` | yes | Loader integration for generated Typert package contributions |

## web

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-tool-web` | yes | Model-facing web tools (web_search, web_fetch) over the Code AIO web capability seam (ctx.web) |
| `@code-aio/code-aio-web` | yes | Abstract web access capability seam (ctx.web) for the Code AIO — search/fetch provider registry, registration-order-independent selection, request/result vocabulary, and the WebError taxonomy |
| `@code-aio/code-aio-web-fetch-http` | yes | Anonymous HTTP(S) fetch provider for the Code AIO web capability seam (ctx.web) |
| `@code-aio/code-aio-web-search` | yes | Tokamak, Exa, Tavily, SearXNG, and You.com web search and fetch providers for the ctx.web capability seam, ported from Code AIO's web search plugin |

## workflow

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-tool-workflow` | yes | Model-facing workflow tool: run a JavaScript orchestration script over ctx.workflowEngine |
| `@code-aio/code-aio-workflow-ptc` | yes | Workflow orchestration in the shared sandboxed Node PTC runtime |

## workspace

| Package | Config | Description |
|---|---|---|
| `@code-aio/code-aio-workspace` | no | Workspace entity registry (ctx.workspaceRegistry): durable workspace records with validated session attachment over the domain data form for Code AIO |
