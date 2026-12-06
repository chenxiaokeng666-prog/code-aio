<div align="center">

# Code AIO

**An open-source, local-first AI agent harness where everything is a plugin.**

Run open-weight models on your own machine, bring any provider you like, and extend every part of the agent with plugins.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/node-%3E%3D24.9-339933?logo=node.js&logoColor=white)](package.json)
[![pnpm](https://img.shields.io/badge/pnpm-workspace-F69220?logo=pnpm&logoColor=white)](pnpm-workspace.yaml)
[![Status: developer preview](https://img.shields.io/badge/status-developer%20preview-orange.svg)](SAFETY.md)
[![GitHub stars](https://img.shields.io/github/stars/solana221325/code-aio?style=social)](https://github.com/solana221325/code-aio/stargazers)

[Quick start](#quick-start) · [Features](#features) · [Architecture](#architecture) · [Docs](#documentation) · [Contributing](#contributing) · [License](#license)

</div>

---

## Why Code AIO?

Most AI coding agents are closed, cloud-only, and hard to change. Code AIO takes the opposite approach:

- **Open source, MIT-licensed.** Read the code, fork it, ship it.
- **Local-first.** Your sessions, settings, credentials, and models stay on your machine.
- **No telemetry.** Code AIO has no product analytics or usage reporting in any profile.
- **Built to be changed.** The core is small. Tools, UI, model providers, and agent behavior are all plugins you can replace.

## Features

| | |
|---|---|
| 🧠 **Local models** | Download an open-weight model and run it on your machine through the bundled `llama.cpp` worker. |
| 🔌 **Any provider** | Add OpenAI-compatible endpoints, Ollama, LM Studio, or other providers in **Settings → Models**. No cloud model is preinstalled. |
| 🧩 **Everything is a plugin** | Built on [Cordis](https://github.com/cordiverse/cordis). Tools, panels, themes, and services load and unload at runtime. |
| 🖥️ **Web, desktop, and CLI** | Use it from a browser-based Web UI, an Electron desktop app, a headless CLI, or over ACP. |
| 🔒 **Permission controls** | Approval prompts and sandbox options for model-generated commands. See [SAFETY.md](SAFETY.md). |
| 🛠️ **Developer tooling** | TypeScript monorepo with unit, end-to-end, snapshot, and benchmark suites (Vitest). |

## Quick start

**Requirements:** Node.js 24.9 or later, [pnpm](https://pnpm.io), and Git.

```sh
git clone https://github.com/solana221325/code-aio.git
cd code-aio
pnpm install
pnpm run build
pnpm code-aio web
```

This starts the Web UI at **http://127.0.0.1:3080** and opens it in your default browser. Add `--no-open` to start the server without opening a browser. To learn the interface, see the [Web UI guide](docs/user/guide/index.md).

### Running local models

To use local models, you need the native model worker. Run `make dev-web` to build the worker, then build and serve the Web app with live rebuilds as you edit.

Building the worker requires a stable Rust toolchain, CMake 3.14 or later, and a C++17 compiler. See [native/llama-worker](native/llama-worker/README.md). Without the worker, Code AIO still works with any provider you add.

Run `make help` to list the Web and Desktop development commands.

## Privacy and network use

Code AIO keeps everything under its local home directory (`~/.config/code-aio-alpha`, or `CODE_AIO_HOME` if you set it). It connects to the network only in these cases:

| When | Where data goes |
|---|---|
| A session uses a model from a provider you added | That provider. Choose a local model to keep the session offline. |
| The agent calls `web_search` | Exa's hosted endpoint, or the search provider you choose. |
| You download a model | Hugging Face |
| You install a plugin | The npm registry |

## Architecture

```
┌────────────────────────────────────────────────────────────┐
│  Surfaces   Web UI  ·  Desktop (Electron)  ·  CLI / ACP    │
├────────────────────────────────────────────────────────────┤
│  Plugins    tools  ·  UI panels  ·  themes  ·  providers   │
├────────────────────────────────────────────────────────────┤
│  Core       agent loop  ·  sessions  ·  settings  ·  API   │
├────────────────────────────────────────────────────────────┤
│  Runtime    Cordis (spatiotemporal plugin composition)     │
├────────────────────────────────────────────────────────────┤
│  Models     llama.cpp worker  ·  any remote provider       │
└────────────────────────────────────────────────────────────┘
```

The plugin model follows [_A Programming Paradigm for Spatiotemporal Composability_](https://arxiv.org/abs/2608.25512).

### Repository layout

| Path | Contents |
|---|---|
| [`apps/`](apps) | Entry points: `cli`, `web`, `desktop`, `desktop-host`, and the host runtime |
| [`packages/`](packages) | Core libraries: API, gateway, agent, sessions, client UI, and more |
| [`plugins/`](plugins) | First-party plugins: browser, model hub, themes, notifications, and more |
| [`native/`](native) | Native components, including the `llama.cpp` model worker |
| [`python/`](python) | Python SDK |
| [`docs/`](docs) | User guides, architecture notes, and the Cordis tutorial |
| [`examples/`](examples) | Example plugins and integrations |
| [`benchmarks/`](benchmarks) | Performance benchmarks (see [BENCHMARK.md](BENCHMARK.md)) |

## Documentation

- **Users:** [Web UI guide](docs/user/guide/index.md)
- **Developers:** [Development guide](docs/development.md), [Architecture](docs/architecture.md), [Testing](docs/testing.md)
- **Plugin authors:** [Cordis primer](docs/cordis-primer.md) and [Cordis tutorial](docs/cordis-tutorial)
- **AI coding agents:** [AGENTS.md](AGENTS.md)

## Contributing

We welcome bug reports, feature ideas, documentation fixes, and plugins.

- 🐛 **Found a bug?** [Open an issue](https://github.com/solana221325/code-aio/issues).
- 💡 **Have an idea?** Start a discussion or open a feature request.
- 🧩 **Built a plugin?** Add the `code-aio-plugin` topic to your repository so others can find it.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before you open a pull request. Everyone in the community is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md). Report security issues privately as described in [SECURITY.md](SECURITY.md).

## Safety

Code AIO is **experimental developer-preview software**. It can run model-generated code and commands, load third-party plugins, and access the files, network, and credentials you make available to it. It has not had a security audit. Read [SAFETY.md](SAFETY.md) before you use it on important data.

## Acknowledgements

Code AIO builds on [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) by DeepSeek AI and on changes to it by Menlo Research. It is powered by [Cordis](https://github.com/cordiverse/cordis). Thanks to everyone who contributed to these projects.

If you use Code AIO in research, please cite the upstream project:

```bibtex
@misc{deepseek-harness2026,
  title={DeepSeek Harness: Everything is a Plugin},
  author={DeepSeek-AI},
  year={2026},
  publisher={GitHub},
  howpublished={\url{https://github.com/deepseek-ai/deepseek-harness}},
}
```

## License

Code AIO is released under the [MIT License](LICENSE).

The original DeepSeek Harness is Copyright (c) 2026 DeepSeek. Menlo Research's changes are Copyright (c) 2026 Menlo Research. [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) lists third-party dependencies and their licenses.
