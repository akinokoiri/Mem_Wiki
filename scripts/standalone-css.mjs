import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { transform as esbuildTransform } from 'esbuild'
import { fontCharacters, subsetFontsource } from './wiki-fonts.mjs'

const require = createRequire(import.meta.url)
const VIRTUAL_ID = 'virtual:standalone-css'
const RESOLVED_VIRTUAL_ID = '\0virtual:standalone-css'

export const STANDALONE_THEME_STYLES = Object.freeze({
  home: '.vitepress/theme/home.css',
  enemies: '.vitepress/theme/enemies.css',
  items: '.vitepress/theme/items.css',
  statuses: '.vitepress/theme/statuses.css',
  settings: '.vitepress/theme/settings.css',
  'second-person': '.vitepress/theme/second-person.css',
  'pet-widgets': '.vitepress/theme/pet-widgets.css',
})

const NOTO_SANS_SC_DEV_PATH = 'node_modules/@fontsource-variable/noto-sans-sc/index.css'

function contentHash8(content) {
  return createHash('sha256').update(content).digest('hex').slice(0, 8)
}

function normalizeBase(base = '/') {
  if (!base || base === '/') return '/'
  return base.endsWith('/') ? base : `${base}/`
}

async function minifyCss(source, sourcefile) {
  const result = await esbuildTransform(source, {
    loader: 'css',
    minify: true,
    sourcefile,
  })
  return result.code.trim()
}

export function createStandaloneCss(options = {}) {
  const root = options.root ?? fileURLToPath(new URL('../', import.meta.url))
  const readFontCharacters = options.fontCharacters ?? fontCharacters
  const runSubsetFont = options.subsetFont
  const notoScEntryPath = options.notoScEntryPath ?? require.resolve('@fontsource-variable/noto-sans-sc/index.css')

  let isServe = false
  let isSsrBuild = false
  let clientOutDir = resolve(root, '.vitepress/dist')
  let resolvedBase = '/'
  let buildPromise = null
  let builtResult = null

  function getDevManifest(base = '/') {
    const prefix = normalizeBase(base)
    const manifest = {}
    for (const [key, relPath] of Object.entries(STANDALONE_THEME_STYLES)) {
      manifest[key] = `${prefix}${relPath}`
    }
    manifest['noto-sans-sc'] = `${prefix}${NOTO_SANS_SC_DEV_PATH}`
    return manifest
  }

  async function buildStandaloneAssets(base) {
    const prefix = normalizeBase(base)
    const manifest = {}
    const filesToWrite = []

    for (const [key, relPath] of Object.entries(STANDALONE_THEME_STYLES)) {
      const absPath = resolve(root, relPath)
      const rawCss = readFileSync(absPath, 'utf8')
      const minified = await minifyCss(rawCss, absPath)
      const fileName = `${key}.${contentHash8(minified)}.css`
      manifest[key] = `${prefix}assets/${fileName}`
      filesToWrite.push({ fileName, content: minified })
    }

    const notoScCss = readFileSync(notoScEntryPath, 'utf8')
    const emittedFontAssets = new Map()
    const fontCtx = {
      emitFile(asset) {
        if (asset?.name && asset.source != null) {
          emittedFontAssets.set(asset.name, asset.source)
        }
      },
    }
    const subsetCss = await subsetFontsource(fontCtx, {
      css: notoScCss,
      id: notoScEntryPath,
      characters: readFontCharacters(root),
      label: 'Noto Sans SC',
      root,
      ...(runSubsetFont ? { subsetFont: runSubsetFont } : {}),
      resolveUrl(outputPath, filename) {
        const woff2Bytes = readFileSync(outputPath)
        const baseName = filename.replace(/\.woff2$/i, '')
        const assetFileName = `${baseName}.${contentHash8(woff2Bytes)}.woff2`
        emittedFontAssets.set(assetFileName, woff2Bytes)
        return `${prefix}assets/${assetFileName}`
      },
    })
    for (const [fileName, content] of emittedFontAssets) {
      filesToWrite.push({ fileName, content })
    }
    const minifiedNotoSc = await minifyCss(subsetCss, notoScEntryPath)
    const notoScFileName = `noto-sans-sc.${contentHash8(minifiedNotoSc)}.css`
    manifest['noto-sans-sc'] = `${prefix}assets/${notoScFileName}`
    filesToWrite.push({ fileName: notoScFileName, content: minifiedNotoSc })

    return { manifest, filesToWrite }
  }

  function ensureBuilt() {
    buildPromise ??= buildStandaloneAssets(resolvedBase).then(result => {
      builtResult = result
      return result
    })
    return buildPromise
  }

  const plugin = {
    name: 'wiki-standalone-css',
    configResolved(config) {
      isServe = config.command === 'serve'
      isSsrBuild = config.command === 'build' && Boolean(config.build?.ssr)
      resolvedBase = normalizeBase(config.base)
      if (!isServe && !isSsrBuild && config.build?.outDir) {
        clientOutDir = config.build.outDir
      }
    },
    async buildStart() {
      if (!isServe) {
        await ensureBuilt()
      }
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID
    },
    async load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return
      if (isServe) {
        return `export default ${JSON.stringify(getDevManifest(resolvedBase))}`
      }
      const { manifest } = await ensureBuilt()
      return `export default ${JSON.stringify(manifest)}`
    },
    async writeBundle() {
      if (isServe || isSsrBuild) return
      const { filesToWrite } = await ensureBuilt()
      const assetsDir = resolve(clientOutDir, 'assets')
      mkdirSync(assetsDir, { recursive: true })
      for (const { fileName, content } of filesToWrite) {
        writeFileSync(resolve(assetsDir, fileName), content)
      }
    },
  }

  return {
    plugin,
    getManifest() {
      return builtResult?.manifest ?? getDevManifest(resolvedBase)
    },
  }
}
