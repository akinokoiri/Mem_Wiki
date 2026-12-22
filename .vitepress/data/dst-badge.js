import { iconMap, colorMap, linkMap, officialTerms, nounMap, iconToNounMap } from '../theme/components/icons.js'
import { getTermPreviewKey } from './term-preview-keys.js'
import { termTranslations } from './terms-en.js'
import { termDisplayNamesZh } from './terms-zh.js'
import { uiTranslations } from './ui-en.js'
import { localizeWikiLink } from './locale-routing.js'

const DEFAULT_ICON_SRC = '/icons/icon_mod.webp'

export function applySiteBase(path, base = '/') {
  if (!path) return path
  if (/^(?:[a-z]+:)?\/\//i.test(path)) return path
  const normalizedBase = base && base !== '/' ? (base.endsWith('/') ? base : `${base}/`) : '/'
  if (normalizedBase === '/') return path.startsWith('/') ? path : `/${path}`
  return `${normalizedBase}${path.replace(/^\/+/, '')}`
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('{{', '&#123;&#123;')
}

export function resolveDstBadge({
  term,
  icon,
  text,
  english = false,
  repeat = false,
  hideIcon = false,
  base = '/',
  imageError = false,
} = {}) {
  const rawLabel = text !== undefined ? text : (term || '')
  const nounText = term || rawLabel
  const label = english
    ? (termTranslations[nounText] || rawLabel)
    : (termDisplayNamesZh[rawLabel] ?? rawLabel)

  const previewTerm = getTermPreviewKey(nounText, icon)
  const isModifier = /^[+−-]?\d+/.test(nounText.trim())
  const iconKey = icon ? icon.toLowerCase().trim() : 'mod'

  let targetLink = linkMap[nounText] || null
  if (!targetLink && isModifier && icon) {
    if (!officialTerms.includes(iconKey)) {
      const canonicalNoun = iconToNounMap[iconKey]
      if (canonicalNoun && linkMap[canonicalNoun]) {
        targetLink = linkMap[canonicalNoun]
      }
    }
  }

  const officialTitle = english
    ? (uiTranslations['官方属性/词条'] ?? 'Base-game stat / term')
    : (termDisplayNamesZh['官方属性/词条'] ?? '官方属性/词条')

  const resolvedIcon = iconKey !== 'mod' ? iconKey : (nounMap[nounText] || 'mod')
  let hoverTitle
  if (officialTerms.includes(resolvedIcon)) {
    hoverTitle = officialTitle
  } else if (isModifier && icon) {
    if (officialTerms.includes(iconKey)) {
      hoverTitle = officialTitle
    } else {
      const canonicalNoun = iconToNounMap[iconKey]
      if (canonicalNoun) {
        hoverTitle = english
          ? `Mod term: ${termTranslations[canonicalNoun] || canonicalNoun}`
          : `模组词条: ${canonicalNoun}`
      }
    }
  }
  if (!hoverTitle) {
    hoverTitle = english
      ? `Mod term: ${termTranslations[nounText] || nounText}`
      : `模组词条: ${nounText}`
  }

  const rawIconSrc = imageError ? DEFAULT_ICON_SRC : (iconMap[iconKey] || DEFAULT_ICON_SRC)
  const iconSrc = applySiteBase(rawIconSrc, base)
  const href = targetLink ? applySiteBase(localizeWikiLink(targetLink, english), base) : undefined
  const colors = colorMap[iconKey] || colorMap.mod
  const themeStyle = {
    '--dst-theme-h': colors.h,
    '--dst-theme-s': `${colors.s}%`,
    '--dst-theme-l': `${colors.l}%`,
  }
  const styleText = `--dst-theme-h:${colors.h};--dst-theme-s:${colors.s}%;--dst-theme-l:${colors.l}%;`
  const classes = ['dst-noun']
  if (targetLink) classes.push('has-link')
  if (repeat) classes.push('is-repeat')

  const isButton = Boolean(!targetLink && previewTerm)

  return {
    tag: targetLink ? 'a' : (isButton ? 'button' : 'span'),
    type: isButton ? 'button' : undefined,
    href,
    hasLink: Boolean(targetLink),
    repeat: Boolean(repeat),
    classes,
    themeStyle,
    styleText,
    title: previewTerm ? undefined : hoverTitle,
    dataTermPreview: previewTerm ?? undefined,
    ariaExpanded: isButton ? 'false' : undefined,
    tabindex: undefined,
    showIcon: !hideIcon && !repeat,
    iconSrc,
    label,
  }
}

export function renderDstBadgeHtml(options) {
  const badge = resolveDstBadge(options)
  const attrs = []
  if (badge.type !== undefined) attrs.push(`type="${escapeHtml(badge.type)}"`)
  if (badge.href !== undefined) attrs.push(`href="${escapeHtml(badge.href)}"`)
  attrs.push(`class="${badge.classes.join(' ')}"`)
  attrs.push(`style="${escapeHtml(badge.styleText)}"`)
  if (badge.title !== undefined) attrs.push(`title="${escapeHtml(badge.title)}"`)
  if (badge.dataTermPreview !== undefined) attrs.push(`data-term-preview="${escapeHtml(badge.dataTermPreview)}"`)
  if (badge.ariaExpanded !== undefined) attrs.push(`aria-expanded="${escapeHtml(badge.ariaExpanded)}"`)
  if (badge.tabindex !== undefined) attrs.push(`tabindex="${escapeHtml(badge.tabindex)}"`)
  const iconHtml = badge.showIcon
    ? `<img src="${escapeHtml(badge.iconSrc)}" class="noun-icon" alt="">`
    : ''
  return `<${badge.tag} ${attrs.join(' ')}>${iconHtml}${escapeHtml(badge.label)}</${badge.tag}>`
}
