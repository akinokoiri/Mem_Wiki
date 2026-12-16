/**
 * Auto-scroll the fixed right-hand VitePress outline (`.aside-container`)
 * when the active heading moves outside its visible comfort zone.
 */

export function computeOutlineScrollTop({
  scrollTop,
  scrollHeight,
  clientHeight,
  containerTop,
  containerBottom,
  activeTop,
  activeBottom,
  navBottom = 64,
  topMargin = 32,
  bottomMargin = 48,
}) {
  if (scrollHeight <= clientHeight || clientHeight <= 0) return null

  const effectiveTop = Math.max(containerTop, navBottom)
  let visibleTop = effectiveTop + topMargin
  let visibleBottom = containerBottom - bottomMargin

  if (visibleBottom <= visibleTop) {
    visibleTop = effectiveTop
    visibleBottom = containerBottom
  }

  if (activeTop >= visibleTop && activeBottom <= visibleBottom) {
    return null
  }

  const visibleHeight = Math.max(0, visibleBottom - visibleTop)
  const desiredCenter = visibleTop + visibleHeight * 0.38
  const activeCenter = (activeTop + activeBottom) / 2
  const delta = activeCenter - desiredCenter
  const maxScroll = Math.max(0, scrollHeight - clientHeight)
  const nextScrollTop = Math.min(maxScroll, Math.max(0, Math.round(scrollTop + delta)))

  if (Math.abs(nextScrollTop - scrollTop) < 2) return null
  return nextScrollTop
}

export function createOutlineFollower() {
  let observer = null
  let observedOutline = null
  let rafId = 0

  const getScrollBehavior = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

  const syncOutlineScroll = () => {
    rafId = 0
    const outlineEl = observedOutline?.isConnected
      ? observedOutline
      : document.querySelector('.VPDocAsideOutline')
    if (!outlineEl) return

    const container = outlineEl.closest('.aside-container')
    if (!container || container.clientHeight <= 0 || container.scrollHeight <= container.clientHeight) {
      return
    }

    // Do not fight the reader while their pointer is over the outline rail.
    if (typeof container.matches === 'function' && container.matches(':hover')) {
      return
    }

    const activeLink = outlineEl.querySelector('.outline-link.active')
    if (!activeLink) {
      if (window.scrollY < 1 && container.scrollTop > 0) {
        container.scrollTo({ top: 0, behavior: getScrollBehavior() })
      }
      return
    }

    const containerRect = container.getBoundingClientRect()
    const activeRect = activeLink.getBoundingClientRect()
    if (activeRect.height <= 0) return

    const navEl = document.querySelector('.VPNavBar')
    const navBottom = navEl ? navEl.getBoundingClientRect().bottom : 64

    const nextScrollTop = computeOutlineScrollTop({
      scrollTop: container.scrollTop,
      scrollHeight: container.scrollHeight,
      clientHeight: container.clientHeight,
      containerTop: containerRect.top,
      containerBottom: containerRect.bottom,
      activeTop: activeRect.top,
      activeBottom: activeRect.bottom,
      navBottom,
    })

    if (nextScrollTop !== null) {
      container.scrollTo({ top: nextScrollTop, behavior: getScrollBehavior() })
    }
  }

  const scheduleSync = () => {
    if (rafId) return
    rafId = requestAnimationFrame(syncOutlineScroll)
  }

  const bind = () => {
    const outlineEl = document.querySelector('.VPDocAsideOutline')
    if (outlineEl === observedOutline && observer) {
      scheduleSync()
      return
    }

    observer?.disconnect()
    observer = null
    observedOutline = outlineEl || null

    if (!observedOutline || typeof MutationObserver === 'undefined') return

    observer = new MutationObserver(scheduleSync)
    observer.observe(observedOutline, {
      attributes: true,
      subtree: true,
      attributeFilter: ['class'],
    })
    scheduleSync()
  }

  const dispose = () => {
    observer?.disconnect()
    observer = null
    observedOutline = null
    if (rafId) {
      cancelAnimationFrame(rafId)
      rafId = 0
    }
  }

  return { bind, dispose, scheduleSync }
}
