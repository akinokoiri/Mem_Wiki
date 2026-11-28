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
When launching an older save for the first time, the game automatically shows a bilingual backup prompt that creates a full `[Mangem Pre-Update Backup]` copy slot in one click; old inventories and legacy collars also migrate automatically into the new dedicated Collar slot on load. See [Interface, Keys & Guide: Save & World Safety](/en/mechanics/interface#save-safety).
:::

## Key Changes {#highlights}

### Character, Core Equipment & Statuses {#角色、核心装备与状态}

- **Dedicated Collar slot & 14-slot inventory**: [封印项圈] now occupies its own dedicated slot, coexisting with hats and helmets with all defense and durability removed; former Lv.II and ordinary Lv.III merged into Lv.II, and former Lv.IV Lunar/Shadow branches are now Seal Collar Lv.III - Lunar / Shadow. See [Equipment: Seal Collar](/en/mechanics/equipment#collar-slot).
- **8 Dreadsaw forms**: Feed non-cooling Imprisoned Gestalt, Shadow Atrium, and Hostless Herald in any combination to unlock 8 stat forms. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).
- **Dual Beast combat modes & Wraith Halo**: Added Classic/Modern Beast combat mode toggle, player-only [怨灵光轮] behind Mangem in Wraith Mode, and reworked jump rules plus true equipment handoff during Head Out. See [Character Mechanics: Three Forms](/en/mechanics/core#three-forms).
- **Five dishes with 20 seasonings & Cold Tossed Brains rework**: All five exclusive dishes support all 20 Warly seasonings and preserve inside graves; [凉拌脑花] now applies the new [理智反转] status. See [Items & Food](/en/mechanics/items#_4-食物与料理).
- **Corpse, King's Staff & Queen's Torch**: Added fully corrupted `King's Staff` forced Shadow Parasitism and `Queen's Torch` area blocking, plus adjusted salting freshness restoration after embalming. See [Items & Food: Mangem's Corpse](/en/mechanics/items#def-芒芒的尸体).
- **Status bar & status effect updates**: Added an ink-style status bar; [闪萤] can apply a delayed [魂魄刻印] to attackers on dodge and gains hit/dodge interactions; [本源协调] now toggles permanent Synergy by right-clicking Dreadstone or Pure Brilliance without consuming them; [彼世的光芒] has an independent cooldown; and a fully jeweled `Enlightened Crown` cleanses and blocks [月光灼烧] but does not block [位面实体降格] or [月夷焦土]. See [Status Effects](/en/mechanics/statuses#status-bar-guide) and [Skill Tree](/en/mechanics/skilltree).

### Boss Fight Overhauls {#boss-战重做}

- **Planar Parasitism adjustments**: Removed the old shadow-parasitism bias and old disguised gestalt mechanics; Moonstorms grant lunar energy bonuses, and world cooldown strictly blocks new parasitism. See [Parasitism & Enemies](/en/mechanics/enemies#def-位面寄生).
- **Mangelune changed to pure lunar faction**: Removed P2 shadow red-eye mode and added buffs when Lunar Rifts are active, a rage cycle, all-range counterattacks, [修复型虚影], and the near-death countdown execution, while unifying Orbital Laser damage settings. See [Mangelune](/en/mechanics/yue#def-芒伊月).
- **Mangmire ritual & Phase Two overhaul**: Added a pure-shadow awakening ritual, buffs when Shadow Rifts are active, P1 blinking after four hits, Phase Two transition with charged head barrages and group swaps after four hits, Queen's Torch burning of [编织梦魇], cognitive distortion, and dynamic boss music; Cave drop is now [无主的先驱]. See [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

### Followers {#随从与盟友新体系}

- **Shared grave slots & commands for both boss followers**: [友善的芒伊月] and [友善的荒尹沐] share follower slots (equal to total living [芒芒的坟墓] in the world; Ascended/hidden units still occupy slots), with unified owner-guard, target-lock buffer, Standby/Alert toggling, and token-drop stationing rules. See [Followers Overview](/en/mechanics/followers#follower-lifecycle).
- **Friendly Mangelune · Guiding Beacon**: After learning [死体精通], equipping `Enlightened Crown` switches to an 8-slot airdrop command wheel with three-stage permanent growth based on unique crafted equipment, unlocking airdrop orders and two exclusive armors. See [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#def-引导信标).
- **Friendly Mangmire · Soul Chessmaster**: After learning [死体精通], equipping `Sage's Masque` switches to 10 Soul Chessmaster commands scaling with the revenant kill compendium, unlocking planar damage conversion, accelerated low-HP Health-to-Ghost-Fire stockpiling, and chain detonation. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#sage-mode).
- **Symbiotic Brightshade & Blight**: Use a non-cooling [被囚禁的虚影] on a land plant to grow a stationary [共生亮茄] guardian providing farm care and spore infection that weakens wild Brightshades into [致郁亮茄]; uses no grave slots. See [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts#共生亮茄).
- **Hostless Herald & Understudy Mask**: Transform 18 vanilla masks with [无主的先驱] into a 10-durability [替身面具] and place it on 17 whitelisted creatures to turn them into Understudy creatures (up to 10 per player; uses no grave slots). See [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts#替身面具).

### Interface, Guidance & Settings Split {#界面、引导与配置分流}

- **In-game local settings & skill keybinds**: Added `ESC → Options → Mangem Mod Settings` (3 tabs, 13 local settings + 6 keybinds supporting mouse side buttons) and a persistent dynamic key-hint bar above the top-left of the inventory bar. See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Second Person guidance**: Added 16 on-screen prompts and 6 exploration prompts (including un-haunted shelter shimmer guidance), with key prompts logged to chat for easy review. See [Interface, Keys & Guide: Second Person](/en/mechanics/interface#second-person).
- **Server configuration reorganization**: World settings are reorganized into 10 collapsible groups, 62 options, and 42 options supporting both preset choices and manual input; fixed dedicated-server difficulty preset inheritance and added Orbital Laser damage, Head Out drain rate, death Soul Rift, and Beast combat mode options. See [Server Settings](/en/mechanics/settings).

## Renames & Terminology Reference {#renames}

Legacy links and hover aliases still redirect automatically; articles now use the updated official names:

<div class="archive-stack-table">

| Former Name | Current Official Name | Notes & Link |
| :--- | :--- | :--- |
| Mangem (former mod title) | **Mangem Reborn: Gospel & Masque** | Official title for the rework release |
| Shining Mark | **[闪萤]** | Updated mechanics; see [Status Effects: Glimmerflies](/en/mechanics/statuses#def-闪萤) |
| Seal Collar Lv.IV (Lunar / Shadow) | **Seal Collar Lv.III - Lunar / Lv.III - Shadow** | Former Lv.II and Lv.III merged into Lv.II; see [Seal Collar](/en/mechanics/equipment#def-封印项圈) |
| Enlightened Inimical Gestalt | **[常规型敌意虚影·耀斑] / [增援型敌意虚影·耀斑]** | Distinguishes hostile boss spawns from Beacon reinforcements; see [Mangelune summons](/en/mechanics/yue#def-常规型敌意虚影·耀斑) |
| Enlightened W.A.R.B.I.S. Armor / Glassmail - Enlightened | **[W.A.R.B.I.S.盔甲·过载] / [月光龙鳞甲·碎晶]** | Updated suffixes for Mangelune boss-exclusive upgraded armor; see [Enlightened Upgrades](/en/mechanics/yue#def-启迪强化) |
| Shadow Subjects (old Cold Tossed Brains buff) | **[理智反转]** | Reworked into Sanity Inversion; see [Status Effects: Sanity Inversion](/en/mechanics/statuses#def-理智反转) |
| Corrupted Gestalt (Cave Mangmire drop) | **[无主的先驱]** | Cave Mangmire now always drops Hostless Herald; legacy [被侵蚀的虚影] in old saves remain compatible |
| MangECHOES Settings (old English panel name) | **Mangem Mod Settings** | Unified English naming across in-game and server menus |

</div>

## Removed & Moved Legacy Mechanics {#removed-or-moved}

<div class="archive-rules">

- **7 personal preferences moved out of server config** Jump habit, Safe Jump, Soul floating numbers, Buff panel, Buff timer format, Dreadsaw Revved Up audio, and Beast Form attack audio were removed from server settings and moved to local `ESC → Options → Mangem Mod Settings` (saved per device, auto-migrated on first upgrade). See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Legacy revival side-statuses removed** [复生虚弱], [澎湃心核], and [永恒心核] and their triggers have been removed; current revival penalties center on [灵魂震荡] and [灵魂裂痕]. See [Character Mechanics: Death & Revival Penalties](/en/mechanics/core#def-死亡复活惩罚).
- **Origin Coordination no longer eats crystals** No longer triggered by eating items; living players now right-click `Dreadstone` or `Pure Brilliance` without consuming them to toggle permanent Synergy. See [Items & Food: Crystal Interactions](/en/mechanics/items#_2-物品) and [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine).
- **Mangelune P2 shadow red-eye & old regen removed** The boss is now pure lunar faction with no shadow red-eye mode; the recovery setting scales healing per [修复型虚影] while phase duration is fixed. See [Mangelune](/en/mechanics/yue#moon-transition).
- **Woven Nightmare active-kill penalty removed** Killing [编织梦魇] no longer spawns extra shadow creatures; a burning `Queen's Torch` nearby burns them directly. See [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#编织梦魇).
- **Page structure split** Collar, Dreadsaw, and Head Out moved from Items & Food to [Equipment](/en/mechanics/equipment); Friendly Followers split into [Followers Overview](/en/mechanics/followers), [Friendly Mangelune & Beacon](/en/mechanics/yue-pet), [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet), and [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts); Mod Settings split into [Interface, Keys & Guide](/en/mechanics/interface) and [Server Settings](/en/mechanics/settings). Old bookmark anchors forward automatically.

</div>
