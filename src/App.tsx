import { useEffect, useMemo, useState } from 'react'
import './App.css'
import type {
  AppState,
  ExportRequest,
  ImportedSource,
  ReaderSettings,
} from '../shared/types'

const defaultSettings: ReaderSettings = {
  author: 'Unknown Creator',
  outputDirectory: '',
  readingDirection: 'rtl',
  maxWidth: 1400,
  quality: 80,
}

const layerLabels = [
  'Import: HakuNeko chapter folders',
  'Pick: choose chapters to export',
  'Build: Kindle-ready EPUB output',
  'Share: open Send to Kindle',
]

function formatSourceSubtitle(source: ImportedSource) {
  const chapterLabel = source.entries.length === 1 ? 'chapter' : 'chapters'
  return `${source.entries.length} ${chapterLabel} • ${source.totalPages} pages`
}

function App() {
  const [appState, setAppState] = useState<AppState>({
    settings: defaultSettings,
    sources: [],
  })
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null)
  const [metadata, setMetadata] = useState({
    title: '',
    author: defaultSettings.author,
  })
  const [busyLabel, setBusyLabel] = useState('')
  const [banner, setBanner] = useState('')
  const [lastExportPath, setLastExportPath] = useState('')
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([])
  const [rangeStart, setRangeStart] = useState('')
  const [rangeEnd, setRangeEnd] = useState('')

  function syncSelection(
    sourceId: string | null,
    sources: ImportedSource[],
    author: string,
  ) {
    setSelectedSourceId(sourceId)

    const source = sources.find((item) => item.id === sourceId) ?? null
    setMetadata({
      title: source?.suggestedTitle ?? '',
      author,
    })
    setSelectedChapterIds(source?.entries.map((entry) => entry.id) ?? [])
    setRangeStart('')
    setRangeEnd('')
  }

  useEffect(() => {
    void (async () => {
      const state = await window.kindleMangaApi.loadAppState()
      setAppState({
        settings: { ...defaultSettings, ...state.settings },
        sources: state.sources,
      })
      syncSelection(state.sources[0]?.id ?? null, state.sources, state.settings.author)
    })()
  }, [])

  const selectedSource = useMemo(
    () => appState.sources.find((source) => source.id === selectedSourceId) ?? null,
    [appState.sources, selectedSourceId],
  )

  async function refreshState(nextSelection?: string) {
    const state = await window.kindleMangaApi.loadAppState()
    setAppState({
      settings: { ...defaultSettings, ...state.settings },
      sources: state.sources,
    })

    const fallbackSelection = nextSelection ?? state.sources[0]?.id ?? null
    syncSelection(fallbackSelection, state.sources, state.settings.author)
  }

  async function handleImport() {
    setBusyLabel('Importing manga sources...')
    setBanner('')

    try {
      const imported = await window.kindleMangaApi.importSources()
      await refreshState(imported[0]?.id)

      const importedCount = imported.length
      if (importedCount > 0) {
        setBanner(
          importedCount === 1
            ? `Imported ${imported[0].name}.`
            : `Imported ${importedCount} sources.`,
        )
      }
    } catch (error) {
      setBanner(error instanceof Error ? error.message : 'Import failed.')
    } finally {
      setBusyLabel('')
    }
  }

  async function handleRescan(source: ImportedSource) {
    setBusyLabel(`Rescanning ${source.name}...`)
    setBanner('')

    try {
      const refreshed = await window.kindleMangaApi.rescanSource(source.id)
      await refreshState(refreshed.id)
      setBanner(`Rescanned ${refreshed.name}.`)
    } catch (error) {
      setBanner(error instanceof Error ? error.message : 'Rescan failed.')
    } finally {
      setBusyLabel('')
    }
  }

  async function handleChooseOutput() {
    const directory = await window.kindleMangaApi.chooseOutputDirectory()
    if (!directory) {
      return
    }

    const settings = await window.kindleMangaApi.updateSettings({
      outputDirectory: directory,
    })
    setAppState((current) => ({ ...current, settings }))
  }

  async function handleSettingChange(
    key: keyof ReaderSettings,
    value: ReaderSettings[keyof ReaderSettings],
  ) {
    const settings = await window.kindleMangaApi.updateSettings({
      [key]: value,
    })
    setAppState((current) => ({ ...current, settings }))
  }

  async function handleExport() {
    if (!selectedSource) {
      return
    }

    if (selectedChapterIds.length === 0) {
      setBanner('Select at least one chapter to export.')
      return
    }

    setBusyLabel(`Building EPUB for ${selectedSource.name}...`)
    setBanner('')

    const request: ExportRequest = {
      sourceId: selectedSource.id,
      chapterIds: selectedChapterIds,
      title: metadata.title.trim() || selectedSource.suggestedTitle,
      author: metadata.author.trim() || appState.settings.author,
      outputDirectory: appState.settings.outputDirectory,
      readingDirection: appState.settings.readingDirection,
      maxWidth: appState.settings.maxWidth,
      quality: appState.settings.quality,
    }

    try {
      const result = await window.kindleMangaApi.exportEpub(request)
      setLastExportPath(result.outputPath)
      setBanner(`EPUB created at ${result.outputPath}`)
    } catch (error) {
      setBanner(error instanceof Error ? error.message : 'Export failed.')
    } finally {
      setBusyLabel('')
    }
  }

  function toggleChapterSelection(chapterId: string) {
    setSelectedChapterIds((current) =>
      current.includes(chapterId)
        ? current.filter((entry) => entry !== chapterId)
        : [...current, chapterId],
    )
  }

  function selectAllChapters() {
    if (!selectedSource) {
      return
    }
    setSelectedChapterIds(selectedSource.entries.map((entry) => entry.id))
  }

  function clearChapterSelection() {
    setSelectedChapterIds([])
  }

  function applyChapterRange() {
    if (!selectedSource) {
      return
    }

    const total = selectedSource.entries.length
    const start = Number(rangeStart)
    const end = Number(rangeEnd)

    if (!Number.isInteger(start) || !Number.isInteger(end)) {
      setBanner('Enter whole numbers for the chapter range.')
      return
    }

    if (start < 1 || end < 1 || start > total || end > total) {
      setBanner(`Range must be between 1 and ${total}.`)
      return
    }

    const normalizedStart = Math.min(start, end)
    const normalizedEnd = Math.max(start, end)
    const nextSelection = selectedSource.entries
      .slice(normalizedStart - 1, normalizedEnd)
      .map((entry) => entry.id)
    setSelectedChapterIds(nextSelection)
    setBanner(`Selected chapters ${normalizedStart}-${normalizedEnd}.`)
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">Chapter-to-Kindle workflow</p>
          <h1>InkShelf — clean, fast comic-to-Kindle exports.</h1>
          <p className="hero-copy">
            Import chapter folders, choose what to include, and export a
            Paperwhite-friendly EPUB in one pass.
          </p>
        </div>
        <div className="layer-grid">
          {layerLabels.map((label, index) => (
            <div className={`layer-card layer-${index + 1}`} key={label}>
              <span>Layer {index + 1}</span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="content-grid">
        <aside className="sidebar card">
          <div className="section-header">
            <div>
              <p className="eyebrow">Library</p>
              <h2>Imported sources</h2>
            </div>
            <button className="primary-button" type="button" onClick={() => void handleImport()}>
              Import chapters
            </button>
          </div>

          <div className="source-list">
            {appState.sources.length === 0 ? (
              <div className="empty-state">
                <p>No chapters loaded yet.</p>
                  <span>Import a chapter folder or a CBZ archive.</span>
              </div>
            ) : (
              appState.sources.map((source) => (
                <button
                  className={`source-card ${source.id === selectedSourceId ? 'selected' : ''}`}
                  key={source.id}
                  type="button"
                  onClick={() => syncSelection(source.id, appState.sources, appState.settings.author)}
                >
                  <strong>{source.name}</strong>
                  <span>{formatSourceSubtitle(source)}</span>
                  <code>{source.kind.toUpperCase()}</code>
                </button>
              ))
            )}
          </div>
        </aside>

        <section className="workspace">
          <div className="card">
            <div className="section-header">
              <div>
                <p className="eyebrow">Settings</p>
                <h2>Kindle output profile</h2>
              </div>
            </div>

            <div className="settings-grid">
              <label>
                <span>Default author</span>
                <input
                  value={appState.settings.author}
                  onChange={(event) =>
                    void handleSettingChange('author', event.target.value)
                  }
                />
              </label>

              <label>
                <span>Reading direction</span>
                <select
                  value={appState.settings.readingDirection}
                  onChange={(event) =>
                    void handleSettingChange('readingDirection', event.target.value as 'ltr' | 'rtl')
                  }
                >
                  <option value="rtl">Right to left</option>
                  <option value="ltr">Left to right</option>
                </select>
              </label>

              <label>
                <span>Max page width</span>
                <input
                  min={600}
                  max={2200}
                  step={50}
                  type="number"
                  value={appState.settings.maxWidth}
                  onChange={(event) =>
                    void handleSettingChange('maxWidth', Number(event.target.value))
                  }
                />
              </label>

              <label>
                <span>JPEG quality</span>
                <input
                  min={45}
                  max={95}
                  step={1}
                  type="number"
                  value={appState.settings.quality}
                  onChange={(event) =>
                    void handleSettingChange('quality', Number(event.target.value))
                  }
                />
              </label>

              <label className="output-field">
                <span>Output directory</span>
                <div className="output-picker">
                  <input readOnly value={appState.settings.outputDirectory || 'Choose an export folder'} />
                  <button type="button" onClick={() => void handleChooseOutput()}>
                    Browse
                  </button>
                </div>
              </label>
            </div>
          </div>

          <div className="card detail-card">
            <div className="section-header">
              <div>
                <p className="eyebrow">Export</p>
                <h2>{selectedSource ? selectedSource.name : 'Select a source'}</h2>
              </div>

              {selectedSource ? (
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => void handleRescan(selectedSource)}
                >
                  Rescan source
                </button>
              ) : null}
            </div>

            {!selectedSource ? (
              <div className="empty-state large">
                <p>The export view will fill in once you import a manga source.</p>
                <span>The guaranteed layer handles local folders and CBZ right now.</span>
              </div>
            ) : (
              <>
                <div className="metadata-grid">
                  <label>
                    <span>Book title</span>
                    <input
                      value={metadata.title}
                      onChange={(event) =>
                        setMetadata((current) => ({ ...current, title: event.target.value }))
                      }
                    />
                  </label>

                  <label>
                    <span>Book author</span>
                    <input
                      value={metadata.author}
                      onChange={(event) =>
                        setMetadata((current) => ({ ...current, author: event.target.value }))
                      }
                    />
                  </label>
                </div>

                <div className="chapter-panel">
                  <div className="chapter-panel-header">
                    <strong>Chapter selection</strong>
                    <span>{selectedChapterIds.length} selected</span>
                  </div>

                  <div className="secondary-actions">
                    <button
                      className="secondary-button"
                      type="button"
                      onClick={selectAllChapters}
                    >
                      Select all
                    </button>
                    <button
                      className="secondary-button"
                      type="button"
                      onClick={clearChapterSelection}
                    >
                      Clear
                    </button>
                  </div>

                  <div className="range-picker">
                    <label>
                      <span>From</span>
                      <input
                        inputMode="numeric"
                        min={1}
                        max={selectedSource.entries.length}
                        placeholder="1"
                        value={rangeStart}
                        onChange={(event) => setRangeStart(event.target.value)}
                      />
                    </label>
                    <label>
                      <span>To</span>
                      <input
                        inputMode="numeric"
                        min={1}
                        max={selectedSource.entries.length}
                        placeholder={String(selectedSource.entries.length)}
                        value={rangeEnd}
                        onChange={(event) => setRangeEnd(event.target.value)}
                      />
                    </label>
                    <button
                      className="secondary-button"
                      type="button"
                      onClick={applyChapterRange}
                    >
                      Apply range
                    </button>
                  </div>

                  <div className="chapter-list">
                    {selectedSource.entries.map((entry) => (
                      <label className="chapter-checkbox" key={entry.id}>
                        <input
                          checked={selectedChapterIds.includes(entry.id)}
                          type="checkbox"
                          onChange={() => toggleChapterSelection(entry.id)}
                        />
                        <div>
                          <strong>{entry.name}</strong>
                          <span>{entry.pageCount} pages</span>
                        </div>
                        <code>{entry.kind.toUpperCase()}</code>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="action-row">
                  <div className="action-stack">
                    <button
                      className="primary-button large"
                      type="button"
                      disabled={
                        !appState.settings.outputDirectory ||
                        selectedChapterIds.length === 0 ||
                        Boolean(busyLabel)
                      }
                      onClick={() => void handleExport()}
                    >
                      Build Kindle EPUB
                    </button>

                    <div className="secondary-actions">
                      <button
                        className="secondary-button"
                        type="button"
                        disabled={!lastExportPath}
                        onClick={() => void window.kindleMangaApi.revealInFinder(lastExportPath)}
                      >
                        Reveal EPUB
                      </button>
                      <button
                        className="secondary-button"
                        type="button"
                        onClick={() => void window.kindleMangaApi.openSendToKindle()}
                      >
                        Open Send to Kindle
                      </button>
                    </div>
                  </div>
                  <p>
                    Output folder: <code>{appState.settings.outputDirectory || 'Not selected'}</code>
                  </p>
                </div>
              </>
            )}
          </div>
        </section>
      </section>

      <footer className="status-bar">
        <span>{busyLabel || 'Ready for the guaranteed layer workflow.'}</span>
        <strong>{banner}</strong>
      </footer>
    </main>
  )
}

export default App
