import test from 'node:test'
import assert from 'node:assert/strict'
import { computeOutlineScrollTop } from '../.vitepress/theme/outline-follow.js'

test('computeOutlineScrollTop returns null when outline does not overflow', () => {
  const next = computeOutlineScrollTop({
    scrollTop: 0,
    scrollHeight: 600,
    clientHeight: 800,
    containerTop: 0,
    containerBottom: 800,
    activeTop: 400,
    activeBottom: 430,
    navBottom: 64,
  })
  assert.equal(next, null)
})

test('computeOutlineScrollTop returns null when active link is inside the comfort zone', () => {
  const next = computeOutlineScrollTop({
    scrollTop: 100,
    scrollHeight: 1400,
    clientHeight: 800,
    containerTop: 0,
    containerBottom: 800,
    activeTop: 260,
    activeBottom: 290,
    navBottom: 64,
  })
  assert.equal(next, null)
})

test('computeOutlineScrollTop scrolls down when active link falls below the viewport', () => {
  const next = computeOutlineScrollTop({
    scrollTop: 0,
    scrollHeight: 1500,
    clientHeight: 800,
    containerTop: 0,
    containerBottom: 800,
    activeTop: 1120,
    activeBottom: 1150,
    navBottom: 64,
  })
  assert.ok(next !== null && next > 0)
  // After scrolling by `next`, the active link should sit inside [96, 752].
  const newTop = 1120 - next
  const newBottom = 1150 - next
  assert.ok(newTop >= 96 && newBottom <= 752, `expected [${newTop}, ${newBottom}] within [96, 752]`)
})

test('computeOutlineScrollTop scrolls up when active link is hidden behind the fixed navbar', () => {
  const next = computeOutlineScrollTop({
    scrollTop: 500,
    scrollHeight: 1500,
    clientHeight: 800,
    containerTop: 0,
    containerBottom: 800,
    activeTop: 30, // behind 64px fixed navbar
    activeBottom: 60,
    navBottom: 64,
  })
  assert.ok(next !== null && next < 500)
  const newTop = 30 + (500 - next)
  const newBottom = 60 + (500 - next)
  assert.ok(newTop >= 96 && newBottom <= 752, `expected [${newTop}, ${newBottom}] within [96, 752]`)
})

test('computeOutlineScrollTop clamps to maxScroll and returns null when already at bottom', () => {
  const clamped = computeOutlineScrollTop({
    scrollTop: 0,
    scrollHeight: 1200,
    clientHeight: 800,
    containerTop: 0,
    containerBottom: 800,
    activeTop: 1160,
    activeBottom: 1190,
    navBottom: 64,
  })
  assert.equal(clamped, 400)

  const alreadyAtBottom = computeOutlineScrollTop({
    scrollTop: 400,
    scrollHeight: 1200,
    clientHeight: 800,
    containerTop: 0,
    containerBottom: 800,
    activeTop: 760,
    activeBottom: 790,
    navBottom: 64,
  })
  assert.equal(alreadyAtBottom, null)
})
