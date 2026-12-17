---
pageClass: ink-archive archive-settings
title: Server Settings
description: "Mangem world configuration (modinfo.lua: 10 collapsible groups, 68 options), difficulty presets, client text input & web-panel step rules, and summaries of all 9 optional boss enhancements with demos."
outline: [2, 3]
prev:
  text: Interface, Keys & Guide
  link: /en/mechanics/interface
next: false
---

<script setup>
import ShowcaseBlock from '../../.vitepress/theme/components/ShowcaseBlock.vue'
</script>

# Server Settings {#五、-模组设置}

<SectionRail :items="[
  { id: '基础设置', label: 'Basic & Presets' },
  { id: 'common-switches', label: 'Common Switches' },
  { id: 'stats-and-beast', label: 'Stats & Beast' },
  { id: '灵魂与刻印', label: 'Soul & Head Out' },
  { id: 'death-penalties', label: 'Death & Penalties' },
  { id: 'boss-强化设置', label: 'Boss Settings' },
  { id: '随从相关', label: 'Companions & Names' }
]" />

Under **Create / Edit World → Mods → Configure**, the host adjusts shared world mechanics, numbers, and boss enhancements. The tables below follow the exact order of `modinfo.lua`'s **10 groups and 68 options** (67 active options + 1 in-game settings reminder).

::: info Adjust Personal UI, Audio & Keybinds In-Game
All **15** personal Interface, Sound & Visuals, and Controls settings (including Info overlay position, Companion Bond Info, Buff panel and timer format, Jump Habit, Safe Jump, Soul floating text, and Dreadsaw/Beast audio) plus all **6** skill keybindings save locally per player device (unlike the old version, not in server settings). Adjust them anytime under **`ESC → Options → Mangem Mod Settings`**; see [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
:::

## Collapsible Groups, Input Methods & Preset Rules {#config-rules}

<div class="archive-rules">

- **10 collapsible groups** click any group header on the client config screen to expand or fold it, showing option count and how many items differ from default (excluding "Difficulty Preset" and the in-game settings reminder). **Basic Settings** and **Common Switches** start expanded while the other **8** start folded; web panels display all groups flat.
- **Client free input (46 options)** **40** numeric options and **6** custom-name options accept any typed value within range on the client host screen; out-of-range entries show an error and stay in the input box for easy correction.
- **Web-panel step dropdowns** cloud or Pterodactyl web panels provide **5–8** preset dropdown steps (defaults marked ` (default)`, time steps labeled with day/minute units); custom names show only `Default` on web panels, so edit `modoverrides.lua` directly to rename them.
- **Ranges & decimal places** options marked "int" round to whole numbers; others allow up to two decimal places, while `Soul Mark: HP Factor` allows three. Ratios and probabilities are entered as decimals (e.g., `0.2` = 20%).
- **Web-panel preset override rules** in `modoverrides.lua`, whenever "Difficulty Preset" is Casual, Standard (Default), Hard, or Co-op, any of the **45** managed options still at its mod default takes the chosen preset's value at startup, while manually changed options keep your entry (e.g., choosing Hard while leaving default `YUE_HEALTH=1000` still applies `1500`; set the preset to Custom to keep `1000`).
- **Older saves on Normal** If a save or server configuration still specifies `preset = "normal"`, the world starts on Custom and keeps each saved value. You can start the world without opening the settings screen. The screen shows Custom, and clicking Apply saves the preset name as `custom`.

</div>

<p class="archive-table-note">On narrow screens, scroll tables horizontally to view input ranges, defaults, and notes.</p>

## 1. Basic Settings {#基础设置}

Expanded by default. Covers difficulty preset, language, dialogue style, and the in-game settings reminder (5 options).

<ComparisonTable label-id="基础设置">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Difficulty Preset** (`preset`) | Casual / Standard (Default) / Hard / Co-op / Custom | Standard (Default) | Switches among 4 difficulty presets or Custom in one step; see [Difficulty Presets](#难度预设) below. |
| **Language** (`language`) | Auto / Simplified Chinese (shown in Chinese in the selector) / English | Auto | Auto follows the game client's language. |
| **Taunt Style** (`taunt_style`) | Normal / Meme | Normal | Switches low-Sanity auto-[嘲讽] dialogue style; toggle the mechanic under "Taunt & Lurking Terror" below. |
| **Speech Style** (`speech_style`) | Old (Classic) / New (Complete) | **New (Complete)** | Selects the character's item-inspection dialogue bank; defaults to New (Complete). |
| **UI, Audio & Keybinds** (`MEM_ZhanWeiFu`) | Set In-Game | `0` | Reminder entry (not an active switch): points players to `ESC → Options → Mangem Mod Settings` in-game for personal UI, audio, and keybinds. |

</ComparisonTable>

### Difficulty Presets {#难度预设}

Offers **4 difficulty presets** (`Casual`, `Standard (Default)`, `Hard`, `Co-op`) plus **`Custom`**, managing **45** core options together; manually editing any managed option on the client host screen switches the preset to Custom.

Apart from the difficulty selector, **21** settings stay under the host’s control. Switching presets preserves Anti-Rollback Penalty, Soul-Fueled Healing, Safe Collar Swap, Mangem Repair Mode, Mask Parasitism Fix, base damage for Ghost Fire and both lasers, Soul Mark’s HP factor, Body Effect Limit and Cost Mode, Understudy’s host limit, language, both dialogue settings, and **6** custom names.

<ComparisonTable label-id="难度预设">

| Preset | Role | Character Stats, Beast & Penalties | Awakening, Taunt & Recipes | Key Boss & Companion Changes |
| :--- | :--- | :--- | :--- | :--- |
| **Casual** (`casual`) | Easier entry & lighter penalties while learning systems | Stats (HP/Sanity/Hunger/Soul) `100 / 200 / 175 / 200`; Modern Beast (`75%` def, `1.5×` hunger); Beast, collar & Rift penalties lowered to `10%`, lower skill Soul costs, Death Return CD `2 days` | Awakening, Taunt & Lurking Terror Off; collar recipes `0.5×` | Boss enhancements Off, healing `0.5×`, lower Mangmire HP, `15-day` cooldown; both companions `1500` HP, `0.75×` CD, `1.5×` growth (Planar Entity Resistance on Friendly Mangmire) |
| **Standard (Default)** (`default`) | Intended solo balance with full telegraphs & mechanics | Stats `75 / 200 / 150 / 150`; Classic Beast (`65%` def, `2.0×` hunger); Beast & collar penalty `20%`, Soul Rift `25%`, Death Return CD `7 days` | Awakening, Taunt & Lurking Terror On; default recipes `1×` | All **45** managed options use standard defaults; extra boss enhancements Off |
| **Hard** (`hard`) | Solo mechanical challenge (base stats & recipes unchanged) | Base stats unchanged; Beast & collar penalty `30%`, hunger `2.25×`; Soulfire Orbit costs `0.75` Soul per hit and Head Out costs `0.75` Soul per second; Death Return CD `10 days` | Stays Standard (Awakening, Taunt & Lurking Terror On, default recipes) | Mangelune `1500` HP, healing `1.2×`, **Scorched Earth & Undeclared War On**; Mangmire healing `1.5×`, **Mind Blockade & In Lockstep On**; companions stay Standard |
| **Co-op** (`coop`) | Tuned for `2–4` player co-op (hero & companions stay Standard) | Character stats, Beast, Soul costs, and death penalties all stay Standard | Stays Standard (Awakening, Taunt & Lurking Terror On, default recipes) | Mangelune `2000` HP, healing `1.5×`, Orbit Drop **`25%`**, **Total War On**; Mangmire `1500` HP (Erimgnam `400`), healing `1.5×`, Wisp Overflow **`25%`**, **In Lockstep & Soul Persist On** |
| **Custom** (`custom`) | For manual fine-tuning or keeping single defaults on web panels | Per option below | Per option below | Uses each option's manual value directly with no preset applied |

</ComparisonTable>

<details class="archive-disclosure">
<summary><span id="preset-matrix" class="dst-anchor"></span>Expand Complete 45-Option Preset Matrix<span class="disclosure-description">Exact Casual / Standard / Hard / Co-op values by group (differences from Standard in bold)</span></summary>
<div class="archive-disclosure-body">

<ComparisonTable label-id="preset-matrix">

| Group | Option (Config Key) | Casual (`casual`) | Standard (`default`) | Hard (`hard`) | Co-op (`coop`) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| Common | In-Game Skill Awakening (`mem_skill_challenge`) | **0 (Off)** | 1 (On) | 1 (On) | 1 (On) |
| Common | Taunt & Lurking Terror (`mem_taunt_mode`) | **2 (Disabled)** | 0 (Both On) | 0 (Both On) | 0 (Both On) |
| Common | Collar Recipe Cost (`mem_recipe_difficulty`) | **Easy (`0.5×`)** | Default (`1×`) | Default (`1×`) | Default (`1×`) |
| Stats | Max Health (`health_max`) | **100** | 75 | 75 | 75 |
| Stats | Max Sanity (`sanity_max`) | 200 | 200 | 200 | 200 |
| Stats | Max Hunger (`hunger_max`) | **175** | 150 | 150 | 150 |
| Stats | Max Soul (`soul_max`) | **200** | 150 | 150 | 150 |
| Beast | [兽化状态] Combat Mode (`mem_beast_combat_mode`) | **Modern (`modern`)** | Classic (`classic`) | Classic (`classic`) | Classic (`classic`) |
| Beast | [兽化状态] Penalty (`MEM_BEAST_PENALTY`) | **10%** | 20% | **30%** | 20% |
| Beast | [兽化状态] Damage (`MEM_BEAST_DMG`) | **34** | 30 | 30 | 30 |
| Beast | [兽化状态] Defense (`MEM_BEAST_DEF`) | **75%** | 65% | 65% | 65% |
| Beast | [兽化状态] Hunger Rate (`MEM_BEAST_HUNGER_RATE`) | **1.5×** | 2.0× | **2.25×** | 2.0× |
| Soul | [鬼火] Cast Cost (`GHOST_FIRE_COST`) | **3** | 5 | 5 | 5 |
| Soul | Soulfire Orbit Drain (`SXLH_DRAIN_RATE`) | **0.25** | 0.5 | 0.5 | 0.5 |
| Soul | Soulfire Orbit Hit Cost (`SXLH_COLLISION_COST`) | **0.25** | 0.5 | **0.75** | 0.5 |
| Soul | Chainsaw Mark Cost (`mem_dj_soul_cost`) | **2** | 3 | 3 | 3 |
| Soul | Soul Mark: Soul Factor (`MARK_SOUL_CONSTANT`) | **0.3** | 0.2 | 0.2 | 0.2 |
| Soul | Head Out Drain Rate (`SPLIT_DRAIN_RATE`) | **0.25** | 0.5 | **0.75** | 0.5 |
| Death | Death Return Cooldown (`revive_cd`) | **960 s (2 days)** | 3360 s (7 days) | **4800 s (10 days)** | 3360 s (7 days) |
| Death | Death Soul Rift (`SOUL_RIFT_PER_DEATH`) | **10%** | 25% | 25% | 25% |
| Death | Collar Unequip Penalty (`MEM_xq_health`) | **10%** | 20% | **30%** | 20% |
| Mangelune | Boss Cooldown Time (`BOSS_COOLDOWN_TIME`) | **15 days** | 10 days | 10 days | 10 days |
| Mangelune | Mangelune: Max Health (`YUE_HEALTH`) | 1000 | 1000 | **1500** | **2000** |
| Mangelune | Mangelune: Healing (`YUE_REGEN_MULTIPLIER`) | **0.5×** | 1× | **1.2×** | **1.5×** |
| Mangelune | Mangelune: Orbit Drop (`WARTIME_REINFORCEMENTS`) | 0% | 0% | 0% | **25%** |
| Mangelune | Mangelune: Total War (`AREA_LOCK_ENABLED`) | Off | Off | Off | **On** |
| Mangelune | Mangelune: Scorched Earth (`BEAM_BURN_SETTING`) | Off | Off | **On** | Off |
| Mangelune | Mangelune: Undeclared War (`BEAM_UNDECLARED_WAR`) | Off | Off | **On** | Off |
| Mangmire | Mangmire: Max Health (`SHADOWMEM_HEALTH`) | **500** | 1000 | 1000 | **1500** |
| Mangmire | Erimgnam: Max Health (`MINION_HEALTH`) | **150** | 250 | 250 | **400** |
| Mangmire | Mangmire: Healing (`SHADOWMEM_REGEN_MULTIPLIER`) | **0.5×** | 1× | **1.5×** | **1.5×** |
| Mangmire | Mangmire: Soul Echo (`SHADOWMEM_REUNION_CHANCE`) | 0% | 0% | 0% | 0% |
| Mangmire | Mangmire: Wisp Overflow (`SHADOWMEM_SOUL_DISSIPATION_CHANCE`) | 0% | 0% | 0% | **25%** |
| Mangmire | Mangmire: Mind Blockade (`SHADOWMEM_INVISIBLE_PRESENCE`) | Off | Off | **On** | Off |
| Mangmire | Mangmire: In Lockstep (`MEM_SHADOWMEM_ALWAYS_SYNC`) | Off | Off | **On** | **On** |
| Mangmire | Mangmire: Soul Persist (`SHADOWMEM_SOUL_CONTINUATION`) | Off | Off | Off | **On** |
| Companions | Friendly Mangelune: HP (`YUE_PET_HEALTH`) | **1500** | 1000 | 1000 | 1000 |
| Companions | Friendly Mangelune: CD (`YUE_PET_CD`) | **0.75×** | 1× | 1× | 1× |
| Companions | Friendly Mangelune: Melee (`YUE_PET_P2_TIME`) | **720 s (12 min)** | 480 s (8 min) | 480 s (8 min) | 480 s (8 min) |
| Companions | Friendly Mangmire: HP (`SHADOW_PET_HEALTH`) | **1500** | 1000 | 1000 | 1000 |
| Companions | Friendly Erimgnam: HP (`SHADOW_PET_MINION_HEALTH`) | **500** | 250 | 250 | 250 |
| Companions | Friendly Mangmire: Cost (`SHADOW_PET_COST`) | **0.75×** | 1× | 1× | 1× |
| Companions | Friendly Mangmire: CD (`SHADOW_PET_CD`) | **0.75×** | 1× | 1× | 1× |
| Companions | Friendly Mangmire: Planar (`shadowmem_planar_buff`) | **Planar Entity (`2`)** | No Bonus (`0`) | No Bonus (`0`) | No Bonus (`0`) |
| Companions | Tactics: Growth Rate (`TACTICS_GROWTH_MULT`) | **1.5×** | 1× | 1× | 1× |

</ComparisonTable>

</div>
</details>

## 2. Common Switches {#common-switches}

<span id="模组设置补充" class="dst-anchor"></span>

Expanded by default (8 options). Covers out-of-combat healing, collar swapping, skill awakening challenges, anti-rollback, repair rules, collar recipe scaling, and vanilla mask-parasitism fixes.

<ComparisonTable label-id="common-switches">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Soul-Fueled Healing** (`mem_soul_passive_regen`) | Off / On | On | Automatically spends [灵魂值] to heal out of combat when not blocked by [灵魂震荡] or similar debuffs. See [Character Mechanics: Out-of-Combat Healing](/en/mechanics/core#生命维持、死亡转换与无敌保护). |
| **Safe Collar Swap** (`SAFE_COLLAR_SWAP`) | Keep Penalty / Safe Swap | Safe Swap | Swapping a worn [封印项圈] directly with another collar skips collar-removal HP loss and stagger (manually unequipping a collar to enter [怨灵状态] still applies "Collar Unequip Penalty"). |
| **In-Game Skill Awakening** (`mem_skill_challenge`) | Off (`0`) / On (`1`) / Strict (`2`) | On (`1`) | Controls whether skills marked `[Sealed]` require in-game challenges and when progress starts counting; see below. |
| **Taunt & Lurking Terror** (`mem_taunt_mode`) | Disabled (`2`) / Terror Only (`1`) / Both On (`0`) | Both On (`0`) | Controls low-Sanity auto-[嘲讽] and [潜伏恐惧] spawns (`Terror Only` disables only taunts, `Disabled` turns both off; vanilla shadow creatures are unaffected). See [Lurking Terror](/en/mechanics/enemies#terror-settings). |
| **Anti-Rollback Penalty** (`mem_anti_rollback`) | Off / On | Off | Switching difficulty preserves this setting. When enabled, it tracks rollbacks used to avoid normal deaths in each world. See [Anti-Rollback Penalty below](#def-反回档惩罚). |
| **Mangem Repair Mode** (`mem_repair_mode`) | Gambler (`old`) / Reverse (`new`) | Reverse | Switches [芒式修补] rules: default `Reverse` succeeds more often on more worn items; `Gambler` succeeds more often at higher durability, costing Sanity and spawning shadows on failure. Formulas & calculator: [Items & Food: Mangem Repair](/en/mechanics/items#修补模拟器). |
| **Collar Recipe Cost** (`mem_recipe_difficulty`) | `Easy (0.5x)` (`easy`) / `Default` (`default`) / `Hard (2x)` (`hard`) | `Default` | Scales only extra materials for [封印项圈-凝神] and [恐惧具象·封印项圈] (prerequisite collar stays **1**; Lv.I and Lv.II unchanged). See [Seal Collar Recipes](/en/mechanics/equipment#等级与制作配方). |
| **Mask Parasitism Fix** (`mem_fix_parasite_logic`) | Off / On | On | Clears leftover parasitism marks after dying to and reviving from vanilla masked creatures (preventing false repeat parasitism on the next death) and clears lingering mind-control states. |

</ComparisonTable>

### In-Game Skill Awakening {#技能局内觉醒}

<div class="archive-rules">

- **Off (`0`)** learned skills take effect immediately with no in-game challenge required.
- **On (`1`)** skills marked `[Sealed]` require completing their challenge to take effect; progress completed before learning the skill also counts.
- **Strict (`2`)** you must learn the skill first before challenge progress starts counting.

</div>

See [Skill Tree](/en/mechanics/skilltree#def-技能局内觉醒) for all awakening challenge requirements and `/mem` progress commands.

## 3. Stats & 4. Beast Form {#stats-and-beast}

Both groups start folded on the config screen.

### 3. Stats {#_3-属性-4-项}

<ComparisonTable label-id="_3-属性-4-项">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Max Health** (`health_max`) | `1–999` int (`50/75/100/150/200/300`) | `75` | Character base Health cap. |
| **Max Sanity** (`sanity_max`) | `1–999` int (`100/125/150/175/200/250`) | `200` | Character base Sanity cap. |
| **Max Hunger** (`hunger_max`) | `1–999` int (`100/125/150/175/200/250`) | `150` | Character base Hunger cap. |
| **Max Soul** (`soul_max`) | `1–999` int (`100/150/200/300/400/500`) | `150` | Character base [灵魂值] cap. |

</ComparisonTable>

### 4. Beast Form {#_4-兽化-5-项}

<ComparisonTable label-id="_4-兽化-5-项">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **[兽化状态] Combat Mode** (`mem_beast_combat_mode`) | Classic (`classic`) / Modern (`modern`) | Classic | Switches Beast unarmed reach and cadence (requires world reload): `Classic` reaches slightly farther with faster detached-body swings; in `Modern`, **the player** chains attacks faster while holding attack with slightly shorter reach. Details: [Character Mechanics: Unarmed Attack Cadence](/en/mechanics/core#beast-combat). |
| **[兽化状态] Penalty** (`MEM_BEAST_PENALTY`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | **Current Hunger** spent entering Beast Form and **current Sanity** spent leaving it, each as a ratio of its max cap (without lowering either cap; wearing a [封印项圈] reduces the exit Sanity cost). See [Character Mechanics: Beast Form](/en/mechanics/core#beast-attributes). |
| **[兽化状态] Damage** (`MEM_BEAST_DMG`) | `1–999` (`20/25/30/34/40/49`) | `30` | Base unarmed basic-attack damage in Beast Form (very fast attack speed noticeably amplifies small adjustments). |
| **[兽化状态] Defense** (`MEM_BEAST_DEF`) | `0–0.99` (`50%/60%/65%/70%/75%/80%/85%`) | `0.65` (65%) | Built-in damage reduction in Beast Form (calculated separately from armor), also reducing most damage-over-time effects. |
| **[兽化状态] Hunger Rate** (`MEM_BEAST_HUNGER_RATE`) | `0–10` (`x0/x1/x1.2/x1.5/x2/x2.25/x2.5/x3`) | `2.0` (x2) | Natural Hunger drain multiplier during Beast Form relative to human form's base Hunger rate (`x1` matches human form; select `x0` or enter `0` to disable natural Hunger drain). |

</ComparisonTable>

## 5. Soul Skills (Including Head Out) {#灵魂与刻印}

<span id="机制结算设置" class="dst-anchor"></span><span id="分头行动" class="dst-anchor"></span>

Folded by default (10 options). Covers Ghost Fire, Soulfire Orbit, Dreadsaw Mark Mode, and Head Out Soul costs, plus area-attack bonus-effect caps.

<ComparisonTable label-id="灵魂与刻印">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **[鬼火] Cast Cost** (`GHOST_FIRE_COST`) | `0.01–100` (`1/2/3/5/8/10`) | `5` | [灵魂值] spent per right-click [鬼火] cast. |
| **Ghost Fire Damage** (`GHOST_FIRE_DMG`) | `1–100` (`5/10/15/20/25/30`) | `10` | Adjusts base [鬼火] damage across allies, enemies, and [四象离魂]; [友善的芒伊月]'s Ghost Fires always deal **`×0.5`** (half) of this base value. |
| **Soulfire Orbit Drain** (`SXLH_DRAIN_RATE`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | [灵魂值] drained per second while [四象离魂] is active; enter `0` to disable continuous drain. |
| **Soulfire Orbit Hit Cost** (`SXLH_COLLISION_COST`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | Base [灵魂值] spent per orbiting Ghost Fire hit in [四象离魂]; during [分头行动] or [身体力行], the head and body each keep their own Ghost Fire ring and hit independently at half cost per hit. |
| **Chainsaw Mark Cost** (`mem_dj_soul_cost`) | `0.01–999` (`1/2/3/4/5/8/10`) | `3` | [灵魂值] spent per hit in Dreadsaw [刻印形态] to apply [魂魄刻印]; also scales Soul refunded on mark kills and [闪萤] proportionally relative to the default of `3`. |
| **Soul Mark: Soul Factor** (`MARK_SOUL_CONSTANT`) | `0.01–1` (`0.05/0.1/0.15/0.2/0.3/0.5`) | `0.2` (20%) | Multiplier converting **the detonator's own missing Soul** into bonus detonation damage **per mark stack** when a unit with [灵魂值] (such as Mangem) detonates [魂魄刻印]. See [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) for soft-cap scaling and the full formula. |
| **Soul Mark: HP Factor** (`MARK_HEALTH_CONSTANT`) | `0.001–1` three decimals (`0.01/0.02/0.03/0.05/0.08/0.1`) | `0.02` (2%) | Multiplier converting **the detonator's own missing Health** into bonus detonation damage **per mark stack** when a unit without [灵魂值] (including the hostile [荒尹沐] faction and player followers) detonates [魂魄刻印] (not controlled by difficulty presets). See [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) for the full formula. |
| **Head Out Drain Rate** (`SPLIT_DRAIN_RATE`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | [灵魂值] drained per second while maintaining [分头行动] or [身体力行] (Casual `0.25` / Hard `0.75`); enter `0` to disable continuous drain. |
| **Body: Effect Limit** (`mem_gjr_aoe_limit`) | `1–15` int (`1/2/3/5/10/15`) | `1` | For **Mangem's body during [分头行动] or [身体力行]**, caps how many targets per area swing trigger on-hit bonus effects (barehanded Soul gain, Dreadsaw combo/marks, Wraith attack healing), **without limiting splash damage itself**; default `1` triggers only on the primary target. |
| **Body: Cost Mode** (`mem_gjr_aoe_durability_drain`) | `Once/Attack` (1 charge) / `Per Target` | `Once/Attack` (1 charge) | Resource cost mode when Mangem's separated body triggers multi-target on-hit effects: `Once/Attack` spends **1** charge per swing, while `Per Target` charges extra Soul or durability per secondary target triggering effects. |

</ComparisonTable>

## 6. Death & Penalties {#death-penalties}

Folded by default (3 options). Controls Death Return cooldown, Soul Rift added per death, and the cost of removing a collar.

<ComparisonTable label-id="death-penalties">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Death Return Cooldown** (`revive_cd`) | `0–99999` s int (`None / 2 / 3.75 / 7 / 10 / 20 days`) | `3360` s (7 days) | Cooldown on your character after using [死亡回归] (tracked independently per player). See [Death Return](/en/mechanics/core#def-死亡回归). |
| **Death Soul Rift** (`SOUL_RIFT_PER_DEATH`) | `0–0.75` (`0%/5%/10%/15%/20%/25%`) | `0.25` (25%) | [灵魂裂痕] max-Soul loss ratio added per normal death (Casual `10%` / Standard, Hard & Co-op `25%`), capped at `75%` from deaths. See [Soul Rift](/en/mechanics/statuses#def-灵魂裂痕) for repair and [魂墙(技能)] exemption rules. |
| **Collar Unequip Penalty** (`MEM_xq_health`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | **Current Health** lost (as a ratio of max Health, without lowering max Health) when removing Lv.I [封印项圈] for [怨灵] (halved for Lv.II and [封印项圈-凝神], waived for [恐惧具象·封印项圈]; leaves at least **1** Health). Setting `0%` waives HP loss while keeping stagger. See [Seal Collar](/en/mechanics/equipment#seal-collar). |

</ComparisonTable>

## 7. Mangelune Boss & 8. Mangmire Boss {#boss-强化设置}

<div class="section-lead">

Both groups start folded, with defaults tuned for solo vanilla / Uncompromising Mode play — raise them as needed for co-op or high-power modpacks. All **9** extra boss enhancements default to Off (`0` for probabilities); see each boss's dedicated page for complete mechanics and numbers.

</div>

### 7. <DSTIcon icon="yue" />Mangelune Boss {#芒伊月}

<ComparisonTable label-id="芒伊月">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Boss Cooldown Time** (`BOSS_COOLDOWN_TIME`) | `1–999` days int (`3/5/10/15/20/30 days`) | `10` days | [位面封锁] cooldown in days after either parasitic boss spawns (shared across Lunar/Shadow, tracked independently in Forest and Caves; failed parasitism starts no cooldown). See [Planar Lockdown](/en/mechanics/statuses#def-位面封锁) for effects while active. |
| **Mangelune: Max Health** (`YUE_HEALTH`) | `100–50000` int (`1000/1500/2000/3000/5000/8000/10000`) | `1000` | [芒伊月]'s maximum Health. |
| **Mangelune: Healing** (`YUE_REGEN_MULTIPLIER`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.2/x1.5/x2`) | `1` (x1) | Scales [芒伊月]'s out-of-combat and catch-breath regen, Salt Crystal / Brightshade Husk healing, and [修复型虚影] healing (the **54-second** near-death countdown length stays fixed). See [Mangelune: Phase Transition](/en/mechanics/yue#moon-transition). |
| **Mangelune: Orbit Drop** (`WARTIME_REINFORCEMENTS`) | `0–1` (`0%/10%/25%/50%/75%/100%`) | `0` (0%, Co-op `25%`) | Chance when the Boss periodically calls lasers to drop an extra meteor airstrike spawning [常规型敌意虚影-耀斑]; see demo below and [Mangelune: Orbit Drop](/en/mechanics/yue#moon-order-66). |
| **Mangelune: Total War** (`AREA_LOCK_ENABLED`) | Off / On | Off (On in Co-op) | Co-op pressure switch: expands Boss target locks and melee counterattacks to multiple targets while strengthening boss armors and [修复型虚影]; see demo below and [Mangelune: Total War](/en/mechanics/yue#moon-total-war). |
| **Mangelune: Scorched Earth** (`BEAM_BURN_SETTING`) | Off / On | Off (On in Hard) | Makes Boss [天基激光] leave burning, drowsy Lunar Energy Tiles on the ground (laser telegraph trimming is controlled separately by "Undeclared War" below); see demo below and [Mangelune: Scorched Earth](/en/mechanics/yue#moon-scorched-earth). |
| **Mangelune: Undeclared War** (`BEAM_UNDECLARED_WAR`) | Off / On | Off (On in Hard) | Hides or delays select ground and overhead telegraphs on Boss [天基激光] (player follower lasers are unaffected); see demo below and [Mangelune: Undeclared War](/en/mechanics/yue#moon-undeclared-war). |
| **Orbital Laser: Damage** (`TENKI_BEAM_DAMAGE`) | `1–9999` int (`50/75/100/150/200/300/500`) | `100` | **Uniformly adjusts** base [天基激光] damage across Boss and player follower/bond strikes. Reduction list and Cave halving rules: [Mangelune: Orbital Laser](/en/mechanics/yue#moon-p2-1). |
| **Lunar Laser: Base DPS** (`LUNAR_BEAM_DPS`) | `1–9999` int (`25/35/50/75/100/150/200`) | `50` | **Uniformly adjusts** base [月能激光] DPS across Boss and [引导信标] strikes. Reduction and Cave rules: [Mangelune: Lunar Laser](/en/mechanics/yue#moon-p1-3) and [Guidance Beacon](/en/mechanics/yue-pet#def-引导信标). |

</ComparisonTable>

<ShowcaseBlock video="/videos/66hl_web.webm">

#### Orbit Drop {#_66号令}

When raised above zero, [芒伊月]'s periodic Phase One [月能激光] and Phase Two [天基激光] calls each have a chance to drop an extra meteor airstrike ([启迪袭击阵列]) spawning [常规型敌意虚影-耀斑]. Uses solo spawn counts when "Total War" is off and scales with nearby players only when "Total War" is on; never triggers during the near-death phase.

See [Mangelune: Orbit Drop](/en/mechanics/yue#moon-order-66) for trigger rules and player scaling.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/qmzz_web.webm">

#### Total War {#全面战争}

Strengthens [芒伊月]'s multi-player pressure: ranged attacks and lasers lock onto additional living players within **30 units** (up to **4** targets total), single-target melee counterattacks become sector AoE, the transition suppression field fires at all targets at once, and boss armors plus [修复型虚影] interception are strengthened.

See [Mangelune: Total War](/en/mechanics/yue#moon-total-war) for full rules and armor changes.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/zyjt_web.webm">

#### Scorched Earth {#灼夷焦土}

When enabled, [芒伊月]'s [天基激光] leaves Lunar Energy Tiles at impact points and along sweep paths, burning and building drowsiness on targets stepping onto them; all tiles from the same volley share a **45-second** duration (unlike the old version, telegraph trimming is controlled separately by "Undeclared War").

Lasers called by player followers never leave Lunar Energy Tiles. See [Mangelune: Scorched Earth](/en/mechanics/yue#moon-scorched-earth) for damage details and exemptions.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/yue-undeclared-war.webm">

#### Undeclared War {#不宣而战}

When enabled, [芒伊月]'s Orbital Laser sweeps hide standard ground warning arrows and charge rings; tracking spirals hide overhead columns while tracking and leave only pulsing foot-glows under select beams, dropping sky beam lines, ground area rings, and brightening foot-glows only during the final **0.8-second** lock-on telegraph.

See [Mangelune: Undeclared War](/en/mechanics/yue#moon-undeclared-war) for charge-audio cues and spiral convergence details.

</ShowcaseBlock>

### 8. <DSTIcon icon="shadowmem" />Mangmire Boss {#荒尹沐}

<ComparisonTable label-id="荒尹沐">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Mangmire: Max Health** (`SHADOWMEM_HEALTH`) | `100–50000` int (`500/1000/1500/2000/3000`) | `1000` | [荒尹沐]'s max Health; **large increases are not recommended**, as higher max HP makes her low-Health [魂魄刻印] detonation bursts far deadlier. |
| **Erimgnam: Max Health** (`MINION_HEALTH`) | `10–10000` int (`150/250/400/500/750/1000`) | `250` | Max Health of hostile [沐尹荒] and materialized [寄生幻影] ([魂魄刻印] detonations still scale off the active Boss's missing Health; see [Mangmire: Soul Mark](/en/mechanics/shadowmem#特殊机制-灵魂驾驭)). |
| **Mangmire: Healing** (`SHADOWMEM_REGEN_MULTIPLIER`) | `0.01–10` (`x0.5/x0.75/x1/x1.5/x2/x3/x5`) | `1` (x1) | Scales Phase One out-of-combat regen, Phase Two head passive self-healing, [编织梦魇] sacrifice healing, and mark-kill healing. |
| **Mangmire: Soul Echo** (`SHADOWMEM_REUNION_CHANCE`) | `0–1` (`0%/5%/10%/25%/50%/100%`) | `0` (0%) | Chance when [荒尹沐]'s homing [鬼火] or straight counter-shots hit a player, follower, or other living opponent to spawn an extra Phase Two [沐尹荒]; see demo below and [Mangmire: Soul Echo](/en/mechanics/shadowmem#shadow-soul-echo). |
| **Mangmire: Wisp Overflow** (`SHADOWMEM_SOUL_DISSIPATION_CHANCE`) | `0–1` (`0%/10%/25%/50%/75%/100%`) | `0` (0%, Co-op `25%`) | Chance when the Boss or active allies take qualifying hits to fire an extra relay [鬼火] to an ally; see demo below and [Mangmire: Optional Enhancement Settings](/en/mechanics/shadowmem#shadow-settings). |
| **Mangmire: Mind Blockade** (`SHADOWMEM_INVISIBLE_PRESENCE`) | Off / On | Off (On in Hard) | Prevents lucid players from seeing or attacking Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影]; see demo below and [Mangmire: Mind Blockade](/en/mechanics/shadowmem#shadow-cognitive-blockade). |
| **Mangmire: In Lockstep** (`MEM_SHADOWMEM_ALWAYS_SYNC`) | Off / On | Off (On in Hard & Co-op) | Spawns [寄生幻影] beneath players in combat to flank (unaffected by local "Visual interference"); see demo below and [Mangmire: Parasitic Phantom](/en/mechanics/shadowmem#def-寄生幻影). |
| **Mangmire: Soul Persist** (`SHADOWMEM_SOUL_CONTINUATION`) | Off / On | Off (On in Co-op) | Co-op anti-focus switch: redirects direct hits onto shadow creatures / Shadow Thralls summoned by [编织梦魇] or spends airborne homing [鬼火] to block damage, and raises the homing Ghost Fire batch recall threshold to **15**; see demo below and [Mangmire: Soul Persist](/en/mechanics/shadowmem#shadow-soul-continuation). |

</ComparisonTable>

<ShowcaseBlock reverse video="/videos/lhhs_web.webm">

#### Soul Echo {#灵魂回声}

Whenever [荒尹沐]'s homing [鬼火] or straight ranged counter-shots hit a living opponent such as a player or follower, rolls by the configured chance to spawn **1** free-roaming Phase Two [沐尹荒] nearby; ordinary shadow-bounced Ghost Fires, ally-absorbed shots, and parried shots do not trigger this.

See [Mangmire: Soul Echo](/en/mechanics/shadowmem#shadow-soul-echo) for full hit rules and exceptions.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/yhys_web.webm">

#### Wisp Overflow {#幽火溢散}

Whenever [荒尹沐]'s main body, Phase Two head, body, Phase Two shadows, or materialized [寄生幻影] survive taking `≥ 10` single-hit damage from a player or direct follower while off cooldown and a valid relay ally is present, rolls to launch an extra relay [鬼火] toward that ally (untargetable Phase One shadows do not trigger this).

See [Mangmire: Optional Enhancement Settings](/en/mechanics/shadowmem#shadow-settings) for thresholds and cooldowns.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/rzzd_web.webm">

#### Mind Blockade {#认知遮断}

When enabled, Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影] stay hidden even while aggroed, and lucid players **cannot click, F-target, or Ctrl+F force-attack** them — you must enter insanity or high Enlightenment, or wear a `Nightmare Amulet` / fully jeweled `Enlightened Crown` to fight back.

See [Mangmire: Mind Blockade](/en/mechanics/shadowmem#shadow-cognitive-blockade) for lucidity rules and counters.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/rysx_web.webm">

#### In Lockstep {#如影随形}

When enabled, [荒尹沐] projects [寄生幻影] beneath nearby living players during combat, materializing them when charged or exposed to light to join the fight and fire Ghost Fires; her Phase Two headless body also draws them in to echo sweeps and dashes.

See [Mangmire: Parasitic Phantom](/en/mechanics/shadowmem#def-寄生幻影) for player caps, charging, and light-materialization rules.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/shadowmem-soul-continuation.webm">

#### Soul Persist {#灵魂续行}

When enabled, direct hits against [荒尹沐]'s Phase One main body and Phase Two floating head redirect first onto the earliest living **shadow creature or Shadow Thrall summoned by [编织梦魇]**; if none are present, she spends airborne homing [鬼火] to reduce damage, and the airborne homing Ghost Fire batch recall threshold rises from **10** to **15**.

See [Mangmire: Soul Persist](/en/mechanics/shadowmem#shadow-soul-continuation) for damage-transfer multipliers, Ghost Fire block thresholds, and early-recall details.

</ShowcaseBlock>

## 9. Companions & 10. Custom Names {#随从相关}

Both groups start folded. Boss-exclusive settings do not directly apply to friendly followers; shared Ghost Fire damage, Orbital Laser damage, Lunar Laser damage, and Soul Mark damage conversion multipliers are in their respective groups above.

### 9. Companions {#友善的芒伊月}

<span id="友善的荒尹沐" class="dst-anchor"></span>

<ComparisonTable label-id="随从相关">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Friendly Mangelune: HP** (`YUE_PET_HEALTH`) | `100–50000` int (`600/1000/1500/2000/3000/5000`) | `1000` | [友善的芒伊月]'s max Health. |
| **Friendly Mangelune: CD** (`YUE_PET_CD`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales recharge cooldowns across [友善的芒伊月]'s standard wheel orders and `Enlightened Crown` [引导信标] tactics (does not change the fixed **3-second** Channel toggle/interrupt cooldown). |
| **Friendly Mangelune: Melee** (`YUE_PET_P2_TIME`) | `1–99999` s int (`2/4/8/12/16/24 min`) | `480` s (8 min) | Melee mode duration after giving her a `Glass Cutter` (`Brightshade Sword` lasts **2×** this value); consumes the held weapon when the timer expires. |
| **Friendly Mangmire: HP** (`SHADOW_PET_HEALTH`) | `100–50000` int (`500/1000/1500/2000/3000/5000`) | `1000` | [友善的荒尹沐] main body max Health. |
| **Friendly Erimgnam: HP** (`SHADOW_PET_MINION_HEALTH`) | `10–10000` int (`100/250/500/1000/2000`) | `250` | [友善的沐尹荒] max Health. |
| **Friendly Mangmire: Cost** (`SHADOW_PET_COST`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales [灵魂值] costs and dismissal refunds when summoning shadows and body across standard and [魂魄棋手] modes (stacks with [暗影等级] discounts; unlike the old version, summoning spends no weapon durability). See [Friendly Mangmire: Summoning & Shadow Level](/en/mechanics/shadowmem-pet#shadow-pet-costs). |
| **Friendly Mangmire: CD** (`SHADOW_PET_CD`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales [魂魄棋手] command cooldowns and the **40-second** shadow re-summon cooldown ("Long Think"'s fixed **3-second** exit cooldown and wisp stockpiling speed are unaffected). See [Soul Chessmaster Wheel](/en/mechanics/shadowmem-pet#sage-wheel). |
| **Friendly Mangmire: Planar** (`shadowmem_planar_buff`) | No Bonus (`0`) / +10 Planar Def (`1`) / Planar Entity (`2`) / Both Bonuses (`3`) | No Bonus (`0`) | Grants planar defense and/or Planar Entity Resistance to [友善的荒尹沐] and her derivatives to offset their inability to wear armor. |
| **Tactics: Growth Rate** (`TACTICS_GROWTH_MULT`) | `0–10` (`x0/x0.5/x0.75/x1/x1.5/x2/x3`) | `1` (x1) | Scales growth multipliers for both [引导信标] (by crafted gear types) and [魂魄棋手] (by defeated Resurrected Types) without altering saved counts; select `x0` or enter `0` to disable count growth (fully corrupted `King's Staff` bonus still applies). |
| **Understudy: Max Hosts** (`UNDERSTUDY_MAX_HOSTS`) | `0–50` int (`0/3/5/10/15/20`) | `10` | Maximum Understudy creatures a single player can command at once in the same world (Forest and Caves counted separately); setting to `0` prevents placing [替身面具] on new creatures. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具). |

</ComparisonTable>

See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet) and [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) for standard command wheels and optional tactical forms.

### 10. Custom Names {#custom-names}

Name changes apply to all players across the server: leaving `Default` (shown as localized Default on web panels), an empty string, or the default Chinese/English name counts as uncustomized and automatically follows the active mod language.

The client host input box accepts up to **30 bytes** (around **10** Chinese characters); editing `modoverrides.lua` directly keeps up to **150 bytes** (around **50** Chinese characters), truncating excess cleanly on full character boundaries without garbled characters.

<ComparisonTable label-id="custom-names">

| Option (Config Key) | Default | Notes |
| :--- | :---: | :--- |
| **Mangelune: Name** (`custom_yue_name`) | `Default` (`Mangelune`) | Changes hostile [芒伊月]'s display name across the server. |
| **Mangmire: Name** (`custom_shadowmem_name`) | `Default` (`Mangmire`) | Changes hostile [荒尹沐]'s display name across the server; splits by word segments into head and body names in Phase Two and reverses segment order for shadow names (separate non-Chinese words with spaces, hyphens, underscores, or `DarkMoon`-style capitals). |
| **Friendly Mangelune: Name** (`custom_yue_pet_name`) | `Default` (`Friendly Mangelune`) | Changes [友善的芒伊月]'s display name across the server. |
| **Friendly Mangelune: Bond** (`custom_yue_bond_name`) | `Default` (`Radiant Will`) | Changes [光辉意志]'s display name across the server. |
| **Friendly Mangmire: Name** (`custom_shadowmem_pet_name`) | `Default` (`Friendly Mangmire`) | Changes [友善的荒尹沐]'s display name across the server; the main body keeps the full name, while the detached body and spawned shadows split or reverse by the same word-segment rules. |
| **Friendly Mangmire: Bond** (`custom_shadowmem_bond_name`) | `Default` (`Pioneer Will`) | Changes [先驱意志]'s display name across the server. |

</ComparisonTable>

## Non-Default Extra Switches (Off by Default) {#non-default-switches}

<div class="section-lead">

Anti-Rollback Penalty is off by default. Only the host can enable it, and switching difficulty preserves that choice.

</div>

<details class="archive-disclosure">
<summary><span id="def-反回档惩罚" class="dst-anchor"></span><span id="反回档惩罚" class="dst-anchor"></span>Anti-Rollback Penalty: Detect Death-Evading Rollbacks<span class="disclosure-description">Non-default switch, skippable on a first run · Off in all 4 presets by default (manual opt-in)</span></summary>
<div class="archive-disclosure-body">

**Off** by default and never controlled by difficulty presets. When enabled, it tracks only Mangem's normal deaths (voluntary [灵魂出窍] is not counted), saved separately per world save so new or reset worlds never carry them over.

**Does not trigger on Days 1–3** (unlike the old version, there is no "exempt if rolled back over 2 days" rule). When a death-evading rollback is detected, it resolves with:

- **5%**: grants [再一次的机会];
- **95%**: inflicts a random [灵魂震荡] whose **combined cap reductions across all three stats total `100%–225%`** (randomly distributed across Health, Sanity, and Soul caps).

Unrecovered shock stacks with new penalties, but Health, Sanity, and Soul caps each lose at most **75%**; learning [魂墙(技能)] only speeds recovery and does not grant immunity.

</div>
</details>
