---
pageClass: ink-archive archive-settings
title: Interface, Keys & Guide
description: "Local in-game settings (3 tabs, 13 options), 6 skill keybindings with the bottom key-hint bar, Second Person guidance (16 prompts & 6 clues), ink status bar layout, and save protection."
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
  { id: 'in-game-settings', label: 'Personal Settings' },
  { id: 'key-bindings', label: 'Keys & Hint Bar' },
  { id: 'second-person', label: 'Second Person' },
  { id: 'buff-panel-ui', label: 'Ink Status Bar' },
  { id: 'save-safety', label: 'Save Protection' },
  { id: 'audio-visual', label: 'Visuals & Audio' }
]" />

This page covers all **per-device personal** interface, audio, visual, keybinding, and guidance features saved independently by each player. For host-controlled world numbers and boss difficulty options, see [Server Settings](/en/mechanics/settings).

## Personal In-Game Settings {#in-game-settings}

<span id="界面显示与音效" class="dst-anchor"></span>

<div class="section-lead">

After entering a world, open **`ESC → Options → Mangem Mod Settings`**. All 13 options save locally on your own device and are never overwritten by the host's server settings; updating from an older version automatically carries over your previous display, audio, and jump settings.

</div>

<MediaCard position="center"
  src="/mechanics/esc-settings-panel.webp"
  caption="In-game ESC → Options → Mangem Mod Settings (Interface / Sound & Visuals / Controls tabs)"
  width="680px" :intrinsic-width="960" :intrinsic-height="540" loading="lazy" />

### Interface Tab {#界面分页-7-项}

<ComparisonTable label-id="界面分页-7-项">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **Wheel tooltips** | Simple (title only) / Detailed (description panel) | Simple (title only) | Adjusts hover tooltip detail across all four command wheels ([友善的芒伊月] standard/Guidance Beacon and [友善的荒尹沐] standard/Soul Chessmaster); tooltips flip inward near screen edges so they never clip off-screen. |
| **Skill key hints** | Off / On | On | Shows or hides the skill key-hint bar at the bottom of the screen above the top-left of the inventory bar; stays visible as a ghost. |
| **Second-person guidance** | Off / On | On | Turns Second Person on-screen text prompts and their companion target highlights / screen-edge markers on or off (ghost shelter shimmer and item inspect extra lines are unaffected by this switch); while off, **unseen prompts are never marked as read**, so they still trigger normally once re-enabled. |
| **Soul floating text** | Off / On | On | Displays floating numbers above the character whenever [灵魂值] rises or falls. |
| **Buff panel** | Off / On | On | Shows or hides the mod's custom ink status bar. |
| **Buff timer format** | Smart (min/sec) / Seconds (120s) / Detailed (2m 5s) | Smart (min/sec) | Smart mode rounds up to minutes when remaining time is over **60 seconds**, and shows seconds at **60 seconds** or below (including exact `60s`); Detailed mode shows both minutes and seconds at `≥ 60s`. |
| **Buff panel position** | Default / Custom (locked) / Custom (unlocked) | Default | Chooses where the ink status bar sits and whether it is locked; see [Ink Status Bar Layout & Avoidance](#buff-panel-ui) below. Custom positions save locally. |

</ComparisonTable>

<SecondPersonCue scene="settings" />

### Sound & Visuals Tab {#声音与画面分页-4-项}

<ComparisonTable label-id="声音与画面分页-4-项">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[电锯轰鸣] sound** | Off / On | On | Toggles the chainsaw roar during [电锯轰鸣] on your device without affecting other players on the server. |
| **[兽化状态] attack sound** | Off / On | Off | Toggles the claw-tearing hit sound for basic attacks in [兽化] on your device. |
| **Boss battle music** | Off / On | On | Toggles the custom combat tracks for [芒伊月] and [荒尹沐]; turning it off restores vanilla combat music. |
| **Visual interference** | Full / Reduced / Off | Full | **Adjusts both [荒尹沐]'s mental interference visuals and [食物中毒] filter intensity** ([暗影观察者] dark-border obstruction is unaffected): `Reduced` removes fleeting mask shadows, dark fog, and fake statuses and softens poisoning sway while keeping chat whispers; `Off` disables all of those effects and poisoning filters. When server setting "Mangmire: In Lockstep" is enabled, [寄生幻影] are active combat units and **cannot be turned off with this option**; see [Visual Interference & Audio-Visual Notes](#audio-visual) below. |

</ComparisonTable>

### Controls Tab {#跳跃操作与保护}

<ComparisonTable label-id="跳跃操作与保护">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[兽化状态] Jump Habit** | Off (Shift Key) / On (Adaptive) | On (Adaptive) | **On**: jumps toward the cursor while standing still and along your movement direction while moving; **Off**: jumps toward the cursor only when holding `Shift + Jump`. |
| **Safe Jump** | Strict / Safe Landing / Off | Strict | Controls out-of-range handling and landing protection for cursor jumps; see rules below. |

</ComparisonTable>

**Safe Jump Three-Tier Rules** (applies to both normal cursor jumps and the dedicated cursor-jump key):

<div class="archive-rules">

- **Strict** does not jump if the cursor is beyond max jump range or the landing spot is ocean or void.
- **Safe Landing** jumps to max jump distance along the cursor direction when out of range, but does not jump if the actual landing spot is ocean or void.
- **Off** likewise jumps to max distance when out of range, while allowing jumps onto ocean or void (risking drowning or falling).
- **Terrain barrier limits** jumping across vanilla room dividers or arena boundaries is blocked across all three tiers. See [Character Mechanics: Jump](/en/mechanics/core#beast-jump) for distance and airtime calculations.

</div>

## Skill Keybindings & Hint Bar {#key-bindings}

<div class="section-lead">

All **6 skill keybinds** can be customized on the Controls tab of local mod settings, supporting keyboard keys plus **middle mouse and mouse side buttons 4 / 5**. Each binding row has its own **`×` clear button**, while **Reset** at the bottom resets all options and bindings on the current tab to defaults and **Apply** saves changes. Keys do not trigger skills while the settings panel is open, preventing accidental inputs.

</div>

<ComparisonTable label-id="key-bindings">

| Skill | In-Game Label | Default Key | Function |
| :--- | :--- | :---: | :--- |
| **Beast Form** | `Beast Form` | <kbd>V</kbd> | Toggle between human form and [兽化]. |
| **Soul Detachment / Rejoin** | `Soul Detachment / Rejoin` | <kbd>C</kbd> | Voluntarily leave your body as a ghost (opens a 5-second double-press confirmation window), or end ordinary [分头行动] and [身体力行] to rejoin. |
| **Death Return / Hunting Stance** | `Death Return / Hunting Stance` | <kbd>X</kbd> | Cast [死亡回归] as a ghost (pressing in human form or Wraith Mode checks remaining cooldown); toggle [捕猎姿态] in [兽化]. |
| **Jump!** | `Jump!` | <kbd>R</kbd> | [兽化]-exclusive [跳跃], following your Jump Habit setting above. |
| **Jump! (towards cursor)** | `Jump! (towards cursor)` | `Unbound` | Separate second jump key that ignores Jump Habit and always jumps toward the cursor. |
| **Soulfire Orbit** | `Soulfire Orbit` | <kbd>G</kbd> | Activate or manually dismiss orbiting Ghost Fires from [四象离魂]. |

</ComparisonTable>

- **Skill key-hint bar**: sits at the bottom of the screen above the top-left of the inventory bar, controlled by the local Skill key hints toggle (on by default), and **remains visible as a ghost**. It shows your currently bound keys in real time (including middle mouse and side buttons) and switches available skill prompts automatically across human form, Beast Form, Head Out, Soulfire Orbit, and ghost form (ghost form always shows the revival key; the detachment confirmation key highlight is displayed by Second Person guidance).

## Second Person Guidance {#second-person}

<div class="section-lead">

Mangem's progressive in-game guidance system includes **16 on-screen guidance prompts** and **6 inspect/shimmer clues**. When enabled, encountering key mechanics for the first time shows text prompts and highlight cues; turning off local "Second-person guidance" hides only on-screen prompts and their companion target highlights / edge markers (without marking unseen prompts as read), while the ghost shelter shimmer and item inspect extra lines below continue working normally.

</div>

<div class="archive-rules">

- **Fixed-position display** appears according to context above the bottom-left key bar, centered near the top of the screen, or in the fixed right-side prompt spot (for example, the prompt when a corpse is about to undergo Planar Parasitism stays in the fixed right-side spot rather than moving with the corpse on the ground).
- **Three highlight cues** ① highlights the matching skill key or key inventory/equipment slot; ② adds a warm shimmer onto targets in view within **40 units**; ③ shows directional markers at the screen edge for off-screen targets within **40 units** (if the target remains off-screen after the text fades, the marker stays for up to **20 seconds**, turning into a brief shimmer and clearing once in view).
- **Logged to local chat** important guidance prompts are also written to your local chat log under the warm-gold name `Second Person`, letting you press Enter anytime to look back through them.

</div>

### On-Screen Guidance Nodes {#second-person-nodes}

<SecondPersonTable />

### Inspect & Shimmer Clues {#second-person-clues}

All **6 clues** below run independently and are unaffected when the local "Second-person guidance" switch is turned off. Except for the corpse-dismantling clue (which switches lines based on whether you have ever dismantled a corpse), the item inspect extra lines (requiring the character to be alive) and the ghost shelter shimmer stop appearing after you perform the corresponding action for the first time:

<div class="archive-stack-table">

| Clue | Behavior Before Trigger | When It Stops Appearing |
| :--- | :--- | :--- |
| **Food Stash Hint** | While alive and not in ordinary [分头行动], inspecting ordinary non-plantable, non-deployable food has a **25% chance** to append a food-stashing hint after the original line | After stashing food in a [坑洞] for the first time |
| **Corpse Dismantle Clue** | While alive and inspecting [芒芒的尸体], checks whether the inspector has ever dismantled a corpse: appends a dismantling hint beforehand; after your first dismantling, inspecting any new corpse switches to the post-dismantle reflection line | Switches to the follow-up line after your first dismantling; the follow-up line stays permanently and does not stop after one read |
| **Dreadsaw " - Ascended" Upgrade** | While alive and inspecting [被囚禁的虚影], appends a hint that it can upgrade the Dreadsaw to " - Ascended" | After feeding it to [电锯惊魂] for the first time to complete the " - Ascended" upgrade |
| **Dreadsaw Heartstopper Modification** | While alive and inspecting `Shadow Atrium`, appends a hint that it can modify the Dreadsaw into Heartstopper | After feeding Shadow Atrium to [电锯惊魂] for the first time |
| **Hostless Herald "Roar-Driven " Upgrade** | While alive and inspecting [无主的先驱], appends a hint after the original line that it can be fed to the chainsaw to upgrade it | After feeding it (or a legacy [被侵蚀的虚影] from an old save) to [电锯惊魂] for the first time to complete the "Roar-Driven " upgrade (using it to craft [替身面具] does not stop this hint) |
| **Murder House Shimmer** | While a ghost before unlocking Fox's Murder House, approaching any of **16** eligible shelter types within **40 units** (including ordinary Tents, Siesta Lean-tos, Portable Tents, and vanilla creature dwellings, excluding burnt structures, structures currently being haunted, and Walrus Camps without an igloo) adds a warm breathing shimmer indicating "hauntable" | After haunting an ordinary Tent into [狐狸的凶宅] for the first time |

</div>

## Ink Status Bar Layout & Avoidance {#buff-panel-ui}

The four-color vertical bar categories, entry descriptions, and all 25 status values are maintained in [Status Effects: Reading the Ink Status Bar](/en/mechanics/statuses#status-bar-guide). This section explains on-screen placement and automatic avoidance behavior:

<div class="archive-rules">

- **Sorting & row cap** timed statuses always sort above ongoing (`∞`) statuses; up to **8 rows** show at once, displaying the first **7 entries** and folding overflow into `··· +N` on row **8**.
- **Three position modes**
  - **Default** fixed in the **upper-left-center of the screen beside the left pinned crafting bar** (switching back to Default keeps your saved custom position); temporarily hides automatically when the left crafting menu expands over the panel area or when opening the inventory on a controller.
  - **Custom (locked)** stays fixed at your dragged and saved position with full mouse click-through so it never blocks gameplay clicks; hides automatically when no statuses are active (if placed inside the left crafting menu's overlap area, it still hides when the crafting menu expands or when a controller opens the inventory).
  - **Custom (unlocked)** can be dragged directly on screen to reposition (does not hide for the crafting menu, and shows an empty frame for alignment even when no statuses are active); once placed, **click the small lock icon on the right of the drag header to lock and save its position on the spot** (at the top-right when expanding downward, or bottom-right when expanding upward inside the bottom **42%** of the screen), without reopening the settings page.
- **Upward expansion near the bottom edge** when the panel sits within the bottom **42%** of the screen, entries automatically list from bottom to top so newly added statuses never spill past the lower edge.

</div>

## Save Protection {#save-safety}

<div class="archive-rules">

- **One-click legacy save backup** when the **client world creation/host screen** launches an older save for the first time, it automatically pops up a confirmation dialog in your current UI language to create a full `[Mangem pre-update backup]` save copy in one click without digging through local save folders; dedicated servers have no host screen and instead log a reminder for the host to stop the server and manually back up the Cluster directory.
- **Voluntary detachment prevents world reset** as long as Forest or Caves has a Mangem voluntarily in [灵魂出窍], the detached ghost counts as an active living player and directly **cancels and resets** any active vanilla "everyone dead world reset" countdown (if everyone dies again later, the countdown starts fresh).
- **Per-save anti-rollback tracking** when [Server Settings: Anti-Rollback Penalty](/en/mechanics/settings#def-反回档惩罚) is enabled, death records are saved separately for each world save so they never carry over into new saves, and voluntary [灵魂出窍] is never recorded as a death.

</div>

## Visual Interference & Audio-Visual Notes {#audio-visual}

- **Three-tier "Visual interference" effects**: the local `Visual interference` setting controls only [荒尹沐]'s purely visual mental interference and [食物中毒] vision filters, **without affecting** [暗影观察者] dark-border obstruction.
  - **Full**: keeps all whispers, visual anomalies during Mangmire fights (fleeting mask shadows, dark fog, fake status prompts, etc.), and full Food Poisoning filters.
  - **Reduced**: during Mangmire fights keeps only local chat whispers (removing fleeting mask shadows, dark fog, and fake status prompts) and softens Food Poisoning filters and screen sway.
  - **Off**: disables all of those chat whispers, purely visual anomalies, and Food Poisoning vision filters.
- **Difference from "Mangmire: In Lockstep"**: when [Server Settings: Mangmire: In Lockstep](/en/mechanics/settings#荒尹沐) is enabled, client-side purely cosmetic fleeting mask shadows turn off automatically; the [寄生幻影] ground shadows and light-triggered materialization that take their place are active combat mechanics and **remain active even if local "Visual interference" is set to "Reduced" or "Off"**.
- **Mangmire derivative visibility & "Mind Blockade"**: Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影] all **fade smoothly in and out** with your current Sanity/Enlightenment state; if server setting "Mangmire: Mind Blockade" is also enabled, they no longer force-reveal when aggroed onto you, and lucid players (not insane, not wearing a Nightmare Amulet, not in high Enlightenment, and not wearing a fully jeweled Enlightened Crown) cannot click-attack, F-target, or Ctrl+F force-attack them. See [Mangmire: Optional Enhancement Settings](/en/mechanics/shadowmem#shadow-settings).
- **Mangmire mental interference & whisper details**: see [Mangmire: Whispers & World Impact](/en/mechanics/shadowmem#其他机制) for trigger conditions and effects.
