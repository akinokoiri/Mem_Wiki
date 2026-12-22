export const PAGE_CLASS_STYLES = Object.freeze({
  'mem-home-page': 'home',
  'archive-enemies': 'enemies',
  'archive-items': 'items',
  'archive-statuses': 'statuses',
  'archive-settings': 'settings',
})

export const ROUTE_EXTRA_STYLES = Object.freeze({
  core: Object.freeze(['second-person']),
  yue: Object.freeze(['second-person']),
  interface: Object.freeze(['second-person']),
  'yue-pet': Object.freeze(['pet-widgets']),
  'shadowmem-pet': Object.freeze(['pet-widgets']),
})

export const ROUTE_PAGE_CLASSES = Object.freeze({
  '': 'mem-home-page',
  enemies: 'archive-enemies',
  shadowmem: 'archive-enemies',
  'shadowmem-pet': 'archive-enemies',
  yue: 'archive-enemies',
  'yue-pet': 'archive-enemies',
  followers: 'archive-enemies',
  symbionts: 'archive-enemies',
  items: 'archive-items',
  equipment: 'archive-items',
  statuses: 'archive-statuses',
  settings: 'archive-settings',
  interface: 'archive-settings',
})

export function normalizeRoutePath(route = '', base = '/') {
  let pathname = String(route)
  try {
    if (/^https?:\/\//i.test(pathname)) {
      pathname = new URL(pathname).pathname
    } else {
      pathname = pathname.split(/[?#]/, 1)[0]
    }
  } catch {
    pathname = pathname.split(/[?#]/, 1)[0]
  }
  const normalizedBase = String(base || '/').replace(/^\/+|\/+$/g, '')
  pathname = pathname.replace(/^\/+/, '')
  if (normalizedBase && (pathname === normalizedBase || pathname.startsWith(`${normalizedBase}/`))) {
    pathname = pathname.slice(normalizedBase.length).replace(/^\/+/, '')
  }
  pathname = pathname
    .replace(/(?:^|\/)index\.(?:html|md)$/i, '')
    .replace(/\.(?:html|md)$/i, '')
    .replace(/\/+$/, '')
  return pathname
}

export function resolveStandaloneStyles({ route = '', pageClass, base = '/' } = {}) {
  const normalized = normalizeRoutePath(route, base)
  const isEnglish = normalized === 'en' || normalized.startsWith('en/')
  let slug = null
  if (normalized === '' || normalized === 'en') {
    slug = ''
  } else {
    const match = normalized.match(/^(?:en\/)?mechanics\/([^/]+)$/)
    if (match) slug = match[1]
  }

  const keys = []
  const add = key => {
    if (key && !keys.includes(key)) keys.push(key)
  }

  if (!isEnglish) {
    add('noto-sans-sc')
  }

  const effectivePageClass = pageClass !== undefined
    ? String(pageClass)
    : (slug !== null && Object.hasOwn(ROUTE_PAGE_CLASSES, slug) ? ROUTE_PAGE_CLASSES[slug] : '')

  for (const token of effectivePageClass.split(/\s+/)) {
    if (Object.hasOwn(PAGE_CLASS_STYLES, token)) {
      add(PAGE_CLASS_STYLES[token])
    }
  }

  if (slug && Object.hasOwn(ROUTE_EXTRA_STYLES, slug)) {
    for (const extra of ROUTE_EXTRA_STYLES[slug]) {
      add(extra)
    }
  }

  return keys
}
