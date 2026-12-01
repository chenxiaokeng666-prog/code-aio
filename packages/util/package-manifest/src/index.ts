/**
 * Public package manifest, plugin display types, and DSH package-name compatibility.
 * @module @code-aio/code-aio-package-manifest
 */

export { codeAioDeclaration, codeAioPackageName, codeAioSpecifier } from './dsh-compat.ts'

export type {
  CodeAioBundleManifest,
  CodeAioClientManifest,
  CodeAioEnginesManifest,
  CodeAioManifest,
  CodeAioPackageManifest,
  CodeAioProfileManifest,
  LocalizedText,
  PluginLocalizedMeta,
} from './types.ts'
