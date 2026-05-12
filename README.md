# InkShelf

InkShelf is a macOS desktop app that converts chapter folders (images) into Kindle-ready EPUBs. It is designed for manga/comics with a simple workflow: import chapters, pick what to include, and export a Paperwhite-friendly EPUB.

## What it does

- Imports folders that contain chapter subfolders or CBZ/ZIP archives
- Lets you select which chapters to include
- Builds a clean, Kindle-ready EPUB
- Opens Send to Kindle for quick delivery

## Supported inputs

- A folder that contains chapter subfolders (each with images)
- `.cbz` or `.zip` archives containing images

## Tech stack

- Electron
- React + TypeScript
- Vite
- JSZip

## Quick start (development)

```bash
source "$HOME/.nvm/nvm.sh"
nvm use 24
npm install
npm run dev
```

## Build DMG

```bash
source "$HOME/.nvm/nvm.sh"
nvm use 24
npm run dist
```

Output:

- `dist/InkShelf-0.1.0-arm64.dmg`

## Usage

1. Click **Import chapters** and select a folder or CBZ/ZIP archive.
2. Pick the chapters you want using the checkboxes.
3. Choose an output directory.
4. Click **Build Kindle EPUB**.

## Kindle optimization defaults

- Max width: `1400`
- JPEG quality: `80`
- Reading direction: `RTL`

You can adjust these in the Settings panel before export.

## Notes

- The DMG is arm64 (Apple Silicon). Intel Macs are not supported by this build.
- macOS will show a Gatekeeper warning unless the app is signed/notarized.
