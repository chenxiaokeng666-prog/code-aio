# Code AIO

Code AIO is a private, internal agent harness built on [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) by [DeepSeek AI](https://deepseek.com). It is local-first and privacy-focused: it runs local models on your machine and any model provider you add.

It is built on an **everything-is-a-plugin** architecture and powered by [Cordis](https://github.com/cordiverse/cordis), whose design is described in [_A Programming Paradigm for Spatiotemporal Composability_](https://arxiv.org/abs/2608.25512).

## Local-first and privacy-focused

- **Local models.** Download an open-weight model such as Jan v3.5 4B and run it on your machine through the bundled llama.cpp worker. Sessions, settings, credentials, and models stay under the local Code AIO home directory (`~/.config/code-aio-alpha` unless `CODE_AIO_HOME` is set).
- **No telemetry.** Telemetry, product analytics, and usage reporting are not mounted in any profile.
- **Your own providers.** No cloud model ships. Add an OpenAI-compatible endpoint, Ollama, LM Studio, or another provider in **Settings → Models** to use other models.

Code AIO still contacts the network in these cases:

- Prompts go to the provider you added while a session uses one of its models. Select a local model to keep a session on your machine.
- `web_search` sends the query to Exa's hosted endpoint, or to the search provider you select.
- Model downloads come from Hugging Face and plugin installs from the npm registry, each only when you ask for them.

## Status

## Run

### Run from source


Requirements: Node.js 24.9 or later, pnpm, and a Git checkout. Run:

```sh
git clone https://github.com/locnguyen1986/code-aio.git
cd code-aio
pnpm install
pnpm run build
pnpm code-aio web
```

`pnpm code-aio web` starts the Web UI at `http://127.0.0.1:3080`, prints its URL, and opens it in the default browser for a local launch. Pass `--no-open` to run the server without opening a browser. It serves the artifacts from `pnpm run build` without rebuilding. See the [Web UI guide](docs/user/guide/index.md).

### Local models

The Web app needs the local model worker before it can offer local models. `make dev-web` builds the worker, then builds, serves, and rebuilds the Web app on source edits. The worker build needs a stable Rust toolchain, CMake 3.14 or later, and a C++17 compiler; see [native/llama-worker](native/llama-worker/README.md). Without the worker, the Web app still runs with the providers you add in **Settings → Models**.

## Documentation

Start with the [Web UI guide](docs/user/guide/index.md). Developers start with the [development guide](docs/development.md) and the [architecture documentation](docs/architecture.md); `make help` lists the Web and Desktop application commands.

For agents, follow [AGENTS.md](AGENTS.md).

## Support

Report bugs through [GitHub Issues](https://github.com/locnguyen1986/code-aio/issues).

## Citation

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

[MIT](LICENSE). Copyright (c) 2026 DeepSeek covers the original DeepSeek Harness; Copyright (c) 2026 Menlo Research covers its changes to DeepSeek Harness that Code AIO builds on.

Third-party dependencies and their licenses are disclosed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
