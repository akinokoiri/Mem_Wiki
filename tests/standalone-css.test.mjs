import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  normalizeRoutePath,
  resolveStandaloneStyles,
} from '../.vitepress/data/standalone-styles.js'
import { createStandaloneStyleLoader } from '../.vitepress/theme/standalone-style-loader.js'
import { createStandaloneCss, STANDALONE_THEME_STYLES } from '../scripts/standalone-css.mjs'

const repoRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))

test('resolveStandaloneStyles maps locale, pageClass, and explicit routes in cascade order', () => {
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'index.md', pageClass: 'ink-archive mem-home-page' }),
    ['noto-sans-sc', 'home']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'en/index.md', pageClass: 'ink-archive mem-home-page' }),
    ['home']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'mechanics/quick-start.md', pageClass: 'ink-archive' }),
    ['noto-sans-sc']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'en/mechanics/quick-start.md', pageClass: 'ink-archive' }),
    []
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'mechanics/yue-pet.md', pageClass: 'ink-archive archive-enemies' }),
    ['noto-sans-sc', 'enemies', 'pet-widgets']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'en/mechanics/yue-pet.md', pageClass: 'ink-archive archive-enemies' }),
    ['enemies', 'pet-widgets']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'mechanics/interface.md', pageClass: 'ink-archive archive-settings' }),
    ['noto-sans-sc', 'settings', 'second-person']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'en/mechanics/core.md', pageClass: 'ink-archive' }),
    ['second-person']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: 'en/mechanics/yue.md', pageClass: 'ink-archive archive-enemies' }),
    ['enemies', 'second-person']
  )
  assert.deepEqual(
    resolveStandaloneStyles({ route: '404.md', pageClass: '' }),
    ['noto-sans-sc']
  )
})

test('normalizeRoutePath strips origin, base, query, hash, and html/index suffixes', () => {
  assert.equal(normalizeRoutePath('/'), '')
  assert.equal(normalizeRoutePath('/index.html'), '')
  assert.equal(normalizeRoutePath('/en/'), 'en')
  assert.equal(normalizeRoutePath('/en/index.html#hero'), 'en')
  assert.equal(normalizeRoutePath('/mechanics/yue-pet.html?foo=1#bar'), 'mechanics/yue-pet')
  assert.equal(normalizeRoutePath('https://example.com/wiki/en/mechanics/items.html#top', '/wiki/'), 'en/mechanics/items')
})

test('client-side route fallback matches frontmatter pageClass across every wiki markdown page', () => {
  const candidates = [
    'index.md',
    'en/index.md',
    ...readdirSync(resolve(repoRoot, 'mechanics'))
      .filter(file => file.endsWith('.md'))
      .map(file => `mechanics/${file}`),
    ...readdirSync(resolve(repoRoot, 'en/mechanics'))
      .filter(file => file.endsWith('.md'))
      .map(file => `en/mechanics/${file}`),
  ]

  for (const relPath of candidates) {
    const src = readFileSync(resolve(repoRoot, relPath), 'utf8')
    const fmMatch = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)
    const pageClassMatch = fmMatch?.[1].match(/^pageClass:\s*(.+)$/m)
    const pageClass = pageClassMatch ? pageClassMatch[1].trim() : ''

    const fromFrontmatter = resolveStandaloneStyles({ route: relPath, pageClass })
    const fromRouteOnly = resolveStandaloneStyles({ route: `/${relPath.replace(/\.md$/, '.html')}` })
    assert.deepEqual(
      fromRouteOnly,
      fromFrontmatter,
      `${relPath}: client route fallback disagreed with frontmatter pageClass "${pageClass}"`
    )
  }
})

test('createStandaloneStyleLoader awaits stylesheet load, preserves order, and deduplicates existing links', async () => {
  const appended = []
  const existingLinks = [
    {
      href: '/assets/noto-sans-sc.11111111.css',
      sheet: {},
      getAttribute(name) { return name === 'href' ? this.href : null },
    },
  ]

  function makeLink() {
    const listeners = new Map()
    return {
      rel: '',
      href: '',
      sheet: null,
      attrs: {},
      setAttribute(k, v) { this.attrs[k] = v },
      getAttribute(k) { return k === 'href' ? this.href : this.attrs[k] ?? null },
      addEventListener(type, fn) {
        listeners.set(type, [...(listeners.get(type) || []), fn])
      },
      removeEventListener(type, fn) {
        listeners.set(type, (listeners.get(type) || []).filter(cb => cb !== fn))
      },
      dispatch(type) {
        if (type === 'load') this.sheet = {}
        for (const fn of listeners.get(type) || []) fn()
      },
    }
  }

  const fakeDoc = {
    head: {
      querySelectorAll() { return [...existingLinks, ...appended] },
      appendChild(node) { appended.push(node); return node },
    },
    createElement(tag) {
      assert.equal(tag, 'link')
      return makeLink()
    },
  }

  const manifest = {
    'noto-sans-sc': '/assets/noto-sans-sc.11111111.css',
    enemies: '/assets/enemies.22222222.css',
    'pet-widgets': '/assets/pet-widgets.33333333.css',
  }

  const ensureRouteStyles = createStandaloneStyleLoader({ manifest, document: fakeDoc, timeoutMs: 2000 })

  let resolved = false
  const navPromise = ensureRouteStyles('/mechanics/yue-pet.html').then(() => { resolved = true })

  assert.equal(appended.length, 2, 'should skip already-present noto-sans-sc and append enemies + pet-widgets')
  assert.deepEqual(
    appended.map(l => [l.attrs['data-standalone-style'], l.href]),
    [
      ['enemies', '/assets/enemies.22222222.css'],
      ['pet-widgets', '/assets/pet-widgets.33333333.css'],
    ]
  )

  // Calling again while in-flight must not append duplicate links.
  const duplicatePromise = ensureRouteStyles('/mechanics/yue-pet.html')
  assert.equal(appended.length, 2)

  await Promise.resolve()
  assert.equal(resolved, false, 'navigation must await stylesheet load events')

  appended[0].dispatch('load')
  await Promise.resolve()
  assert.equal(resolved, false, 'navigation must wait for all required stylesheets')

  appended[1].dispatch('load')
  await Promise.all([navPromise, duplicatePromise])
  assert.equal(resolved, true)
})

test('createStandaloneCss emits minified hashed CSS assets and noto-sans-sc subsets in writeBundle', async t => {
  const root = mkdtempSync(resolve(tmpdir(), 'mem-wiki-standalone-css-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const write = (relPath, content) => {
    const file = resolve(root, relPath)
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
    return file
  }

  for (const [key, relPath] of Object.entries(STANDALONE_THEME_STYLES)) {
    write(relPath, `/* ${key} comment */\n.${key} {\n  color: #ffffff;\n  margin: 0px;\n}\n`)
  }
  const notoDir = 'node_modules/@fontsource-variable/noto-sans-sc'
  write(`${notoDir}/LICENSE`, 'OFL-TEST')
  write(`${notoDir}/files/noto-sans-sc-cjk-wght-normal.woff2`, Buffer.from('fake-woff2-source'))
  const notoEntry = write(`${notoDir}/index.css`, `@font-face {
  font-family: 'Noto Sans SC Variable';
  src: url(./files/noto-sans-sc-cjk-wght-normal.woff2) format('woff2-variations');
  unicode-range: U+4E00-9FFF;
}`)

  const outDir = resolve(root, '.vitepress/dist')
  const { plugin, getManifest } = createStandaloneCss({
    root,
    notoScEntryPath: notoEntry,
    fontCharacters: () => ['一', '丁', '七'],
    subsetFont: async (buf, text) => Buffer.from(`subset:${text}:${buf.length}`),
  })

  plugin.configResolved({ command: 'build', base: '/', build: { ssr: false, outDir } })
  await plugin.buildStart()
  const virtualCode = await plugin.load('\0virtual:standalone-css')
  assert.match(virtualCode, /^export default \{/)

  const manifest = getManifest()
  for (const key of [...Object.keys(STANDALONE_THEME_STYLES), 'noto-sans-sc']) {
    assert.match(manifest[key], new RegExp(`^/assets/${key}\\.[0-9a-f]{8}\\.css$`))
  }

  await plugin.writeBundle()
  const assets = readdirSync(resolve(outDir, 'assets'))
  assert.ok(assets.includes('noto-sans-sc-OFL.txt'))
  assert.ok(assets.some(f => /^noto-sans-sc-cjk-wght-normal\.[0-9a-f]{8}\.woff2$/.test(f)))

  const homeFile = manifest.home.replace('/assets/', '')
  const homeCss = readFileSync(resolve(outDir, 'assets', homeFile), 'utf8')
  assert.ok(!homeCss.includes('comment'), 'standalone CSS must be minified')
  assert.ok(homeCss.includes('.home{color:#fff;margin:0}'))

  const notoFile = manifest['noto-sans-sc'].replace('/assets/', '')
  const notoCss = readFileSync(resolve(outDir, 'assets', notoFile), 'utf8')
  assert.match(notoCss, /url\(\/assets\/noto-sans-sc-cjk-wght-normal\.[0-9a-f]{8}\.woff2\)/)
  assert.match(notoCss, /unicode-range:U\+4e00-4e01,U\+4e03/i)
})
