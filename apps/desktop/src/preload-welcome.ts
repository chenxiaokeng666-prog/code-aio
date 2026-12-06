/** Localized welcome copy and local model actions. */

import { contextBridge, ipcRenderer } from 'electron'
import { resolveDesktopLocale } from './locale.ts'
import { WELCOME_IPC, type WelcomeApi, type WelcomeLocalModel } from './welcome-api.ts'

const prefix = '--code-aio-welcome-locale='
const locale = process.argv.find(argument => argument.startsWith(prefix))?.slice(prefix.length)
if (locale === undefined) throw new Error('desktop welcome: missing window locale')
const api: WelcomeApi = {
  ...resolveDesktopLocale(locale),
  analytics: async (eventName, attributes) => {
    if (await api.analyticsEnabled()) await ipcRenderer.invoke(WELCOME_IPC.analytics, eventName, attributes)
  },
  analyticsEnabled: () => ipcRenderer.invoke(WELCOME_IPC.analyticsEnabled) as Promise<boolean>,
  skip: open => ipcRenderer.invoke(WELCOME_IPC.skip, open) as Promise<void>,
  startLocalModel: () => ipcRenderer.invoke(WELCOME_IPC.localStart) as Promise<WelcomeLocalModel>,
  readLocalModel: () => ipcRenderer.invoke(WELCOME_IPC.localState) as Promise<WelcomeLocalModel | undefined>,
  cancelLocalModel: () => ipcRenderer.invoke(WELCOME_IPC.localCancel) as Promise<WelcomeLocalModel | undefined>,
}
contextBridge.exposeInMainWorld('codeAioWelcome', api)
