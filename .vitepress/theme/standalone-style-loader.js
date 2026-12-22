import { resolveStandaloneStyles } from '../data/standalone-styles.js'

const LOAD_TIMEOUT_MS = 10_000

function findExistingLink(doc, href) {
  const links = doc.head?.querySelectorAll?.('link[href]') || []
  for (const link of links) {
    if (link.getAttribute('href') === href) return link
  }
  return null
}

function waitForLink(link, timeoutMs = LOAD_TIMEOUT_MS) {
  if (link.sheet) return Promise.resolve()
  return new Promise(resolve => {
    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      clearTimeout(timer)
      link.removeEventListener?.('load', finish)
      link.removeEventListener?.('error', finish)
      resolve()
    }
    const timer = setTimeout(finish, timeoutMs)
    link.addEventListener?.('load', finish, { once: true })
    link.addEventListener?.('error', finish, { once: true })
  })
}

export function createStandaloneStyleLoader({ manifest = {}, base = '/', document: doc = typeof document !== 'undefined' ? document : null, timeoutMs = LOAD_TIMEOUT_MS } = {}) {
  const loaded = new Map()

  return function ensureRouteStyles(to) {
    if (!doc?.head) return Promise.resolve()
    const keys = resolveStandaloneStyles({ route: to, base })
    const tasks = []

    for (const key of keys) {
      const href = manifest[key]
      if (!href) continue

      const cached = loaded.get(href)
      if (cached) {
        tasks.push(cached)
        continue
      }

      const existing = findExistingLink(doc, href)
      if (existing) {
        const promise = waitForLink(existing, timeoutMs)
        loaded.set(href, promise)
        tasks.push(promise)
        continue
      }

      const link = doc.createElement('link')
      link.rel = 'stylesheet'
      link.href = href
      link.setAttribute('data-standalone-style', key)
      const promise = waitForLink(link, timeoutMs)
      loaded.set(href, promise)
      doc.head.appendChild(link)
      tasks.push(promise)
    }

    return tasks.length ? Promise.all(tasks).then(() => undefined) : Promise.resolve()
  }
}
