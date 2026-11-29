# Mem-Wiki (芒伊木 Wiki)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Deploys by Netlify](https://www.netlify.com/img/global/badges/netlify-color-accent.svg)](https://www.netlify.com)

> **A non-commercial, open-source community Wiki project for the "Don't Starve Together" mod.**

This repository hosts the source code for the Mem-Wiki documentation website. It is built using [VitePress](https://vitepress.dev/) and is deployed via the [Netlify Open Source Plan](https://www.netlify.com/legal/open-source-policy/). 

## 🛡️ License & Open Source

This project is licensed under the [MIT License](LICENSE) - see the LICENSE file for details.
This is a volunteer-driven, non-commercial community project designed to help players understand and enjoy the mod. 

## 🤝 Code of Conduct

We are committed to providing a friendly, safe and welcoming environment for all. Please read and respect our [Code of Conduct](CODE_OF_CONDUCT.md).

## 🚀 Development

### Prerequisites
- Node.js 24 (also recorded in `.nvmrc` and `netlify.toml`)

### Local Setup
```bash
npm ci
npm run docs:dev
```

### Checks and production build
```bash
npm test
npm run docs:build
npm run docs:preview
```

The local production preview uses Vite's server to read the current build files
on each request. After another build finishes, refresh the browser to load the
new HTML and hashed scripts. VitePress 1.6's own preview caches its file list at
startup, so rebuilding under that server can leave the skill tree and page
outline blank when new scripts return 404. Use `npm run docs:preview` here;
use `npm run docs:dev` for live source editing.

Every build checks noun links against rendered page anchors and skill IDs, and
checks that aliases and special links agree with the noun map. A broken target
fails the build. To recheck an existing build, run `npm run docs:check` (or
`npm run docs:check -- path/to/output` for a custom output directory).

When adding or renaming a term, keep `.vitepress/theme/components/icons.js`
and its `[#词条名]` definition anchor in sync. Skill links must use an existing ID
from `.vitepress/data/skilltree.js`. Declare a new term at its authoritative
definition in both editions. `node scripts/auto-anchor.js` previews missing
mappings, including aliases, without changing existing destinations or pages.
After building, add `--write` to apply the proposed additions against both
editions' rendered anchors, then rebuild. Review changes from `cleanup-anchors.js`
before keeping them, as that separate script edits Chinese Markdown directly.

### Netlify deployment
Both Cloudflare Pages (`memwiki.105024.xyz`, primary) and Netlify (`mem-mod-wiki.netlify.app`, backup mirror) build from the Git repository with `npm test && npm run docs:build` and publish `.vitepress/dist`.
Build output and cache directories are generated locally and are not tracked
in Git. A fresh checkout needs `npm ci` and a build, not committed HTML files.

Only Vite's content-hashed `/assets/*` files use long-lived immutable browser
caching. Shared cache headers and legacy URL redirects live in `public/_headers`
and `public/_redirects` so Cloudflare Pages and Netlify stay in sync; HTML and
unversioned `public/` media keep revalidation, so do not apply the immutable
rule to `/skills/*` or `/videos/*`.

### Dependency maintenance
The `speech-rule-engine` override in `package.json` replaces its pinned XML parser
with a security-patched `@xmldom/xmldom`; re-evaluate the override when its parent
dependency changes.

`npm audit` may flag the VitePress / Vite 5 / esbuild chain. Resolving that chain
requires a framework/toolchain compatibility change, so it is deferred rather than
forced across the declared dependency ranges. These reports concern development and
build tooling; the published site is static. Keep the development server local (the
default), and assess advisories before using `--host` to expose it to a network.
Recheck with `npm audit` when updating dependencies.

### Layout maintenance

Colour, type and spacing tokens live at the top of `.vitepress/theme/archive.css`
(`--ink-*`, light and `.dark`). Structure stays low-contrast while running text
carries the darkest colour. Headings use Noto Sans SC; the display face ZCOOL
QingKe HuangYou (`--ink-display`) is reserved for the site name in the nav and on
the home page.

Pacing: running text should not go much beyond a screen without a visual resting
point—an image, demonstration video, diagram, interactive component or dossier card
(pure reference-table pages such as `statuses` and `settings` are exempt). Plain
tables, callouts or subheadings do not substitute for visual breaks. Each page has
one main visual, and a major section opens with its conclusion (`phase-condition` on
boss pages, `section-lead` elsewhere) before the detail. Short parallel options can
sit in `archive-cards` (one term-led card each); a term-led table whose rows read on
their own can wrap in `archive-stack-table` so rows stack on phones. Motion is
started by the reader, plays once, or loops cleanly while visible with a pause
control and end-of-cycle hold, pausing offscreen and respecting reduced-motion
settings.

Boss pages put a `<PhaseRail>` under the lead; keep its notes in step with the
`phase-condition` text. Place non-default switches such as optional boss
enhancements at the end of the page as individual collapsed
`<details class="archive-disclosure">` blocks (using
`<span class="disclosure-description">` in `<summary>` for the summary and preset
status) with explicit `<span id="..." class="dst-anchor"></span>` anchors inside
instead of H3 headings, keeping the right-hand outline uncluttered while letting
the theme's `revealHashTarget` auto-expand and scroll to linked targets. Add
mechanic diagrams or animations (for example
`<GestaltZoneDiagram>`) only when text and recordings convey geometry, timing or
resource flow poorly. Draw their parameters from source code (note the source file
path when a component hardcodes frame counts or values), use common in-game
scenarios for presets and examples, mark schematics as not to scale when applicable,
confirm them against the game, and avoid visual showcases where no distinct model
exists. When an entity or item icon is missing, extract a clear frame from the
corresponding prefab's real animation instead of reusing a similar existing icon.

The theme uses an installed Noto Sans SC or ZCOOL QingKe HuangYou when available.
For missing faces or glyphs it downloads the matching WOFF2 subsets from the site.
Production builds use `scripts/wiki-fonts.mjs` to subset Noto Sans SC across both
language editions, async skill descriptions and shared component/data strings. The
display face is subset only against `displayCharacters`; extend the collector if
adding new display text or content directories. No manual font export is needed.

The skill tree is server rendered using percentages and an aspect ratio so it fits
before JavaScript starts; keep browser-only work in lifecycle hooks rather than
wrapping the whole tree in `ClientOnly`. Columns use the named `wiki-content`
container based on available article width rather than viewport width alone, filling
the space between navigation and the outline; do not reinstate a fixed 860px cap.

In an `.archive-illustrated` block, place inline media before `.archive-copy`. At
an article width of at least 760px, media floats right and may run beside the next H4
section while H2 and H3 clear it; narrower articles stack. Preserve copy width
constraints so long formulas and comparison tables scroll within their own region
(use `overflow-y: hidden` on inline math containers to avoid 1–2px vertical
scrollbars). A `[term]` gets its icon and link colour at its first mention in each
H2/H3 section; later mentions in the same section render as quiet text that still
links and previews (`repeat` on `<DST>`). Headings and tables always show the full
label.

Each demonstration clip has a first-frame still in `public/videos/posters/` with the
same base name, attached by `LazyVideo` shortly before scrolling into view
(`ffmpeg -ss 0.3 -i public/videos/NAME.webm -frames:v 1 -c:v libwebp -quality 72 public/videos/posters/NAME.webp`).

Markdown and file gotchas:
- Use lowercase native HTML tags in Markdown (for example, `<u>`; uppercase `<U>`
  causes SSR/hydration mismatches).
- CommonMark closing `**` adjacent to `]`, `）` or `` ` `` followed immediately by
  CJK characters fails to parse; add a space or adjust the boundary.
- Inside raw HTML blocks, `[#term]` may not expand; write an explicit
  `<span id="def-..." class="dst-anchor"></span>` instead, and do not attach anchors
  to `archive-stack-table` headers (which are hidden on narrow screens).
- Preserve existing file CRLF/LF line endings when editing.

### Page structure

`.vitepress/data/site-navigation.js` is the source of truth for pages and bilingual
navigation. Record moved or renamed anchors in `.vitepress/data/moved-anchors.js`,
and add legacy URL redirects in `public/_redirects`.

### Chinese and English editions

Chinese pages keep their original URLs. English pages mirror them under `/en/`.
The language control preserves the corresponding page, query and section/selected
skill hash. Skill-point allocations remain page-local and reset on route remount
or refresh, as documented by the simulator.

English source files retain canonical Chinese `[#definition]` anchors and
`[noun]` tokens intentionally. The Markdown renderer translates display labels
before search indexing; canonical keys keep icons, hover definitions and links
unambiguous even when two concepts share an English name. Plain translated
headings keep explicit matching anchor IDs. Do not translate those IDs.

Shared display strings live in `.vitepress/data/ui-en.js` and `terms-en.js`.
`ui-en.js` indexes translations by exact Chinese source strings, so editing Chinese
copy in `skilltree.js` or `skill-presentation.js` requires updating its matching key
in `ui-en.js` (otherwise English falls back silently to Chinese). Write readable key
placeholders in frontend data instead of raw Lua `%s` format specifiers. The
original skill graph, requirements and calculation modules remain the source of
truth; translate their presentation without changing their values.

After editing either edition, run:

```bash
npm test
npm run docs:build
npm run docs:check-locales
```

The locale check compares all translated pages and numeric tokens, verifies
heading/definition anchors and internal links, checks rendered English text and
accessibility labels, and queries the actual emitted English search index.
Exact Chinese `/mem` command arguments are preserved because they are game input.

### Media verification

`MediaCard` and `ShowcaseBlock` share `LazyVideo`: video sources are assigned
only when visible, playback pauses offscreen or in a hidden tab, and a reader's
manual pause is preserved. Keep intrinsic width/height on media cards to reserve
space before loading. Verify both initial request deferral and playback after
scrolling into view when changing this behavior.

When cutting demonstration clips, bind each time range to its exact source
recording; timestamps alone are ambiguous across recordings. Crop dead black margins
and setup lead-in frames, export muted (prefer WebM), and preserve the requested
action and duration when reducing frame rate, dimensions or file size. For
multi-image comparisons, lay out shared raw images in HTML rather than baking text
into composite images. Keep asset-specific export settings in the corresponding task
handoff.

Check embedded media on the actual target page, including the affected language
edition. A valid source GIF does not prove that Steam displays the animation:
previous embeds returned a small static thumbnail despite the source file being
correct. Verify playback, displayed size and loading behavior in the target
browser. Distinguish local file checks, target-page checks and user confirmation
when reporting completion.
