import DefaultTheme from 'vitepress/theme-without-fonts'
import LanguageSwitch from './components/LanguageSwitch.vue'
import MirrorSwitch from './components/MirrorSwitch.vue'
import './term-preview-events.js'
import './language-switch-events.js'
import '@fontsource-variable/noto-sans'
import '@fontsource/zcool-qingke-huangyou/400.css'
import './custom.css'
import './dst-noun.css'
import './archive.css'
import './reborn-components.css'
import standaloneCssManifest from 'virtual:standalone-css'
import { createStandaloneStyleLoader } from './standalone-style-loader.js'
import SectionRail from './components/SectionRail.vue'
import CreatureDossier from './components/CreatureDossier.vue'
import ComparisonTable from './components/ComparisonTable.vue'
import DST from './components/DST.vue'
import StatRate from './components/StatRate.vue'
import MediaCard from './components/MediaCard.vue'
import DSTIcon from './components/DSTIcon.vue'
import ReturnCapsule from './components/ReturnCapsule.vue'
import TermPreview from './components/TermPreview.vue'

import { createOutlineFollower } from './outline-follow.js'
import { createSpoilerEnhancer } from './spoiler-events.js'
import { h, nextTick } from 'vue'
import { getScrollOffset } from 'vitepress'

const availableMechanicsPages = typeof __WIKI_MECHANICS_PAGES__ !== 'undefined'
  ? new Set(__WIKI_MECHANICS_PAGES__)
  : null

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => [h(MirrorSwitch), h(LanguageSwitch)],
      'nav-screen-content-after': () => h('div', { class: 'wiki-nav-screen-links' }, [h(MirrorSwitch)]),
      'layout-bottom': () => [h(ReturnCapsule), h(TermPreview)]
    })
  },
  enhanceApp({ app, router }) {
    app.component('CreatureDossier', CreatureDossier)
    app.component('ComparisonTable', ComparisonTable)
    app.component('DST', DST)
    app.component('StatRate', StatRate)
    app.component('MediaCard', MediaCard)
    app.component('DSTIcon', DSTIcon)
    app.component('SectionRail', SectionRail)

    if (typeof window !== 'undefined') {
      const ensureRouteStyles = createStandaloneStyleLoader({
        manifest: standaloneCssManifest,
        base: import.meta.env.BASE_URL || '/',
      })
      void ensureRouteStyles(location.pathname)
      router.onBeforeRouteChange = (to) => ensureRouteStyles(to)
      router.onBeforePageLoad = (to) => ensureRouteStyles(to)

      let currentActiveUrl = location.href
      const outlineFollower = createOutlineFollower()
      const spoilerEnhancer = createSpoilerEnhancer()
      const bindOutlineFollower = () => {
        nextTick(() => {
          outlineFollower.bind()
          spoilerEnhancer.bind()
          requestAnimationFrame(() => {
            outlineFollower.bind()
            spoilerEnhancer.bind()
          })
        })
      }

      const revealHashTarget = (hash) => {
        if (!hash) return null
        try {
          const target = document.getElementById(decodeURIComponent(hash.slice(1)))
          let disclosure = target?.closest('details')
          while (disclosure) {
            disclosure.open = true
            disclosure = disclosure.parentElement?.closest('details')
          }
          return target
        } catch { return null }
      }

      let highlightTimer
      const triggerHighlight = (fromContents = false) => {
        if (!location.hash) return
        clearTimeout(highlightTimer)
        const highlight = () => {
          try {
            const el = revealHashTarget(location.hash)
            if (el) {
              const block = el.closest('li, p, h2, h3, h4, h5, summary, tr') || el
              block.classList.remove('dst-highlight-pulse')
              void block.offsetWidth // trigger reflow
              block.classList.add('dst-highlight-pulse')
              setTimeout(() => block.classList.remove('dst-highlight-pulse'), 2500)
              
              if (block.closest('.ink-archive')) {
                const phaseRail = document.querySelector('.phase-rail.is-stuck')
                const mobile = document.querySelector('.mobile-contents')
                const offset = mobile
                  ? mobile.getBoundingClientRect().bottom + 16
                  : Math.max(getScrollOffset(), (phaseRail?.getBoundingClientRect().bottom ?? 0) + 8)
                window.scrollTo({
                  top: window.scrollY + block.getBoundingClientRect().top - offset,
                  behavior: fromContents || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
                })
              } else {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }
            }
          } catch (e) {}
        }
        // Local contents clicks already have their target. Align it in the
        // same frame as VitePress's scroll, without a second visible jump.
        if (fromContents) requestAnimationFrame(highlight)
        else highlightTimer = setTimeout(highlight, 150)
      }

      const normalizePathname = (pathname) => {
        return pathname.replace(/\.html$/, '').replace(/\/$/, '')
      }

      let movedAnchorsPromise = null
      const loadMovedAnchors = () => {
        if (!movedAnchorsPromise) {
          movedAnchorsPromise = import('../data/moved-anchors.js').catch(error => {
            movedAnchorsPromise = null
            throw error
          })
        }
        return movedAnchorsPromise
      }

      // Forward old deep links for any split mechanics page (both zh and /en/)
      // and same-page renamed anchors (e.g. statuses#def-闪耀刻印 -> #def-闪萤).
      const forwardMovedAnchor = async () => {
        const { pathname, hash } = location
        if (!hash) return false
        let anchorId
        try {
          anchorId = decodeURIComponent(hash.slice(1))
        } catch {
          return false
        }
        if (!anchorId || document.getElementById(anchorId)) return false
        let resolveMovedAnchor
        try {
          ;({ resolveMovedAnchor } = await loadMovedAnchors())
        } catch {
          return false
        }
        if (location.pathname !== pathname || location.hash !== hash) return false
        const target = resolveMovedAnchor(pathname, hash, {
          hasElement: id => Boolean(document.getElementById(id)),
          availablePages: availableMechanicsPages,
        })
        if (!target) return false
        router.go(target)
        return true
      }

      const handleHashNavigation = async () => {
        if (!(await forwardMovedAnchor())) triggerHighlight()
      }

      window.addEventListener('hashchange', () => { void handleHashNavigation() })
      router.onAfterRouteChanged = () => {
        currentActiveUrl = location.href
        bindOutlineFollower()
        void handleHashNavigation()
      }

      // VitePress handles link clicks in window capture, before document capture.
      document.addEventListener('click', (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
        const a = e.target.closest('a')
        if (!a?.href || a.target === '_blank' || a.hasAttribute('download')) return
        const url = new URL(a.href)
        if (url.origin !== location.origin || !url.hash ||
            normalizePathname(url.pathname) !== normalizePathname(location.pathname)) return
        revealHashTarget(url.hash)
        if (url.hash === location.hash) {
          triggerHighlight(Boolean(a.closest('.mobile-contents, .phase-rail') && document.querySelector('.mobile-contents')))
        }
      }, true)
      
      // Global click interceptor to record "Return Capsule" state
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.vp-doc')) return
        const a = e.target.closest('a')
        if (!a || !a.href) return
        // Switching chapters in the sticky outline keeps an existing return passage.
        if (a.closest('.section-rail, .phase-rail') && sessionStorage.getItem('mem_wiki_return_url')) return
        
        const url = new URL(a.href)
        const currentUrl = new URL(currentActiveUrl)
        
        const urlPath = normalizePathname(url.pathname)
        const currentPath = normalizePathname(currentUrl.pathname)
        const isSamePage = urlPath === currentPath

        // If it's a cross-page jump or a hash jump on the same page
        if (url.origin === currentUrl.origin && (!isSamePage || url.hash)) {
           // If it's an in-page jump, calculate distance to avoid "too close" jumps
           if (isSamePage && url.hash) {
             try {
               const targetId = decodeURIComponent(url.hash)
               const targetEl = document.querySelector(targetId)
               if (targetEl) {
                 const rectA = a.getBoundingClientRect()
                 const rectTarget = targetEl.getBoundingClientRect()
                 const distance = Math.abs(rectTarget.top - rectA.top)
                 
                 // If the jump distance is less than 1 viewport height, ignore it
                 if (distance < window.innerHeight) {
                   return
                 }
               }
             } catch (e) {
               // Ignore querySelector errors for invalid hashes
             }
           }

           // A summary's heading is shared by every skill. Its node ID restores the selection.
           const skillSummary = a.closest('.skill-summary[data-selected-skill]')
           let foundHeading = skillSummary?.querySelector('h2')?.textContent.trim()
           let headingId = skillSummary?.dataset.selectedSkill
           const headings = skillSummary ? [] : document.querySelectorAll('.vp-doc h1, .vp-doc h2, .vp-doc h3, .vp-doc h4')
           for (let i = headings.length - 1; i >= 0; i--) {
              // Find the closest heading BEFORE the clicked link
              if (headings[i].compareDocumentPosition(a) & Node.DOCUMENT_POSITION_FOLLOWING) {
                 // Remove trailing '#' anchor link characters added by markdown
                 foundHeading = headings[i].textContent.replace(/#$/, '').trim()
                 
                 const anchor = headings[i].querySelector('.dst-anchor, span[id]')
                 headingId = anchor ? anchor.id : headings[i].id
                 break
              }
           }
           
           const titleText = foundHeading || document.title.split('|')[0].trim()
           sessionStorage.setItem('mem_wiki_return_text', titleText)
           
           // Append the closest heading ID as hash to the return URL for precise scroll positioning
           const returnUrlObj = new URL(currentActiveUrl)
           if (headingId) {
             returnUrlObj.hash = headingId.startsWith('#') ? headingId : `#${headingId}`
           } else {
             returnUrlObj.hash = ''
           }
           sessionStorage.setItem('mem_wiki_return_url', returnUrlObj.href)
           
           // Dispatch event so ReturnCapsule can pick it up if it's an in-page hash jump
           setTimeout(() => {
             window.dispatchEvent(new Event('mem-wiki-route-changed'))
           }, 100)
        }
      })

      // trigger on initial load
      bindOutlineFollower()
      setTimeout(() => { void handleHashNavigation() }, 500)
    }
  }
}
