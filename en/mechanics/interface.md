---
pageClass: ink-archive archive-settings
title: Interface, Keys & Guide
description: "Local in-game mod settings (3 tabs, 13 options), 6 skill keybindings with the bottom-left key-hint bar, Second Person guidance (16 nodes & 6 clues), ink status bar controls, and save-safety systems."
outline: [2, 3]
prev:
  text: Symbiotic Brightshade & Understudy Mask
  link: /en/mechanics/symbionts
next:
  text: Server Settings
  link: /en/mechanics/settings
---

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
  caption="In-game ESC → Options → Mangem Mod Settings (Interface / Audio & Visual / Controls tabs)"
  width="680px" :intrinsic-width="960" :intrinsic-height="540" loading="lazy" />

### Interface Tab {#界面分页-7-项}

<ComparisonTable label-id="in-game-settings-ui">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **Wheel Tooltips** | Compact (Title only) / Detailed (Info panel) | Compact (Title only) | Controls hover card detail across all four command wheels ([友善的芒伊月] standard/Guiding Beacon and [友善的荒尹沐] standard/Soul Chessmaster); cards flip inward near screen edges so they never clip off-screen. |
| **Skill Key Hints** | Off / On | On | Toggles the persistent dynamic skill key-hint bar at the bottom of the screen above the left side of the inventory; stays visible as a ghost. |
| **Second Person Guidance** | Off / On | On | Toggles local Second Person guidance text, world shimmers, and screen-edge arrows; while off, **unread tips are never marked as read**, so they still trigger if re-enabled later. |
| **Soul Floating Numbers** | Off / On | On | Displays floating numbers over the character whenever [灵魂值] rises or falls. |
| **Buff Panel** | Off / On | On | Shows or hides the mod's ink status bar. |
| **Buff Timer Format** | Smart (m/s) / Seconds only (120s) / Detailed (2m 5s) | Smart (m/s) | Smart mode shows minutes at `≥ 60s` and seconds below `< 60s`. |
| **Buff Panel Position** | Default / Custom (Locked) / Custom (Drag to move) | Default | See [Ink Status Bar Controls](#buff-panel-ui) below; custom coordinates save locally. |

</ComparisonTable>

<SecondPersonCue scene="settings" />

### Audio & Visual Tab {#声音与画面分页-4-项}

<ComparisonTable label-id="in-game-settings-av">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[电锯轰鸣] Audio** | Off / On | On | Toggles the chainsaw running sound during [电锯轰鸣] locally without affecting teammates. |
| **[兽化状态] Attack Audio** | Off / On | Off | Toggles the claw-rending hit audio in [兽化] locally. |
| **Boss Battle Music** | Off / On | On | Toggles the custom combat tracks for [芒伊月] and [荒尹沐]; turning it off immediately restores vanilla dynamic combat music. |
| **Screen Distortion** | Full / Reduced / Off | Full | **Simultaneously controls [荒尹沐] mental interference and [食物中毒] visual filter intensity** ([暗影观察者] vision obstruction is unaffected). `Reduced` keeps only chat whispers and softens poisoning sway; `Off` disables all whispers, hallucinations, and poisoning filters. |

</ComparisonTable>

### Controls Tab {#跳跃操作与保护}

<ComparisonTable label-id="in-game-settings-controls">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[兽化状态] Jump Habit** | Off (Shift modifier) / On (Split Idle/Move) | On (Split Idle/Move) | **On**: jumps toward cursor when standing still and along movement direction while moving; **Off**: jumps toward cursor only when holding `Shift + Jump`. |
| **Safe Jump** | Strict / Landing Only / Off | Strict | Controls overshooting and landing safety for cursor jumps; see rules below. |

</ComparisonTable>

**Safe Jump Three-Tier Rules** (applies to both normal cursor jumps and the dedicated cursor-jump key):

<div class="archive-rules">

- **Strict** rejects the jump outright if the cursor is beyond max jump range or lands on ocean/void.
- **Landing Only** caps out-of-range jumps at max jump distance along that direction, then rejects if the actual landing point is ocean/void.
- **Off** caps out-of-range jumps at max distance, but allows jumping onto ocean/void (risk of falling/drowning).
- **Barrier limits** blocking across vanilla room or arena barriers stays enforced across all three tiers. See [Character Mechanics: Jump](/en/mechanics/core#beast-jump) for distance and airtime formulas.

</div>

## Skill Keybindings & Persistent Hint Bar {#key-bindings}

<div class="section-lead">

All **6 skill keybinds** can be customized directly inside local mod settings, supporting keyboard keys plus **middle mouse and mouse side buttons 4 / 5**. Each binding has a dedicated **`×` clear button** and reset-to-default control; keys do not trigger skills while the settings screen is open, preventing accidental inputs.

</div>

<ComparisonTable label-id="key-bindings-table">

| Skill | In-Game Label | Default Key | Function |
| :--- | :--- | :---: | :--- |
| **Beast Form** | `Beast Form` | <kbd>V</kbd> | Toggle between human form and [兽化]. |
| **Soul Detachment / Rejoin** | `Soul Detachment / Rejoin` | <kbd>C</kbd> | Voluntarily leave your body as a ghost (opens a 5-second double-press confirmation window), or end [分头行动] / [身体力行] to rejoin. |
| **Death Return / Hunting Stance** | `Death Return / Hunting Stance` | <kbd>X</kbd> | Trigger [死亡回归] as a ghost (or check remaining cooldown in human/Wraith mode); toggle [捕猎姿态] in [兽化] (keybind label: "Hunting Stance"). |
| **Jump!** | `Jump!` | <kbd>R</kbd> | [兽化]-exclusive [跳跃], following your Jump Habit setting above. |
| **Jump! (towards cursor)** | `Jump! (towards cursor)` | `Unbound` | Independent second jump key that ignores Jump Habit and always jumps precisely toward the cursor. |
| **Soulfire Orbit** | `Soulfire Orbit` | <kbd>G</kbd> | Activate or manually dismiss orbiting Ghost Fires from [四象离魂]. |

</ComparisonTable>

- **Persistent bottom dynamic key-hint bar**: anchored at the bottom of the screen above the top-left of the inventory bar, controlled by the local Skill Key Hints toggle (on by default), and **remains visible as a ghost**. It displays your actual bound keys (including middle mouse and side buttons) and dynamically adapts legends for human form, Beast Form, Head Out, Soulfire Orbit, detachment confirmation, and ghost revival.

## Second Person Guidance {#second-person}

<div class="section-lead">

Mangem's progressive in-game guidance system includes **16 on-screen guidance nodes** and **6 inspect/shimmer clues**. When enabled, key moments display short prompts with three highlight types; when disabled, prompts do not appear and unread tips are never marked as read.

</div>

<div class="archive-rules">

- **Contextual placement** displays prompts across the top of the screen, above the bottom-left key bar, or beside a world target.
- **Three highlight types** ① highlights the relevant skill keycap or inventory slot; ② highlights world targets within **40 units**; ③ shows screen-edge directional markers for off-screen targets within **40 units**, fading out automatically once in view.
- **Logged to local chat** prompts marked as key nodes are also recorded to local chat under the warm-gold sender `Second Person`, letting you press Enter to review missed tips.

</div>

### On-Screen Guidance Nodes {#second-person-nodes}

<SecondPersonTable />

### Inspect & Shimmer Clues {#second-person-clues}

Before completing the corresponding action, inspecting key items or exploring as a ghost provides lightweight clues; once performed for the first time, each clue stops appearing:

<div class="archive-stack-table">

| Clue | Behavior Before Trigger | When It Stops Appearing |
| :--- | :--- | :--- |
| **Food Stash Hint** | Inspecting ordinary non-plantable/non-deployable food has a **25% chance** to append a stash hint after Mangem's inspect line | First time stashing food in a [坑洞] |
| **Corpse Dismantle Clue** | Inspecting an un-butchered [芒芒的尸体] appends a dismantling hint; after first dismantling, changes to a blueprint hint | Dismantle once and read the follow-up clue |
| **Dreadsaw: Pioneer Upgrade** | Inspecting [被囚禁的虚影] appends a Pioneer Dreadsaw upgrade hint | First time upgrading [电锯惊魂] with it |
| **Dreadsaw Heartstopper** | Inspecting `Shadow Atrium` appends a Heartstopper hint | First time upgrading [电锯惊魂] with Shadow Atrium |
| **Two Uses of Hostless Herald** | Inspecting [无主的先驱] appends hints for both [替身面具] and Dreadsaw Roaring | First time crafting an Understudy's Masque or upgrading [电锯惊魂] |
| **Murder House Shimmer** | As a ghost before unlocking the house, highlights unburnt ordinary Tents and 15 vanilla creature dwellings (16 shelter types total) within **40 units** with a warm shimmer | First time successfully haunting an ordinary Tent into [狐狸的凶宅] |

</div>

## Ink Status Bar Layout & Positioning {#buff-panel-ui}

The four-color vertical bar categories, entry descriptions, and all 25 statuses live in [Status Effects: Reading the Ink Status Bar](/en/mechanics/statuses#status-bar-guide). This section covers on-screen layout and avoidance rules:

<div class="archive-rules">

- **Sorting & row cap** timed statuses always sort above ongoing (`∞`) statuses; up to **8 rows** show at once, folding overflow into 7 rows plus `··· +N` on row 8.
- **Three position modes**
  - **Default** anchored to the bottom-left; automatically hides when the left crafting menu overlaps it or when a controller opens the inventory.
  - **Custom (Locked)** stays at your saved drag coordinates; automatically hides when 0 statuses are active.
  - **Custom (Drag to move)** freely draggable, exempt from crafting-menu avoidance for easy placement.
- **Bottom-up growth** placing the panel in the lower area of the screen switches entries to grow upward from the bottom so new statuses never clip past the lower edge.

</div>

## Save Protection {#save-safety}

<div class="archive-rules">

- **One-click legacy save backup** first launch on an older save shows a bilingual confirmation dialog to generate a full `[Mangem Pre-Update Backup]` copy without digging through local save folders.
- **Voluntary detachment prevents world reset** as long as Forest (Master) or Caves has a voluntarily detached Mangem in [灵魂出窍], the vanilla "everyone dead world reset" timer pauses server-wide.
- **Per-world anti-rollback isolation** with [Server Settings: Anti-Rollback Penalty](/en/mechanics/settings#def-反回档惩罚) enabled, death records are isolated per world save so they never bleed into new saves, and voluntary [灵魂出窍] is always exempt.

</div>

## Screen Distortion & Audio-Visual Notes {#audio-visual}

- **Screen Distortion three-tier link**: the local `Screen Distortion` option manages both [荒尹沐] mental interference and [食物中毒] visual filters, **without affecting** [暗影观察者] vision obstruction.
  - **Full**: keeps all whispers, all 5 Mangmire visual anomalies, and full Food Poisoning filters.
  - **Reduced**: keeps only local chat whispers during Mangmire (disabling visual anomalies) and softens Food Poisoning screen sway.
  - **Off**: disables all whispers, hallucination anomalies, and Food Poisoning filters.
- **Mangmire mental interference details**: trigger conditions and setting effects live in [Mangmire: Whispers & World Impact](/en/mechanics/shadowmem#其他机制).
