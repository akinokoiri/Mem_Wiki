import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { nounMap } from './theme/components/icons.js'
import { checkWikiLinks } from '../scripts/check-links.mjs'
import { archiveMathCjk } from './markdown/math-cjk.mjs'
import { wikiSearchOptions } from './data/wiki-search.js'
import { skillTitle } from './data/skill-presentation.js'
import { termDisplayNamesZh } from './data/terms-zh.js'
import { termTranslations } from './data/terms-en.js'
import { renderDstBadgeHtml } from './data/dst-badge.js'
import { buildNav, buildSidebar } from './data/site-navigation.js'
import { fontCharacters, wikiFonts } from '../scripts/wiki-fonts.mjs'
import { deferSearchIndex } from '../scripts/defer-search-index.mjs'
import { createStandaloneCss } from '../scripts/standalone-css.mjs'
import { resolveStandaloneStyles } from './data/standalone-styles.js'

const mechanicsDir = fileURLToPath(new URL('../mechanics', import.meta.url))
const enMechanicsDir = fileURLToPath(new URL('../en/mechanics', import.meta.url))
const scanMechanicsSlugs = (dir) => new Set(
  readdirSync(dir)
    .filter(file => file.endsWith('.md'))
    .map(file => file.replace(/\.md$/, ''))
)
const zhMechanicsPages = scanMechanicsSlugs(mechanicsDir)
const enMechanicsPages = scanMechanicsSlugs(enMechanicsDir)
const miniSearchConfig = { ...wikiSearchOptions }
let cachedBuildFontCharacters
const getBuildFontCharacters = (dir) => (cachedBuildFontCharacters ??= fontCharacters(dir))
const standaloneCss = createStandaloneCss({ fontCharacters: getBuildFontCharacters })

// https://vitepress.dev/reference/site-config
export default defineConfig({
  router: { prefetchLinks: false },
  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: 'any' }],
    // Homepage stage curtain plays once per browser session; mark repeat
    // visits before first paint so a hard reload never flashes the curtain.
    // On the homepage the nav starts in the stage colour (html.mem-stage-top).
    ['script', {}, "try{var h=document.documentElement;if(sessionStorage.getItem('mem-curtain')==='1')h.classList.add('mem-curtain-seen');if(/^\\/(en\\/?)?(index\\.html)?$/.test(location.pathname)&&!location.hash){h.classList.add('mem-stage-top','mem-stage-search-on')}}catch(e){}"],
  ],
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarSearchButton\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/VPNavBarSearchButton.vue', import.meta.url)
          ),
        },
      ],
    },
    // Keep even small font subsets independently cacheable and avoid paying
    // for embedded web fonts when the reader has the same font installed.
    build: { assetsInlineLimit: file => file.endsWith('.woff2') ? false : undefined },
    plugins: [
      wikiFonts({ fontCharacters: getBuildFontCharacters }),
      standaloneCss.plugin,
      deferSearchIndex(miniSearchConfig),
    ],
    define: {
      __WIKI_MECHANICS_PAGES__: JSON.stringify([...zhMechanicsPages]),
    },
  },
  transformHead({ pageData, siteData }) {
    const manifest = standaloneCss.getManifest()
    const keys = resolveStandaloneStyles({
      route: pageData.relativePath,
      pageClass: pageData.frontmatter?.pageClass ?? '',
      base: siteData.base,
    })
    return keys
      .map(key => manifest[key])
      .filter(Boolean)
      .map(href => ['link', { rel: 'preload stylesheet', href, as: 'style' }])
  },
  vue: {
    template: {
      transformAssetUrls: {
        includeAbsolute: false,
      },
    },
  },
  buildEnd(siteConfig) {
    checkWikiLinks(siteConfig.outDir)
  },
  locales: {
    root: { label: "中文", lang: "zh-CN", title: "芒伊木 Wiki" },
    en: {
      label: "English", lang: "en-US", title: "Mangem Wiki",
      description: "Complete guide to the Mangem Reborn: Gospel & Masque mod for Don’t Starve Together",
      themeConfig: {
        nav: buildNav({ english: true, existingPages: enMechanicsPages }),
        sidebar: buildSidebar({ english: true, existingPages: enMechanicsPages }),
        outline: { label: 'On this page', level: [2, 3] },
        skipToContentLabel: 'Skip to content',
        sidebarMenuLabel: 'Menu', returnToTopLabel: 'Back to top',
        darkModeSwitchLabel: 'Appearance', lightModeSwitchTitle: 'Switch to light theme',
        darkModeSwitchTitle: 'Switch to dark theme', langMenuLabel: 'Change language',
        docFooter: { prev: 'Previous page', next: 'Next page' },
        footer: {
          message: 'Released under the <a href="https://github.com/akinokoiri/Mem_Wiki/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">MITNC-1.0</a>. | <a href="https://github.com/akinokoiri/Mem_Wiki/blob/main/CODE_OF_CONDUCT.md" target="_blank" rel="noopener noreferrer">Code of Conduct</a>',
          copyright: 'Copyright © 2026-present akinokoiri'
        },
        notFound: { title: 'PAGE NOT FOUND', quote: 'This page could not be found. Return to the Wiki to continue exploring.', linkLabel: 'Go to home', linkText: 'Take me home' }
      }
    },
  },
  title: "芒伊木 Wiki",
  description: "饥荒：联机版 芒伊木-重制：福音与假面模组全效果说明书",
  srcExclude: [
    'AGENTS.md',
    'CLAUDE.md',
    'GEMINI.md',
    'GLOSSARY.md',
    'WRITING.md',
    '_RAW_DATA_SOURCE.md',
    'docs/**',
    'scratch/**',
    'output/**',
    '.agents/**',
    '.antigravity/**',
    '.claude/**',
    '**/superpowers/**',
    '**/README.md',
    'CODE_OF_CONDUCT.md',
    'items/**'
  ],
  themeConfig: {
    nav: buildNav({ english: false, existingPages: zhMechanicsPages }),

    // Unified single-source Plan B sidebar (5 groups, max 2 levels).
    sidebar: buildSidebar({ english: false, existingPages: zhMechanicsPages }),

    socialLinks: [
      { icon: 'github', link: 'https://github.com/akinokoiri/Mem_Wiki' }
    ],

    outline: {
      label: '本页导航',
      level: [2, 3]
    },
    
    skipToContentLabel: '跳至正文',
    sidebarMenuLabel: '页面导航',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换为浅色',
    darkModeSwitchTitle: '切换为暗色',

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    footer: {
      message: '基于 <a href="https://github.com/akinokoiri/Mem_Wiki/blob/main/LICENSE" target="_blank" rel="noopener noreferrer"><span lang="en">MITNC-1.0</span></a> 协议发布 · <a href="https://github.com/akinokoiri/Mem_Wiki/blob/main/CODE_OF_CONDUCT.md" target="_blank" rel="noopener noreferrer">行为准则</a>',
      copyright: '版权所有 © 2026 至今 <span lang="en">akinokoiri</span>'
    },

    search: {
      provider: 'local',
      options: {
        miniSearch: miniSearchConfig,
        locales: {
          en: { translations: {
            button: { buttonText: 'Search', buttonAriaLabel: 'Search the Wiki' },
            modal: {
              displayDetails: 'Show details', resetButtonTitle: 'Clear search', backButtonTitle: 'Back',
              noResultsText: 'No results found. Try a mechanic or item name.',
              footer: { selectText: 'Select', navigateText: 'Navigate', closeText: 'Close' }
            }
          } }
        },
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索 Wiki' },
          modal: {
            displayDetails: '显示详情', resetButtonTitle: '清除搜索', backButtonTitle: '返回',
            noResultsText: '没有找到相关内容，试试机制或物品名称。',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        },
        _render(src, env, md) {
          const relativePath = env.relativePath || ''
          // 只渲染 mechanics 目录下的 markdown 文件供搜索索引使用
          if (!/^(en\/)?mechanics\//.test(relativePath)) {
            return ''
          }
          const skill = relativePath.match(/^(?:en\/)?mechanics\/skills_desc\/([^/]+)\.md$/)
          if (skill && skillTitle(skill[1])) {
            // Detail fragments are loaded inside the skill tree. Give search
            // their skill title; extractField routes each section to that tree.
            const title = skillTitle(skill[1])
            const baseTitle = title.replace(/ · (?:路径锁|觉醒条件)$/, '')
            const isLock = title.endsWith(' · 路径锁') || title.endsWith(' · 觉醒条件')
            const label = relativePath.startsWith('en/') ? (termTranslations[title] || (termTranslations[baseTitle] || baseTitle) + (isLock ? ' · Path lock' : '')) : title
            return md.render(`# ${label} {#${skill[1]}}\n\n${src}`, env)
          }
          return md.render(src, env)
        }
      }
    }
  },

  // 自定义 Markdown 编译器行为
  markdown: {
    math: true,
    config: (md) => {
      md.use(archiveMathCjk)
      md.core.ruler.after('anchor', 'wiki-heading-labels', state => {
        const english = (state.env.relativePath || '').startsWith('en/')
        for (let i = 0; i < state.tokens.length; i++) {
          if (state.tokens[i].type !== 'heading_open') continue
          const inline = state.tokens[i + 1]
          const title = (inline?.content || '')
            .replace(/\[#([^\]]+)\]/g, '')
            .replace(/\{#[^}]+\}/g, '')
            .replace(/<[^>]*>/g, '')
            .replace(/\[([^\]]+)\]/g, (_, term) => english ? (termTranslations[term] || term) : (termDisplayNamesZh[term] || term))
            .replace(/[*_`]/g, '').trim()
          for (const child of inline?.children || []) {
            if (child.attrGet?.('class') === 'header-anchor') {
              child.attrSet('aria-label', english ? `Permalink to "${title}"` : `链接到“${title}”`)
            }
          }
        }
      })
      // Each Markdown table cell carries its column heading, so `.archive-stack-table`
      // can label stacked rows on phones without client-side work.
      md.core.ruler.after('inline', 'wiki-table-cell-labels', state => {
        const english = (state.env.relativePath || '').startsWith('en/')
        const label = source => source
          .replace(/\[#([^\]]+)\]/g, '')
          .replace(/<[^>]*>/g, '')
          .replace(/\[([^\]]+)\]/g, (_, term) => english ? (termTranslations[term] || term) : (termDisplayNamesZh[term] || term))
          .replace(/[*_`]/g, '').trim()
        let headings = []
        let column = 0
        for (let i = 0; i < state.tokens.length; i++) {
          const token = state.tokens[i]
          if (token.type === 'thead_open') headings = []
          else if (token.type === 'th_open') headings.push(label(state.tokens[i + 1]?.content || ''))
          else if (token.type === 'tr_open') column = 0
          else if (token.type === 'td_open') {
            if (headings[column]) token.attrSet('data-label', headings[column])
            column++
          }
        }
      })
      // 注册黑幕 ||文字|| 行内语法插件
      md.inline.ruler.before('emphasis', 'heimu', (state, silent) => {
        const start = state.pos;
        if (state.src.charCodeAt(start) !== 0x7C || state.src.charCodeAt(start + 1) !== 0x7C) return false;

        let end = -1;
        for (let i = start + 2; i < state.posMax - 1; i++) {
          if (state.src.charCodeAt(i) === 0x7C && state.src.charCodeAt(i + 1) === 0x7C) {
            end = i;
            break;
          }
        }

        if (end === -1) return false;

        if (!silent) {
          const tokenOpen = state.push('heimu_open', 'span', 1);
          tokenOpen.attrs = [['class', 'heimu']];
          
          const max = state.posMax;
          state.pos = start + 2;
          state.posMax = end;
          state.md.inline.tokenize(state);
          state.posMax = max;

          const tokenClose = state.push('heimu_close', 'span', -1);
        }

        state.pos = end + 2;
        return true;
      });

      // 注册 [#词条名] 语法糖，转化为隐形锚点
      md.inline.ruler.before('emphasis', 'dst-anchor-sugar', (state, silent) => {
        const start = state.pos;
        if (state.src.charCodeAt(start) !== 0x5B || state.src.charCodeAt(start + 1) !== 0x23) return false; // [#

        let end = -1;
        for (let i = start + 2; i < state.posMax; i++) {
          if (state.src.charCodeAt(i) === 0x5D) { // ]
            end = i;
            break;
          }
        }

        if (end === -1) return false;

        if (!silent) {
          const idName = state.src.slice(start + 2, end).trim();
          const token = state.push('html_inline', '', 0);
          token.content = `<span id="def-${idName}" class="dst-anchor"></span>`;
        }

        state.pos = end + 1;
        return true;
      });

      md.core.ruler.after('inline', 'dst-noun-autolink-plugin', (state) => {
        // 核心正则：匹配 [名词]、[**名词**]、**[名词]**
        const regexNoun = /(?:\*\*)?\[(\*?\*?)([^\]]+?)\1\](?:\*\*)?/g;

        // A term gets its icon and link styling at its first mention in each
        // h2/h3 section; later mentions stay readable text that still links and
        // previews. Tables and headings always show the full label.
        let seenTerms = new Set()
        let tableDepth = 0
        let inHeading = false
        state.tokens.forEach(token => {
          if (token.type === 'heading_open') {
            inHeading = true
            if (/^h[1-3]$/.test(token.tag)) seenTerms = new Set()
          }
          if (token.type === 'heading_close') inHeading = false
          if (token.type === 'table_open') tableDepth++
          if (token.type === 'table_close') tableDepth--
          if (token.type === 'inline') {
            let newChildren = [];
            let inLink = false;

            token.children.forEach(child => {
              if (child.type === 'link_open') inLink = true;
              if (child.type === 'link_close') inLink = false;

              if (child.type === 'text' && !inLink) {
                let content = child.content;
                let isModified = false;

                regexNoun.lastIndex = 0;
                if (regexNoun.test(content)) {
                  isModified = true;
                }

                if (!isModified) {
                  // 如果没有任何匹配，保留原样
                  newChildren.push(child);
                } else {
                  // 2. 处理 [名词] 映射（此时黑幕已经变成了 HTML，当做字符串一块拆分处理）
                  let lastIndex = 0;
                  let m;
                  regexNoun.lastIndex = 0;
                  while ((m = regexNoun.exec(content)) !== null) {
                    const startIndex = m.index;
                    const endIndex = m.index + m[0].length;
                    
                    // 匹配前的部分（可能是普通文本或已经转换的黑幕 HTML）
                    if (startIndex > lastIndex) {
                      const textToken = new state.Token('html_inline', '', 0); // 统一用 html_inline 以支持已存在的黑幕
                      textToken.content = content.slice(lastIndex, startIndex);
                      newChildren.push(textToken);
                    }
                    
                    const noun = m[2].trim();
                    const lowerNoun = noun.toLowerCase();
                    const key = nounMap[lowerNoun] || nounMap[noun] || 'mod';
                    
                    const htmlToken = new state.Token('html_inline', '', 0);
                    const english = (state.env.relativePath || '').startsWith('en/');
                    const repeat = !inHeading && tableDepth === 0 && seenTerms.has(noun)
                    if (!inHeading && tableDepth === 0) seenTerms.add(noun)
                    htmlToken.content = renderDstBadgeHtml({
                      term: noun,
                      icon: key,
                      english,
                      repeat,
                      base: state.env?.base || '/',
                    });
                    newChildren.push(htmlToken);
                    
                    lastIndex = endIndex;
                  }
                  
                  if (lastIndex < content.length) {
                    const textToken = new state.Token('html_inline', '', 0);
                    textToken.content = content.slice(lastIndex);
                    newChildren.push(textToken);
                  }
                }
              } else {
                newChildren.push(child);
              }
            });
            token.children = newChildren;
          }
        });
      });
    }
  }
})
