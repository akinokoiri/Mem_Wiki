import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import config from '../.vitepress/config.mjs'
import { termTranslations } from '../.vitepress/data/terms-en.js'
import { termDescriptionsEn } from '../.vitepress/data/term-previews-en.js'
import { nounMap, iconMap } from '../.vitepress/theme/components/icons.js'
import { termDescriptions } from '../.vitepress/data/term-previews.js'
import { renderDstBadgeHtml, resolveDstBadge } from '../.vitepress/data/dst-badge.js'

const md = await createMarkdownRenderer(process.cwd(), config.markdown)

test('English Markdown localizes noun labels before search indexing and retains canonical identity', () => {
  const en = md.render('[电锯惊魂] [电锯轰鸣] [灵魂值]', { relativePath: 'en/mechanics/items.md' })
  assert.doesNotMatch(en, /<DST\b/)
  assert.match(en, /href="\/en\/mechanics\/equipment\.html#def-电锯惊魂"[^>]*class="dst-noun has-link"[^>]*data-term-preview="电锯惊魂"><img src="\/icons\/icon_dj\.webp" class="noun-icon" alt="">Dreadsaw<\/a>/)
  assert.match(en, /href="\/en\/mechanics\/statuses\.html#def-电锯轰鸣"[^>]*class="dst-noun has-link"[^>]*data-term-preview="电锯轰鸣"><img src="\/icons\/icon_djhm\.webp" class="noun-icon" alt="">Revved Up<\/a>/)
  assert.match(en, /href="\/en\/mechanics\/core\.html#def-灵魂值系统"[^>]*data-term-preview="灵魂值"><img src="\/icons\/icon_soul\.webp" class="noun-icon" alt="">Soul<\/a>/)
  assert.doesNotMatch(en, />电锯/)
  const zh = md.render('[电锯惊魂]', { relativePath: 'mechanics/items.md' })
  assert.doesNotMatch(zh, /<DST\b/)
  assert.match(zh, /href="\/mechanics\/equipment\.html#def-电锯惊魂"[^>]*class="dst-noun has-link"[^>]*data-term-preview="电锯惊魂"><img src="\/icons\/icon_dj\.webp" class="noun-icon" alt="">电锯惊魂<\/a>/)
})

test('canonical definition anchors remain stable in both locales', () => {
  for (const relativePath of ['mechanics/core.md', 'en/mechanics/core.md']) {
    assert.match(md.render('[#跳跃]', { relativePath }), /id="def-跳跃"/)
  }
})

test('all registered noun labels and preview summaries have English text', () => {
  for (const key of Object.keys(nounMap)) assert.ok(termTranslations[key], key)
  for (const key of Object.keys(termDescriptions)) assert.ok(termDescriptionsEn[key], key)
  assert.equal(termTranslations['芒伊木'], 'Mangem')
  assert.equal(termTranslations['芒伊月'], 'Mangelune')
  assert.equal(termTranslations['荒尹沐'], 'Mangmire')
  assert.equal(termTranslations['沐尹荒'], 'Erimgnam')
  for (const text of [...Object.values(termTranslations), ...Object.values(termDescriptionsEn)]) {
    assert.doesNotMatch(text, /\p{Script=Han}/u)
  }
})

test('English heading accessibility labels omit canonical IDs and Vue markup', () => {
  const result = md.render('## [#鬼火]Ghost Fire <DSTIcon icon="ghost_fire" /> {#鬼火}', { relativePath: 'en/mechanics/core.md' })
  assert.match(result, /aria-label="Permalink to &quot;Ghost Fire&quot;"/)
  assert.doesNotMatch(result, /aria-label="[^\"]*鬼火/)
})

test('a term is fully marked at its first mention per section; later mentions are quiet, tables always full', () => {
  const html = md.render([
    '## 一', '[灵魂值] 与 [灵魂值]', '',
    '| a |', '| - |', '| [灵魂值] |', '',
    '### 二', '[灵魂值]',
  ].join('\n'), { relativePath: 'mechanics/core.md' })
  assert.doesNotMatch(html, /<DST\b/)
  const badges = [...html.matchAll(/<a [^>]*data-term-preview="灵魂值"[^>]*>.*?<\/a>/g)].map(match => match[0])
  assert.equal(badges.length, 4)
  assert.deepEqual(badges.map(tag => tag.includes('is-repeat')), [false, true, false, false])
  assert.deepEqual(badges.map(tag => tag.includes('<img ')), [true, false, true, true])
})

test('markdown autolink emits static HTML (not <DST> tags), escapes HTML/mustaches, and honors configurable base', () => {
  const html = md.render('[生命值] 与 [{{test}} & "quoted"]', { relativePath: 'en/mechanics/core.md' })
  assert.doesNotMatch(html, /<DST\b/)
  assert.match(html, /<span class="dst-noun"[^>]*title="Base-game stat \/ term"><img src="\/icons\/icon_health\.webp" class="noun-icon" alt="">Health<\/span>/)
  assert.doesNotMatch(html, /\{\{/)
  assert.match(html, /&#123;&#123;test}} &amp; &quot;quoted&quot;/)
  assert.match(html, /title="Mod term: &#123;&#123;test}} &amp; &quot;quoted&quot;"/)

  const escaped = renderDstBadgeHtml({ term: '{{test}} & "<tag>"', english: true })
  assert.doesNotMatch(escaped, /\{\{/)
  assert.match(escaped, /&#123;&#123;test}} &amp; &quot;&lt;tag&gt;&quot;/)
  assert.match(escaped, /title="Mod term: &#123;&#123;test}} &amp; &quot;&lt;tag&gt;&quot;"/)

  const prefixed = resolveDstBadge({ term: '灵魂值', icon: 'soul', english: true, base: '/wiki/' })
  assert.equal(prefixed.href, '/wiki/en/mechanics/core.html#def-灵魂值系统')
  assert.equal(prefixed.iconSrc, '/wiki/icons/icon_soul.webp')
  const prefixedHtml = renderDstBadgeHtml({ term: '灵魂值', icon: 'soul', english: false, base: '/wiki' })
  assert.match(prefixedHtml, /href="\/wiki\/mechanics\/core\.html#def-灵魂值系统"/)
  assert.match(prefixedHtml, /src="\/wiki\/icons\/icon_soul\.webp"/)
})

test('non-link preview terms render as native buttons with aria-expanded="false" instead of roleless spans', () => {
  const badge = resolveDstBadge({ term: '芒伊木', english: false })
  assert.equal(badge.tag, 'button')
  assert.equal(badge.type, 'button')
  assert.equal(badge.ariaExpanded, 'false')
  assert.equal(badge.tabindex, undefined)
  assert.equal(badge.dataTermPreview, '芒伊木')

  const html = renderDstBadgeHtml({ term: '芒伊木', english: false })
  assert.match(html, /^<button type="button" class="dst-noun"[^>]*data-term-preview="芒伊木" aria-expanded="false">/)
  assert.doesNotMatch(html, /\btabindex=/)

  const rendered = md.render('[芒伊木] 与 [生命值]', { relativePath: 'mechanics/core.md' })
  assert.match(rendered, /<button type="button" class="dst-noun"[^>]*data-term-preview="芒伊木" aria-expanded="false">/)
  assert.match(rendered, /<span class="dst-noun"[^>]*title="官方属性\/词条">/)
})

test('every icon path in icons.js exists under public/', () => {
  const publicDir = path.resolve(import.meta.dirname, '../public')
  for (const [key, iconPath] of Object.entries(iconMap)) {
    const filePath = path.join(publicDir, iconPath.replace(/^\/+/, ''))
    assert.ok(existsSync(filePath), `Missing icon asset for "${key}": ${iconPath}`)
  }
})
