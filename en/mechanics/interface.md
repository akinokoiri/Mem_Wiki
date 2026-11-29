---
pageClass: ink-archive archive-settings
title: Interface, Keys & Guide
description: "Local in-game mod settings (3 tabs, 13 options), 6 skill keybindings with the bottom-left key-hint bar, Second Person guidance (16 nodes & 6 clues), ink status bar controls, and save-safety systems."
outline: [2, 3]
prev:
  text: Symbiotic Brightshade & Understudy's Masque
  link: /en/mechanics/symbionts
next:
  text: Server Settings
  link: /en/mechanics/settings
---

<script setup>
import SecondPersonTable from '../../.vitepress/theme/components/SecondPersonTable.vue'
</script>

# Interface, Keys & Guide {#interface}

<SectionRail :items="[
  { id: 'in-game-settings', label: 'Local Settings' },
  { id: 'key-bindings', label: 'Keys & Hint Bar' },
  { id: 'second-person', label: 'Second Person' },
  { id: 'buff-panel-ui', label: 'Ink Status Bar' },
  { id: 'save-safety', label: 'Save Protection' },
  { id: 'audio-visual', label: 'Visuals & Audio' }
]" />

This page covers all **per-device local** interface, audio, visual, keybinding, and guidance features saved independently by each player. For host-controlled world numbers and boss difficulty options, see [Server Settings](/en/mechanics/settings).

## Local In-Game Settings {#in-game-settings}

<span id="界面显示与音效" class="dst-anchor"></span>

<div class="section-lead">

After entering a world, open **`ESC → Options → Mangem Mod Settings`**. All 13 options save locally per device and are never overwritten by the host's server settings; returning players upgrading from older versions automatically inherit their previous display, audio, and jump preferences.

</div>

<MediaCard position="center"
  src="/mechanics/esc-settings-panel.webp"
  caption="In-game ESC → Options → Mangem Mod Settings (Interface / Sound & Visuals / Controls tabs)"
  width="680px" :intrinsic-width="960" :intrinsic-height="540" loading="lazy" />

### Interface Tab {#界面分页-7-项}

<ComparisonTable label-id="界面分页-7-项">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **Wheel tooltips** | Simple (title only) / Detailed (description panel) | Simple (title only) | Controls hover card detail across all four command wheels ([友善的芒伊月] standard/Guidance Beacon and [友善的荒尹沐] standard/Soul Chessmaster); cards flip inward near screen edges so they never clip off-screen. |
| **Skill key hints** | Off / On | On | Controls the persistent dynamic skill key-hint bar at the bottom of the screen above the top-left of the inventory bar; stays visible as a ghost. |
| **Second-person guidance** | Off / On | On | Toggles local Second Person on-screen guidance text and its attached target highlights / screen-edge markers (ghost-mode shelter shimmer and item inspect addendum lines run independently and are not disabled by this switch); while off, **unread tips are never marked as read**, so they still trigger after re-enabling. |
| **Soul floating text** | Off / On | On | Displays floating numbers over the character whenever [灵魂值] rises or falls. |
| **Buff panel** | Off / On | On | Shows or hides the mod's ink status bar. |
| **Buff timer format** | Smart (min/sec) / Seconds (120s) / Detailed (2m 5s) | Smart (min/sec) | Smart mode rounds up to minutes strictly when **`> 60s`** and shows seconds at **`≤ 60s`** (including `60s` exact); Detailed mode shows minutes and seconds at `≥ 60s`. |
| **Buff panel position** | Default / Custom (locked) / Custom (unlocked) | Default | See [Ink Status Bar Layout & Positioning](#buff-panel-ui) below; custom coordinates save locally. |

</ComparisonTable>

<SecondPersonCue scene="settings" />

### Sound & Visuals Tab {#声音与画面分页-4-项}

<ComparisonTable label-id="声音与画面分页-4-项">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[电锯轰鸣] sound** | Off / On | On | Toggles the chainsaw running sound during [电锯轰鸣] locally without affecting teammates. |
| **[兽化状态] attack sound** | Off / On | Off | Toggles the claw-rending hit audio in [兽化] locally. |
| **Boss battle music** | Off / On | On | Toggles the exclusive combat tracks for [芒伊月] and [荒尹沐]; turning it off immediately restores vanilla dynamic combat music. |
| **Visual interference** | Full / Reduced / Off | Full | **Simultaneously controls [荒尹沐]'s purely visual mental interference and [食物中毒] filter intensity** ([暗影观察者] vision obstruction is unaffected). `Reduced` keeps only chat whispers, removes random mask shadows / dark fog / fake statuses, and softens poisoning sway; `Off` disables all of those whispers, purely visual anomalies, and poisoning filters. When "Mangmire: In Lockstep" is enabled, server-driven [寄生幻影] are an active combat mechanic and **cannot be bypassed by this setting**; see [Visual Interference & Audio-Visual Notes](#audio-visual) below. |

</ComparisonTable>

### Controls Tab {#跳跃操作与保护}

<ComparisonTable label-id="跳跃操作与保护">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[兽化状态] Jump Habit** | Off (Shift Key) / On (Adaptive) | On (Adaptive) | **On**: jumps toward the cursor while standing still and along your movement direction while moving; **Off**: jumps toward the cursor only when holding `Shift + Jump`. |
| **Safe Jump** | Strict / Safe Landing / Off | Strict | Controls out-of-range and landing safety for cursor jumps; see rules below. |

</ComparisonTable>

**Safe Jump Three-Tier Rules** (applies to both normal cursor jumps and the dedicated cursor-jump key):

<div class="archive-rules">

- **Strict** rejects the jump outright if the cursor is beyond max jump range or lands on ocean/void.
- **Safe Landing** clamps out-of-range jumps to max jump distance along that direction, then rejects if the actual landing point is ocean/void.
- **Off** clamps out-of-range jumps to max distance, but allows jumping onto ocean/void (risk of falling/drowning).
- **Barrier limits** blocking across vanilla room or arena barriers stays enforced across all three tiers. See [Character Mechanics: Jump](/en/mechanics/core#beast-jump) for distance and airtime formulas.

</div>

## Skill Keybindings & Persistent Hint Bar {#key-bindings}

<div class="section-lead">

All **6 skill keybinds** can be customized directly inside local mod settings, supporting keyboard keys plus **middle mouse and mouse side buttons 4 / 5**. Each binding has a dedicated **`×` clear button**, while the panel's **Reset** button resets the entire current tab (all Controls options and all six bindings) and **Apply** saves changes; keys do not trigger skills while the settings screen is open, preventing accidental inputs.

</div>

<ComparisonTable label-id="key-bindings">

| Skill | In-Game Label | Default Key | Function |
| :--- | :--- | :---: | :--- |
| **Beast Form** | `Beast Form` | <kbd>V</kbd> | Toggle between human form and [兽化]. |
| **Soul Detachment / Rejoin** | `Soul Detachment / Rejoin` | <kbd>C</kbd> | Voluntarily leave your body as a ghost (opens a 5-second double-press confirmation window), or end ordinary [分头行动] / [身体力行] to rejoin. |
| **Death Return / Hunting Stance** | `Death Return / Hunting Stance` | <kbd>X</kbd> | Trigger [死亡回归] as a ghost (or check remaining cooldown in human/Wraith mode); toggle [捕猎姿态] in [兽化]. |
| **Jump!** | `Jump!` | <kbd>R</kbd> | [兽化]-exclusive [跳跃], following your Jump Habit setting above. |
| **Jump! (towards cursor)** | `Jump! (towards cursor)` | `Unbound` | Independent second jump key that ignores Jump Habit and always jumps precisely toward the cursor. |
| **Soulfire Orbit** | `Soulfire Orbit` | <kbd>G</kbd> | Activate or manually dismiss orbiting Ghost Fires from [四象离魂]. |

</ComparisonTable>

- **Persistent bottom dynamic key-hint bar**: anchored at the bottom of the screen above the top-left of the inventory bar, controlled by the local Skill key hints toggle (on by default), and **remains visible as a ghost**. It displays your actual bound keys (including middle mouse and side buttons) and dynamically adapts legends across human form, Beast Form, Head Out, Soulfire Orbit, and ghost form (ghost form always shows the revival key and does not switch legends for revival cooldown or detachment confirmation; the detachment confirmation key highlight is handled by Second Person guidance).

## Second Person Guidance {#second-person}

<div class="section-lead">

Mangem's progressive in-game guidance system includes **16 on-screen guidance nodes** and **6 inspect/shimmer clues**. When enabled, key moments display on-screen prompts and highlights; turning off the local "Second-person guidance" switch only disables on-screen prompts and their attached target highlights / edge markers (without marking unread tips as read), while the ghost-mode shelter shimmer and item inspect addendum lines below run independently.

</div>

<div class="archive-rules">

- **Fixed-slot placement** appears contextually above the bottom-left key bar, in the top-center primary/secondary slots, or in the fixed right-side target slot (for instance, the confirmed corpse-parasitism prompt appears in the fixed right-side target slot and does not move with the world target).
- **Three highlight types** ① highlights the relevant skill keycap or key inventory/equipment slot; ② overlays a warm sweeping shimmer on world targets within **40 units** in view; ③ shows screen-edge directional markers for off-screen world targets within **40 units** (if the target stays off-screen after text ends, the marker persists up to 20 seconds, shifting to a brief shimmer and clearing once in view).
- **Logged to local chat** prompts marked as key nodes are also recorded to local chat under the warm-gold sender `Second Person`, letting you press Enter to review them.

</div>

### On-Screen Guidance Nodes {#second-person-nodes}

<SecondPersonTable />

### Inspect & Shimmer Clues {#second-person-clues}

Aside from the corpse-dismantling clue switching by the inspector's own history, the remaining inspect addendum lines (all requiring the character to be alive) and the ghost-mode shelter shimmer stop appearing once you perform the corresponding action for the first time (all 6 clues below run independently and are unaffected when the local "Second-person guidance" switch is turned off):

<div class="archive-stack-table">

| Clue | Behavior Before Trigger | When It Stops Appearing |
| :--- | :--- | :--- |
| **Food Stash Hint** | When alive and inspecting ordinary non-plantable/non-deployable food (not in ordinary Head Out), has a **25% chance** to append a stash hint after the original line | First time stashing food in a [坑洞] |
| **Corpse Dismantle Clue** | When alive and inspecting [芒芒的尸体], checks whether the inspector has ever dismantled a corpse: appends an un-dismantled clue beforehand; after the first dismantling, inspecting any new corpse switches to the post-dismantle follow-up line | Switches to the post-dismantle follow-up line after the first dismantling; the follow-up line has no "stop after reading" limit |
| **Dreadsaw " - Ascended" Upgrade** | When alive and inspecting [被囚禁的虚影], appends a Dreadsaw " - Ascended" upgrade clue | First time feeding it to [电锯惊魂] to complete the " - Ascended" upgrade |
| **Dreadsaw Heartstopper Modification** | When alive and inspecting `Shadow Atrium`, appends a Heartstopper modification clue | First time feeding Shadow Atrium to [电锯惊魂] |
| **Hostless Herald "Roar-Driven " Upgrade** | When alive and inspecting [无主的先驱], appends a clue after the original line that it can be fed to the chainsaw | Stops only after feeding it (or a legacy [被侵蚀的虚影] from an old save) to [电锯惊魂] for the first time to complete the "Roar-Driven " upgrade (using it to transform [替身面具] does not stop this line) |
| **Murder House Shimmer** | As a ghost before unlocking Fox's Murder House, overlays a warm breathing shimmer indicating "hauntable" when approaching any of 16 eligible shelter types within **40 units** (including ordinary Tents, Siesta Lean-tos, Portable Tents, and vanilla creature dwellings, excluding burnt structures, structures being haunted, and non-igloo Walrus Camps) | First time successfully haunting an ordinary Tent into [狐狸的凶宅] |

</div>

## Ink Status Bar Layout & Positioning {#buff-panel-ui}

The four-color vertical bar categories, entry descriptions, and all 25 statuses live in [Status Effects: Reading the Ink Status Bar](/en/mechanics/statuses#status-bar-guide). This section covers on-screen layout and avoidance rules:

<div class="archive-rules">

- **Sorting & row cap** timed statuses always sort above ongoing (`∞`) statuses; up to **8 rows** show at once; only when more than eight statuses are active does it display the first 7 entries and fold overflow into `··· +N` on row 8.
- **Three position modes**
  - **Default** anchored in the **upper-left-center of the screen beside the pinned crafting bar** (switching back to Default keeps your saved custom coordinates); automatically hides when the left crafting menu expands over the panel area (and in every position mode, hides whenever a controller opens the inventory).
  - **Custom (locked)** stays fixed at your dragged and saved coordinates with full mouse click-through; automatically hides when 0 statuses are active (if placed inside the left crafting menu's overlap zone, it still hides automatically when the crafting menu expands, and hides when a controller opens the inventory).
  - **Custom (unlocked)** can be dragged directly on the HUD to reposition (exempt from crafting-menu avoidance, though still hidden when a controller opens the inventory, showing an empty preview frame when 0 statuses are active); **clicking the small lock icon at the right end of the drag header locks and saves coordinates on the spot** (at the top-right during normal downward growth, or bottom-right when growing upward inside the bottom 42% of the screen), with no need to reopen the settings panel.
- **Bottom-up growth** when the panel anchor sits within the bottom **42%** of the screen, entries automatically switch to grow upward from the bottom so new statuses never overflow past the lower edge.

</div>

## Save Protection {#save-safety}

<div class="archive-rules">

- **One-click legacy save backup** when the **client host screen** detects an older save launching for the first time, it automatically shows a confirmation dialog in your current UI language to generate a full `[Mangem pre-update backup]` save copy slot without digging through local save folders; dedicated servers have no host screen and instead log a reminder for the host to stop the server and manually back up the Cluster directory.
- **Voluntary detachment cancels world reset** as long as Forest (Master) or Caves has a Mangem voluntarily in [灵魂出窍], the detached ghost counts as alive and directly **cancels and clears** any active vanilla "everyone dead world reset" countdown (a subsequent full-party wipe restarts the countdown from the beginning).
- **Per-world anti-rollback isolation** with [Server Settings: Anti-Rollback Penalty](/en/mechanics/settings#def-反回档惩罚) enabled, death records are isolated per world save so they never bleed into new saves, and voluntary [灵魂出窍] is always exempt.

</div>

## Visual Interference & Audio-Visual Notes {#audio-visual}

- **Three-tier "Visual interference" link**: the local `Visual interference` option manages only [荒尹沐]'s purely visual mental interference and [食物中毒] vision filters, **without affecting** [暗影观察者] vision obstruction.
  - **Full**: keeps all whispers, Mangmire's purely visual anomalies (random mask shadows, dark fog, fake statuses, etc.), and full Food Poisoning filters.
  - **Reduced**: during Mangmire fights keeps only local chat whispers (removing random mask shadows, dark fog, and fake statuses) and softens Food Poisoning filters and screen sway.
  - **Off**: disables all of those chat whispers, purely visual anomalies, and Food Poisoning vision filters.
- **Boundary with "Mangmire: In Lockstep"**: when [Server Settings: Mangmire: In Lockstep](/en/mechanics/settings#荒尹沐) is enabled, client-side purely cosmetic random mask shadows are automatically disabled; the server-driven [寄生幻影] ground projections and light-triggered materialization are active combat mechanics and **cannot be bypassed even by setting local "Visual interference" to "Reduced" or "Off"**.
- **Mind Blockade & visibility**: Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影] all **fade smoothly in and out along a Sanity/Enlightenment curve** based on the client's sanity state; enabling "Mangmire: Mind Blockade" also removes forced reveal when aggroed onto the local player and blocks click-attacking, F-targeting, and Ctrl+F force-attacking for lucid players (not insane, not wearing a Nightmare Amulet, not in high Enlightenment, and not under forced Enlightenment from wearing a fully jeweled Enlightened Crown). See [Mangmire: Optional Combat Settings](/en/mechanics/shadowmem#shadow-settings).
- **Mangmire mental interference & whispers**: see [Mangmire: Whispers & World Impact](/en/mechanics/shadowmem#其他机制) for trigger conditions and setting effects.
