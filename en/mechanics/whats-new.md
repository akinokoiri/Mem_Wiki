---
pageClass: ink-archive
title: What's New
description: "Quick reference for returning players of Mangem Reborn: Gospel & Masque — jump links to new systems, terminology renames, removed or moved mechanics, and legacy save backup tips."
outline: [2, 3]
prev:
  text: Quick Start
  link: /en/mechanics/quick-start
next:
  text: Character Mechanics
  link: /en/mechanics/core
---

# What's New {#whats-new}

<SectionRail :items="[
  { id: 'save-backup', label: 'Save Backup' },
  { id: 'highlights', label: 'Key Changes' },
  { id: 'renames', label: 'Rename Reference' },
  { id: 'removed-or-moved', label: 'Removed & Moved' }
]" />

This page is written for returning players familiar with earlier versions of Mangem. Each entry summarizes a change in one sentence with a direct anchor to the full section (retaining only identifying counts without repeating detailed parameters or formulas).

::: tip Legacy Save Upgrade Notice {#save-backup}
When the **client host screen** detects an older save launching for the first time, the game automatically displays a backup confirmation dialog in your current UI language to create a full `[Mangem pre-update backup]` copy slot in one click (dedicated servers instead log a reminder for the host to stop the server and back up manually); legacy collars also migrate automatically into the new dedicated Collar slot on load, while displaced inventory contents are restored separately. See [Interface, Keys & Guide: Save Protection](/en/mechanics/interface#save-safety).
:::

## Key Changes {#highlights}

### Character, Core Equipment & Statuses {#角色、核心装备与状态}

- **Dedicated Collar slot & 14-slot inventory**: [封印项圈] now occupies its own dedicated slot, coexisting with hats and helmets with all defense and durability removed; former Lv.II and ordinary Lv.III merged into Lv.II, and former Lv.IV Lunar/Shadow branches are now [封印项圈-凝神] and [恐惧具象·封印项圈]. See [Equipment: Seal Collar](/en/mechanics/equipment#collar-slot).
- **8 Dreadsaw forms**: Feed non-cooling Imprisoned Gestalt (` - Ascended`), Shadow Atrium (`Heartstopper`), and Hostless Herald (`Roar-Driven `) in any combination to unlock 8 stat forms. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).
- **Dual Beast combat modes & Wraith Halo**: Added Classic/Modern Beast combat mode toggle, player-only [怨灵光轮] behind Mangem in Wraith Mode with two-tier Soul/Sanity near-death compensation, and reworked jump rules plus true equipment handoff during Head Out. See [Character Mechanics: Three Forms](/en/mechanics/core#three-forms).
- **Five dishes with 20 seasoned variants & Cold Tossed Brains rework**: All five exclusive dishes support Warly's 4 seasonings (20 seasoned variants total) and preserve inside graves; [凉拌脑花] now applies the new [理智反转] status; [芒式修补] has been renamed and now permits recharge-flow repair on cooling [被囚禁的虚影]. See [Items & Food](/en/mechanics/items#_4-食物与料理).
- **Corpse, King's Staff & Queen's Torch**: Added fully corrupted `King's Staff` forced Shadow Parasitism and `Queen's Torch` area blocking, plus adjusted salting freshness restoration after embalming. See [Items & Food: Mangem's Corpse](/en/mechanics/items#def-芒芒的尸体).
- **Status bar & status effect updates**: Added an ink-style status bar; [闪萤] can apply a delayed [魂魄刻印] to attackers on dodge and gains hit/dodge interactions; [本源协调] now toggles permanent Synergy by right-clicking Dreadstone or Pure Brilliance without consuming them; [彼世的光芒] has an independent cooldown; and wearing a fully jeweled `Enlightened Crown` cleanses and blocks [月光灼烧] but does not block [位面实体降格] or [月夷焦土]. See [Status Effects](/en/mechanics/statuses#status-bar-guide) and [Skill Tree](/en/mechanics/skilltree).

### Boss Fight Overhauls {#boss-战重做}

- **Planar Parasitism adjustments**: Removed the old shadow-parasitism bias and old disguised gestalt mechanics; Moonstorms grant lunar energy bonuses, and Forest and Caves shards track [位面封锁] cooldowns independently (starting when a corpse actually transforms into a boss) and strictly block new parasitism. See [Parasitism & Enemies](/en/mechanics/enemies#def-位面寄生).
- **Mangelune changed to pure lunar faction**: Removed P2 shadow red-eye mode and added buffs when Lunar Rifts are active (including the reworked [W.A.R.B.I.S.盔甲-过载], plus [月光龙鳞甲-碎晶] when Uncompromising Mode is enabled), a rage cycle, all-range counterattacks, [修复型虚影], and the near-death countdown execution; [月夷焦土] now leaves only Lunar Energy Tiles and is decoupled from the new "Mangelune: Undeclared War" option, while Orbital Laser and Lunar Laser base damages can be configured independently. See [Mangelune](/en/mechanics/yue#def-芒伊月).
- **Mangmire ritual & Phase Two overhaul**: Added a pure-shadow awakening ritual, buffs when Shadow Rifts are active, P1 blinking after four qualifying direct hits, a Phase Two overhaul where the detached head steadily charges shots on a fixed interval before releasing them in a barrage and swaps with available body/shadows after four qualifying direct hits, Queen's Torch burning of [编织梦魇], Mind Blockade, and dynamic boss music; optional multiplayer pressure settings rework "In Lockstep" (introducing [寄生幻影]) and add "Soul Persist" (both off by default across all four presets); Cave drop is now [无主的先驱]. See [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

### Followers {#随从与盟友新体系}

- **Shared grave slots & commands for both boss followers**: [友善的芒伊月] and [友善的荒尹沐] share follower slots (equal to total living [芒芒的坟墓] in the current world shard—Forest and Caves tracked independently; Ascended/hidden units still occupy slots), with shared ownership and command rules including target-lock buffer, Combat (Standby) / Combat (Alert) toggling, and token-drop stationing (Standby guard behavior differs per follower). See [Followers Overview](/en/mechanics/followers#follower-lifecycle).
- **Friendly Mangelune · Guidance Beacon**: After learning and activating [死体精通], equipping `Enlightened Crown` switches to an 8-slot wheel (5 charged tactics + 3 general orders), and under hostile flare empowerment "Godsend - Revelation" can also airdrop exclusive armors (open the pod to receive one of the two exclusive armors and hand it to her to wear); gains three-tier permanent growth by unique equipment types crafted, gradually improving cooldowns, Soul cost, and output. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).
- **Friendly Mangmire · Soul Chessmaster**: After learning and activating [死体精通], equipping `Sage's Masque` switches to 10 Soul Chessmaster commands (automatically spending Health to prepare **Sage Wisps**—faster at low Health—with chain detonation); scales select order cooldowns and output with the revenant kill compendium, unlocking partial planar damage conversion once thresholds are met. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#sage-mode).
- **Symbiotic Brightshade & Blight**: Use a non-cooling [被囚禁的虚影] on an eligible land plant to grow a stationary [共生亮茄] guardian providing farm care and spore infection that weakens wild Brightshades into [致郁亮茄]; uses no grave slots. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#共生亮茄).
- **Hostless Herald & Understudy's Masque**: Transform 18 vanilla masks with [无主的先驱] into [替身面具] and place it on 17 whitelisted creature types to turn them into Understudy creatures (configurable per-player living cap on the same shard; uses no grave slots). See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具).

### Interface, Guidance & Settings Split {#界面、引导与配置分流}

- **In-game local settings & skill keybinds**: Added `ESC → Options → Mangem Mod Settings` (3 tabs, 13 local settings + 6 skill keybinds supporting mouse side buttons) and a persistent dynamic key-hint bar at the bottom of the screen above the top-left of the inventory bar. See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Second Person guidance**: Added 16 on-screen prompts and 6 exploration prompts (including shelter shimmer guidance before you have converted a Tent), with key prompts logged to chat for easy review. See [Interface, Keys & Guide: Second Person](/en/mechanics/interface#second-person).
- **Server configuration reorganization**: World settings are organized into 10 collapsible groups, 68 options (67 active + 1 guidance placeholder), and 46 dual-mode inputs (40 numeric + 6 custom names); fixed web-panel difficulty preset inheritance and added "Mangelune: Undeclared War", "Lunar Laser: Base DPS", "Mangmire: Soul Persist", "Friendly Mangmire: CD", "Tactics: Growth Rate", and "Understudy: Max Hosts". See [Server Settings](/en/mechanics/settings).

## Renames & Terminology Reference {#renames}

The entire mod now follows a unified naming convention (shadow prefix + base name + lunar suffix; in English, a trailing space for shadow prefixes and ` - ` for lunar suffixes); legacy links and hover entries keep aliases that redirect automatically, while articles now use the updated official names:

<div class="archive-stack-table">

| Former Name | Current Official Name | Notes & Link |
| :--- | :--- | :--- |
| Mangem (former mod title) | **Mangem Reborn: Gospel & Masque** | English title and short title `Mangem Reborn` are unchanged (Chinese title hyphenated from middle dot to `-`) |
| Mangem - Phantom Apparition / Seal - Phantom Apparition / Corpse - Phantom Apparition | **Phantom Apparition Mangem / Phantom Apparition Seal / Phantom Apparition Corpse** | Unified shadow-prefix naming |
| Shining Mark | **[闪萤]** | Updated mechanics; see [Status Effects: Glimmerflies](/en/mechanics/statuses#def-闪萤) |
| Seal Collar Lv.IV (Lunar / Shadow), Seal Collar Lv.III - Lunar / Lv.III - Shadow | **[封印项圈-凝神] / [恐惧具象·封印项圈]** | Former Lv.II and Lv.III merged into Lv.II; see [Seal Collar](/en/mechanics/equipment#def-封印项圈) |
| Mangem Technique: Repair | **[芒式修补]** | Simplified naming; see [Mangem Repair](/en/mechanics/items#def-芒式修补) |
| Roaring ... / Pioneer's ... (Dreadsaw affixes) | **`Roar-Driven ` / ` - Ascended`** | Unified shadow prefix and lunar suffix (8 forms total); see [Dreadsaw](/en/mechanics/equipment#dreadsaw) |
| Enlightened Inimical Gestalt / Standard & Reinforcement Inimical Gestalt: Flare | **[常规型敌意虚影-耀斑] / [增援型敌意虚影-耀斑]** | Distinguishes hostile boss spawns from Beacon reinforcements; see [Mangelune summons](/en/mechanics/yue#def-常规型敌意虚影-耀斑) |
| W.A.R.B.I.S. Armor: Enlightened / Overcharge, Moonglass Mail: Enlightened / Shatter | **[W.A.R.B.I.S.盔甲-过载] / [月光龙鳞甲-碎晶]** | Unified lunar hyphen suffix for Mangelune's upgraded armor; see [Enlightened Upgrades](/en/mechanics/yue#def-启迪强化) |
| W.A.R.B.I.S. Armor: Acceleration / Brightshade Armor: Invasion | **[W.A.R.B.I.S.盔甲-加速] / [亮茄盔甲-侵袭]** | Unified lunar hyphen suffix for Guidance Beacon armors; see [Guidance Beacon](/en/mechanics/yue-pet#def-引导信标) |
| Enlightened %s / %s of Revelation, : Notional / : Enlightened (Beacon buffs & temp gear) | **`%s - Enlightened` / `%s - Revelation`, ` - Notional` / ` - Enlightened`** | Unified lunar hyphen suffix |
| Combat · Standby / Combat · Alert | **Combat (Standby) / Combat (Alert)** | Unified follower command-wheel combat button labels |
| Mangelune Melee Mode (missing colon in ZH) | **[芒伊月：近战模式]** | Standardized colon formatting (`Mangelune: Melee Mode`); see [Status Effects](/en/mechanics/statuses#def-芒伊月：近战模式) |
| Shadow Subjects (old Cold Tossed Brains buff) | **[理智反转]** | Reworked into Sanity Inversion; see [Status Effects: Sanity Inversion](/en/mechanics/statuses#def-理智反转) |
| Corrupted Gestalt (Cave Mangmire drop) | **[无主的先驱]** | Cave Mangmire now always drops Hostless Herald; legacy [被侵蚀的虚影] in old saves remain compatible |
| MangECHOES Settings (old English panel name) | **Mangem Mod Settings** | Unified English naming across in-game and server menus; English proper nouns also unified: `Mangem's Arm` → `Mangem's Hand`, `Enlightening Snare` → `Enlightened Trap`, `Gestalt Field` → `Gestalt Erosion Zone`, `Guiding Beacon` → `Guidance Beacon`, `Understudy Mask` → `Understudy's Masque` |

</div>

## Removed & Moved Legacy Mechanics {#removed-or-moved}

<div class="archive-rules">

- **7 personal preferences moved out of server config** Jump habit, Safe Jump, Soul floating text, Buff panel, Buff timer format, Dreadsaw Revved Up sound, and Beast Form attack sound were removed from server settings and moved to local `ESC → Options → Mangem Mod Settings` (saved per device, auto-migrated on first upgrade). See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Legacy revival side-statuses removed** [复生虚弱], [澎湃心核], and [永恒心核] and their triggers have been removed; current revival penalties center on [灵魂震荡] and [灵魂裂痕]. See [Character Mechanics: Death & Revival Penalties](/en/mechanics/core#def-死亡复活惩罚).
- **Origin Coordination no longer eats crystals** No longer triggered by eating items; living players now right-click `Dreadstone` or `Pure Brilliance` without consuming them to toggle permanent Synergy. See [Items & Food: Crystal Interactions](/en/mechanics/items#_2-物品) and [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine).
- **Mangelune P2 shadow red-eye & old regen removed** The boss is now pure lunar faction with no shadow red-eye mode; the recovery setting scales healing per [修复型虚影] (indirectly affecting how long the transition takes to reach its healing threshold), while the near-death countdown duration is fixed. See [Mangelune](/en/mechanics/yue#moon-transition).
- **Woven Nightmare active-kill penalty removed** Killing [编织梦魇] no longer spawns extra shadow creatures; a burning `Queen's Torch` nearby burns them directly. See [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#编织梦魇).
- **Page structure split** Collar, Dreadsaw, and Head Out moved from Items & Food to [Equipment](/en/mechanics/equipment); Friendly Followers split into [Followers Overview](/en/mechanics/followers), [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet), [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet), and [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts); Mod Settings split into [Interface, Keys & Guide](/en/mechanics/interface) and [Server Settings](/en/mechanics/settings). Old bookmark anchors forward automatically.

</div>
