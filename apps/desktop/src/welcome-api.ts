/** Operations available to the isolated native welcome renderer. */

import type { ProductEventMap } from '@code-aio/code-aio-client-product-analytics/types'
import type { DesktopLocale } from './locale.ts'

/** Private native welcome channels, installed only while its window exists. */
export const WELCOME_IPC = {
  analytics: 'code-aio-welcome:analytics',
  analyticsEnabled: 'code-aio-welcome:analytics-enabled',
  skip: 'code-aio-welcome:skip',
  localStart: 'code-aio-welcome:local-start',
  localState: 'code-aio-welcome:local-state',
  localCancel: 'code-aio-welcome:local-cancel',
} as const

/** What the welcome window shows of the local model setup: a path-free subset of the Host's llama.cpp state. */
export interface WelcomeLocalModel {
  /** Host lifecycle phase (`missing`, `downloading`, `starting`, `running`, `failed`, …). */
  readonly phase: string
  /** Model being installed or run. */
  readonly name: string
  /** Bytes of the first-run model download. */
  readonly totalBytes: number
  /** Present while downloading. */
  readonly progress?: {
    readonly receivedBytes: number
    readonly totalBytes: number
    readonly bytesPerSecond: number
  }
  /** Present in `failed`. */
  readonly error?: string
}

/** Workspace page Welcome can open on arrival: the local model Hub. */
export type WelcomeDestination = 'hub'

type WelcomeEventName = 'auth_page_view' | 'auth_page_click'

/** Host-owned operations used by the welcome window. */
export interface WelcomeOperations {
  /** @param eventName - allowed welcome event. @param attributes - approved fields without credentials. */
  analytics?<K extends WelcomeEventName>(eventName: K, attributes: ProductEventMap[K]): Promise<void>
  /** @returns the Host's current effective collection policy. */
  analyticsEnabled(): Promise<boolean>
  /** @returns the local model state after asking the Host to download and start the first-run model. */
  startLocalModel(): Promise<WelcomeLocalModel>
  /** @returns the local model state, or undefined when this build has no local model. */
  readLocalModel(): Promise<WelcomeLocalModel | undefined>
  /** @returns the local model state after the first-run download stopped. */
  cancelLocalModel(): Promise<WelcomeLocalModel | undefined>
  /**
   * Enter the workspace without writing an onboarding-completion setting.
   * @param open - workspace page to show on arrival; the chat when omitted.
   * @returns completion after the workspace opens.
   */
  skip(open?: WelcomeDestination): Promise<void>
}

/** The renderer receives localized copy and the welcome operations. */
export type WelcomeApi = DesktopLocale & WelcomeOperations

/** Model access facts supplied at cold start. */
export interface WelcomeAuthentication {
  /** Some configured model provider has a stored credential. */
  readonly hasApiKey: boolean
  /** A local model is installed, so the workspace can serve without a cloud provider. */
  readonly hasLocalModel?: boolean
}

/**
 * Decide whether startup shows the welcome entry.
 * @param authentication - stored provider credential and local model facts.
 * @returns true only when no provider credential is stored and no local model is installed.
 */
export function needsWelcome(authentication: WelcomeAuthentication): boolean {
  return !authentication.hasApiKey && authentication.hasLocalModel !== true
}
