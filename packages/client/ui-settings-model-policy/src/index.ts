/**
 * Agent loop settings, node half. The browser half ships via exports["./client"];
 * the Host work lives in `@code-aio/code-aio-llm-fallback` (namespace `model-fallback`)
 * and `@code-aio/code-aio-compaction-basic/settings` (namespace `compaction-settings`).
 */

/** Host plugin body: no Host behavior for this UI plugin. */
export function apply(): void {}
