/**
 * Client-side accessibility enhancer for legacy inline spoilers
 * (`.heimu:not(.sp-yue-heimu)` and `.mem-easter-egg`).
 *
 * Makes spoilers keyboard-focusable and toggleable via pointer, touch,
 * Enter, and Space without rewriting Markdown source files.
 */

export const SPOILER_SELECTOR = '.heimu:not(.sp-yue-heimu), .mem-easter-egg'

const boundElements = new WeakSet()

export function toggleSpoiler(el) {
  if (!el) return false
  const revealed = el.classList.toggle('is-revealed')
  el.setAttribute('aria-expanded', revealed ? 'true' : 'false')
  return revealed
}

export function enhanceSpoilerElement(el) {
  if (!el || typeof el.setAttribute !== 'function') return false
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0')
  if (!el.hasAttribute('role')) el.setAttribute('role', 'button')
  const isRevealed = Boolean(el.classList?.contains('is-revealed'))
  el.setAttribute('aria-expanded', isRevealed ? 'true' : 'false')

  if (boundElements.has(el)) return false
  boundElements.add(el)

  el.addEventListener('click', event => {
    const target = event?.target
    if (target && typeof target.closest === 'function') {
      const link = target.closest('a')
      if (link && el.contains(link)) return
    }
    toggleSpoiler(el)
  })

  el.addEventListener('keydown', event => {
    if (!event) return
    if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
      event.preventDefault()
      toggleSpoiler(el)
    }
  })

  return true
}

export function enhanceSpoilers(root = typeof document !== 'undefined' ? document : null) {
  if (!root || typeof root.querySelectorAll !== 'function') return 0
  let count = 0
  const elements = root.querySelectorAll(SPOILER_SELECTOR)
  for (const el of elements) {
    enhanceSpoilerElement(el)
    count += 1
  }
  return count
}

export function createSpoilerEnhancer() {
  let observer = null

  const bind = (root = typeof document !== 'undefined' ? document : null) => {
    enhanceSpoilers(root)

    if (!observer && typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.body) {
      observer = new MutationObserver(mutations => {
        for (const mutation of mutations) {
          for (const node of mutation.addedNodes) {
            if (!node || node.nodeType !== 1) continue
            if (typeof node.matches === 'function' && node.matches(SPOILER_SELECTOR)) {
              enhanceSpoilerElement(node)
            }
            if (typeof node.querySelectorAll === 'function') {
              enhanceSpoilers(node)
            }
          }
        }
      })
      observer.observe(document.body, { childList: true, subtree: true })
    }
  }

  const dispose = () => {
    observer?.disconnect()
    observer = null
  }

  return { bind, dispose }
}
