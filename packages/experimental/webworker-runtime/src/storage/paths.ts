/**
 * Virtual root of the worker host's in-memory filesystem. Kept
 * in one module so the process shim, the path/os shims, and the VFS image
 * collector cannot drift apart.
 */

/** Virtual filesystem root; `process.cwd()` and every absolute path start here. */
export const CODE_AIO_ROOT = '/code-aio'

/** `$CODE_AIO_HOME`: durable-state directory inside the image. */
export const CODE_AIO_HOME = `${CODE_AIO_ROOT}/home`

/** Flat, symlink-free package tree resolved by the worker module loader. */
export const CODE_AIO_NODE_MODULES = `${CODE_AIO_ROOT}/node_modules`

/** Image configuration directory: the VFS manifest and the shipped agent presets. */
export const CODE_AIO_CONFIG = `${CODE_AIO_ROOT}/config`

/** Default (empty) workspace directory. */
export const CODE_AIO_WORKSPACE = `${CODE_AIO_ROOT}/workspace`

/** Temporary directory reported by `os.tmpdir()`. */
export const CODE_AIO_TMP = `${CODE_AIO_ROOT}/tmp`
