import { createHash, randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  app,
  BrowserWindow,
  dialog,
  ipcMain,
  nativeImage,
  shell,
} from 'electron'
import JSZip from 'jszip'
import type {
  AppState,
  ChapterEntry,
  ExportRequest,
  ExportResult,
  ImportedSource,
  ImportResult,
  ReaderSettings,
} from '../shared/types'

const imageExtensions = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.bmp',
  '.avif',
])

const archiveExtensions = new Set(['.cbz', '.zip'])
const isDev = !app.isPackaged
const appRoot = path.dirname(fileURLToPath(import.meta.url))
const viteDist = path.join(appRoot, '../dist')
const userStateFile = path.join(app.getPath('userData'), 'kindle-manga-state.json')

const defaultSettings: ReaderSettings = {
  author: 'Unknown Creator',
  outputDirectory: app.getPath('downloads'),
  readingDirection: 'rtl',
  maxWidth: 1400,
  quality: 80,
}

interface PersistedState {
  settings: ReaderSettings
  sourcePaths: string[]
}


const naturalCollator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: 'base',
})

function naturalSort(values: string[]) {
  return values.sort((left, right) => naturalCollator.compare(left, right))
}

function sanitizeSlug(value: string) {
  return value
    .trim()
    .split('')
    .filter((character) => character >= ' ' && !/[<>:"/\\|?*]/.test(character))
    .join('')
    .replace(/\s+/g, ' ')
    .replace(/\.+$/, '')
}

function stableId(value: string) {
  return createHash('sha1').update(value).digest('hex')
}

function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

function titleFromPath(sourcePath: string) {
  const parsed = path.parse(sourcePath)
  return parsed.name || parsed.base
}

async function pathExists(targetPath: string) {
  try {
    await fs.access(targetPath)
    return true
  } catch {
    return false
  }
}

async function readPersistedState(): Promise<PersistedState> {
  if (!(await pathExists(userStateFile))) {
    return {
      settings: defaultSettings,
      sourcePaths: [],
    }
  }

  const raw = await fs.readFile(userStateFile, 'utf8')
  const parsed = JSON.parse(raw) as Partial<PersistedState>
  return {
    settings: { ...defaultSettings, ...(parsed.settings ?? {}) },
    sourcePaths: Array.isArray(parsed.sourcePaths) ? parsed.sourcePaths : [],
  }
}

async function writePersistedState(state: PersistedState) {
  await fs.mkdir(path.dirname(userStateFile), { recursive: true })
  await fs.writeFile(userStateFile, JSON.stringify(state, null, 2), 'utf8')
}

async function listDirectChildren(directoryPath: string) {
  const entries = await fs.readdir(directoryPath, { withFileTypes: true })
  return naturalSort(entries.map((entry) => entry.name)).map((name) =>
    entries.find((entry) => entry.name === name)!,
  )
}

function isImageName(name: string) {
  return imageExtensions.has(path.extname(name).toLowerCase())
}

function isArchiveName(name: string) {
  return archiveExtensions.has(path.extname(name).toLowerCase())
}

async function collectImagesRecursively(directoryPath: string): Promise<string[]> {
  const directEntries = await fs.readdir(directoryPath, { withFileTypes: true })
  const results: string[] = []

  for (const entry of naturalSort(directEntries.map((item) => item.name))) {
    const resolved = path.join(directoryPath, entry)
    const dirent = directEntries.find((item) => item.name === entry)
    if (!dirent) {
      continue
    }

    if (dirent.isDirectory()) {
      results.push(...(await collectImagesRecursively(resolved)))
      continue
    }

    if (dirent.isFile() && isImageName(dirent.name)) {
      results.push(resolved)
    }
  }

  return results
}

async function listArchiveImagePaths(archivePath: string) {
  const buffer = await fs.readFile(archivePath)
  const zip = await JSZip.loadAsync(buffer)

  return naturalSort(
    Object.values(zip.files)
      .filter((entry) => !entry.dir && isImageName(entry.name))
      .map((entry) => entry.name),
  )
}

function createEntry(name: string, sourcePath: string, kind: ChapterEntry['kind'], pageCount: number) {
  return {
    id: stableId(`${kind}:${sourcePath}`),
    name,
    kind,
    sourcePath,
    pageCount,
  } satisfies ChapterEntry
}

async function buildSourceFromPath(sourcePath: string): Promise<ImportedSource | null> {
  const stats = await fs.stat(sourcePath)

  if (stats.isFile() && isArchiveName(sourcePath)) {
    const archiveImages = await listArchiveImagePaths(sourcePath)
    if (archiveImages.length === 0) {
      return null
    }

    const name = titleFromPath(sourcePath)
    return {
      id: stableId(sourcePath),
      name,
      kind: 'archive',
      sourcePath,
      suggestedTitle: name,
      totalPages: archiveImages.length,
      entries: [createEntry(name, sourcePath, 'archive-images', archiveImages.length)],
      importedAt: new Date().toISOString(),
    }
  }

  if (!stats.isDirectory()) {
    return null
  }

  const sourceName = path.basename(sourcePath)
  const directChildren = await listDirectChildren(sourcePath)
  const directImagePaths = directChildren
    .filter((entry) => entry.isFile() && isImageName(entry.name))
    .map((entry) => path.join(sourcePath, entry.name))

  const entries: ChapterEntry[] = []

  if (directImagePaths.length > 0) {
    entries.push(
      createEntry(sourceName, sourcePath, 'folder-images', directImagePaths.length),
    )
  }

  for (const child of directChildren) {
    const childPath = path.join(sourcePath, child.name)

    if (child.isDirectory()) {
      const nestedImages = await collectImagesRecursively(childPath)
      if (nestedImages.length > 0) {
        entries.push(
          createEntry(child.name, childPath, 'folder-images', nestedImages.length),
        )
      }
      continue
    }

    if (child.isFile() && isArchiveName(child.name)) {
      const archiveImages = await listArchiveImagePaths(childPath)
      if (archiveImages.length > 0) {
        entries.push(
          createEntry(titleFromPath(childPath), childPath, 'archive-images', archiveImages.length),
        )
      }
    }
  }

  if (entries.length === 0) {
    return null
  }

  return {
    id: stableId(sourcePath),
    name: sourceName,
    kind: 'folder',
    sourcePath,
    suggestedTitle: sourceName,
    totalPages: entries.reduce((total, entry) => total + entry.pageCount, 0),
    entries,
    importedAt: new Date().toISOString(),
  }
}

async function buildAppState(): Promise<AppState> {
  const persisted = await readPersistedState()
  const sourcePool = [...persisted.sourcePaths]

  const sources: ImportedSource[] = []
  const survivingPaths: string[] = []

  for (const sourcePath of sourcePool) {
    if (!(await pathExists(sourcePath))) {
      continue
    }

    const source = await buildSourceFromPath(sourcePath)
    if (!source) {
      continue
    }

    sources.push(source)
    survivingPaths.push(sourcePath)
  }

  if (
    survivingPaths.length !== persisted.sourcePaths.length ||
    survivingPaths.some((sourcePath, index) => sourcePath !== persisted.sourcePaths[index])
  ) {
    await writePersistedState({
      settings: persisted.settings,
      sourcePaths: survivingPaths,
    })
  }

  return {
    settings: persisted.settings,
    sources,
  }
}

async function importSourcePaths(pathsToImport: string[]): Promise<ImportResult[]> {
  const persisted = await readPersistedState()
  const combinedPaths = [...persisted.sourcePaths]
  const imported: ImportResult[] = []

  for (const sourcePath of pathsToImport) {
    if (combinedPaths.includes(sourcePath)) {
      continue
    }

    const source = await buildSourceFromPath(sourcePath)
    if (!source) {
      continue
    }

    combinedPaths.push(sourcePath)
    imported.push({
      id: source.id,
      name: source.name,
    })
  }

  await writePersistedState({
    settings: persisted.settings,
    sourcePaths: combinedPaths,
  })

  return imported
}

async function updateSettings(partial: Partial<ReaderSettings>) {
  const persisted = await readPersistedState()
  const settings = { ...persisted.settings, ...partial }
  await writePersistedState({
    settings,
    sourcePaths: persisted.sourcePaths,
  })
  return settings
}

async function getSourceById(sourceId: string) {
  const state = await buildAppState()
  const source = state.sources.find((item) => item.id === sourceId)
  if (!source) {
    throw new Error('Source not found. Try importing it again.')
  }
  return source
}

async function loadChapterBuffers(entry: ChapterEntry) {
  if (entry.kind === 'folder-images') {
    const imagePaths = await collectImagesRecursively(entry.sourcePath)
    return Promise.all(
      imagePaths.map(async (imagePath) => ({
        name: path.basename(imagePath),
        buffer: await fs.readFile(imagePath),
      })),
    )
  }

  const archiveBuffer = await fs.readFile(entry.sourcePath)
  const zip = await JSZip.loadAsync(archiveBuffer)
  const imageNames = naturalSort(
    Object.values(zip.files)
      .filter((file) => !file.dir && isImageName(file.name))
      .map((file) => file.name),
  )

  return Promise.all(
    imageNames.map(async (name) => ({
      name: path.basename(name),
      buffer: await zip.file(name)!.async('nodebuffer'),
    })),
  )
}

async function buildResizedJpeg(sourceBuffer: Buffer, maxWidth: number, quality: number) {
  const image = nativeImage.createFromBuffer(sourceBuffer)
  if (image.isEmpty()) {
    return sourceBuffer
  }

  const size = image.getSize()
  if (size.width === 0 || size.height === 0) {
    return sourceBuffer
  }

  const targetWidth = Math.min(size.width, maxWidth)
  const targetHeight = Math.max(1, Math.round((size.height / size.width) * targetWidth))

  return image.resize({
    width: targetWidth,
    height: targetHeight,
    quality: 'better',
  }).toJPEG(quality)
}

async function exportSourceAsEpub(request: ExportRequest): Promise<ExportResult> {
  if (!request.outputDirectory) {
    throw new Error('Choose an output directory before exporting.')
  }

  const source = await getSourceById(request.sourceId)
  const requestedChapterIds = new Set(request.chapterIds)
  const selectedEntries = source.entries.filter((entry) => requestedChapterIds.has(entry.id))

  if (selectedEntries.length === 0) {
    throw new Error('Select at least one chapter before exporting.')
  }
  const zip = new JSZip()
  const bookId = randomUUID()
  const safeTitle = sanitizeSlug(request.title) || sanitizeSlug(source.suggestedTitle)
  const outputPath = path.join(request.outputDirectory, `${safeTitle}.epub`)

  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' })
  zip.file(
    'META-INF/container.xml',
    `<?xml version="1.0" encoding="utf-8"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`,
  )

  const manifestItems: string[] = [
    `<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>`,
    `<item id="css" href="styles.css" media-type="text/css"/>`,
  ]
  const spineItems: string[] = []
  const navItems: string[] = []

  zip.file(
    'OEBPS/styles.css',
    `body { margin: 0; padding: 0; background: #111; }
section { display: block; text-align: center; page-break-after: always; }
img { display: block; width: 100%; height: auto; margin: 0 auto; }
nav ol { padding-left: 1.2rem; }
nav li { margin: 0.4rem 0; }`,
  )

  let pageIndex = 0
  let coverSet = false

  for (const [chapterIndex, entry] of selectedEntries.entries()) {
    const chapterBuffers = await loadChapterBuffers(entry)
    if (chapterBuffers.length === 0) {
      continue
    }

    const firstChapterPageId = `page-${pageIndex + 1}`
    navItems.push(
      `<li><a href="${firstChapterPageId}.xhtml">${escapeXml(entry.name)}</a></li>`,
    )

    for (const page of chapterBuffers) {
      pageIndex += 1
      const pageId = `page-${pageIndex}`
      const imageId = `image-${pageIndex}`
      const imageName = `images/${pageId}.jpg`
      const resized = await buildResizedJpeg(page.buffer, request.maxWidth, request.quality)

      zip.file(`OEBPS/${imageName}`, resized)
      zip.file(
        `OEBPS/${pageId}.xhtml`,
        `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head>
    <title>${escapeXml(request.title)} - ${escapeXml(entry.name)} - ${pageIndex}</title>
    <link rel="stylesheet" type="text/css" href="styles.css"/>
  </head>
  <body dir="${request.readingDirection}">
    <section>
      <img src="${imageName}" alt="${escapeXml(entry.name)} page ${pageIndex}" />
    </section>
  </body>
</html>`,
      )

      const imageProperties = !coverSet ? ' properties="cover-image"' : ''
      manifestItems.push(
        `<item id="${imageId}" href="${imageName}" media-type="image/jpeg"${imageProperties}/>`,
      )
      manifestItems.push(
        `<item id="${pageId}" href="${pageId}.xhtml" media-type="application/xhtml+xml"/>`,
      )
      spineItems.push(`<itemref idref="${pageId}"/>`)

      if (!coverSet) {
        coverSet = true
      }
    }

    if (chapterIndex < selectedEntries.length - 1) {
      const dividerId = `chapter-divider-${chapterIndex + 1}`
      zip.file(
        `OEBPS/${dividerId}.xhtml`,
        `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
  <head>
    <title>${escapeXml(entry.name)}</title>
    <link rel="stylesheet" type="text/css" href="styles.css"/>
  </head>
  <body>
    <section>
      <h1>${escapeXml(entry.name)}</h1>
    </section>
  </body>
</html>`,
      )
      manifestItems.push(
        `<item id="${dividerId}" href="${dividerId}.xhtml" media-type="application/xhtml+xml"/>`,
      )
      spineItems.push(`<itemref idref="${dividerId}"/>`)
    }
  }

  zip.file(
    'OEBPS/nav.xhtml',
    `<?xml version="1.0" encoding="utf-8"?>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en">
  <head>
    <title>${escapeXml(request.title)}</title>
  </head>
  <body>
    <nav epub:type="toc" id="toc">
      <h1>${escapeXml(request.title)}</h1>
      <ol>
        ${navItems.join('\n        ')}
      </ol>
    </nav>
  </body>
</html>`,
  )

  zip.file(
    'OEBPS/content.opf',
    `<?xml version="1.0" encoding="utf-8"?>
<package version="3.0" unique-identifier="bookid" xmlns="http://www.idpf.org/2007/opf">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    <dc:identifier id="bookid">urn:uuid:${bookId}</dc:identifier>
    <dc:title>${escapeXml(request.title)}</dc:title>
    <dc:creator>${escapeXml(request.author)}</dc:creator>
    <dc:language>en</dc:language>
    <meta property="dcterms:modified">${new Date().toISOString().replace(/\.\d{3}Z$/, 'Z')}</meta>
  </metadata>
  <manifest>
    ${manifestItems.join('\n    ')}
  </manifest>
  <spine page-progression-direction="${request.readingDirection}">
    ${spineItems.join('\n    ')}
  </spine>
</package>`,
  )

  await fs.mkdir(request.outputDirectory, { recursive: true })
  const epubBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 },
  })
  await fs.writeFile(outputPath, epubBuffer)
  return { outputPath }
}

async function chooseSourcePaths() {
  const result = await dialog.showOpenDialog({
    title: 'Import chapter folders or CBZ files',
    properties: ['openFile', 'openDirectory', 'multiSelections'],
    filters: [
      { name: 'Supported files', extensions: ['cbz', 'zip'] },
      { name: 'All files', extensions: ['*'] },
    ],
  })

  return result.canceled ? [] : result.filePaths
}

async function chooseDirectory() {
  const result = await dialog.showOpenDialog({
    title: 'Choose EPUB output folder',
    properties: ['openDirectory', 'createDirectory'],
  })

  return result.canceled ? null : result.filePaths[0]
}

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1100,
    minHeight: 760,
    titleBarStyle: 'hiddenInset',
    backgroundColor: '#fff7ef',
    webPreferences: {
      preload: path.join(appRoot, 'preload.mjs'),
    },
  })

  if (isDev && process.env.VITE_DEV_SERVER_URL) {
    void mainWindow.loadURL(process.env.VITE_DEV_SERVER_URL)
    mainWindow.webContents.openDevTools({ mode: 'detach' })
  } else {
    void mainWindow.loadFile(path.join(viteDist, 'index.html'))
  }
}

app.whenReady().then(() => {
  ipcMain.handle('app:load-state', async () => buildAppState())
  ipcMain.handle('app:import-sources', async () => {
    const pathsToImport = await chooseSourcePaths()
    return importSourcePaths(pathsToImport)
  })
  ipcMain.handle('app:rescan-source', async (_event, sourceId: string) => getSourceById(sourceId))
  ipcMain.handle('app:choose-output-directory', async () => chooseDirectory())
  ipcMain.handle('app:update-settings', async (_event, partial: Partial<ReaderSettings>) =>
    updateSettings(partial),
  )
  ipcMain.handle('app:export-epub', async (_event, request: ExportRequest) =>
    exportSourceAsEpub(request),
  )
  ipcMain.handle('app:reveal-in-finder', async (_event, targetPath: string) => {
    await shell.showItemInFolder(targetPath)
  })
  ipcMain.handle('app:open-send-to-kindle', async () => {
    await shell.openExternal('https://www.amazon.com/sendtokindle')
  })

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('before-quit', () => {
})
