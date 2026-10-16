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

export function fontCharacters(root) {
  const files = globSync([
    'index.md', 'mechanics/**/*.md', 'en/**/*.md', '.vitepress/config.mjs',
    '.vitepress/data/**/*.js', '.vitepress/components/**/*.vue',
    '.vitepress/theme/**/*.vue', '.vitepress/theme/**/*.js', '.vitepress/theme/**/*.css',
  ], { cwd: root }).sort()
  // Include text in async skill descriptions and dynamically selected UI labels,
  // not only the initial rendered page. Recompute on every production build.
  let text = files.map(file => readFileSync(resolve(root, file), 'utf8')).join('\n')
  text = text.replace(/\\u\{([\da-f]+)\}|\\u([\da-f]{4})/gi,
    (_, braced, fixed) => String.fromCodePoint(parseInt(braced || fixed, 16)))
  text += Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('')
  text += '…←→↑↓‘’“”–—'
  return [...new Set(text)].sort((a, b) => a.codePointAt(0) - b.codePointAt(0))
}

export function wikiFonts() {
  const root = fileURLToPath(new URL('../', import.meta.url))
  let generated
  return {
    name: 'wiki-font-subsets',
    enforce: 'pre',
    // Development keeps the complete font, including characters just typed.
    apply: 'build',
    async transform(css, id) {
      if (!id.replaceAll('\\', '/').endsWith('/@fontsource-variable/noto-sans-sc/index.css')) return
      generated ??= (async () => {
        this.emitFile({
          type: 'asset', name: 'noto-sans-sc-OFL.txt',
          source: readFileSync(resolve(dirname(id), 'LICENSE')),
        })
        const characters = fontCharacters(root)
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
          const source = rule.match(/url\(([^)]+)\)/)[1]
          const filename = source.split('/').pop()
          const output = resolve(outDir, filename)
          const font = await subsetFont(readFileSync(resolve(dirname(id), source)), used.join(''), {
            targetFormat: 'woff2',
            // Keep the original variable weight axis, hints, layout and license.
            preserveNameIds: [0, 7, 8, 9, 11, 13, 14],
          })
          writeFileSync(output, font)
          bytes += font.length
          rules.push(rule.replace(source, output.replaceAll('\\', '/'))
            .replace(/unicode-range:[^;]+/, `unicode-range: ${used.map(char => 'U+' + char.codePointAt(0).toString(16)).join(',')}`))
        }
        console.log(`Noto Sans SC: ${rules.length} site subsets, ${(bytes / 1024).toFixed(1)} KiB total (loaded by Unicode range).`)
        return rules.join('\n')
      })()
      return { code: await generated, map: null }
    },
  }
}
