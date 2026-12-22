// Locale-independent URL helpers are also exercised directly by Node tests.
export function isEnglishPath(path = '') {
  return /^\/en(?:\/|$)/.test(path)
}
export function localizeWikiLink(link, english = false) {
  if (!link || !link.startsWith('/') || link.startsWith('//')) return link
  const path = link.replace(/^\/en(?=\/|$)/, '') || '/'
  if (!/^\/(?:mechanics(?:\/|$)|$|index(?:\.html)?(?:[?#]|$))/.test(path)) return link
  return english ? `/en${path}` : path
}
const COUNTERPART_BASE = 'https://wiki.invalid'
export function counterpartUrl(url) {
  const parsed = new URL(url, COUNTERPART_BASE)
  parsed.pathname = isEnglishPath(parsed.pathname)
    ? (parsed.pathname.replace(/^\/en(?=\/|$)/, '') || '/').replace(/^\/+/, '/')
    : `/en${parsed.pathname}`
  const target = `${parsed.pathname}${parsed.search}${parsed.hash}`
  return new URL(target, COUNTERPART_BASE).origin === COUNTERPART_BASE ? target : '/'
}
