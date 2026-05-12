import type {
  AppState,
  ExportRequest,
  ExportResult,
  ImportedSource,
  ImportResult,
  ReaderSettings,
} from '../shared/types'

declare global {
  interface Window {
    kindleMangaApi: {
      loadAppState: () => Promise<AppState>
      importSources: () => Promise<ImportResult[]>
      rescanSource: (sourceId: string) => Promise<ImportedSource>
      chooseOutputDirectory: () => Promise<string | null>
      updateSettings: (settings: Partial<ReaderSettings>) => Promise<ReaderSettings>
      exportEpub: (request: ExportRequest) => Promise<ExportResult>
      revealInFinder: (targetPath: string) => Promise<void>
      openSendToKindle: () => Promise<void>
    }
  }
}

export {}
