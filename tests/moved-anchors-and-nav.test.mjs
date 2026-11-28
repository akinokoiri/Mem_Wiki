import test from 'node:test'
import assert from 'node:assert/strict'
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
