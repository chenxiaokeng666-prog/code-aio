// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Welcome } from '../src/client/WelcomePage.tsx'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { resolveDesktopLocale } from '../src/locale.ts'
import type { WelcomeLocalModel } from '../src/welcome-api.ts'

const html = readFileSync(join(import.meta.dirname, '../renderer/welcome.html'), 'utf8')
afterEach(cleanup)

function mount(language = 'zh-CN') {
  cleanup()
  const api = {
    analytics: vi.fn(async (_event: string, _attributes: object) => {}),
    analyticsEnabled: async () => true,
    ...resolveDesktopLocale(language),
    skip: vi.fn<() => Promise<void>>().mockResolvedValue(undefined),
    startLocalModel: vi.fn<() => Promise<WelcomeLocalModel>>().mockResolvedValue({ phase: 'downloading', name: 'Jan v3.5 4B', totalBytes: 2_739_176_643 }),
    readLocalModel: vi.fn<() => Promise<WelcomeLocalModel | undefined>>().mockResolvedValue({ phase: 'downloading', name: 'Jan v3.5 4B', totalBytes: 2_739_176_643 }),
    cancelLocalModel: vi.fn<() => Promise<WelcomeLocalModel | undefined>>().mockResolvedValue({ phase: 'missing', name: 'Jan v3.5 4B', totalBytes: 2_739_176_643 }),
  }
  const mounted = render(<Welcome api={api} />)
  const button = (id: string) => document.querySelector<HTMLButtonElement>(id)!
  const copy = () => {
    const heading = document.querySelector('main')!.getAttribute('aria-labelledby')!
    return [
      document.title, document.querySelector('img')!.alt, document.getElementById(heading)!.textContent,
      ...heading === 'welcome-heading' ? [document.querySelector('#welcome-description')!.textContent] : [],
      ...[...document.querySelectorAll('button')].filter(item => item.closest('[hidden]') === null)
        .map(item => `${item.textContent || item.getAttribute('aria-label')}${item.disabled ? ' [disabled]' : ''}`),
      '',
    ].join('\n')
  }
  return { document, api, button, copy, unmount: mounted.unmount }
}

describe('desktop welcome presentation', () => {
  it.each(['zh-CN', 'en'])('renders the %s entry', async (language) => {
    const view = mount(language)
    expect(view.document.documentElement.lang).toBe(language)
    expect(view.document.querySelector('img')!.getAttribute('src')).toBe('assets/welcome-brand.svg')
    await expect(view.copy()).toMatchFileSnapshot(`./expected/welcome/${language}.expected.txt`)
  })

  it('skips from the entry without starting a download, once, and reports a refused skip there', async () => {
    const view = mount('en')
    view.api.skip.mockRejectedValueOnce(new Error('closed'))
    await act(async () => { fireEvent.click(view.button('#skip-entry')) })
    expect(screen.getByRole('alert').textContent).toBe(view.api.messages.welcomeContinueFailed)
    const skipped = Promise.withResolvers<undefined>()
    view.api.skip.mockReturnValue(skipped.promise)
    fireEvent.click(view.button('#skip-entry'))
    fireEvent.click(view.button('#skip-entry'))
    expect(view.button('#skip-entry').disabled).toBe(true)
    await act(async () => { skipped.resolve(undefined) })
    expect(view.api.skip).toHaveBeenCalledTimes(2)
    expect(view.api.startLocalModel).not.toHaveBeenCalled()
  })

  it('keeps visible copy in the shell dictionaries and denies network access', () => {
    expect([...html.matchAll(/>([^<]*\p{L}[^<]*)</gu)]).toEqual([])
    expect(html).toContain("default-src 'none'")
    expect(html).toContain("form-action 'none'")
  })
})

describe('local model setup', () => {
  const downloading = (receivedBytes: number): WelcomeLocalModel => ({
    phase: 'downloading', name: 'Jan v3.5 4B', totalBytes: 2_739_176_643,
    progress: { receivedBytes, totalBytes: 2_739_176_643, bytesPerSecond: 25_000_000 },
  })

  it('leads with the local download, starts it, and shows its progress', async () => {
    const view = mount('en')
    const entry = [...document.querySelectorAll('#entry-actions button')].map(item => item.id)
    expect(entry).toEqual(['local-model', 'skip-entry'])
    expect(view.button('#local-model').className).toBe('primary')
    await act(async () => { await Promise.resolve() })
    expect(document.querySelector('#local-size')!.textContent).toBe('Jan v3.5 4B · 2.7 GB download')
    view.api.readLocalModel.mockResolvedValue(downloading(1_000_000_000))
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    expect(view.api.startLocalModel).toHaveBeenCalledOnce()
    await act(async () => { await Promise.resolve() })
    expect(document.querySelector('#local-title')!.textContent).toBe('Setting up Jan v3.5 4B')
    expect(document.querySelector('#local-status')!.textContent).toBe('Downloading Jan v3.5 4B')
    expect(document.querySelector('#local-detail')!.textContent).toBe('36% · 1.0 GB of 2.7 GB · 25 MB/s · about 2 min left')
    await act(async () => { fireEvent.click(view.button('#local-background')) })
    expect(view.api.skip).toHaveBeenCalledOnce()
  })

  it('opens the Hub from the local download page while the download continues', async () => {
    const view = mount('en')
    view.api.readLocalModel.mockResolvedValue(downloading(1_000_000_000))
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    await act(async () => { await Promise.resolve() })
    await act(async () => { fireEvent.click(view.button('#local-hub')) })
    expect(view.api.skip).toHaveBeenCalledExactlyOnceWith('hub')
    expect(view.api.cancelLocalModel).not.toHaveBeenCalled()
  })

  it('cancels a running download and returns to the entry', async () => {
    const view = mount('en')
    view.api.startLocalModel.mockResolvedValue(downloading(10_000_000))
    view.api.readLocalModel.mockResolvedValue(downloading(10_000_000))
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    await act(async () => { fireEvent.click(view.button('#local-cancel')) })
    expect(view.api.cancelLocalModel).toHaveBeenCalledOnce()
    expect(view.api.skip).not.toHaveBeenCalled()
    expect(document.querySelector('#entry-actions')!.hasAttribute('hidden')).toBe(false)
  })

  it('keeps the download page when cancelling is refused', async () => {
    const view = mount('en')
    view.api.startLocalModel.mockResolvedValue(downloading(10_000_000))
    view.api.readLocalModel.mockResolvedValue(downloading(10_000_000))
    view.api.cancelLocalModel.mockRejectedValue(new Error('closed'))
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    await act(async () => { fireEvent.click(view.button('#local-cancel')) })
    expect(document.querySelector('#local-page')!.hasAttribute('hidden')).toBe(false)
    expect(view.button('#local-cancel').disabled).toBe(false)
  })

  it('offers to start chatting once the model runs', async () => {
    const view = mount('en')
    view.api.startLocalModel.mockResolvedValue(downloading(10_000_000))
    view.api.readLocalModel.mockResolvedValue(downloading(10_000_000))
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    expect(document.querySelector('#local-status')!.textContent).toBe('Downloading Jan v3.5 4B')
    view.api.readLocalModel.mockResolvedValue({ phase: 'running', name: 'Jan v3.5 4B', totalBytes: 1 })
    await act(async () => { await new Promise(resolve => setTimeout(resolve, 600)) })
    expect(document.querySelector('#local-status')!.textContent).toBe('Jan v3.5 4B is ready.')
    expect(document.querySelector('#local-progress')).toBeNull()
    await act(async () => { fireEvent.click(view.button('#local-start')) })
    expect(view.api.skip).toHaveBeenCalledOnce()
  })

  it('shows a failure with a retry and a way back', async () => {
    const view = mount('en')
    const failed: WelcomeLocalModel = { phase: 'failed', name: 'Jan v3.5 4B', totalBytes: 1, error: 'Could not download model: HTTP 404' }
    view.api.startLocalModel.mockResolvedValue(failed)
    view.api.readLocalModel.mockResolvedValue(failed)
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    expect(screen.getByRole('alert').textContent).toBe('Could not download model: HTTP 404')
    await act(async () => { fireEvent.click(view.button('#local-retry')) })
    expect(view.api.startLocalModel).toHaveBeenCalledTimes(2)
    fireEvent.click(view.button('#local-back'))
    expect(document.querySelector('#entry-actions')!.hasAttribute('hidden')).toBe(false)
  })

  it('treats a refused start as a failure', async () => {
    const view = mount('en')
    view.api.startLocalModel.mockRejectedValue(new Error('closed'))
    view.api.readLocalModel.mockResolvedValue(undefined)
    await act(async () => { fireEvent.click(view.button('#local-model')) })
    expect(document.querySelector('#local-status')!.textContent).toBe('The local model could not be set up.')
  })
})
