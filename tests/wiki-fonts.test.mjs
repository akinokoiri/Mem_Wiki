import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { displayCharacters, fontCharacters } from '../scripts/wiki-fonts.mjs'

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
