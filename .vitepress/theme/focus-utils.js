function isNativelyFocusable(el) {
  if (!el) return false
  if (typeof el.tabIndex === 'number' && el.tabIndex >= 0) return true
  const tag = (el.tagName || '').toUpperCase()
  if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') {
    return !el.disabled
  }
  if (tag === 'A' || tag === 'AREA') {
    return typeof el.hasAttribute === 'function' ? el.hasAttribute('href') : Boolean(el.href)
  }
  if (tag === 'SUMMARY') return true
  return false
}

/**
 * Move keyboard focus to an element programmatically.
 * For non-focusable targets without an explicit tabindex, applies temporary
 * tabindex="-1" and removes it on blur so non-interactive elements do not
 * remain click-focusable.
 *
 * @param {HTMLElement | null | undefined} el
 * @param {FocusOptions} [options]
 * @returns {boolean}
 */
export function focusProgrammatically(el, options) {
  if (!el || typeof el.focus !== 'function') return false

  const hasExplicitTabIndex = typeof el.hasAttribute === 'function' && el.hasAttribute('tabindex')
  if (!isNativelyFocusable(el) && !hasExplicitTabIndex && typeof el.setAttribute === 'function') {
    el.setAttribute('tabindex', '-1')
    if (typeof el.addEventListener === 'function') {
      el.addEventListener('blur', () => {
        if (el.getAttribute?.('tabindex') === '-1') {
          el.removeAttribute?.('tabindex')
        }
      }, { once: true })
    }
  }

  if (options !== undefined) {
    el.focus(options)
  } else {
    el.focus()
  }
  return true
}
