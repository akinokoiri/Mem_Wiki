import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolveMovedAnchor, movedAnchorsByPage, enemiesMovedAnchors } from '../.vitepress/data/moved-anchors.js'
import { buildNav, buildSidebar, PLAN_B_SIDEBAR_GROUPS } from '../.vitepress/data/site-navigation.js'

test('moved anchors forward directly to split pages once available and fall back safely before split', () => {
  const preSplit = new Set(['enemies', 'yue', 'shadowmem', 'followers', 'items', 'settings', 'statuses'])
  const fullPlanB = new Set([
    ...preSplit, 'whats-new', 'equipment', 'yue-pet', 'shadowmem-pet', 'symbionts', 'interface',
  ])

  // Pre-split: enemies#def-友善的芒伊月 falls back to followers (no 404)
  assert.equal(
    resolveMovedAnchor('/mechanics/enemies', '#def-友善的芒伊月', { availablePages: preSplit }),
    '/mechanics/followers#def-友善的芒伊月'
  )

  // Post-split: enemies#def-友善的芒伊月 goes directly to yue-pet in 1 hop (no 2-hop through followers)
  assert.equal(
    resolveMovedAnchor('/mechanics/enemies', '#def-友善的芒伊月', { availablePages: fullPlanB }),
    '/mechanics/yue-pet#def-友善的芒伊月'
  )

  // English prefix and .html suffix are preserved
  assert.equal(
    resolveMovedAnchor('/en/mechanics/followers.html', '#yue-pet-orbital', { availablePages: fullPlanB }),
    '/en/mechanics/yue-pet.html#yue-pet-orbital'
  )

  // Items -> equipment and settings -> interface
  assert.equal(
    resolveMovedAnchor('/mechanics/items', '#封印项圈', { availablePages: fullPlanB }),
    '/mechanics/equipment#封印项圈'
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/settings', '#界面显示与音效', { availablePages: fullPlanB }),
    '/mechanics/interface#界面显示与音效'
  )

  // Same-page anchor rename on statuses
  assert.equal(
    resolveMovedAnchor('/mechanics/statuses', '#def-闪耀刻印', {
      availablePages: fullPlanB,
      hasElement: id => id === 'def-闪萤',
    }),
    `/mechanics/statuses#${encodeURIComponent('def-闪萤')}`
  )

  // Phase 2 real-name anchor migrations (A1 / A2)
  assert.equal(
    resolveMovedAnchor('/mechanics/equipment', '#def-月项圈', {
      availablePages: fullPlanB,
      hasElement: id => id === 'def-封印项圈-凝神',
    }),
    `/mechanics/equipment#${encodeURIComponent('def-封印项圈-凝神')}`
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/items', '#def-芒式·修补', {
      availablePages: fullPlanB,
      hasElement: id => id === 'def-芒式修补',
    }),
    `/mechanics/items#${encodeURIComponent('def-芒式修补')}`
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/items', '#def-暗项圈', { availablePages: fullPlanB }),
    `/mechanics/equipment#${encodeURIComponent('def-恐惧具象·封印项圈')}`
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/yue', '#def-W.A.R.B.I.S.盔甲·过载', {
      availablePages: fullPlanB,
      hasElement: id => id === 'def-W.A.R.B.I.S.盔甲-过载',
    }),
    `/mechanics/yue#${encodeURIComponent('def-W.A.R.B.I.S.盔甲-过载')}`
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/statuses', '#def-芒伊月近战模式', {
      availablePages: fullPlanB,
      hasElement: id => id === 'def-芒伊月：近战模式',
    }),
    `/mechanics/statuses#${encodeURIComponent('def-芒伊月：近战模式')}`
  )
  // P1 phase real-name anchor migration & legacy #启迪强化 landing target
  assert.equal(
    resolveMovedAnchor('/mechanics/enemies', '#p1-阶段-轰炸信标', { availablePages: fullPlanB }),
    `/mechanics/yue#${encodeURIComponent('p1-虚影侵蚀区')}`
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/yue', '#p1-阶段-轰炸信标', {
      availablePages: fullPlanB,
      hasElement: id => id === 'p1-虚影侵蚀区',
    }),
    `/mechanics/yue#${encodeURIComponent('p1-虚影侵蚀区')}`
  )
  assert.equal(
    resolveMovedAnchor('/mechanics/enemies', '#启迪强化', { availablePages: fullPlanB }),
    '/mechanics/yue#启迪强化'
  )
  for (const rel of ['../mechanics/yue.md', '../en/mechanics/yue.md']) {
    const content = readFileSync(new URL(rel, import.meta.url), 'utf8')
    assert.ok(content.includes('id="启迪强化"'), `${rel} missing legacy #启迪强化 anchor`)
    assert.ok(content.includes('{#p1-虚影侵蚀区}'), `${rel} missing #p1-虚影侵蚀区 heading anchor`)
  }

  // No-op when anchor already exists on the current page
  assert.equal(
    resolveMovedAnchor('/mechanics/followers', '#yue-pet-orbital', {
      availablePages: fullPlanB,
      hasElement: id => id === 'yue-pet-orbital',
    }),
    null
  )

  // Backward-compatible export remains populated
  assert.equal(enemiesMovedAnchors['moon-p1-1'], 'yue')
  assert.ok(Object.keys(movedAnchorsByPage).length >= 5)
})

test('unified Plan B navigation stays within 5 nav items, 5 sidebar groups, and mirrors zh/en', () => {
  const allSlugs = new Set(PLAN_B_SIDEBAR_GROUPS.flatMap(g => g.items.map(i => i.slug)))
  assert.equal(allSlugs.size, 16)

  for (const english of [false, true]) {
    const nav = buildNav({ english, existingPages: allSlugs })
    const sidebar = buildSidebar({ english, existingPages: allSlugs })
    assert.ok(nav.length <= 5, `nav must stay <= 5 items (got ${nav.length})`)
    assert.equal(sidebar.length, 5)
    for (const group of sidebar) {
      for (const item of group.items) {
        assert.equal(item.items, undefined, 'sidebar must stay at most 2 levels deep')
        assert.ok(english ? item.link.startsWith('/en/mechanics/') : item.link.startsWith('/mechanics/'))
      }
    }
  }

  // Filtering to a subset omits non-existent pages cleanly
  const subset = new Set(['quick-start', 'core', 'items', 'statuses', 'skilltree', 'enemies', 'yue', 'shadowmem', 'followers', 'settings'])
  const zhSidebar = buildSidebar({ english: false, existingPages: subset })
  const enSidebar = buildSidebar({ english: true, existingPages: subset })
  assert.deepEqual(
    zhSidebar.map(g => g.items.length),
    enSidebar.map(g => g.items.length)
  )
})
