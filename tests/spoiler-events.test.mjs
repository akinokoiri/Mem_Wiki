import test from 'node:test'
import assert from 'node:assert/strict'
import {
  SPOILER_SELECTOR,
  toggleSpoiler,
  enhanceSpoilerElement,
  enhanceSpoilers,
} from '../.vitepress/theme/spoiler-events.js'

function createFakeElement(classes = []) {
  const attrs = new Map()
  const classSet = new Set(classes)
  const listeners = new Map()

  const el = {
    classList: {
      add: cls => classSet.add(cls),
      remove: cls => classSet.delete(cls),
      contains: cls => classSet.has(cls),
      toggle: cls => {
        if (classSet.has(cls)) {
          classSet.delete(cls)
          return false
        }
        classSet.add(cls)
        return true
      },
    },
    getAttribute: name => (attrs.has(name) ? attrs.get(name) : null),
    hasAttribute: name => attrs.has(name),
    setAttribute: (name, value) => attrs.set(name, String(value)),
    addEventListener: (type, fn) => {
      const list = listeners.get(type) ?? []
      list.push(fn)
      listeners.set(type, list)
    },
    dispatch: (type, event = {}) => {
      for (const fn of listeners.get(type) ?? []) {
        fn(event)
      }
    },
    listenerCount: type => (listeners.get(type) ?? []).length,
    contains: () => false,
  }
  return el
}

test('SPOILER_SELECTOR targets .heimu:not(.sp-yue-heimu) and .mem-easter-egg', () => {
  assert.equal(SPOILER_SELECTOR, '.heimu:not(.sp-yue-heimu), .mem-easter-egg')
})

test('enhanceSpoilerElement sets keyboard semantics and toggles on click, Enter, and Space', () => {
  const el = createFakeElement(['heimu'])

  assert.equal(enhanceSpoilerElement(el), true)
  assert.equal(el.getAttribute('tabindex'), '0')
  assert.equal(el.getAttribute('role'), 'button')
  assert.equal(el.getAttribute('aria-expanded'), 'false')
  assert.equal(el.classList.contains('is-revealed'), false)

  // Click reveals
  el.dispatch('click', { target: el })
  assert.equal(el.classList.contains('is-revealed'), true)
  assert.equal(el.getAttribute('aria-expanded'), 'true')

  // Enter collapses
  let enterPrevented = false
  el.dispatch('keydown', { key: 'Enter', preventDefault: () => { enterPrevented = true } })
  assert.equal(enterPrevented, true)
  assert.equal(el.classList.contains('is-revealed'), false)
  assert.equal(el.getAttribute('aria-expanded'), 'false')

  // Space reveals and prevents scroll
  let spacePrevented = false
  el.dispatch('keydown', { key: ' ', preventDefault: () => { spacePrevented = true } })
  assert.equal(spacePrevented, true)
  assert.equal(el.classList.contains('is-revealed'), true)
  assert.equal(el.getAttribute('aria-expanded'), 'true')

  // Unrelated key does not toggle
  let escapePrevented = false
  el.dispatch('keydown', { key: 'Escape', preventDefault: () => { escapePrevented = true } })
  assert.equal(escapePrevented, false)
  assert.equal(el.classList.contains('is-revealed'), true)
})

test('enhanceSpoilerElement is idempotent and does not bind duplicate listeners', () => {
  const el = createFakeElement(['mem-easter-egg'])

  assert.equal(enhanceSpoilerElement(el), true)
  assert.equal(enhanceSpoilerElement(el), false)
  assert.equal(el.listenerCount('click'), 1)
  assert.equal(el.listenerCount('keydown'), 1)

  el.dispatch('click', { target: el })
  assert.equal(el.classList.contains('is-revealed'), true)
  assert.equal(el.getAttribute('aria-expanded'), 'true')
})

test('enhanceSpoilers queries root with SPOILER_SELECTOR and toggleSpoiler syncs state', () => {
  const first = createFakeElement(['heimu'])
  const second = createFakeElement(['mem-easter-egg', 'is-revealed'])
  let queriedSelector = null
  const fakeRoot = {
    querySelectorAll(selector) {
      queriedSelector = selector
      return [first, second]
    },
  }

  const count = enhanceSpoilers(fakeRoot)
  assert.equal(count, 2)
  assert.equal(queriedSelector, SPOILER_SELECTOR)
  assert.equal(first.getAttribute('aria-expanded'), 'false')
  assert.equal(second.getAttribute('aria-expanded'), 'true')

  assert.equal(toggleSpoiler(second), false)
  assert.equal(second.getAttribute('aria-expanded'), 'false')
})
