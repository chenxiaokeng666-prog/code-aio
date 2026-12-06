# Contributing to Code AIO

Thanks for your interest in Code AIO! It's an open-source project, and we welcome contributions of all sizes, from fixing a typo to adding a new plugin.

By taking part, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to contribute

- **Report bugs.** Open a [bug report](https://github.com/solana221325/code-aio/issues/new?template=1-bug-report.md). Include your OS, Node.js version, and steps to reproduce.
- **Suggest features.** Open a [feature request](https://github.com/solana221325/code-aio/issues/new?template=2-feature-request.md), or start a thread in [Discussions](https://github.com/solana221325/code-aio/discussions).
- **Improve the docs.** Fixes to [`docs/`](docs), READMEs, and tutorials are some of the most helpful contributions.
- **Fix issues.** Look for issues labeled [`good first issue`](https://github.com/solana221325/code-aio/labels/good%20first%20issue) or [`help wanted`](https://github.com/solana221325/code-aio/labels/help%20wanted).
- **Build plugins.** Code AIO is built to be extended. Plugins in this repository aren't more important than plugins from the community. Add the `code-aio-plugin` topic to your repository so others can find it.
- **Answer questions** in Issues and Discussions.

## Development setup

Requirements: Node.js 24.9 or later, pnpm (through Corepack), and Git 2.26 or later.

```sh
git clone https://github.com/solana221325/code-aio.git
cd code-aio
corepack enable
pnpm install
pnpm run build
pnpm code-aio web
```

The [development guide](docs/development.md) covers the full setup, Windows and WSL notes, the repository layout, and how CI is organized. For how the system fits together, read the [architecture documentation](docs/architecture.md).

## Making a pull request

1. **Discuss large changes first.** For a new feature, a large refactor, or an API change, open an issue first so we can agree on the approach.
2. **Fork the repository and create a branch** from `main`.
3. **Keep the change focused.** One logical change per pull request makes review faster.
4. **Add or update tests.** Put them next to the code you change. See the [testing guide](docs/testing.md).
5. **Run the checks locally:**

   ```sh
   pnpm run lint
   pnpm run typecheck
   pnpm test
   ```

6. **Update the docs** if you change user-visible behavior.
7. **Open the pull request** and fill in the template. Link any related issues, for example `Closes #123`.

A maintainer reviews every pull request. We may ask for changes. Please be patient, because this is a small project.

### Commit messages

Write the subject line in the imperative mood ("Add model picker", not "Added model picker") and keep it under about 72 characters. If the reason for the change isn't obvious, explain it in the body.

### AI-assisted contributions

You can use AI coding tools. If you do, you're still responsible for the change. Read and understand every line you submit, and make sure it passes the checks. [AGENTS.md](AGENTS.md) contains the project's instructions for AI coding agents.

## Reporting security issues

**Do not report security vulnerabilities in public issues.** Follow [SECURITY.md](SECURITY.md) instead.

## License

By contributing, you agree that your contributions are licensed under the project's [MIT License](LICENSE).
