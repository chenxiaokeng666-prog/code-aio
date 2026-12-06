/** Desktop welcome presentation; Host operations stay in the preload. */
import { useEffect, useRef, useState } from 'react'
import type { WelcomeApi, WelcomeDestination, WelcomeLocalModel } from '../welcome-api.ts'

type Page = 'entry' | 'local'

/** How often the local model page re-reads the Host state. */
const LOCAL_POLL_MS = 500

/**
 * Fill `{name}` placeholders.
 * @param text - localized template.
 * @param params - values by placeholder name.
 * @returns the text.
 */
function fill(text: string, params: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (match, name: string) => params[name] ?? match)
}

/**
 * Describe the time a download still needs.
 * @param bytes - bytes still to arrive.
 * @param bytesPerSecond - recent rate, above 0.
 * @param m - localized copy.
 * @returns e.g. "about 3 min left".
 */
function remaining(bytes: number, bytesPerSecond: number, m: WelcomeApi['messages']): string {
  const seconds = Math.max(0, bytes) / bytesPerSecond
  return seconds < 60 ? m.welcomeLocalEtaSoon : fill(m.welcomeLocalEtaMinutes, { minutes: String(Math.ceil(seconds / 60)) })
}

/**
 * Format a byte count for people.
 * @param bytes - size in bytes.
 * @returns e.g. "2.7 GB" or "23 MB".
 */
function formatBytes(bytes: number): string {
  if (bytes >= 1e9) return `${(bytes / 1e9).toFixed(1)} GB`
  if (bytes >= 1e6) return `${Math.round(bytes / 1e6)} MB`
  return `${Math.max(0, Math.round(bytes / 1e3))} KB`
}

/**
 * Render the standalone welcome flow: install the first-run local model, or enter the workspace and
 * configure a model provider there.
 * @param props.api - isolated preload API.
 * @returns welcome pages with fixed bottom actions.
 */
export function Welcome({ api }: { api: WelcomeApi }) {
  const { messages: m } = api
  const [page, setPage] = useState<Page>('entry')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const busyRef = useRef(false)
  const mounted = useRef(true)
  const entryButton = useRef<HTMLButtonElement>(null)
  const focusEntry = useRef(false)
  const [local, setLocal] = useState<WelcomeLocalModel | undefined>()
  const [localFailed, setLocalFailed] = useState(false)
  const [offer, setOffer] = useState<WelcomeLocalModel | undefined>()
  const [cancellingLocal, setCancellingLocal] = useState(false)

  useEffect(() => {
    mounted.current = true
    document.documentElement.lang = api.id
    document.title = m.welcomeTitle
    return () => { mounted.current = false }
  }, [api, m.welcomeTitle])

  useEffect(() => {
    if (page === 'entry' && focusEntry.current) {
      focusEntry.current = false
      entryButton.current?.focus()
    }
  }, [page])

  useEffect(() => {
    if (page !== 'local') return
    let stopped = false
    const poll = (): void => {
      void api.readLocalModel().then((state) => {
        if (!stopped && mounted.current) setLocal(state)
      }).catch((_closedChannel: unknown) => {
        // The next poll retries; a closed channel means the window is closing.
      })
    }
    const timer = setInterval(poll, LOCAL_POLL_MS)
    poll()
    return () => { stopped = true; clearInterval(timer) }
  }, [page, api])

  // The entry names the first-run model and its size before the download is committed.
  useEffect(() => {
    void api.readLocalModel().then((state) => {
      if (mounted.current) setOffer(state)
    }).catch((_closedChannel: unknown) => {
      // Without the size the entry still offers the download.
    })
  }, [api])

  async function skip(open?: WelcomeDestination) {
    if (busyRef.current) return
    busyRef.current = true
    setBusy(true)
    setError('')
    try {
      await api.skip(open)
    } catch {
      if (mounted.current) setError(m.welcomeContinueFailed)
    } finally {
      busyRef.current = false
      if (mounted.current) setBusy(false)
    }
  }
  async function startLocal() {
    setPage('local')
    setLocalFailed(false)
    try {
      const state = await api.startLocalModel()
      if (mounted.current) setLocal(state)
    } catch {
      if (mounted.current) setLocalFailed(true)
    }
  }
  async function cancelLocal() {
    setCancellingLocal(true)
    try {
      const state = await api.cancelLocalModel()
      if (!mounted.current) return
      setOffer(previous => state ?? previous)
      setLocal(undefined)
      focusEntry.current = true
      setPage('entry')
    } catch {
      // The download keeps running and its progress stays on screen, so cancelling can be retried.
    } finally {
      if (mounted.current) setCancellingLocal(false)
    }
  }

  const heading = page === 'entry' ? 'welcome-heading' : 'local-title'
  const localPhase = localFailed ? 'failed' : local?.phase ?? 'checking'
  const localName = local?.name ?? ''
  const localBusy = localPhase === 'downloading' || localPhase === 'starting' || localPhase === 'installed' || localPhase === 'checking'
  const localProgress = localPhase === 'downloading' ? local?.progress : undefined
  const localStatus = localPhase === 'running' ? fill(m.welcomeLocalReady, { name: localName })
    : localPhase === 'failed' ? m.welcomeLocalFailed
      : localPhase === 'starting' || localPhase === 'installed' ? fill(m.welcomeLocalStarting, { name: localName })
        : fill(m.welcomeLocalDownloading, { name: localName })
  const localDetail = localProgress === undefined ? '' : [
    fill(m.welcomeLocalProgress, {
      percent: String(Math.min(100, Math.floor((localProgress.receivedBytes / Math.max(localProgress.totalBytes, 1)) * 100))),
      received: formatBytes(localProgress.receivedBytes), total: formatBytes(localProgress.totalBytes),
    }),
    ...localProgress.bytesPerSecond > 0 ? [fill(m.welcomeLocalSpeed, { speed: formatBytes(localProgress.bytesPerSecond) })] : [],
    ...localProgress.bytesPerSecond > 0
      ? [remaining(localProgress.totalBytes - localProgress.receivedBytes, localProgress.bytesPerSecond, m)]
      : [],
  ].join(' · ')

  return <>
    <div className="titlebar" aria-hidden="true" />
    <main className="welcome" aria-labelledby={heading}>
      <img className="brand" src="assets/welcome-brand.svg" alt={m.welcomeBrand} width="472" height="40" />
      <div id="tagline" className="tagline" hidden={page !== 'entry'}>
        <h1 id="welcome-heading"><span>{m.welcomeTaglineBefore}</span><em>{m.welcomeTaglineBrand}</em><span>{m.welcomeTaglineAfter}</span></h1>
        <p id="welcome-description">{m.welcomeDescription}</p>
      </div>
      <section id="local-page" className="key-heading" hidden={page !== 'local'} aria-live="polite">
        <h1 id="local-title">{fill(m.welcomeLocalTitle, { name: localName })}</h1>
        <p id="local-status">{localStatus}</p>
        {localProgress !== undefined && <>
          <progress id="local-progress" value={localProgress.receivedBytes} max={Math.max(localProgress.totalBytes, 1)} aria-label={localStatus} />
          <p id="local-detail">{localDetail}</p>
        </>}
        {localPhase === 'failed' && local?.error !== undefined && <p id="local-error" className="key-error" role="alert">{local.error}</p>}
        {localPhase !== 'failed' && <p id="local-description">{m.welcomeLocalDescription}</p>}
      </section>
      <div id="local-actions" className="actions" hidden={page !== 'local'}>
        {localPhase === 'running' && <button id="local-start" className="primary" type="button" onClick={() => { void skip() }}>{m.welcomeLocalStart}</button>}
        {localPhase === 'failed' && <button id="local-retry" className="primary" type="button" onClick={() => { void startLocal() }}>{m.welcomeLocalRetry}</button>}
        {localBusy && <button id="local-background" className="secondary" type="button" disabled={busy} onClick={() => { void skip() }}>{m.welcomeLocalBackground}</button>}
        {/* The first-run model keeps downloading; the Hub lists it beside the rest of the catalog. */}
        {localPhase !== 'failed' && <button id="local-hub" className="back" type="button" disabled={busy} onClick={() => { void skip('hub') }}>{m.welcomeLocalHub}</button>}
        {localPhase === 'downloading' && <button id="local-cancel" className="back" type="button" disabled={busy || cancellingLocal} onClick={() => { void cancelLocal() }}>{m.welcomeLocalCancel}</button>}
        {!localBusy && localPhase !== 'running' && <button id="local-back" className="back" type="button" onClick={() => { setPage('entry') }}>{m.welcomeLocalBack}</button>}
      </div>
      <div id="entry-actions" className="actions" hidden={page !== 'entry'}>
        <button ref={entryButton} id="local-model" className="primary" type="button" title={m.welcomeLocalHint}
          aria-describedby={offer === undefined ? undefined : 'local-size'} onClick={() => { void startLocal() }}>{m.welcomeLocalModel}</button>
        {offer !== undefined && <p id="local-size" className="hint">{fill(m.welcomeLocalSize, { name: offer.name, size: formatBytes(offer.totalBytes) })}</p>}
        <div className="links">
          <button id="skip-entry" className="back" type="button" disabled={busy} onClick={() => { void skip() }}>{m.welcomeKeyLater}</button>
        </div>
        <p id="entry-error" className="hint" role="alert" hidden={error === ''}>{error}</p>
      </div>
    </main>
  </>
}
