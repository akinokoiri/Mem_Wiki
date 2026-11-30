---
pageClass: ink-archive
title: What's New
description: "Quick reference for returning players of Mangem Reborn: Gospel & Masque — index of major new content, terminology renames, removed or moved mechanics, and legacy save backup tips."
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

This page helps returning players familiar with earlier versions of Mangem quickly check what changed. Each entry gives a brief summary with a link to the full mechanics and numbers.

::: tip Legacy Save Upgrade Notice {#save-backup}
When the **client world creation/host screen** launches an older save for the first time, the game automatically shows a backup prompt in your current UI language to create a full `[Mangem pre-update backup]` save copy in one click (dedicated servers instead log a reminder for the host to stop the server and back up manually); upon entering the save, legacy collars move automatically into the new dedicated Collar slot, and any carried items displaced by the updated slot layout are returned safely. See [Interface, Keys & Guide: Save Protection](/en/mechanics/interface#save-safety).
:::

## Key Changes {#highlights}

### Character, Core Equipment & Statuses {#角色、核心装备与状态}

- **Dedicated Collar slot & 14-slot inventory**: [封印项圈] now equips into its own Collar slot alongside hats and helmets, with all defense and durability removed; former Lv.II and ordinary Lv.III merged into Lv.II, and former Lv.IV Lunar/Shadow branches are now [封印项圈-凝神] and [恐惧具象·封印项圈]. See [Equipment: Seal Collar](/en/mechanics/equipment#collar-slot).
- **8 Dreadsaw upgrade combinations**: Feeding a non-cooling [被囚禁的虚影] (` - Ascended`), `Shadow Atrium` (`Heartstopper`), and [无主的先驱] (`Roar-Driven `) to the Dreadsaw in any combination unlocks 8 forms. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).
- **Two Beast combat modes & Wraith Halo**: Added a Classic/Modern Beast combat mode switch; Wraith Mode now shows a player-only [怨灵光轮] above and behind Mangem's head and blocks lethal hits using Soul or Sanity in sequence; jump feel and equipment handoff during [分头行动] have also been reworked. See [Character Mechanics: Three Forms](/en/mechanics/core#three-forms).
- **Seasoned exclusive dishes & Cold Tossed Brains rework**: All five exclusive dishes can be seasoned with Warly's 4 seasonings (20 seasoned dishes total) and stay fresh inside graves; [凉拌脑花] now grants [理智反转]; [芒式修补] has been renamed and can now also repair a cooling [被囚禁的虚影] to restore it directly to ready state. See [Items & Food](/en/mechanics/items#_4-食物与料理).
- **Corpse interactions with King's Staff & Queen's Torch**: A fully corrupted `King's Staff` can directly trigger Shadow Parasitism on an un-salted corpse, while a burning `Queen's Torch` nearby blocks Shadow Parasitism; freshness restored by salting an embalmed corpse has also been adjusted. See [Items & Food: Mangem's Corpse](/en/mechanics/items#def-芒芒的尸体).
- **Ink status bar & status effect updates**: Added an ink-style status bar; [闪萤] applies a delayed [魂魄刻印] to attackers on dodge and adds hit/dodge interactions; [本源协调] now switches ongoing Synergy directly by right-clicking `Dreadstone` or `Pure Brilliance` (without consuming the crystal); [彼世的光芒] has an independent cooldown; and wearing a fully jeweled `Enlightened Crown` cleanses and blocks [月光灼烧], without blocking [位面实体降格] or [月夷焦土]. See [Status Effects](/en/mechanics/statuses#status-bar-guide) and [Skill Tree](/en/mechanics/skilltree).

### Boss Fight Overhauls {#boss-战重做}

- **Planar Parasitism rule adjustments**: Removed the old shadow-parasitism bias and disguised gestalt mechanics, added lunar energy bonuses inside Moonstorms, and separated Forest and Caves [位面封锁] cooldowns (counted from when a corpse actually turns into a boss) to block new parasitism while active. See [Parasitism & Enemies](/en/mechanics/enemies#def-位面寄生).
- **Mangelune changed to pure lunar faction**: Removed Phase Two shadow red-eye mode and added buffs when Lunar Rifts are open (including the reworked [W.A.R.B.I.S.盔甲-过载], plus [月光龙鳞甲-碎晶] when Uncompromising Mode is enabled), rage mechanics, close/ranged counterattacks, transition healing from [修复型虚影], and the near-death countdown execution; [月夷焦土] now only lays Lunar Energy Tiles while laser telegraph trimming is split into the separate "Mangelune: Undeclared War" switch, and Orbital Laser and Lunar Laser base damages can be tuned separately. See [Mangelune](/en/mechanics/yue#def-芒伊月).
- **Mangmire awakening ritual & Phase Two overhaul**: Added a pure-shadow revival ritual, buffs when Shadow Rifts are open, and custom combat music; Phase One blinks away after four direct hits, while the Phase Two floating head charges timed Ghost Fire volleys and swaps places with an active body or shadow after four direct hits; added `Queen's Torch` burning of nearby [编织梦魇]; updated "Mangmire: Mind Blockade", reworked the optional co-op setting "Mangmire: In Lockstep" (adding [寄生幻影]), and added "Mangmire: Soul Persist" (both off by default across all four presets); Cave loot is now [无主的先驱]. See [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

### Followers {#随从与盟友新体系}

- **Shared grave slots & base commands for both boss followers**: [友善的芒伊月] and [友善的荒尹沐] share follower slots capped by active [芒芒的坟墓] count in the current world (Forest and Caves counted separately; followers recalled via Ascension still take a slot), with unified ownership, Combat (Standby) / Combat (Alert) toggling, and token-drop stationing rules. See [Followers Overview](/en/mechanics/followers#follower-lifecycle).
- **Friendly Mangelune · Guidance Beacon**: After activating [死体精通], equipping `Enlightened Crown` on her switches to an 8-slot command wheel (5 charged tactics + 3 general orders), and during hostile flare empowerment "Godsend - Revelation" can call in a supply drop pod containing two exclusive armors for her to wear; unlocks three-tier permanent growth by unique equipment types crafted, lowering cooldowns and Soul costs while boosting damage. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).
- **Friendly Mangmire · Soul Chessmaster**: After activating [死体精通], equipping `Sage's Masque` on her switches to [魂魄棋手] mode with a 10-slot command wheel, passively spending Health to stockpile Ghost Fires (faster at lower Health) with chain mark detonation; scales select command cooldowns and damage with your revenant kill compendium, unlocking partial planar damage conversion once thresholds are met. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#sage-mode).
- **Symbiotic Brightshade & Blight**: Using a non-cooling [被囚禁的虚影] on a land plant grows a stationary [共生亮茄] that tends nearby farmland and spreads spores to infect and weaken wild Brightshades into [致郁亮茄]; uses no grave follower slots. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#共生亮茄).
- **Hostless Herald & Understudy's Masque**: Transform 18 vanilla masks with [无主的先驱] into [替身面具] and place it on 17 whitelisted creature types to turn them into Understudy creatures (configurable cap, using no grave follower slots). See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具).

### Interface, Guidance & Settings Split {#界面、引导与配置分流}

- **In-game personal settings & skill keybinds**: Added `ESC → Options → Mangem Mod Settings` (3 tabs, 13 personal settings + 6 skill keybinds supporting middle and side mouse buttons) and a skill key-hint bar above the top-left of the inventory bar that switches automatically with your current state. See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Second Person in-game guidance**: Added 16 on-screen guidance prompts and 6 exploration clues (including shelter shimmer hints before unlocking Fox's Murder House), with key prompts also logged to chat for easy review. See [Interface, Keys & Guide: Second Person](/en/mechanics/interface#second-person).
- **Server configuration layout & new options**: World mod settings are organized into 10 collapsible groups with 67 active options and 1 in-game settings reminder; 40 numeric options and 6 custom-name options allow free text entry on the client screen and preset dropdown steps on web hosting panels; fixed Difficulty Preset values not applying automatically on web hosting panels, and added "Mangelune: Undeclared War", "Lunar Laser: Base DPS", "Mangmire: Soul Persist", "Friendly Mangmire: CD", "Tactics: Growth Rate", and "Understudy: Max Hosts". See [Server Settings](/en/mechanics/settings).

## Renames & Terminology Reference {#renames}

Shadow and lunar affixes across the mod now follow a unified format (shadow prefix + base name + lunar suffix; in English, a trailing space for shadow prefixes and ` - ` for lunar suffixes). Wiki articles use the updated official names, while legacy links and hover terms redirect automatically:

<div class="archive-stack-table">

| Former Name | Current Official Name | Notes & Link |
| :--- | :--- | :--- |
| Mangem (former mod title) | **Mangem Reborn: Gospel & Masque** | Short title `Mangem Reborn`; Chinese title hyphenated from middle dot to `-` |
| Mangem - Phantom Apparition / Seal - Phantom Apparition / Corpse - Phantom Apparition | **Phantom Apparition Mangem / Phantom Apparition Seal / Phantom Apparition Corpse** | Unified shadow-prefix naming |
| Shining Mark | **[闪萤]** | Updated mechanics; see [Status Effects: Glimmerflies](/en/mechanics/statuses#def-闪萤) |
| Seal Collar Lv.IV (Lunar / Shadow), Seal Collar Lv.III - Lunar / Lv.III - Shadow | **[封印项圈-凝神] / [恐惧具象·封印项圈]** | Former Lv.II and Lv.III merged into Lv.II; see [Seal Collar](/en/mechanics/equipment#def-封印项圈) |
| Mangem Technique: Repair | **[芒式修补]** | Simplified naming; see [Mangem Repair](/en/mechanics/items#def-芒式修补) |
| Roaring ... / Pioneer's ... (Dreadsaw affixes) | **`Roar-Driven ` / ` - Ascended`** | Unified shadow prefix and lunar suffix (8 forms total); see [Dreadsaw](/en/mechanics/equipment#dreadsaw) |
| Enlightened Inimical Gestalt / Standard & Reinforcement Inimical Gestalt: Flare | **[常规型敌意虚影-耀斑] / [增援型敌意虚影-耀斑]** | Distinguishes hostile boss spawns from Beacon ally reinforcements; see [Mangelune summons](/en/mechanics/yue#def-常规型敌意虚影-耀斑) |
| W.A.R.B.I.S. Armor: Enlightened / Overcharge, Moonglass Mail: Enlightened / Shatter | **[W.A.R.B.I.S.盔甲-过载] / [月光龙鳞甲-碎晶]** | Unified lunar hyphen suffix for Mangelune's upgraded armors; see [Enlightened Upgrades](/en/mechanics/yue#def-启迪强化) |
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

- **7 personal preferences moved out of server config** Jump habit, Safe Jump, Soul floating text, Buff panel, Buff timer format, Dreadsaw Revved Up sound, and Beast Form attack sound moved from server settings into local `ESC → Options → Mangem Mod Settings`, saved independently per device and inherited automatically on first update. See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Legacy revival side-statuses removed** [复生虚弱], [澎湃心核], and [永恒心核] and their triggers have been removed; current revival penalties focus on [灵魂震荡] and [灵魂裂痕]. See [Character Mechanics: Death & Revival Penalties](/en/mechanics/core#def-死亡复活惩罚).
- **Origin Coordination no longer eats crystals** Removed the old eat-to-trigger method; living players now right-click `Dreadstone` or `Pure Brilliance` directly to toggle ongoing Synergy (without consuming the crystal). See [Items & Food: Crystal Interactions](/en/mechanics/items#_2-物品) and [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine).
- **Mangelune Phase Two shadow red-eye & old regen removed** Mangelune is now pure lunar faction with no shadow red-eye mode; "Mangelune: Healing" now scales healing per [修复型虚影] and other heals (indirectly affecting how long the transition takes to reach its healing threshold), while the near-death countdown length stays fixed. See [Mangelune](/en/mechanics/yue#moon-transition).
- **Woven Nightmare active-kill penalty removed** Actively killing [编织梦魇] no longer spawns extra shadow creatures; a burning `Queen's Torch` nearby burns them directly. See [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#编织梦魇).
- **Page structure split** Collar, Dreadsaw, and Head Out moved from Items & Food to [Equipment](/en/mechanics/equipment); Friendly Followers split into [Followers Overview](/en/mechanics/followers), [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet), [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet), and [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts); Mod Settings split into [Interface, Keys & Guide](/en/mechanics/interface) and [Server Settings](/en/mechanics/settings). Old bookmark links forward automatically.

</div>
