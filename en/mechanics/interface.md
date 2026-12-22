---
pageClass: ink-archive archive-settings
title: Interface, Keys & Guide
description: "Local in-game settings (3 tabs, 15 options), 6 skill keybindings with the bottom key-hint bar, Second Person guidance (16 prompts & 6 clues), ink status bar and info overlay layout, and save protection."
outline: [2, 3]
prev:
  text: Symbiotic Brightshade & Understudy's Masque
  link: /en/mechanics/symbionts
next:
  text: Server Settings
  link: /en/mechanics/settings
---

<script setup>
import SecondPersonCue from '../../.vitepress/theme/components/SecondPersonCue.vue'
import SecondPersonTable from '../../.vitepress/theme/components/SecondPersonTable.vue'
</script>

# Interface, Keys & Guide {#interface}

<SectionRail :items="[
  { id: 'in-game-settings', label: 'Personal Settings' },
  { id: 'key-bindings', label: 'Keys & Hint Bar' },
  { id: 'second-person', label: 'Second Person' },
  { id: 'buff-panel-ui', label: 'Ink Status Bar' },
  { id: 'info-overlay', label: 'Info Overlay' },
  { id: 'save-safety', label: 'Save Protection' },
  { id: 'audio-visual', label: 'Visuals & Audio' }
]" />

This page covers all **per-device personal** interface, audio, visual, keybinding, and guidance features saved independently by each player. For host-controlled world numbers and boss difficulty options, see [Server Settings](/en/mechanics/settings).

## Personal In-Game Settings {#in-game-settings}

<span id="界面显示与音效" class="dst-anchor"></span>

<div class="section-lead">

After entering a world, open **`ESC → Options → Mangem Mod Settings`**. All **15** options save locally on your own device and are never overwritten by the host's server settings (tabs with more than **8** rows automatically compact row height so all rows fit cleanly); updating from an older version automatically carries over your previous display, audio, and jump settings.

</div>

<MediaCard position="center"
  src="/mechanics/esc-settings-panel.webp"
  caption="In-game ESC → Options → Mangem Mod Settings (Interface / Sound & Visuals / Controls tabs)"
  width="680px" :intrinsic-width="960" :intrinsic-height="540" loading="lazy" />

<span id="界面分页-7-项" class="dst-anchor"></span><span id="界面分页-8-项" class="dst-anchor"></span>

### Interface Tab {#界面分页-9-项}

<ComparisonTable label-id="界面分页-9-项">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **Wheel tooltips** | Simple (title only) / Detailed (description panel) | Simple (title only) | Adjusts hover tooltip detail across all four command wheels ([友善的芒伊月] standard/Guidance Beacon and [友善的荒尹沐] standard/Soul Chessmaster); tooltips flip inward near screen edges so they never clip off-screen. |
| **Skill key hints** | Off / On | On | Shows or hides the skill key-hint bar at the bottom of the screen above the top-left of the inventory bar; stays visible as a ghost. |
| **Second-person guidance** | Off / On | On | Toggles Second Person on-screen guidance text, target highlights, and screen-edge markers; unseen prompts are never marked as read while off (shelter shimmer and inspect clues are unaffected); see [Second Person Guidance](#second-person) below. |
| **Soul floating text** | Off / On | On | Displays floating numbers above the character whenever [灵魂值] rises or falls. |
| **Buff panel** | Off / On | On | Shows or hides the mod's custom ink status bar. |
| **Buff timer format** | Smart (min/sec) / Seconds (120s) / Detailed (2m 5s) | Smart (min/sec) | Smart mode rounds up to minutes when remaining time is over **60 seconds**, and shows seconds at **60 seconds** or below (including exact `60s`); Detailed mode shows both minutes and seconds at `≥ 60s`. |
| **Buff panel position** | Default / Custom (locked) / Custom (unlocked) | Default | Chooses where the ink status bar sits and whether it is locked; see [Ink Status Bar Layout & Avoidance](#buff-panel-ui) below. Custom positions save locally. |
| **Info overlay position** | Default (above chat) / Custom (locked) / Custom (unlocked) | Default (above chat) | Chooses where the `/mem` seal progress and friendly companion inspect overlay sits and whether it is locked; see [Info Overlay](#info-overlay) below. Custom positions save locally. |
| **Companion Bond Info** | Health only (default) / Detailed (health + status) / Off | Health only (default) | Chooses what live Health percentage and top status indicators appear on [光辉意志] and [先驱意志] tiles in your inventory or containers; applies immediately on change (see tier breakdown below). |

</ComparisonTable>

<span id="bond-tile-info" class="dst-anchor"></span>

**Companion Bond Info Three-Tier Display** (applies only to linked [光辉意志] and [先驱意志] tiles, saved locally and updated live):

<div class="archive-stack-table">

| Tier | Bottom Tile Display | Top Tactical Status Indicator |
| :--- | :--- | :--- |
| **Health only (default)** | Centered live Health percentage of the linked follower: **≥ 60%** green, **30%–59%** yellow, **< 30%** red (hidden when unlinked or dead) | Hidden |
| **Detailed (health + status)** | Same live Health percentage as Health only | Shows the active form's tactical indicator at the top of the tile (see form breakdown below) |
| **Off** | Hidden | Hidden |

</div>

<div class="archive-rules">

- **Standard [先驱意志]** Top badge shows surviving **shadow count** in purple (when `> 0`).
- **[魂魄棋手] [先驱意志]** Top badge shows active on-field **wisp count** in cyan-green (when `> 0`).
- **Standard [光辉意志]** Top shows side-by-side **head (left) / body (right) mini armor bars**: blue / yellow / red across **≥ 60% / 30%–59% / < 30%**, pale-gold full bar for indestructible temporary armor, and red-framed dark slot for **0%** broken-but-retained armor (hidden when unarmored).
- **[引导信标] [光辉意志]** Top shows the **countdown to the beacon's next passive Health/Soul recovery for its owner** (such as `2m` above **60 seconds** or `45s` within); shows gold `!` when ready and waiting for the owner to step inside the beacon's signal ring, or grey-blue while paused during [蒙召].

</div>

<SecondPersonCue scene="settings" />

### Sound & Visuals Tab {#声音与画面分页-4-项}

<ComparisonTable label-id="声音与画面分页-4-项">

| Setting | Choices | Default | How It Works |
| :--- | :--- | :--- | :--- |
| **[电锯轰鸣] sound** | Off / On | On | Toggles the chainsaw roar during [电锯轰鸣] on your device without affecting other players on the server. |
| **[兽化状态] attack sound** | Off / On | Off | Toggles the claw-tearing hit sound for basic attacks in [兽化] on your device. |
| **Boss battle music** | Off / On | On | Toggles the custom combat tracks for [芒伊月] and [荒尹沐]; turning it off restores vanilla combat music. |
| **Visual interference** | Full / Reduced / Off | Full | Adjusts both [荒尹沐]'s mental interference visuals and [食物中毒] filter intensity across three tiers (`Full` / `Reduced` / `Off`, without affecting [暗影观察者] or active-combat [寄生幻影]); see [Visual Interference & Audio-Visual Notes](#audio-visual) below. |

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

Customize all **6 skill keybinds** on the Controls tab of local mod settings, supporting keyboard keys plus **middle mouse and mouse side buttons 4 / 5**. Each row has a **`×` clear button**, **Reset** restores the active tab's options and bindings to defaults, and **Apply** saves changes; skill keys are paused while the panel is open.

</div>

<ComparisonTable label-id="key-bindings">

| Skill | In-Game Label | Default Key | Function |
| :--- | :--- | :---: | :--- |
| **Beast Form** | `Beast Form` | <kbd>V</kbd> | Toggle between human form and [兽化]. |
| **Soul Detachment / Rejoin** | `Soul Detachment / Rejoin` | <kbd>C</kbd> | Voluntarily leave your body as a ghost (opens a 5-second double-press confirmation window), or end ordinary [分头行动] and [身体力行] to rejoin. |
| **Death Return / Hunting Stance** | `Death Return / Hunting Stance` | <kbd>X</kbd> | Cast [死亡回归] as a ghost (pressing in human form or [怨灵状态] checks remaining cooldown); toggle [捕猎姿态] in [兽化] (labeled "Hunting Stance" in keybind settings and "Prowl" on the bottom key-hint bar). |
| **Jump!** | `Jump!` | <kbd>R</kbd> | [兽化]-exclusive [跳跃], following your Jump Habit setting above. |
| **Jump! (towards cursor)** | `Jump! (towards cursor)` | `Unbound` | Separate second jump key that ignores Jump Habit and always jumps toward the cursor. |
| **Soulfire Orbit** | `Soulfire Orbit` | <kbd>G</kbd> | Activate or manually dismiss orbiting Ghost Fires from [四象离魂]. |

</ComparisonTable>

<div class="archive-rules">

- **Bar placement & ghost visibility** Sits at the bottom of the screen above the top-left of the inventory bar, controlled by the local Skill key hints toggle (on by default), and **remains visible as a ghost**.
- **Automatic form switching** Displays your live bound keys (including middle mouse and side buttons) and switches available prompts across human form, [兽化], [分头行动], [四象离魂], and ghost form (ghost form shows the revival key; detachment confirmation highlights come from Second Person guidance).

</div>

## Second Person Guidance {#second-person}

<div class="section-lead">

Mangem's progressive guidance includes **16 on-screen prompts** and **6 inspect/shimmer clues** when you first encounter key mechanics. Turning off local "Second-person guidance" hides only on-screen prompts, target highlights, and edge markers (leaving unseen prompts unread), while the ghost shelter shimmer and item inspect lines below stay active.

</div>

<div class="archive-rules">

- **Fixed-position display** Appears by context above the bottom-left key bar, top-center, or in the fixed right-side spot (e.g., the Planar Parasitism warning stays fixed on the right rather than following the corpse).
- **Three highlight cues**
  - **Key & slot highlights**: highlights the matching skill key or key inventory/equipment slot.
  - **In-view target shimmer**: adds a warm shimmer onto targets in view within **40 units**.
  - **Off-screen edge markers**: shows directional markers at the screen edge for off-screen targets within **40 units** (kept for up to **20 seconds** after text fades, turning into a brief shimmer once in view).
- **Logged to local chat** Important prompts are also echoed to your local chat log under `Second Person`, letting you press Enter anytime to review them.

</div>

### On-Screen Guidance Nodes {#second-person-nodes}

<SecondPersonTable />

### Inspect & Shimmer Clues {#second-person-clues}

These **6 clues** run independently of the local "Second-person guidance" toggle. Except for the corpse-dismantling clue (which switches lines after your first dismantling), the item inspect lines (while alive) and ghost shelter shimmer stop appearing after your first matching action:

<div class="archive-stack-table">

| Clue | Behavior Before Trigger | When It Stops Appearing |
| :--- | :--- | :--- |
| **Food Stash Hint** | Outside ordinary [分头行动], inspecting ordinary food (excluding plantable/deployable items like seeds or butterflies) has a **25% chance** to append a stashing hint | After stashing food in a [坑洞] for the first time |
| **Corpse Dismantle Clue** | Inspecting [芒芒的尸体] appends a dismantling hint if you have never dismantled one; switches to a reflection line after your first dismantling | Permanently switches to the follow-up line after your first dismantling |
| **Dreadsaw " - Ascended" Upgrade** | Inspecting [被囚禁的虚影] appends a hint for the Dreadsaw " - Ascended" upgrade | After feeding it to [电锯惊魂] for the " - Ascended" upgrade |
| **Dreadsaw Heartstopper Modification** | Inspecting `Shadow Atrium` appends a hint for the Heartstopper modification | After feeding Shadow Atrium to [电锯惊魂] for the first time |
| **Hostless Herald "Roar-Driven " Upgrade** | Inspecting [无主的先驱] appends a hint that it can upgrade the chainsaw | After feeding it (or legacy [被侵蚀的虚影]) to [电锯惊魂] (crafting [替身面具] does not clear this hint) |
| **Murder House Shimmer** | As a ghost before unlocking the Murder House, approaching intact Tents, Lean-tos, or vanilla creature dwellings within **40 units** (**16** shelter types) adds a warm breathing shimmer indicating "hauntable" | After haunting an ordinary Tent into [狐狸的凶宅] for the first time |

</div>

## Ink Status Bar Layout & Avoidance {#buff-panel-ui}

The four-color vertical bar categories, entry descriptions, and all 27 status values are maintained in [Status Effects: Reading the Ink Status Bar](/en/mechanics/statuses#status-bar-guide). This section explains on-screen placement and automatic avoidance behavior:

<div class="archive-rules">

- **Sorting & row cap** timed statuses always sort above ongoing (`∞`) statuses; up to **8 rows** show at once, displaying the first **7 entries** and folding overflow into `··· +N` on row **8**.
- **Stance sync & `∞` display** the four left-bar colors represent Debuff (red), Cooldown & Lockdown (blue), Stance & Ongoing (purple), and Buff (gold); [引导信标]'s [启迪强化] and [天启强化] sync to the purple stance category, while ongoing statuses and [魂魄刻印] paused during [魂魄棋手]'s "Long Think" display `∞` below timed entries (see [Status Effects: Reading the Ink Status Bar](/en/mechanics/statuses#status-bar-guide) for full details).
- **Three position modes**
  - **Default** fixed in the **upper-left-center of the screen beside the left pinned crafting bar** (switching back to Default keeps your saved custom position); temporarily hides automatically when the left crafting menu expands over the panel area or when opening the inventory on a controller.
  - **Custom (locked)** stays fixed at your dragged and saved position with full mouse click-through so it never blocks gameplay clicks; hides automatically when no statuses are active (if placed inside the left crafting menu's overlap area, it still hides when the crafting menu expands or when a controller opens the inventory).
  - **Custom (unlocked)** Drag directly on screen to reposition (shows an empty alignment frame even with no active statuses and stays visible over the crafting menu); **click the lock icon on the right of the header to lock and save immediately** (top-right when growing downward, or bottom-right when growing upward in the lower **42%** of the screen) without reopening settings.
- **Upward expansion near the bottom edge** when the panel sits within the bottom **42%** of the screen, entries automatically list from bottom to top so newly added statuses never spill past the lower edge.

</div>

## Info Overlay {#info-overlay}

<div class="section-lead">

The Info Overlay is a private, local-language HUD card shared by **`/mem` seal progress queries** and **friendly companion inspect reports**, keeping multi-line readouts out of overhead speech lines and chat spam.

</div>

<div class="archive-rules">

- **Two report types & hold durations** hold duration varies automatically by report shown:
  - **Seal progress (`/mem`)**: pops up locally on your client (no public chat or overhead speech; `/mem_skill` works identically) and **updates live** as progress changes while open; `/mem` (learned seals awaiting awakening) or single-skill queries hold for **6.5 seconds**, while the full **7**-skill `/mem all` list holds for **8.0 seconds**. Single queries accept full Chinese/English names plus English and pinyin initialisms; see [Skill Tree: Sealed Awakening](/en/mechanics/skilltree#def-技能局内觉醒) for all commands.
  - **Friendly companion inspect reports**: appears for **8.5 seconds** (cool-blue accent for Mangelune, crimson for Mangmire) when the owner left-clicks [友善的芒伊月], [友善的荒尹沐] (including her detached [身体(友善的荒尹沐)]), or their bound tokens—showing Health, gear inheritance/cooldowns/stances, and growth while keeping normal overhead speech.
- **Live seal progress in the skill tree panel** when [技能局内觉醒] is enabled and you open your own in-game skill tree (excluding main-menu preview and viewing others), selecting any sealed `lock` node or unawakened skill appends a live progress line at the bottom of the description panel.
- **Three position modes & automatic avoidance** controlled by local setting "Info overlay position":
  - **Default (above chat)** anchored above the bottom-left chat box and grows upward (switching back to Default keeps your saved custom coordinates); shifts **right** automatically while the left crafting menu is open and shifts **up** while a controller inventory is open.
  - **Custom (locked)** stays at your dragged and saved screen coordinates (saved locally) with full mouse click-through; hides automatically when no report is active.
  - **Custom (unlocked)** displays an empty preview frame for alignment even when no report is open so you can drag it directly on screen; click the small lock icon on the right of the drag bar to lock and save its coordinates immediately without reopening settings.
- **Available to other characters holding tokens** other characters holding and owning a bound [光辉意志] or [先驱意志] token likewise see the **8.5-second** companion inspection report when left-clicking the follower or token.

</div>

## Save Protection {#save-safety}

<div class="archive-rules">

- **One-click legacy save backup** launching an older save for the first time from the **client world creation/host screen** pops up a confirmation dialog to create a full `[Mangem pre-update backup]` copy in one click; dedicated servers lack this screen and log a reminder to stop the server and back up the Cluster folder manually.
- **Voluntary detachment prevents world reset** as long as Forest or Caves has a Mangem voluntarily in [灵魂出窍], the detached ghost counts as an active living player and **will not trigger** the vanilla "everyone dead world reset" countdown (and immediately cancels and clears it if already started; if everyone truly dies later, the countdown starts fresh).
- **Per-save anti-rollback tracking** when [Server Settings: Anti-Rollback Penalty](/en/mechanics/settings#def-反回档惩罚) is enabled, death records are saved separately for each world save so they never carry over into new saves, and voluntary [灵魂出窍] is never recorded as a death.

</div>

## Visual Interference & Audio-Visual Notes {#audio-visual}

- **Three-tier "Visual interference" effects**: the local `Visual interference` setting controls only [荒尹沐]'s purely visual mental interference and [食物中毒] vision filters, **without affecting** [暗影观察者] dark-border obstruction.
  - **Full**: keeps all whispers, visual anomalies during Mangmire fights (fleeting mask shadows, dark fog, fake status prompts, etc.), and full Food Poisoning filters.
  - **Reduced**: during Mangmire fights keeps only local chat whispers (removing fleeting mask shadows, dark fog, and fake status prompts) and softens Food Poisoning filters and screen sway.
  - **Off**: disables all of those chat whispers, purely visual anomalies, and Food Poisoning vision filters.
- **Difference from "Mangmire: In Lockstep"**: when [Server Settings: Mangmire: In Lockstep](/en/mechanics/settings#荒尹沐) is enabled, client-side purely cosmetic fleeting mask shadows turn off automatically; the [寄生幻影] ground shadows and light-triggered materialization that take their place are active combat mechanics and **remain active even if local "Visual interference" is set to "Reduced" or "Off"**.
- **Mangmire derivative visibility & "Mind Blockade"**: Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影] all **fade smoothly in and out** with your current Sanity/Enlightenment state; if the host enables "Mangmire: Mind Blockade", lucid players will also be unable to see or attack them — see [Mangmire: Mind Blockade](/en/mechanics/shadowmem#shadow-cognitive-blockade) for counters.
- **Mangmire mental interference & whisper details**: see [Mangmire: Whispers & World Impact](/en/mechanics/shadowmem#其他机制) for trigger conditions and effects.
