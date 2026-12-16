---
name: sync-mod-wiki
description: >-
  Sync Mem-Wiki bilingual pages, skill tree data, interactive components, and
  shared term dictionaries from mem_plus mod source code or git diffs. Use when
  updating the Wiki to match mod changes; skip for single-page copy tweaks,
  pure layout fixes, media clipping, or deployment.
---

# Sync Mod Changes to Mem-Wiki

Run this workflow when syncing `mem_plus` code changes into `Mem-Wiki`. Every step ends on a checkable criterion; finish each criterion before moving on.

## 1. Load writing rules and lock scope

1. Read [WRITING.md](../../../WRITING.md) and [GLOSSARY.md](../../../GLOSSARY.md) before drafting any copy.
2. Check `git status --short` in `Mem-Wiki` and record existing uncommitted files so you preserve them.
3. Audit `mem_plus` against the requested baseline commit and working tree. Record only implemented, wired mechanics—exclude planned reworks not yet live and keep non-gameplay Easter eggs unspoiled (unless explicitly requested).

**Done when**: you have a verified delta list tied to real execution code (not comments or `modinfo` text alone) and a list of existing `Mem-Wiki` edits to protect.

## 2. Triage delta by player value and flag design anomalies

Before mapping or drafting any copy, filter every code change in the verified delta through [WRITING.md](../../../WRITING.md) (intuition baseline × player decision value):

1. **Classify each change**:
   - **Drop (code-only)**: bug/save-load guards, state-machine keep-alive (e.g., retaining combat/BGM while frozen, anti-wall-stuck fallbacks, passive-bird misfire filters), vanilla-intuitive behavior without exceptions (e.g., taking damage unfreezes, fire/freeze cancelling each other), and unobservable internal algorithms or edge tables (threat-score weights, half-life, hysteresis ratios, kite angles, per-frame displacement splits, diminishing-freeze decimal tables). Do not put these into `<details>` blocks either.
   - **Qualitative summary**: player-visible tendencies whose formulas cannot be computed in combat. For smarter AI aggro or spacing, state the design intent in one natural sentence followed by a brief "for example…" illustration—never create code-derived mechanic labels or duplicate cross-page AI sections.
   - **Actionable numeric benchmark**: combat reach/radius/distance, damage and debuffs, key telegraph or cooldown timers, and build-defining multipliers. Keep frame counts **only** alongside seconds for the player's own melee attack speed and recovery cancel—never for Boss, follower, or skill hit frames or teleport implementation details.
   - **Prominent counter-intuitive warning**: traps where vanilla intuition misleads players (e.g., leap/blink extinguishing campfires and fire pits, freezing the P2 head triggering autonomous minion melee).
2. **Check peer symmetry and label fidelity**: whenever updating one item inside a `CreatureDossier`, table, or move list, check its siblings so peer entries stay at the same granularity (e.g., resistance tags like `爆炸抗性`, `冰冻抗性`, `燃烧伤害减免` stay short tags on cards; `仇恨优先` states active aggro priority only; Boss melee moves share consistent reach/distance benchmarks).
3. **Report unexplained design asymmetries back to the author (Occam's razor)**: if source inspection uncovers an unmotivated split or likely omission between sibling code paths (e.g., sweep beams damaging and leaking boats while spiral beams omit boat damage), do **not** invent a justification or quietly canonize a probable bug as an intentional Wiki special rule—record it in a short anomaly list for the author so the mod code can be aligned first.

**Done when**: every delta item is tagged (`drop` / `qualitative` / `benchmark` / `counter-intuitive` / `report-to-author`), sibling symmetry checks are noted, and no bug-guard or internal formula is queued for Wiki prose.

## 3. Map every cross-page impact

For each kept mechanic change after triage, list every affected target across the repository:

- Authoritative mechanics page (`mechanics/*.md` and `en/mechanics/*.md`)
- Skill tree card summary and detail page (`.vitepress/data/skilltree.js`, `skill-presentation.js`, `mechanics/skills_desc/`, `en/mechanics/skills_desc/`)
- Statuses, settings, quick-start, and the reverse-chronological changelog (`statuses.md`, `settings.md`, `quick-start.md`, `whats-new.md` + `en/` mirrors; prepend a new dated release section to `whats-new.md` only upon Workshop release—never blend unreleased patches into an older release block)
- Interactive components (`.vitepress/theme/components/*.vue`, e.g., calculators, diagrams, command wheels)
- Shared dictionaries and anchors (`.vitepress/theme/components/icons.js`, `.vitepress/data/ui-en.js`, `term-previews.js`, `terms-en.js`)

**Done when**: every kept mechanic maps to its single authoritative page plus all dependent summaries, skill cards, components, and English mirrors—no authoritative update leaves stale copies in skill descriptions or status tables, and shared base rules (such as common ice/fire traits across flesh entities) stay single-sourced in 2–3 concise sentences on `statuses.md` rather than duplicated on Boss/follower pages.

## 4. Rewrite in present tense and sync bilingual assets

Apply edits while preserving each file's existing CRLF/LF line endings:

1. **Translate triaged deltas into present-tense Wiki prose**: describe current behavior as if introducing it to a new reader. Keep changelog narrative (`取消旧版……改为……`, `取代旧版……`) inside `whats-new.md` only; outside `whats-new.md`, add a brief trailing `（与旧版不同，……）` note only when a standalone negation would look abrupt and mislead returning players. In `whats-new.md` (`更新日志` / `Changelog`), list released versions newest-first (pushed to live Wiki upon Workshop release), open major reworks with a one-sentence objective design intent + `old → new` core benchmarks linking to authoritative pages (without repeating full mechanic specs or tables), and fold per-release renames, complete one-sentence bug fixes, and historical versions into `<details class="archive-disclosure">` blocks while preserving legacy `<span id="..." class="dst-anchor"></span>` anchors.
2. **Keep wording natural and complete across prose, headings, and UI**: write natural, player-observable full sentences and approved glossary terms—never coin 2–4 character telegraphic abbreviations, casual clipped slang, or code-derived mechanic labels in prose or headings (such as `停步整备`, `蹭伤`, `追击顺手挥砍`, `近身机会挥击`, `双火正交`, `重推滑退`, `弧线拉距`, `两级过程保护`).
3. **Preserve hierarchy, topic grouping, and strict disclosure boundaries**: keep optional high-skill parallel branches after normal usage with clear non-upgrade framing; hoist shared destruction/effect rules and variant contrasts into shared sections instead of tacking them onto one variant's geometry stats; reserve `<details>` strictly for default-off switches, heavy optional branch lookups, and spoilers—never as a dumping ground for low-value internal tables (see [README.md](../../../README.md#layout-maintenance)).
4. **Sync English keys and anchors**: when changing Chinese strings in `skilltree.js`, `skill-presentation.js`, or component `t('...')` calls, update the exact matching key in `.vitepress/data/ui-en.js`. Keep canonical Chinese `[#definition]` anchors and `[noun]` tokens in `en/` Markdown.

**Done when**: all mapped Chinese, English, component, and dictionary files are updated and cross-checked against the triaged delta list, and any source-code design anomalies are collected for the final handoff to the author.

## 5. Verify build, locales, prose guardrails, and live rendering

Run in order:

```bash
node scripts/auto-anchor.js
npm test
npm run docs:build
npm run docs:check-locales
```

If any interactive component, table layout, or visual element changed, inspect the affected Chinese and English pages in a real browser against `npm run docs:preview` (desktop and mobile viewports, light and dark themes; use Playwright MCP for lightweight DOM/screenshot checks).

**Done when**: `auto-anchor.js` reports no unintended missing mappings, `npm test` (including prose guardrail tests), `docs:build`, and `docs:check-locales` all exit 0, and every visually changed page/component passes live browser verification with zero console errors or horizontal overflow.
