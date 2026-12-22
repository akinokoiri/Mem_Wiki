// Dual-line mirror routing between Cloudflare Pages (primary) and Netlify (backup).
// Preserves pathname, query string, and hash when switching hosts.

export const PRIMARY_ORIGIN = 'https://memwiki.105024.xyz'
export const FALLBACK_ORIGIN = 'https://mem-mod-wiki.netlify.app'

export function isFallbackHost(hostname = '') {
  const host = String(hostname).toLowerCase()
  return host === 'mem-mod-wiki.netlify.app' || host.endsWith('.netlify.app')
}

export function isPrimaryHost(hostname = '') {
  const host = String(hostname).toLowerCase()
  return host === 'memwiki.105024.xyz' || host.endsWith('.pages.dev')
}

export function mirrorOriginFor(hostname = '') {
  return isFallbackHost(hostname) ? PRIMARY_ORIGIN : FALLBACK_ORIGIN
}

export function mirrorTargetFor(currentUrl, hostname = '') {
  const url = new URL(currentUrl || '/', 'https://wiki.invalid')
  const effectiveHost = hostname || (url.origin !== 'https://wiki.invalid' ? url.hostname : '')
  const origin = mirrorOriginFor(effectiveHost)
  return `${origin}${url.pathname}${url.search}${url.hash}`
}

export function mirrorUi(hostname = '', english = false) {
  const toPrimary = isFallbackHost(hostname)
  if (english) {
    return {
      origin: toPrimary ? PRIMARY_ORIGIN : FALLBACK_ORIGIN,
      label: toPrimary ? 'CF Line' : 'Mirror',
      ariaLabel: toPrimary
        ? 'CF Line: Switch to Cloudflare primary mirror on this page'
        : 'Mirror: Switch to Netlify backup mirror on this page',
    }
  }
  return {
    origin: toPrimary ? PRIMARY_ORIGIN : FALLBACK_ORIGIN,
    label: toPrimary ? 'CF 线路' : '备用线路',
    ariaLabel: toPrimary
      ? 'CF 线路：切换到 Cloudflare 主线路，保留当前页面'
      : '备用线路：切换到 Netlify 备用线路，保留当前页面',
  }
}
