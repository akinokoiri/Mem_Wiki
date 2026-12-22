import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { displayCharacters, fontCharacters, formatUnicodeRange, unicodeRanges, wikiFonts } from '../scripts/wiki-fonts.mjs'

test('font corpus includes async and dynamic text and picks up new content on the next build', t => {
  const parent = resolve(tmpdir())
  const root = mkdtempSync(resolve(parent, 'mem-wiki-font-test-'))
  assert.equal(dirname(root), parent)
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const write = (path, text) => {
    const file = resolve(root, path)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, text)
  }
  write('index.md', '首页')
  write('mechanics/skills_desc/example.md', '魂魄')
  write('en/mechanics/example.md', 'Mangem café')
  write('.vitepress/data/ui.js', String.raw`const label = '\u89c9\u9192'`)
  write('.vitepress/theme/components/Example.vue', '<template>加载</template>')
  let chars = new Set(fontCharacters(root))
  for (const char of '首页魂魄觉醒加载é0123456789') assert.ok(chars.has(char), char)
  assert.equal(chars.has('新'), false)
  write('mechanics/skills_desc/new.md', '新')
  chars = new Set(fontCharacters(root))
  assert.ok(chars.has('新'), 'a rebuild must not retain the previous character set')
})

test('displayCharacters subset includes homepage display headings and site titles', () => {
  const repoRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
  const displaySet = new Set(displayCharacters(repoRoot))
  for (const file of ['index.md', 'en/index.md']) {
    const src = readFileSync(resolve(repoRoot, file), 'utf8')
    const headingText = [...src.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)]
      .map(match => match[1].replace(/<[^>]*>/g, ''))
      .join('')
    for (const char of headingText) {
      if (/\s/.test(char)) continue
      assert.ok(displaySet.has(char), `${file}: missing display glyph "${char}"`)
    }
  }
  for (const char of '芒伊木Wiki你的尸体，可能成为下一个Boss芒伊月荒尹沐') {
    assert.ok(displaySet.has(char), `missing expected display glyph "${char}"`)
  }
})

test('font corpus includes typographic quotes for English Noto Sans subsets', () => {
  const repoRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))
  const chars = new Set(fontCharacters(repoRoot))
  for (const char of '‘’“”–—…') {
    assert.ok(chars.has(char), `missing typographic punctuation "${char}"`)
  }
})

function createFontFixture(t) {
  const root = mkdtempSync(resolve(tmpdir(), 'mem-wiki-font-cache-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const write = (relPath, content) => {
    const file = resolve(root, relPath)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
    return file
  }
  write('index.md', 'AB 首页')
  const notoDir = 'node_modules/@fontsource-variable/noto-sans'
  write(`${notoDir}/LICENSE`, 'OFL-Noto-Sans')
  write(`${notoDir}/files/noto-sans-latin-wght-normal.woff2`, Buffer.from('source-noto-latin'))
  const notoCssPath = write(`${notoDir}/index.css`, `@font-face {
  font-family: 'Noto Sans Variable';
  src: url(./files/noto-sans-latin-wght-normal.woff2) format('woff2-variations'), url(./files/noto-sans-latin-wght-normal.woff) format('woff');
  unicode-range: U+0041-005A;
}`)

  const notoScDir = 'node_modules/@fontsource-variable/noto-sans-sc'
  write(`${notoScDir}/LICENSE`, 'OFL-Noto-Sans-SC')
  write(`${notoScDir}/files/noto-sans-sc-latin-wght-normal.woff2`, Buffer.from('source-sc-latin'))
  write(`${notoScDir}/files/noto-sans-sc-cjk-wght-normal.woff2`, Buffer.from('source-sc-cjk'))
  const notoScCssPath = write(`${notoScDir}/index.css`, `@font-face {
  font-family: 'Noto Sans SC Variable';
  src: url(./files/noto-sans-sc-latin-wght-normal.woff2) format('woff2-variations'), url(./files/noto-sans-sc-latin-wght-normal.woff) format('woff');
  unicode-range: U+0041-005A;
}
@font-face {
  font-family: 'Noto Sans SC Variable';
  src: url(./files/noto-sans-sc-cjk-wght-normal.woff2) format('woff2-variations');
  unicode-range: U+4E00-9FFF;
}`)

  return { root, write, notoCssPath, notoScCssPath, cacheDir: resolve(root, '.vitepress/cache/font-subsets') }
}

test('wikiFonts memoizes fontCharacters per plugin instance across Noto Sans and Noto Sans SC', async t => {
  const { root, write, notoCssPath, notoScCssPath } = createFontFixture(t)
  let scanCount = 0
  const trackedFontCharacters = dir => {
    scanCount++
    return fontCharacters(dir)
  }
  const fakeSubset = async (buf, text) => Buffer.from(`subset:${buf.toString('utf8')}:${text}`)
  const ctx = { emitFile() {} }

  const plugin1 = wikiFonts({ root, fontCharacters: trackedFontCharacters, subsetFont: fakeSubset })
  await plugin1.transform.call(ctx, readFileSync(notoCssPath, 'utf8'), notoCssPath)
  await plugin1.transform.call(ctx, readFileSync(notoScCssPath, 'utf8'), notoScCssPath)
  assert.equal(scanCount, 1, 'Noto Sans and Noto Sans SC should share one corpus scan per build')

  write('mechanics/extra.md', '魂')
  const plugin2 = wikiFonts({ root, fontCharacters: trackedFontCharacters, subsetFont: fakeSubset })
  const res2 = await plugin2.transform.call(ctx, readFileSync(notoScCssPath, 'utf8'), notoScCssPath)
  assert.equal(scanCount, 2, 'a new plugin instance must rescan the corpus')
  assert.match(res2.code, /U\+9b42/, 'new build must pick up newly written characters')
})

test('wikiFonts reuses content-addressed WOFF2 cache on warm builds without rewriting files', async t => {
  const { root, notoScCssPath, cacheDir } = createFontFixture(t)
  const css = readFileSync(notoScCssPath, 'utf8')
  const calls = []
  const fakeSubset = async (buf, text, opts) => {
    calls.push({ source: buf.toString('utf8'), text, opts })
    return Buffer.from(`subset:${buf.toString('utf8')}:${text}`)
  }

  const runTransform = async () => {
    const logs = []
    const emitted = []
    const origLog = console.log
    console.log = (...args) => logs.push(args.join(' '))
    try {
      const plugin = wikiFonts({ root, subsetFont: fakeSubset })
      const res = await plugin.transform.call({ emitFile: f => emitted.push(f) }, css, notoScCssPath)
      return { code: res.code, logs, emitted }
    } finally {
      console.log = origLog
    }
  }

  const cold = await runTransform()
  assert.equal(calls.length, 2)
  assert.equal(cold.emitted.length, 1)
  assert.equal(cold.emitted[0].name, 'noto-sans-sc-OFL.txt')
  assert.doesNotMatch(cold.code, /\.woff\)/, 'WOFF fallback must be stripped')

  const cachedFiles = readdirSync(cacheDir).sort()
  assert.equal(cachedFiles.length, 2)
  assert.ok(cachedFiles.every(f => f.endsWith('.woff2')), 'cache must contain only .woff2 files and no leftover .tmp files')
  const beforeStats = new Map(cachedFiles.map(f => {
    const s = statSync(resolve(cacheDir, f))
    return [f, { ino: s.ino, mtimeMs: s.mtimeMs, size: s.size }]
  }))

  const warm = await runTransform()
  assert.equal(calls.length, 2, 'warm run must skip all subsetFont calls')
  assert.equal(warm.code, cold.code, 'warm run must emit identical rewritten CSS')
  assert.deepEqual(warm.logs, cold.logs, 'warm run must log identical subset counts and byte totals')
  assert.deepEqual(readdirSync(cacheDir).sort(), cachedFiles)
  for (const f of cachedFiles) {
    const after = statSync(resolve(cacheDir, f))
    const before = beforeStats.get(f)
    assert.equal(after.ino, before.ino, `${f} must not be replaced on warm run`)
    assert.equal(after.mtimeMs, before.mtimeMs, `${f} must not be rewritten on warm run`)
  }
})

test('wikiFonts invalidates only affected Unicode ranges when characters change', async t => {
  const { root, write, notoScCssPath, cacheDir } = createFontFixture(t)
  const css = readFileSync(notoScCssPath, 'utf8')
  const calls = []
  const fakeSubset = async (buf, text) => {
    calls.push({ source: buf.toString('utf8'), text })
    return Buffer.from(`subset:${buf.toString('utf8')}:${text}`)
  }
  const ctx = { emitFile() {} }

  const plugin1 = wikiFonts({ root, subsetFont: fakeSubset })
  const res1 = await plugin1.transform.call(ctx, css, notoScCssPath)
  const urls1 = [...res1.code.matchAll(/url\(([^)]+\.woff2)\)/g)].map(m => m[1])
  assert.equal(calls.length, 2)
  assert.equal(urls1.length, 2)

  // Add a new CJK character; Latin range (U+0041-005A) is unaffected.
  write('mechanics/added.md', '魂')
  const plugin2 = wikiFonts({ root, subsetFont: fakeSubset })
  const res2 = await plugin2.transform.call(ctx, css, notoScCssPath)
  const urls2 = [...res2.code.matchAll(/url\(([^)]+\.woff2)\)/g)].map(m => m[1])

  assert.equal(calls.length, 3, 'only the affected CJK Unicode range should re-run subsetFont')
  assert.equal(calls[2].source, 'source-sc-cjk')
  assert.equal(urls2[0], urls1[0], 'unaffected Latin range must reuse its cached WOFF2 file')
  assert.notEqual(urls2[1], urls1[1], 'affected CJK range must use a new content-addressed WOFF2 file')
  assert.equal(readdirSync(cacheDir).filter(f => f.endsWith('.woff2')).length, 3)
  assert.match(res2.code, /U\+9b42/)
})

test('formatUnicodeRange collapses contiguous codepoints into U+start-end ranges', async t => {
  assert.equal(formatUnicodeRange([]), '')
  assert.equal(formatUnicodeRange(['A']), 'U+41')
  assert.equal(formatUnicodeRange(['A', 'B', 'C', 'E', 'G', 'H', 'A']), 'U+41-43,U+45,U+47-48')
  assert.equal(formatUnicodeRange(['一', '丁', '七', '万']), 'U+4e00-4e01,U+4e03,U+4e07')
  assert.deepEqual(
    unicodeRanges(formatUnicodeRange(['Z', 'A', 'B', 'C', 'F'])),
    [[0x41, 0x43], [0x46, 0x46], [0x5a, 0x5a]]
  )

  const { root, notoCssPath } = createFontFixture(t)
  const css = readFileSync(notoCssPath, 'utf8')
  const plugin = wikiFonts({ root, subsetFont: async (buf, text) => Buffer.from(`subset:${text}`) })
  const res = await plugin.transform.call({ emitFile() {} }, css, notoCssPath)
  assert.match(res.code, /unicode-range:\s*U\+41-5a;/i)
})
