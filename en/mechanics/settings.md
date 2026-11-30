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
Jump habit, Safe Jump, Soul floating text, Buff panel and timer format, Dreadsaw/Beast audio, and all 6 skill keybindings save locally per player device (unlike the old version, not in server settings). Adjust them anytime under **`ESC → Options → Mangem Mod Settings`**; see [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
:::

## Collapsible Groups, Input Methods & Preset Rules {#config-rules}

<div class="archive-rules">

- **10 collapsible groups** click any group header on the client config screen to expand or fold it, showing the group's option count on the right plus how many items differ from default (excluding "Difficulty Preset" and the "UI, Audio & Keybinds" reminder). **Basic Settings** and **Common Switches** start expanded while the other 8 start folded; web hosting panels display all groups flat automatically.
- **Client free input & web-panel step dropdowns (46 options)** **40 numeric options** and **6 custom-name options** work across both setup environments: the client host screen accepts any typed value within range (out-of-range entries show an error and stay in the input box for easy correction), while cloud or Pterodactyl web panels provide **5–7** preset dropdown steps (the default step is marked ` (default)` and time steps include day/minute units; custom names show only `Default` on web panels, so edit `modoverrides.lua` directly to rename them).
- **Ranges & decimal places** options marked "int" round to whole numbers; others allow up to two decimal places, while `Soul Mark: HP Factor` allows three. Ratios and probabilities are entered as decimals (e.g., `0.2` = 20%).
- **Difficulty preset rules on web panels** on web hosting panels (`modoverrides.lua`), whenever "Difficulty Preset" is Casual, Normal, Default, or Hard (rather than Custom), any preset-controlled option still left at its mod default automatically takes the chosen preset's value at startup, while options changed to non-default values keep your manual entry (for example, choosing Hard while writing default `YUE_HEALTH=1000` still applies Hard's `2000` at startup; set Difficulty Preset to Custom if you want to keep `1000`). **Note**: choosing Hard on the client host screen turns on "Anti-Rollback Penalty" automatically, whereas setting only `preset=hard` on a web panel does not — enable `mem_anti_rollback` manually as well.

</div>

<p class="archive-table-note">On narrow screens, scroll tables horizontally to view input ranges, defaults, and notes.</p>

## 1. Basic Settings {#基础设置}

Expanded by default. Covers difficulty preset, language, dialogue style, and the in-game settings reminder (5 options).

<ComparisonTable label-id="基础设置">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Difficulty Preset** (`preset`) | Casual / Normal / Default / Hard / Custom | Default | Switches the full difficulty profile in one step; see [Difficulty Presets](#难度预设) below. |
| **Language** (`language`) | Auto / Simplified Chinese (shown in Chinese in the selector) / English | Auto | Auto follows the game client's language. |
| **Taunt Style** (`taunt_style`) | Normal / Meme | Normal | Switches low-Sanity auto-[嘲讽] dialogue style; toggle the mechanic under "Taunt & Lurking Terror" below. |
| **Speech Style** (`speech_style`) | Old (Classic) / New (Complete) | **New (Complete)** | Selects the character's item-inspection dialogue bank; defaults to New (Complete). |
| **UI, Audio & Keybinds** (`MEM_ZhanWeiFu`) | Set In-Game | `0` | Reminder entry (not an active switch): points players to `ESC → Options → Mangem Mod Settings` in-game for personal UI, audio, and keybinds. |

</ComparisonTable>

### Difficulty Presets {#难度预设}

**"Normal" and "Default" are two distinct difficulty tiers** ("Normal" is gentler overall than "Default"). When selecting a preset, any preset-controlled option not listed in the table below uses its Default preset value; manually changing any preset-controlled option on the host screen switches the preset to Custom. `Soul Mark: HP Factor`, **Mangelune: Total War**, **Friendly Mangmire: CD**, **Tactics: Growth Rate**, and **Understudy: Max Hosts** are **not controlled by difficulty presets** (switching presets leaves your manual values untouched); **Mangmire: In Lockstep** and **Mangmire: Soul Persist** are in the preset table, but stay Off across all four presets (including Hard).

<ComparisonTable label-id="难度预设">

| Preset | Beast Mode | Stat Caps (HP/San/Hun/Soul) | Penalties, Rift & Recipes | Awakening, Taunt & Rollback | Key Boss & Companion Changes |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Casual** (`casual`) | Modern | `150 / 200 / 200 / 500` | Beast unarmed `49` / def `85%` / hunger `1.2×`; Beast & collar penalty `0%`; Rift `10%`; Death Return CD `0`; Collar Recipe Cost `Easy (0.5x)`; Ghost Fire dmg `30`; Orbit & Head Out Soul costs `0.25`; Chainsaw Mark `1`; Soul Mark Soul Factor `0.5` | Awakening Off; Taunt & Lurking Terror Disabled; Anti-rollback Off | Both bosses healing `0.5×` (all 8 preset-controlled boss enhancements Off); Friendly Mangelune `2000` HP / CD `0.5×` / Melee `960s`; Friendly Mangmire `2000` HP / **Friendly Erimgnam `2000` HP** / Cost `0.5×` / Both Bonuses (`3`); Body: Effect Limit `10` |
| **Normal** (`normal`) | Modern | `100 / 175 / 175 / 300` | Beast unarmed `34` / def `75%` / hunger `1.5×`; Beast & collar penalty `10%`; Rift `15%`; Death Return CD `1800s` (3.75 days); Collar Recipe Cost `Easy (0.5x)`; Ghost Fire dmg `20`; Chainsaw Mark `2`; Soul Mark Soul Factor `0.3` | Awakening On; Terror Only; Anti-rollback Off | Both bosses healing `0.75×` (all 8 preset-controlled boss enhancements Off); Friendly Mangelune CD `0.75×` / Melee `960s`; Friendly Mangmire Cost `0.75×` / Planar Entity (`2`); Body: Effect Limit `5` |
| **Default** (`default`) | Classic | `75 / 200 / 150 / 150` | Beast unarmed `30` / def `65%` / hunger `2×`; Beast & collar penalty `20%`; Rift `25%`; Death Return CD `3360s` (7 days); Collar Recipe Cost `Default` (`1.0×`) | Awakening On; Taunt & Lurking Terror Both On; Anti-rollback Off | Restores all preset-controlled options to standard balance and turns off all **8** preset-controlled boss enhancements (Total War defaults to Off and is not preset-controlled) |
| **Hard** (`hard`) | Classic | `75 / 125 / 150 / 150` | Beast & collar penalty `30%`; hunger `2.25×`; Rift `25%`; Death Return CD `9600s` (20 days); Collar Recipe Cost `Hard` (`2.0×`); Orbit & Head Out Soul costs `1.0`; Chainsaw Mark `5`; Soul Mark Soul Factor `0.15` | **Strict** awakening; Taunt & Lurking Terror Both On; Anti-rollback **On** (enabled automatically only on the client host screen; on web panels setting only `preset=hard` still requires manually enabling `mem_anti_rollback`) | Mangelune `2000` HP / healing `1.2×` / Orbit Drop `25%` / **Scorched Earth On** / **Undeclared War On** (Total War not preset-controlled); Mangmire healing `1.5×` / Wisp Overflow `50%` / **Mind Blockade On** (**In Lockstep & Soul Persist Off**); Body: Cost Mode set to Per Target |
| **Custom** (`custom`) | Per option | Per option | Per option | Per option | Uses each option's manual value directly with no preset applied |

</ComparisonTable>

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
| **Anti-Rollback Penalty** (`mem_anti_rollback`) | Off / On | Off | Detects rolling back to evade normal deaths, tracked separately per world save; see below. |
| **Mangem Repair Mode** (`mem_repair_mode`) | Gambler (`old`) / Reverse (`new`) | Reverse | Switches [芒式修补] rules: default `Reverse` succeeds more often on more worn items with cost and Soul gain varying by remaining durability; `Gambler` succeeds more often at higher durability, costing Sanity and spawning shadow creatures on failure. See [Items & Food: Mangem Repair](/en/mechanics/items#修补模拟器) for full rules and the interactive calculator. |
| **Collar Recipe Cost** (`mem_recipe_difficulty`) | `Hard (2x)` (`hard`) / `Default` (`default`) / `Easy (0.5x)` (`easy`) | `Default` | Scales only extra exploration materials for [封印项圈-凝神] and [恐惧具象·封印项圈] (prerequisite collar always requires **1**; Lv.I and Lv.II recipes unchanged). See [Seal Collar Recipes](/en/mechanics/equipment#等级与制作配方). |
| **Mask Parasitism Fix** (`mem_fix_parasite_logic`) | Off / On | On | Experimental fix: clears lingering parasitism marks and abnormal movement that can remain after dying to and reviving from vanilla masked creatures. |

</ComparisonTable>

### In-Game Skill Awakening {#技能局内觉醒}

<div class="archive-rules">

- **Off (`0`)** learned skills take effect immediately with no in-game challenge required.
- **On (`1`)** skills marked `[Sealed]` require completing their challenge to take effect; progress completed before learning the skill also counts.
- **Strict (`2`)** you must learn the skill first before challenge progress starts counting.

</div>

See [Skill Tree](/en/mechanics/skilltree#def-技能局内觉醒) for all awakening challenge requirements and `/mem` progress commands.

### [#反回档惩罚]Anti-Rollback Penalty {#反回档惩罚}

**Off** by default. When enabled, tracks only Mangem's normal deaths (voluntary [灵魂出窍] is not counted) and saves records separately per world save so new or reset worlds never carry them over; **does not trigger on Days 1–3** (unlike the old version, there is no "exempt if rolled back over 2 days" rule). When a death-evading rollback is detected, it resolves with:

- **5%**: grants [再一次的机会];
- **95%**: inflicts a random **`100%–225%`** total [灵魂震荡].

Unrecovered shock stacks with new penalties, but Health, Sanity, and Soul caps each lose at most **75%**; learning [魂墙(技能)] only speeds recovery and does not grant immunity.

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
| **[兽化状态] Combat Mode** (`mem_beast_combat_mode`) | Classic (`classic`) / Modern (`modern`) | Classic | Switches Beast unarmed attack range and cadence (requires world reload to apply): `Classic` has slightly longer reach and faster detached-body attacks, while `Modern` has faster main-body hold-attack cadence with slightly shorter reach; walk-cancel max attack speed is identical in both. See [Character Mechanics: Unarmed Attack Cadence](/en/mechanics/core#beast-combat) for exact frame counts. |
| **[兽化状态] Penalty** (`MEM_BEAST_PENALTY`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | Share of max Hunger spent entering Beast Form and max Sanity spent leaving it (wearing a [封印项圈] reduces the exit Sanity cost). See [Character Mechanics: Beast Form](/en/mechanics/core#beast-attributes). |
| **[兽化状态] Damage** (`MEM_BEAST_DMG`) | `1–999` (`20/25/30/34/40/49`) | `30` | Base unarmed basic-attack damage in Beast Form (very fast attack speed noticeably amplifies small adjustments). |
| **[兽化状态] Defense** (`MEM_BEAST_DEF`) | `0–0.99` (`50%/60%/65%/70%/75%/80%/85%`) | `0.65` (65%) | Built-in damage reduction in Beast Form (calculated separately from armor), also reducing most damage-over-time effects. |
| **[兽化状态] Hunger Rate** (`MEM_BEAST_HUNGER_RATE`) | `0–10` (`x1/x1.2/x1.5/x2/x2.25/x2.5/x3`) | `2.0` (x2) | Natural Hunger drain multiplier during Beast Form; enter `0` to disable natural Hunger drain. |

</ComparisonTable>

## 5. Soul Skills (Including Head Out) {#灵魂与刻印}

<span id="机制结算设置" class="dst-anchor"></span><span id="分头行动" class="dst-anchor"></span>

Folded by default (10 options). Covers Ghost Fire, Soulfire Orbit, Dreadsaw Mark Mode, and Head Out Soul costs, plus area-attack bonus-effect caps.

<ComparisonTable label-id="灵魂与刻印">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **[鬼火] Cast Cost** (`GHOST_FIRE_COST`) | `0.01–100` (`1/2/3/5/8/10`) | `5` | [灵魂值] spent per barehanded [鬼火] cast. |
| **Ghost Fire Damage** (`GHOST_FIRE_DMG`) | `1–100` (`5/10/15/20/25/30`) | `10` | Adjusts base [鬼火] damage across allies, enemies, and [四象离魂]; [友善的芒伊月]'s Ghost Fires always deal **`×0.5`** (half) of this base value. |
| **Soulfire Orbit Drain** (`SXLH_DRAIN_RATE`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | [灵魂值] drained per second while [四象离魂] is active; enter `0` to disable continuous drain. |
| **Soulfire Orbit Hit Cost** (`SXLH_COLLISION_COST`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | Base [灵魂值] spent per orbiting Ghost Fire hit in [四象离魂]; during [分头行动] or [身体力行], both rings hit independently at half cost per hit. |
| **Chainsaw Mark Cost** (`mem_dj_soul_cost`) | `0.01–999` (`1/2/3/4/5/8/10`) | `3` | [灵魂值] spent per hit in Dreadsaw [刻印形态] to apply [魂魄刻印]; also proportionally scales Soul refunded on mark kills and [闪萤]. |
| **Soul Mark: Soul Factor** (`MARK_SOUL_CONSTANT`) | `0.01–1` (`0.05/0.1/0.15/0.2/0.3/0.5`) | `0.2` (20%) | Factor converting missing Soul into detonation damage when a unit with [灵魂值] detonates [魂魄刻印]. See [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) for soft-cap scaling and the full formula. |
| **Soul Mark: HP Factor** (`MARK_HEALTH_CONSTANT`) | `0.001–1` three decimals (`0.01/0.02/0.03/0.05/0.08/0.1`) | `0.02` (2%) | Factor converting missing Health into detonation damage when a unit without [灵魂值] (including hostile [荒尹沐] and followers) detonates [魂魄刻印] (not controlled by difficulty presets). See [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) for the full formula. |
| **Head Out Drain Rate** (`SPLIT_DRAIN_RATE`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | [灵魂值] drained per second while maintaining [分头行动] or [身体力行] (Casual `0.25` / Hard `1.0`); enter `0` to disable continuous drain. |
| **Body: Effect Limit** (`mem_gjr_aoe_limit`) | `1–15` int (`1/2/3/5/10/15`) | `1` | Caps how many targets per area attack trigger bonus effects (Soul drain, marks, combo, Wraith healing) without capping splash damage itself: for the detached body and Mangem's own Soul drain / Wraith healing, this caps total targets including the primary target (at `1`, primary target only); for Mangem's own area Dreadsaw swings, it caps additional secondary targets marked beyond the primary target. |
| **Body: Cost Mode** (`mem_gjr_aoe_durability_drain`) | `Once/Attack` (1 charge) / `Per Target` | `Once/Attack` (1 charge) | Sets how multi-target area bonus effects spend resources: `Once/Attack` charges **1** use per swing regardless of targets hit, while `Per Target` charges extra Soul or weapon durability for each secondary target that actually triggers bonus effects (up to the effect limit above). |

</ComparisonTable>

## 6. Death & Penalties {#death-penalties}

Folded by default (3 options). Controls Death Return cooldown, Soul Rift added per death, and the cost of removing a collar.

<ComparisonTable label-id="death-penalties">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Death Return Cooldown** (`revive_cd`) | `0–99999` s int (`None / 2 / 3.75 / 7 / 10 / 20 days`) | `3360` s (7 days) | Cooldown on your character after using [死亡回归] (tracked independently per player). See [Death Return](/en/mechanics/core#def-死亡回归). |
| **Death Soul Rift** (`SOUL_RIFT_PER_DEATH`) | `0–0.75` (`0%/5%/10%/15%/20%/25%`) | `0.25` (25%) | [灵魂裂痕] max-Soul loss ratio added per normal death (Casual `10%` / Normal `15%` / Default & Hard `25%`), capped at `75%` from deaths. See [Soul Rift](/en/mechanics/statuses#def-灵魂裂痕) for repair and [魂墙(技能)] exemption rules. |
| **Collar Unequip Penalty** (`MEM_xq_health`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | Base max-Health ratio lost when removing Lv.I [封印项圈] to enter [怨灵] (halved for Lv.II and [封印项圈-凝神], waived for [恐惧具象·封印项圈]; non-lethal, leaving at least **1** Health). Setting to `0%` waives only Health loss while keeping the transformation stagger. See [Seal Collar](/en/mechanics/equipment#seal-collar). |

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
| **Mangelune: Healing** (`YUE_REGEN_MULTIPLIER`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.2/x1.5/x2`) | `1` (x1) | Scales [芒伊月]'s out-of-combat regen, catch-breath regen, Salt Crystal / Brightshade Husk eating heal, and healing per arriving [修复型虚影] (also indirectly affecting how long phase transition takes to reach its heal threshold; the **54-second** near-death countdown length stays fixed). See [Mangelune: Phase Transition](/en/mechanics/yue#moon-transition). |
| **Mangelune: Orbit Drop** (`WARTIME_REINFORCEMENTS`) | `0–1` (`0%/10%/25%/50%/75%/100%`) | `0` (0%) | Chance when firing [月能激光] or [天基激光] with support ready to call down an extra meteor airstrike ([启迪袭击阵列]) dropping [常规型敌意虚影-耀斑]; see demo below and [Mangelune: Orbit Drop](/en/mechanics/yue#moon-order-66). |
| **Mangelune: Total War** (`AREA_LOCK_ENABLED`) | Off / On | Off | Co-op enhancement switch (not controlled by difficulty presets): expands simultaneous ranged/laser target locks, turns single-target melee into AOE, and strengthens boss armors and [修复型虚影] interception difficulty; see demo below and [Mangelune: Total War](/en/mechanics/yue#moon-total-war). |
| **Mangelune: Scorched Earth** (`BEAM_BURN_SETTING`) | Off / On | Off | Boss [天基激光] leaves **45-second** Lunar Energy Tiles at impact points and along sweep paths (unlike the old version, laser telegraph trimming is controlled separately by "Undeclared War" below); see demo below and [Mangelune: Scorched Earth](/en/mechanics/yue#moon-scorched-earth). |
| **Mangelune: Undeclared War** (`BEAM_UNDECLARED_WAR`) | Off / On | Off (On in Hard) | Trims ground sweep warnings and tracking spiral beam telegraphs on Boss [天基激光] (player follower and bond lasers are unaffected); see demo below and [Mangelune: Undeclared War](/en/mechanics/yue#moon-undeclared-war). |
| **Orbital Laser: Damage** (`TENKI_BEAM_DAMAGE`) | `1–9999` int (`50/75/100/150/200/300/500`) | `100` | **Uniformly adjusts** base [天基激光] damage across Boss and player follower/bond strikes (halved against players, both bosses, and friendly variants; see [Mangelune: Orbital Laser](/en/mechanics/yue#moon-p2-1) for friendly-fire and Cave halving rules). |
| **Lunar Laser: Base DPS** (`LUNAR_BEAM_DPS`) | `1–9999` int (`25/35/50/75/100/150/200`) | `50` | **Uniformly adjusts** base [月能激光] DPS across Boss and [引导信标] "Halo - Enlightened" (same half-damage list, friendly-fire reduction, and Cave halving as above; see [Mangelune: Lunar Laser](/en/mechanics/yue#moon-p1-3) and [Guidance Beacon](/en/mechanics/yue-pet#def-引导信标)). |

</ComparisonTable>

<ShowcaseBlock video="/videos/66hl_web.webm">

#### Orbit Drop {#_66号令}

When raised above zero, both [芒伊月]'s Phase One tracking [月能激光] and Phase Two [天基激光] (whether sweeping targets or striking herself) have a chance when lunar support triggers to call down an extra meteor airstrike ([启迪袭击阵列]) dropping [常规型敌意虚影-耀斑]. Uses solo spawn counts when "Total War" is off and scales with nearby players only when "Total War" is on; never triggers during the near-death phase.

See [Mangelune: Orbit Drop](/en/mechanics/yue#moon-order-66) for trigger rules and player scaling.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/qmzz_web.webm">

#### Total War {#全面战争}

When enabled, strengthens [芒伊月]'s pressure against multiple players: ranged attacks and lasers lock onto additional living players within **30 units** alongside her current target (up to **4** players total), single-target melee becomes area damage, and [W.A.R.B.I.S.盔甲-过载], [月光龙鳞甲-碎晶], and [修复型虚影] interception difficulty are all strengthened.

See [Mangelune: Total War](/en/mechanics/yue#moon-total-war) for full rules and armor changes.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/zyjt_web.webm">

#### Scorched Earth {#灼夷焦土}

When enabled, [芒伊月]'s [天基激光] lays Lunar Energy Tiles at impact points and along sweep paths, burning and building drowsiness on non-gestalt, non-boss targets that step onto them; all tiles laid in the same volley share a **45-second** duration counted from the start of that volley (later tiles keep only the remaining time; unlike the old version, sweep warning trimming is controlled separately by "Undeclared War").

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
| **Erimgnam: Max Health** (`MINION_HEALTH`) | `10–10000` int (`150/250/400/500/750/1000`) | `250` | Max Health of hostile [沐尹荒] and materialized [寄生幻影] (as long as their owning Boss is alive, their [魂魄刻印] detonations calculate missing Health from the Boss main body or Phase Two head; see [Mangmire: Soul Mark](/en/mechanics/shadowmem#特殊机制-灵魂驾驭)). |
| **Mangmire: Healing** (`SHADOWMEM_REGEN_MULTIPLIER`) | `0.01–10` (`x0.5/x0.75/x1/x1.5/x2/x3/x5`) | `1` (x1) | Scales Phase One out-of-combat regen, Phase Two head passive self-healing, [编织梦魇] sacrifice healing, and mark-kill healing. |
| **Mangmire: Soul Echo** (`SHADOWMEM_REUNION_CHANCE`) | `0–1` (`0%/5%/10%/25%/50%/100%`) | `0` (0%) | Chance when [荒尹沐]'s homing [鬼火] or straight counter-shots hit a living enemy target to spawn a free-roaming Phase Two [沐尹荒] beside it; see demo below and [Mangmire: Soul Echo](/en/mechanics/shadowmem#shadow-soul-echo). |
| **Mangmire: Wisp Overflow** (`SHADOWMEM_SOUL_DISSIPATION_CHANCE`) | `0–1` (`0%/10%/25%/50%/75%/100%`) | `0` (0%) | Chance on qualifying hits (`≥ 10` single-hit damage) to fire an extra relay [鬼火] to an ally; see demo below and [Mangmire: Optional Enhancement Settings](/en/mechanics/shadowmem#shadow-settings). |
| **Mangmire: Mind Blockade** (`SHADOWMEM_INVISIBLE_PRESENCE`) | Off / On | Off | Removes aggro force-reveal on derivatives and prevents lucid players from targeting or force-attacking Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影]; see demo below and [Mangmire: Mind Blockade](/en/mechanics/shadowmem#shadow-cognitive-blockade). |
| **Mangmire: In Lockstep** (`MEM_SHADOWMEM_ALWAYS_SYNC`) | Off / On | Off | Co-op pressure switch (off across all four presets): projects and materializes [寄生幻影] under nearby players in combat to flank and echo attacks (active combat mechanic, unaffected by turning off local "Visual interference"); see demo below and [Mangmire: Parasitic Phantom](/en/mechanics/shadowmem#def-寄生幻影). |
| **Mangmire: Soul Persist** (`SHADOWMEM_SOUL_CONTINUATION`) | Off / On | Off | Co-op anti-focus switch (off across all four presets): lets the Phase One main body and Phase Two head redirect hits onto living [编织梦魇] or spend airborne homing [鬼火] to reduce damage, and raises the homing Ghost Fire batch early-recall threshold from **10** to **15**; see demo below and [Mangmire: Soul Persist](/en/mechanics/shadowmem#shadow-soul-continuation). |

</ComparisonTable>

<ShowcaseBlock reverse video="/videos/lhhs_web.webm">

#### Soul Echo {#灵魂回声}

Whenever [荒尹沐]'s homing [鬼火] (including piercing hits) or straight ranged counter-shots hit a living enemy such as a player, rolls by the configured chance to spawn **1** free-roaming Phase Two [沐尹荒] nearby; ordinary shadow-bounced Ghost Fires, ally-absorbed shots, and parried shots do not trigger this.

See [Mangmire: Soul Echo](/en/mechanics/shadowmem#shadow-soul-echo) for full hit rules and exceptions.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/yhys_web.webm">

#### Wisp Overflow {#幽火溢散}

Whenever [荒尹沐]'s main body, Phase Two head, body, Phase Two shadows, or materialized [寄生幻影] survive taking `≥ 10` single-hit damage from a player or direct follower while off cooldown and a valid relay ally is present, rolls to launch an extra relay [鬼火] toward that ally (untargetable Phase One shadows do not trigger this).

See [Mangmire: Optional Enhancement Settings](/en/mechanics/shadowmem#shadow-settings) for thresholds and cooldowns.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/rzzd_web.webm">

#### Mind Blockade {#认知遮断}

Phase Two [沐尹荒], [编织梦魇], and materialized [寄生幻影] already fade in and out with your Sanity/Enlightenment state; when off, lucid players (not insane, not wearing a Nightmare Amulet, and not in high Enlightenment — merely stepping into an Enlightenment zone before Sanity rises to the high-Enlightenment threshold still counts as lucid) can still fight back via aggro reveal or force-attacks. When enabled, forced reveal on local-player aggro is removed and lucid players **cannot click-attack, F-target, or Ctrl+F force-attack** them — you must lower Sanity into insanity, wear a `Nightmare Amulet`, reach high Enlightenment, or wear a fully jeweled `Enlightened Crown` to fight back.

See [Mangmire: Mind Blockade](/en/mechanics/shadowmem#shadow-cognitive-blockade).

</ShowcaseBlock>

<ShowcaseBlock video="/videos/rysx_web.webm">

#### In Lockstep {#如影随形}

When enabled, [荒尹沐] projects [寄生幻影] beneath nearby living players during combat, materializing them when charged or exposed to light to join the fight and fire Ghost Fires; her Phase Two headless body also draws them in to echo sweeps and dashes.

See [Mangmire: Parasitic Phantom](/en/mechanics/shadowmem#def-寄生幻影) for player caps, charging, and light-materialization rules.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/shadowmem-soul-continuation.webm">

#### Soul Persist {#灵魂续行}

When enabled, direct hits against [荒尹沐]'s Phase One main body and Phase Two floating head are redirected first onto living [编织梦魇] at a boosted multiplier, or spend airborne homing [鬼火] to reduce damage when no summons are alive; regardless of whether summons are on the field, the airborne homing Ghost Fire count threshold for batch early recall also increases from **10** to **15**.

See [Mangmire: Soul Persist](/en/mechanics/shadowmem#shadow-soul-continuation) for summon damage-transfer multipliers, Ghost Fire mitigation, and early-recall details.

</ShowcaseBlock>

## 9. Companions & 10. Custom Names {#随从相关}

Both groups start folded. Boss-exclusive settings do not directly apply to friendly followers; shared Ghost Fire damage, Orbital Laser damage, Lunar Laser damage, and Soul Mark factors are in their respective groups above.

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
| **Friendly Mangmire: Cost** (`SHADOW_PET_COST`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales [灵魂值] costs and dismissal refunds when summoning shadows and body across standard mode and [魂魄棋手] mode (unlike the old version, summoning no longer spends held-weapon durability). |
| **Friendly Mangmire: CD** (`SHADOW_PET_CD`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales command cooldowns and the **40-second** shadow re-summon cooldown while wearing `Sage's Masque` ([魂魄棋手] mode); does not affect Health-to-wisp stockpiling speed or the fixed **29-second** duration of "Long Think", and is not controlled by difficulty presets. |
| **Friendly Mangmire: Planar** (`shadowmem_planar_buff`) | No Bonus (`0`) / +10 Planar Def (`1`) / Planar Entity (`2`) / Both Bonuses (`3`) | No Bonus (`0`) | Grants planar defense and/or Planar Entity Resistance to [友善的荒尹沐] and her derivatives to offset their inability to wear armor. |
| **Tactics: Growth Rate** (`TACTICS_GROWTH_MULT`) | `0–10` (`x0.5/x0.75/x1/x1.5/x2/x3`) | `1` (x1) | Scales growth progress multipliers for both [引导信标] (by crafted equipment types) and [魂魄棋手] (by revenant kill compendium); affects only active combat values without altering saved counts. Entering `0` clears count bonuses for both (Soul Chessmaster's bonus while holding a fully corrupted `King's Staff` still applies). |
| **Understudy: Max Hosts** (`UNDERSTUDY_MAX_HOSTS`) | `0–50` int (`0/3/5/10/15/20`) | `10` | Maximum Understudy creatures a single player can command at once in the same world (Forest and Caves counted separately); setting to `0` prevents placing [替身面具] on new creatures. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具). |

</ComparisonTable>

See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet) and [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) for full command wheels and advanced tactics.

### 10. Custom Names {#custom-names}

Name changes apply to all players across the server: leaving `Default` (shown as localized Default on web panels), an empty string, or the default Chinese/English name counts as uncustomized and automatically follows the active mod language. The client host input box accepts up to **30 bytes** (around **10** Chinese characters); editing `modoverrides.lua` directly on web panels keeps up to **150 bytes** (around **50** Chinese characters), truncating any excess cleanly on full character boundaries without garbled half-characters.

<ComparisonTable label-id="custom-names">

| Option (Config Key) | Default | Notes |
| :--- | :---: | :--- |
| **Mangelune: Name** (`custom_yue_name`) | `Default` (`Mangelune`) | Changes hostile [芒伊月]'s display name across the server. |
| **Mangmire: Name** (`custom_shadowmem_name`) | `Default` (`Mangmire`) | Changes hostile [荒尹沐]'s display name across the server; splits automatically by word segments into head and body names during Phase Two head-body separation, and reverses segment order for shadow names (single indivisible words stay as-is; for non-Chinese names, spaces, hyphens, underscores, middle dots, or camelCase are recommended). |
| **Friendly Mangelune: Name** (`custom_yue_pet_name`) | `Default` (`Friendly Mangelune`) | Changes [友善的芒伊月]'s display name across the server. |
| **Friendly Mangelune: Bond** (`custom_yue_bond_name`) | `Default` (`Radiant Will`) | Changes [光辉意志]'s display name across the server. |
| **Friendly Mangmire: Name** (`custom_shadowmem_pet_name`) | `Default` (`Friendly Mangmire`) | Changes [友善的荒尹沐]'s display name across the server; the main body keeps the full name, while the detached body and spawned shadows split or reverse by the same word-segment rules. |
| **Friendly Mangmire: Bond** (`custom_shadowmem_bond_name`) | `Default` (`Pioneer Will`) | Changes [先驱意志]'s display name across the server. |

</ComparisonTable>
