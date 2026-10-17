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
from `.vitepress/data/skilltree.js`. The existing auto-anchor scripts rewrite
source files; review their diff and run a build after using them.

### Netlify deployment
Netlify builds from the Git repository using the root `netlify.toml`: tests run
first, then VitePress builds and validates links; `.vitepress/dist` is published.
Build output and cache directories are generated locally and are not tracked
in Git. A fresh checkout needs `npm ci` and a build, not committed HTML files.

Only Vite's content-hashed `/assets/*` files use long-lived immutable browser
caching. HTML and unversioned `public/` media keep Netlify's revalidation policy;
do not apply the immutable rule to `/skills/*` or `/videos/*`.

### Dependency maintenance
VitePress remains on stable 1.6.4. The `speech-rule-engine` override updates its
pinned XML parser to the security-patched `@xmldom/xmldom` 0.9.12; re-evaluate the
override when its parent dependency changes.

As of 2026-10-04, `npm audit` still flags the VitePress / Vite 5 / esbuild chain.
Resolving that chain requires a framework/toolchain compatibility change, so it
is deferred rather than forced across the declared dependency ranges. These
reports concern development/build tooling; the published site is static.
Keep the development server local (the default), and assess these advisories
before using `--host` to expose it to a network. Recheck with `npm audit` when
updating dependencies.

### Layout maintenance

Colour, type and spacing tokens are defined once at the top of
`.vitepress/theme/archive.css` (`--ink-*`, light and `.dark`); older `--mem-*`
names alias them. Structure stays low-contrast (rules, borders and dividers use
`--ink-rule`/`--ink-stroke`); running text carries the darkest colour. All
headings use Noto Sans SC. The cut-paper display face ZCOOL QingKe HuangYou
(`--ink-display`) is reserved for the site name in the nav and on the home page.
H2 dividers are a small soul-flame motif (`public/ui/soul-flame.svg`) followed by
the hand-drawn line in `public/ui/ink-rule.svg`, both applied as masks so they
follow the token colours.

Pacing: running text should not go much beyond a screen without a resting
point (a table, a callout, media, a diagram or an icon-led subheading). Each
page has one main visual (a dossier card, a demonstration clip or a diagram), and
a major section opens with its conclusion (the `phase-condition` box on boss
pages, `section-lead` elsewhere) before the detail. Short parallel options can
sit in `archive-cards` (one term-led card each); a term-led table whose rows
read on their own can be wrapped in `archive-stack-table` so rows stack on phones. Motion is started by the reader or plays once, and
respects reduced-motion settings.

Boss pages put a `<PhaseRail>` under the lead: segments sized by the share of
health each phase covers, linked to the phase sections, highlighted while
reading and pinned under the top bar on wide screens. Keep its notes in step
with the phase-condition text. Mechanic diagrams (for example
`<GestaltZoneDiagram>`) are static SVG schematics, drawn from token colours,
for geometry or timing that text and recordings show poorly; a replay button
may animate the order. Add one only where the text describes positions, ranges
or timing, mark it as not to scale, and confirm it against the game.

Keep the selected Noto Sans SC variable font. Production builds use
`scripts/wiki-fonts.mjs` to subset the original Fontsource files against both
language editions, async skill descriptions and shared component/data strings.
The display face is subset only against the site titles in the config
(`displayCharacters`); text set in it elsewhere needs a matching source added there.
The full weight axis is retained. Generated fonts live in `.vitepress/cache/`
and Vite emits hashed assets; development uses the original complete fonts.
If adding a new content source outside those directories, extend the collector
so its characters remain in the production font. No manual font export is needed.

The skill tree is server rendered; its 521 × 320 coordinate system is expressed
as percentages and an aspect ratio, so it fits before JavaScript starts.
Keep browser-only work in lifecycle hooks rather than wrapping the whole tree
in `ClientOnly`.
The base document layout lives in `.vitepress/theme/custom.css`. The archive
pages share `archive.css`, with page-specific rules in `items.css` and
`enemies.css`. Columns use the named `wiki-content` container and depend on
available article width, not just browser width. Archive articles fill the
space between navigation and the outline; do not reinstate a fixed 860px cap.

In an `.archive-illustrated` block, place inline media before `.archive-copy`.
At an article width of at least 760px, media floats right and text returns to
full width below it; narrower articles stack their content. Preserve the copy
width constraints so long formulas cannot expand the page. Long formulas and
comparison tables scroll within their own region. Repeated noun links retain
their icons so readers can identify terms wherever they enter a long page.

A `[term]` gets its icon and link colour at its first mention in each H2/H3
section; later mentions in the same section render as quiet text that still
links and previews (`repeat` on `<DST>`). Headings and tables always show the
full label. Running text fills the article column
(no separate measure cap), so it meets floated media and the right rail. Floated media may run beside the next H4 section;
H2 and H3 still clear it.

Each demonstration clip has a first-frame still in `public/videos/posters/`
with the same base name. `LazyVideo` attaches it shortly before the clip scrolls
into view. Regenerate one with
`ffmpeg -ss 0.3 -i public/videos/NAME.webm -frames:v 1 -c:v libwebp -quality 72 public/videos/posters/NAME.webp`.

Use lowercase native HTML tags in Markdown (for example, `<u>`). Uppercase `<U>`
was interpreted differently during server rendering and browser hydration.

### Page structure

Creatures are split into an overview (`mechanics/enemies.md`: Planar
Parasitism and Lurking Terror) and entity pages `yue.md`, `shadowmem.md` and
`followers.md`; the sidebar nests them under 敌人与随从. Anchors that used to
live on the old single page are listed in `.vitepress/data/moved-anchors.js`,
and the theme forwards old `/mechanics/enemies#…` deep links to their new page.
The quick start lives at `/mechanics/quick-start`; `netlify.toml` redirects the
former `lite_draft` URLs.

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
The original skill graph, requirements and calculation modules remain the
source of truth. Translate their presentation without changing their values.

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
recording; timestamps alone are ambiguous across recordings. Preserve the
requested action and duration when reducing frame rate, dimensions or file size.
Keep asset-specific export settings in the corresponding task handoff.

Check embedded media on the actual target page, including the affected language
edition. A valid source GIF does not prove that Steam displays the animation:
previous embeds returned a small static thumbnail despite the source file being
correct. Verify playback, displayed size and loading behavior in the target
browser. Distinguish local file checks, target-page checks and user confirmation
when reporting completion.
