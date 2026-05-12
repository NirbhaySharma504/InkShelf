export type SourceKind = 'folder' | 'archive'
export type EntryKind = 'folder-images' | 'archive-images'
export type ReadingDirection = 'ltr' | 'rtl'

export interface ReaderSettings {
  author: string
  outputDirectory: string
  readingDirection: ReadingDirection
  maxWidth: number
  quality: number
}

export interface ChapterEntry {
  id: string
  name: string
  kind: EntryKind
  sourcePath: string
  pageCount: number
}

export interface ImportedSource {
  id: string
  name: string
  kind: SourceKind
  sourcePath: string
  suggestedTitle: string
  totalPages: number
  entries: ChapterEntry[]
  importedAt: string
}

export interface AppState {
  settings: ReaderSettings
  sources: ImportedSource[]
}

export interface ImportResult {
  id: string
  name: string
}

export interface ExportRequest {
  sourceId: string
  chapterIds: string[]
  title: string
  author: string
  outputDirectory: string
  readingDirection: ReadingDirection
  maxWidth: number
  quality: number
}

export interface ExportResult {
  outputPath: string
}
