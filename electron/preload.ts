import { contextBridge, ipcRenderer } from 'electron'
import type {
  AppState,
  ExportRequest,
  ExportResult,
  ImportedSource,
  ImportResult,
  ReaderSettings,
} from '../shared/types'

contextBridge.exposeInMainWorld('kindleMangaApi', {
  loadAppState: () => ipcRenderer.invoke('app:load-state') as Promise<AppState>,
  importSources: () => ipcRenderer.invoke('app:import-sources') as Promise<ImportResult[]>,
  rescanSource: (sourceId: string) =>
    ipcRenderer.invoke('app:rescan-source', sourceId) as Promise<ImportedSource>,
  chooseOutputDirectory: () =>
    ipcRenderer.invoke('app:choose-output-directory') as Promise<string | null>,
  updateSettings: (settings: Partial<ReaderSettings>) =>
    ipcRenderer.invoke('app:update-settings', settings) as Promise<ReaderSettings>,
  exportEpub: (request: ExportRequest) =>
    ipcRenderer.invoke('app:export-epub', request) as Promise<ExportResult>,
  revealInFinder: (targetPath: string) =>
    ipcRenderer.invoke('app:reveal-in-finder', targetPath) as Promise<void>,
  openSendToKindle: () => ipcRenderer.invoke('app:open-send-to-kindle') as Promise<void>,
})
