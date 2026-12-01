/**
 * Package-name compatibility for plugins published against DeepSeek Harness.
 * @param name - package name, possibly under `@deepseek-ai/`.
 * @returns the Code AIO package name, or the input when it has no Code AIO counterpart.
 */
export function codeAioPackageName(name: string): string {
  if (name === '@deepseek-ai/cordis' || name === '@deepseek-ai/cosmokit'
    || name === '@deepseek-ai/schemastery' || name.startsWith('@deepseek-ai/cordis-plugin-')) {
    return `@code-aio/${name.slice('@deepseek-ai/'.length)}`
  }
  if (name.startsWith('@deepseek-ai/dsh-')) return `@code-aio/code-aio-${name.slice('@deepseek-ai/dsh-'.length)}`
  return name
}

/**
 * Preserve a package export subpath while translating its DSH package root.
 * @param specifier - import specifier, possibly with an export subpath.
 * @returns the specifier with its package root translated.
 */
export function codeAioSpecifier(specifier: string): string {
  if (!specifier.startsWith('@deepseek-ai/')) return specifier
  const start = specifier.indexOf('/', '@deepseek-ai/'.length)
  const root = start < 0 ? specifier : specifier.slice(0, start)
  const translated = codeAioPackageName(root)
  return translated === root ? specifier : translated + (start < 0 ? '' : specifier.slice(start))
}

/**
 * Prefer Code AIO declarations; accept the legacy declaration only when Code AIO has none.
 * @param manifest - package manifest with a `code-aio` or legacy `dsh` block.
 * @returns the `code-aio` block, else the `dsh` block, else undefined.
 */
export function codeAioDeclaration<T>(manifest: { codeAio?: T; dsh?: T }): T | undefined {
  return manifest.codeAio ?? manifest.dsh
}
