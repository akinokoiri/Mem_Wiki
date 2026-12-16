import { globSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import subsetFont from 'subset-font'

export function unicodeRanges(value) {
  return value.split(',').map(part => {
    const [from, to = from] = part.trim().replace(/^U\+/i, '').split('-')
    return [parseInt(from, 16), parseInt(to, 16)]
  })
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

async function subsetFontsource(ctx, { css, id, characters, label, root }) {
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
    const output = resolve(outDir, filename)
    const font = await subsetFont(readFileSync(resolve(dirname(id), source)), used.join(''), {
      targetFormat: 'woff2',
      // Keep the original axes, hints, layout and license.
      preserveNameIds: [0, 7, 8, 9, 11, 13, 14],
    })
    writeFileSync(output, font)
    bytes += font.length
    rules.push(rule
      // Only the generated WOFF2 exists; drop any WOFF fallback, keep the format hint.
      .replace(/,\s*url\([^)]+\.woff\)\s*format\(['"]woff['"]\)/, '')
      .replace(source, output.replaceAll('\\', '/'))
      .replace(/unicode-range:[^;]+/, `unicode-range: ${used.map(char => 'U+' + char.codePointAt(0).toString(16)).join(',')}`))
  }
  console.log(`${label}: ${rules.length} site subsets, ${(bytes / 1024).toFixed(1)} KiB total (loaded by Unicode range).`)
  return rules.join('\n')
}

export function wikiFonts() {
  const root = fileURLToPath(new URL('../', import.meta.url))
  const generated = {}
  const faces = [
    { match: '/@fontsource-variable/noto-sans/index.css', label: 'Noto Sans', characters: () => fontCharacters(root) },
    { match: '/@fontsource-variable/noto-sans-sc/index.css', label: 'Noto Sans SC', characters: () => fontCharacters(root) },
    { match: '/@fontsource/zcool-qingke-huangyou/400.css', label: 'ZCOOL QingKe HuangYou', characters: () => displayCharacters(root) },
  ]
  return {
    name: 'wiki-font-subsets',
    enforce: 'pre',
    // Development keeps the complete fonts, including characters just typed.
    apply: 'build',
    async transform(css, id) {
      const face = faces.find(item => id.replaceAll('\\', '/').endsWith(item.match))
      if (!face) return
      generated[face.match] ??= subsetFontsource(this, { css, id, characters: face.characters(), label: face.label, root })
      return { code: await generated[face.match], map: null }
    },
  }
}
