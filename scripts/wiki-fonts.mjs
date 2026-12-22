import { createHash, randomUUID } from 'node:crypto'
import { globSync, mkdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import subsetFont from 'subset-font'

const require = createRequire(import.meta.url)
const SUBSET_FONT_VERSION = require('subset-font/package.json').version
const SUBSET_OPTIONS = Object.freeze({
  targetFormat: 'woff2',
  // Keep the original axes, hints, layout and license.
  preserveNameIds: [0, 7, 8, 9, 11, 13, 14],
})

function subsetCacheKey(sourceBytes, usedText, options, subsetFontVersion) {
  const hash = createHash('sha256')
  hash.update(sourceBytes)
  hash.update('\0')
  hash.update(usedText, 'utf8')
  hash.update('\0')
  hash.update(JSON.stringify(options), 'utf8')
  hash.update('\0')
  hash.update(String(subsetFontVersion), 'utf8')
  return hash.digest('hex')
}

export function unicodeRanges(value) {
  return value.split(',').map(part => {
    const [from, to = from] = part.trim().replace(/^U\+/i, '').split('-')
    return [parseInt(from, 16), parseInt(to, 16)]
  })
}

export function formatUnicodeRange(chars) {
  const codePoints = [...new Set(Array.from(chars, char => char.codePointAt(0)))]
    .sort((a, b) => a - b)
  if (!codePoints.length) return ''
  const parts = []
  let start = codePoints[0]
  let end = codePoints[0]
  for (let i = 1; i < codePoints.length; i++) {
    const code = codePoints[i]
    if (code === end + 1) {
      end = code
    } else {
      parts.push(start === end ? `U+${start.toString(16)}` : `U+${start.toString(16)}-${end.toString(16)}`)
      start = code
      end = code
    }
  }
  parts.push(start === end ? `U+${start.toString(16)}` : `U+${start.toString(16)}-${end.toString(16)}`)
  return parts.join(',')
}

const ASCII = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
const sortChars = text => [...new Set(text)].sort((a, b) => a.codePointAt(0) - b.codePointAt(0))
const unescapeJs = text => text.replace(/\\u\{([\da-f]+)\}|\\u([\da-f]{4})/gi,
  (_, braced, fixed) => String.fromCodePoint(parseInt(braced || fixed, 16)))

export function fontCharacters(root) {
  const files = globSync([
    'index.md', 'mechanics/**/*.md', 'en/**/*.md', '.vitepress/config.mjs',
    '.vitepress/data/**/*.js', '.vitepress/components/**/*.vue',
    '.vitepress/theme/**/*.vue', '.vitepress/theme/**/*.js', '.vitepress/theme/**/*.css',
  ], { cwd: root }).sort()
  // Include text in async skill descriptions and dynamically selected UI labels,
  // not only the initial rendered page. Recompute on every production build.
  let text = unescapeJs(files.map(file => readFileSync(resolve(root, file), 'utf8')).join('\n'))
  text += ASCII
  text += '…←→↑↓‘’“”–—'
  return sortChars(text)
}

/* The display face sets the site name (nav title), homepage display headings,
   and Second Person meta prompts, so its subset collects config titles,
   homepage headings, Second Person meta voice text, and printable ASCII. */
export function displayCharacters(root) {
  const config = readFileSync(resolve(root, '.vitepress/config.mjs'), 'utf8')
  const titles = [...config.matchAll(/\btitle:\s*["']([^"']+)["']/g)].map(match => match[1]).join('')
  const homeTexts = ['index.md', 'en/index.md']
    .map(file => {
      try {
        const src = readFileSync(resolve(root, file), 'utf8')
        return [...src.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)]
          .map(match => match[1].replace(/<[^>]*>/g, ''))
          .join('')
      } catch {
        return ''
      }
    })
    .join('')
  let secondPersonTexts = ''
  try {
    const metaSrc = readFileSync(resolve(root, '.vitepress/data/second-person-meta.js'), 'utf8')
    const metaBlock = metaSrc.split('export const SECOND_PERSON_NODES')[0] || metaSrc
    secondPersonTexts = unescapeJs(
      [...metaBlock.matchAll(/(?:zh|en):\s*(?:'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"|`((?:\\.|[^`\\])*)`)/g)]
        .map(match => match[1] ?? match[2] ?? match[3] ?? '')
        .join('')
    )
  } catch {
    secondPersonTexts = ''
  }
  return sortChars(titles + homeTexts + secondPersonTexts + ASCII)
}

export async function subsetFontsource(ctx, { css, id, characters, label, root, subsetFont: runSubsetFont = subsetFont, resolveUrl }) {
  ctx.emitFile({
    type: 'asset', name: `${label.replace(/\W+/g, '-').toLowerCase()}-OFL.txt`,
    source: readFileSync(resolve(dirname(id), 'LICENSE')),
  })
  const outDir = resolve(root, '.vitepress/cache/font-subsets')
  mkdirSync(outDir, { recursive: true })
  const rules = []
  let bytes = 0
  for (const match of css.matchAll(/@font-face\s*\{([^}]+)\}/g)) {
    const rule = match[0]
    const ranges = unicodeRanges(rule.match(/unicode-range:\s*([^;]+)/)[1])
    const used = characters.filter(char => ranges.some(([a, b]) => {
      const code = char.codePointAt(0)
      return code >= a && code <= b
    }))
    if (!used.length) continue
    const source = rule.match(/url\(([^)]+?\.woff2)\)/)[1]
    const filename = source.split('/').pop()
    const sourceBytes = readFileSync(resolve(dirname(id), source))
    const usedText = used.join('')
    const cacheKey = subsetCacheKey(sourceBytes, usedText, SUBSET_OPTIONS, SUBSET_FONT_VERSION)
    const cacheFilename = filename.replace(/\.woff2$/i, `-${cacheKey}.woff2`)
    const output = resolve(outDir, cacheFilename)
    let cachedSize = 0
    try {
      const stat = statSync(output)
      if (stat.isFile() && stat.size > 0) cachedSize = stat.size
    } catch (err) {
      if (err?.code !== 'ENOENT') throw err
    }
    if (cachedSize > 0) {
      bytes += cachedSize
    } else {
      const font = await runSubsetFont(sourceBytes, usedText, SUBSET_OPTIONS)
      const tempOutput = resolve(outDir, `${cacheFilename}.${process.pid}.${randomUUID()}.tmp`)
      try {
        writeFileSync(tempOutput, font)
        renameSync(tempOutput, output)
      } catch (err) {
        rmSync(tempOutput, { force: true })
        throw err
      }
      bytes += font.length
    }
    const targetUrl = resolveUrl ? resolveUrl(output, filename) : output.replaceAll('\\', '/')
    rules.push(rule
      // Only the generated WOFF2 exists; drop any WOFF fallback, keep the format hint.
      .replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/, '')
      .replace(source, targetUrl)
      .replace(/unicode-range:[^;]+/, `unicode-range: ${formatUnicodeRange(used)}`))
  }
  console.log(`${label}: ${rules.length} site subsets, ${(bytes / 1024).toFixed(1)} KiB total (loaded by Unicode range).`)
  return rules.join('\n')
}

export function wikiFonts(options = {}) {
  const root = options.root ?? fileURLToPath(new URL('../', import.meta.url))
  const readFontCharacters = options.fontCharacters ?? fontCharacters
  const readDisplayCharacters = options.displayCharacters ?? displayCharacters
  const runSubsetFont = options.subsetFont ?? subsetFont
  const generated = {}
  let cachedFontCharacters
  const getFontCharacters = () => (cachedFontCharacters ??= readFontCharacters(root))
  const faces = [
    { match: '/@fontsource-variable/noto-sans/index.css', label: 'Noto Sans', characters: getFontCharacters },
    { match: '/@fontsource-variable/noto-sans-sc/index.css', label: 'Noto Sans SC', characters: getFontCharacters },
    { match: '/@fontsource/zcool-qingke-huangyou/400.css', label: 'ZCOOL QingKe HuangYou', characters: () => readDisplayCharacters(root) },
  ]
  return {
    name: 'wiki-font-subsets',
    enforce: 'pre',
    // Development keeps the complete fonts, including characters just typed.
    apply: 'build',
    async transform(css, id) {
      const face = faces.find(item => id.replaceAll('\\', '/').endsWith(item.match))
      if (!face) return
      generated[face.match] ??= subsetFontsource(this, {
        css,
        id,
        characters: face.characters(),
        label: face.label,
        root,
        subsetFont: runSubsetFont,
      })
      return { code: await generated[face.match], map: null }
    },
  }
}
