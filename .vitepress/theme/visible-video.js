// The server renders a sized video without src. Activate it only when visible,
// respect prefers-reduced-motion, and distinguish our own pauses from a reader
// using controls or a click toggle.
export function observeVideo(video, src, {
  Observer = globalThis.IntersectionObserver,
  page = globalThis.document,
  reducedMotion = typeof globalThis.matchMedia === 'function'
    ? globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false,
} = {}) {
  let visible = false
  let activated = false
  let manuallyPaused = Boolean(reducedMotion)
  let pendingPauses = 0
  let disposed = false

  const pause = () => {
    if (!video.paused) {
      pendingPauses++
      video.pause()
    }
  }
  const update = () => {
    if (disposed) return
    if (!visible || page.hidden) {
      pause()
      return
    }
    if (!activated) {
      if (!video.src) video.src = src
      activated = true
    }
    if (!manuallyPaused && video.paused) {
      // Autoplay policies and scrolling away during play() can reject it.
      video.play()?.catch(() => {})
    }
  }
  const onPause = () => {
    if (pendingPauses) pendingPauses--
    else if (visible && !page.hidden) manuallyPaused = true
  }
  const onPlay = () => {
    manuallyPaused = false
    if (!visible || page.hidden) pause()
  }
  video.addEventListener('pause', onPause)
  video.addEventListener('play', onPlay)
  page.addEventListener('visibilitychange', update)

  const observer = Observer ? new Observer(([entry]) => {
    visible = entry.isIntersecting
    update()
  }) : null
  if (observer) observer.observe(video)
  else {
    // Retain playable media in browsers without IntersectionObserver.
    visible = true
    update()
  }

  return () => {
    disposed = true
    observer?.disconnect()
    page.removeEventListener('visibilitychange', update)
    video.removeEventListener('pause', onPause)
    video.removeEventListener('play', onPlay)
    video.pause()
    video.removeAttribute('src')
    video.load()
  }
}
