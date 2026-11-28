---
pageClass: ink-archive archive-settings
title: Server Settings
description: "Mangem world configuration (modinfo.lua: 10 collapsible groups, 62 options), difficulty presets, two input methods, and demos of all 7 boss enhancements."
outline: [2, 3]
prev:
  text: Interface, Keys & Guide
  link: /en/mechanics/interface
next: false
---

# Server Settings {#五、-模组设置}

<SectionRail :items="[
  { id: '基础设置', label: 'Basic & Presets' },
  { id: 'common-switches', label: 'Common Switches' },
  { id: 'stats-and-beast', label: 'Stats & Beast' },
  { id: '灵魂与刻印', label: 'Soul & Head Out' },
  { id: 'death-penalties', label: 'Death & Penalties' },
  { id: 'boss-强化设置', label: 'Boss Settings' },
  { id: '随从相关', label: 'Followers & Names' }
]" />

Under **Create / Edit World → Mods → Configure**, the host tunes world-shared mechanics, numbers, and boss enhancements. Tables below follow the exact order of `modinfo.lua`'s **10 groups and 62 options**.

::: info Local UI, Audio & Keybind Settings Moved In-Game
Jump habit, Safe Jump, Soul floating numbers, Buff panel and timer format, Dreadsaw/Beast audio, and all 6 skill keybindings have moved out of server configuration. Adjust them locally anytime under **`ESC → Options → Mangem Mod Settings`**; see [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
:::

## Collapsible Groups, Input Methods & Preset Inheritance {#config-rules}

<div class="archive-rules">

- **10 collapsible groups** click any group header on the client config screen to expand or collapse, with a live counter of modified items on the right. **Basic Settings** and **Common Switches** expand by default while the other 8 start collapsed; web hosting panels display them flat automatically.
- **Two input methods (42 options)** 36 numeric options and 6 custom-name options support both input methods — the client screen accepts free typed values within bounds (automatically adjusting out-of-range inputs), while cloud/Pterodactyl web panels offer 5–7 preset dropdown steps (custom names on panels require editing `modoverrides.lua` directly).
- **Ranges & precision** options marked "integer" round to whole numbers; others allow up to two decimal places, while `Soul Mark Health Factor` allows three. Ratios and probabilities use decimals (`0.2` = 20%).
- **Automatic difficulty-preset inheritance** when Difficulty Preset is Casual, Normal, Default, or Hard (not Custom), unmodified preset-controlled options on web panels automatically inherit the chosen preset table on the server; literal per-option values take over only when set to Custom or individually edited.

</div>

<p class="archive-table-note">On narrow screens, scroll tables horizontally to view input ranges, defaults, and full notes.</p>

## 1. Basic Settings {#基础设置}

Expanded by default. Covers difficulty preset, language, dialogue style, and the in-game settings pointer (5 options).

<ComparisonTable label-id="基础设置">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Difficulty Preset** (`preset`) | Casual / Normal / Default / Hard / Custom | Default | Batch-switches balance profiles; see [Difficulty Presets](#难度预设) below. |
| **Language** (`language`) | Auto / Simplified Chinese / English | Auto | Auto follows the game client's language. |
| **Taunt Style** (`taunt_style`) | Normal / Meme | Normal | Changes low-Sanity auto-[嘲讽] dialogue flavor; toggle the mechanic under "Taunt & Lurking Terror" below. |
| **Dialogue Style** (`speech_style`) | Legacy (Classic) / New (Full) | **New (Full)** | Chooses inspection dialogue bank; New (Full) is now default. |
| **UI, Audio & Keys** (`MEM_ZhanWeiFu`) | Adjust in-game (placeholder) | `0` | Reminder pointing players to `ESC → Options → Mangem Mod Settings` after joining the world. |

</ComparisonTable>

### Difficulty Presets {#难度预设}

**"Normal" and "Default" are two different presets.** Any preset-controlled option not listed uses the Default preset value; editing any preset-controlled option switches the preset to Custom. `Soul Mark Health Factor` affects both players and enemies and stays fixed at `0.02` across all presets.

<ComparisonTable label-id="难度预设">

| Preset | Beast Mode | Stat Caps (HP/San/Hun/Soul) | Penalties, Rift & Recipes | Awakening, Taunt & Rollback | Key Boss & Follower Changes |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Casual** (`casual`) | Modern | `150 / 200 / 200 / 500` | Beast/collar penalty `0%`; Rift `10%`; Death Return CD `0`; Lv.III recipe `0.5×`; Orbit/Head Out `0.25/s` | Awakening off; Taunt & Lurking Terror off; Anti-rollback off | Both bosses recovery `0.5×`; both followers `2000` HP, CD/cost `0.5×`, melee `960s`, Mangmire follower full planar def (`3`); Body AOE cap `10` |
| **Normal** (`normal`) | Modern | `100 / 175 / 175 / 300` | Beast/collar penalty `10%`; Rift `15%`; Death Return CD `1800s`; Lv.III recipe `0.5×` | Awakening on; Shadow Only (Lurking Terror); Anti-rollback off | Both bosses recovery `0.75×`; both followers CD/cost `0.75×`, Mangelune melee `960s`, Mangmire follower Planar Entity Resistance (`2`); Body AOE cap `5` |
| **Default** (`default`) | Classic | `75 / 200 / 150 / 150` | Beast/collar penalty `20%`; Rift `25%`; Death Return CD `3360s`; Lv.III recipe `1.0×` | Awakening on; Taunt + Lurking Terror on; Anti-rollback off | Standard baseline values; all 7 special boss enhancements off |
| **Hard** (`hard`) | Classic | `75 / 125 / 150 / 150` | Beast/collar penalty `30%`; Hunger `2.25×`; Rift `25%`; Death Return CD `9600s`; Lv.III recipe `2.0×`; Orbit/Head Out `1.0/s` | **Strict** awakening; Taunt + Lurking Terror on; Anti-rollback **on** | Mangelune `2000` HP / recovery `1.2×` / Wartime Reinforcements `25%` / **Lunar Scorched Earth**; Mangmire recovery `1.5×` / Soul Dissipation `50%` / **Invisible Presence** / **Always in Sync**; Body: Durability / Soul Drain set to Extra |
| **Custom** (`custom`) | Per option | Per option | Per option | Per option | Strictly uses manual values with no preset inheritance |

</ComparisonTable>

## 2. Common Switches {#common-switches}

<span id="模组设置补充" class="dst-anchor"></span>

Expanded by default (8 options). Covers passive healing, collar swapping, awakening, anti-rollback, repair mode, recipe scaling, and vanilla mask-parasite fixes.

<ComparisonTable label-id="common-switches">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Out-of-Combat Soul Healing** (`mem_soul_passive_regen`) | Off / On | On | Allows spending [灵魂值] to heal out of combat when not blocked by [灵魂震荡]. |
| **Safe Collar Swap** (`SAFE_COLLAR_SWAP`) | Trigger penalties / Exempt penalties | Exempt penalties | Swapping [封印项圈] directly with another collar skips collar-removal HP loss and stagger (manual unequip still follows Collar Penalty). |
| **In-Game Skill Awakening** (`mem_skill_challenge`) | Off (`0`) / On (`1`) / Strict (`2`) | On (`1`) | Controls whether skills marked `[Sealed]` require in-game challenges and when progress counts; see below. |
| **Taunt & Lurking Terror** (`mem_taunt_mode`) | Off (`2`) / Shadow Only (`1`, Lurking Terror) / On (`0`) | On (`0`) | Controls low-Sanity [嘲讽] and [潜伏恐惧] spawns separately without affecting vanilla shadow creatures. |
| **Anti-Rollback Penalty** (`mem_anti_rollback`) | Off / On | Off | Detects rolling back to dodge normal deaths, tracked separately per world save; see below. |
| **Repair Tool: Reverse Cursed** (`mem_repair_mode`) | Gambler's (`old`) / Reverse Cursed (`new`) | Reverse Cursed | Switches [芒式·修补] success/cost rules (lower durability = higher odds vs. higher durability = higher odds); see [Repair Simulator](/en/mechanics/items#修补模拟器). |
| **Equipment Recipes** (`mem_recipe_difficulty`) | Easy (`0.5×`) / Default (`1.0×`) / Hard (`2.0×`) | Default (`1.0×`) | Scales only extra exploration materials for Seal Collar Lv.III - Lunar ([月项圈]) and Seal Collar Lv.III - Shadow ([暗项圈]) (prerequisite collar is always 1; Lv.I/II unaffected). See [Seal Collar Recipes](/en/mechanics/equipment#等级与制作配方). |
| **Mask Parasite Logic Fix** (`mem_fix_parasite_logic`) | Off / On | On | Cleans up leftover parasite tags and abnormal AI left after dying to and reviving from vanilla masked creatures. |

</ComparisonTable>

### In-Game Skill Awakening {#技能局内觉醒}

<div class="archive-rules">

- **Off (`0`)** learned skills take effect immediately with no challenge required.
- **On (`1`)** skills marked `[Sealed]` require completing their challenge, and progress can be banked before learning the skill.
- **Strict (`2`)** progress starts recording only after learning the skill.

</div>

See [Skill Tree](/en/mechanics/skilltree#def-技能局内觉醒) for all awakening challenges and `/mem` progress commands.

### [#反回档惩罚]Anti-Rollback Penalty {#反回档惩罚}

**Off** by default. When enabled, tracks only Mangem's normal deaths (voluntary [灵魂出窍] is exempt), tracked separately per world save so different saves never collide; does not trigger during the first 2 days of a world or on rollbacks exceeding 2 days. Trigger odds:

- **5%**: grants [再一次的机会];
- **45.5%**: inflicts **100%** total [灵魂震荡];
- **49.5%**: inflicts **150%** total [灵魂震荡].

New penalties stack with unrecovered shock (each of Health, Sanity, and Soul loses at most 75% of its cap); [魂墙(技能)] only speeds recovery and does not block it.

## 3. Stats & 4. Beast Form {#stats-and-beast}

Both groups start collapsed on the config screen.

### 3. Stats {#_3-属性-4-项}

<ComparisonTable label-id="基础属性">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Max Health** (`health_max`) | `1–999` int (`50/75/100/150/200/300`) | `75` | Character base [生命值] cap. |
| **Max Sanity** (`sanity_max`) | `1–999` int (`100/125/150/175/200/250`) | `200` | Character base Sanity cap. |
| **Max Hunger** (`hunger_max`) | `1–999` int (`100/125/150/175/200/250`) | `150` | Character base [饱食度] cap. |
| **Max Soul** (`soul_max`) | `1–999` int (`100/150/200/300/400/500`) | `150` | Character base [灵魂值] cap. |

</ComparisonTable>

### 4. Beast Form {#_4-兽化-5-项}

<ComparisonTable label-id="兽化与项圈">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **[兽化状态] Combat Mode** (`mem_beast_combat_mode`) | Classic (`classic`) / Modern (`modern`) | Classic | Affects Beast unarmed range and cadence (requires world reload): Classic `2.5` range, hold-F `12`f, body `8`f; Modern `2.0` range, hold-F `9`f, body `12`f; walk-cancel CD is `7`f in both. See [Attack Cadence](/en/mechanics/core#beast-combat). |
| **[兽化状态] Penalty** (`MEM_BEAST_PENALTY`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | Max-stat share spent entering (Hunger) and leaving (Sanity; wearing a Seal Collar reduces the exit cost). |
| **[兽化状态] Unarmed Damage** (`MEM_BEAST_DMG`) | `1–999` (`20/25/30/34/40/49`) | `30` | Base unarmed damage in Beast Form (fast attack speed amplifies small tweaks). |
| **[兽化状态] Damage Reduction** (`MEM_BEAST_DEF`) | `0–0.99` (`50%–85%`) | `0.65` (65%) | Innate damage reduction in Beast Form (calculated separately from armor), also mitigating most DOT effects. |
| **[兽化状态] Hunger Rate** (`MEM_BEAST_HUNGER_RATE`) | `0–10` (`1×–3×`) | `2.0` (×2) | Natural hunger drain multiplier in Beast Form; `0` disables natural drain. |

</ComparisonTable>

## 5. Soul Skills (Including Head Out) {#灵魂与刻印}

<span id="机制结算设置" class="dst-anchor"></span><span id="分头行动" class="dst-anchor"></span>

Collapsed by default (10 options). Covers Ghost Fire, Soulfire Orbit, Dreadsaw Mark Mode, Head Out upkeep, and detached body hit resolution.

<ComparisonTable label-id="灵魂与刻印">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Cast [鬼火] Cost** (`GHOST_FIRE_COST`) | `0.01–100` (`1/2/3/5/8/10`) | `5` | Soul spent casting [鬼火] barehanded. |
| **Ghost Fire Damage** (`GHOST_FIRE_DMG`) | `1–100` (`5/10/15/20/25/30`) | `10` | Applies to friendly, hostile, and [四象离魂] Ghost Fires; [友善的芒伊月] special Ghost Fire uses `×2` base. |
| **Soulfire Orbit Drain / s** (`SXLH_DRAIN_RATE`) | `0–50` (`0–2`) | `0.5` | Soul drained per second while [四象离魂] is active; `0` disables continuous drain. |
| **Soulfire Orbit Hit Cost** (`SXLH_COLLISION_COST`) | `0–50` (`0–2`) | `0.5` | Base Soul spent per orbiting Ghost Fire hit; during [分头行动] / [身体力行], both rings check separately at half cost per hit. |
| **Dreadsaw Mark Mode Cost** (`mem_dj_soul_cost`) | `0.01–999` (`1–10`) | `3` | Soul spent per hit in [刻印形态] to apply [魂魄刻印]; also scales kill and [闪萤] refunds. |
| **Soul Mark Soul Factor** (`MARK_SOUL_CONSTANT`) | `0.01–1` (`0.05–0.5`) | `0.2` (20%) | Base detonation damage for Soul users: `missing Soul × factor × stacks`. |
| **Soul Mark Health Factor** (`MARK_HEALTH_CONSTANT`) | `0.001–1` three decimals (`0.01–0.1`) | `0.02` (2%) | Base detonation damage for non-Soul users: `missing HP × factor × stacks`; applies to [荒尹沐] and followers alike and stays fixed across presets. |
| **Head Out Drain / s** (`SPLIT_DRAIN_RATE`) | `0–50` (`0–2`) | `0.5` | Soul drained per second during [分头行动] or [身体力行] (Casual `0.25` / Hard `1.0`); `0` disables drain. |
| **Body: Effect Target Cap** (`mem_gjr_aoe_limit`) | `1–15` int (`1/2/3/5/10/15`) | `1` | Caps how many targets per detached-body AOE attack trigger bonus effects (lifesteal, marks, combo) without capping splash damage itself. |
| **Body: Durability / Soul Drain** (`mem_gjr_aoe_durability_drain`) | Flat (1 per swing) / Extra (per hit) | Flat (1 per swing) | Whether body AOE swings spend 1 weapon durability/Soul flat or once per effect-triggered target (bounded by the cap above). |

</ComparisonTable>

## 6. Death & Penalties {#death-penalties}

Collapsed by default (3 options). Controls Death Return cooldown, Soul Rift per death, and collar removal cost.

<ComparisonTable label-id="death-penalties">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Death Return Cooldown** (`revive_cd`) | `0–99999` s int (`0 / 2 / 3.75 / 7 / 10 / 20 days`) | `3360` s (7 days) | Personal cooldown after using [死亡回归]. |
| **Death Soul Rift** (`SOUL_RIFT_PER_DEATH`) | `0–0.75` (`0%–25%`) | `0.25` (25%) | Max-Soul loss added per death (Casual `10%` / Normal `15%` / Default & Hard `25%`), capped at `75%`; [魂墙(技能)] exemption unchanged. |
| **Collar Penalty** (`MEM_xq_health`) | `0–0.99` (`0%–30%`) | `0.2` (20%) | Max-HP share deducted when removing [封印项圈] to enter [怨灵]; `0` removes HP loss while keeping the stagger. |

</ComparisonTable>

## 7. Mangelune Boss & 8. Mangmire Boss {#boss-强化设置}

<div class="section-lead">

Both groups start collapsed, tuned for solo vanilla / Uncompromising Mode play — scale up for multiplayer or high-power modpacks. All 7 special boss enhancements default to off (`0` for probabilities).

</div>

### 7. <DSTIcon icon="yue" />Mangelune Boss {#芒伊月}

<ComparisonTable label-id="芒伊月">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Boss Respawn Cooldown** (`BOSS_COOLDOWN_TIME`) | `1–999` days int (`3/5/10/15/20/30 days`) | `10` days | [位面封锁] cooldown after spawning a parasitic boss, shared across Lunar/Shadow and tracked separately for Forest and Caves; failed parasitism triggers no cooldown. |
| **Mangelune: Max Health** (`YUE_HEALTH`) | `100–50000` int (`1000–10000`) | `1000` | Boss maximum Health. |
| **Mangelune: Recovery** (`YUE_REGEN_MULTIPLIER`) | `0.01–10` (`0.25×–2×`) | `1` (×1) | Scales healing per arriving [修复型虚影] (`6% × mult`); unlike the legacy version, transition and near-death durations stay fixed and no longer scale with this multiplier. |
| **Mangelune: Wartime Reinforcements** (`WARTIME_REINFORCEMENTS`) | `0–1` (`0%–100%`) | `0` (0%) | Chance after laser strikes to call meteor strikes ([启迪袭击阵列]) and drop [常规型敌意虚影·耀斑] (scales with nearby players). |
| **Mangelune: Total War** (`AREA_LOCK_ENABLED`) | Off / On | Off | Lets ranged attacks and Lunar Lasers lock all players in range, turns melee attacks into AOE arcs, and enhances [月光龙鳞甲·碎晶] shard replenishment speed and retention on hit in multiplayer. |
| **Mangelune: Lunar Scorched Earth** (`BEAM_BURN_SETTING`) | Off / On | Off | Boss [天基激光] lays **45-second** lunar energy tiles along sweeps and hides sweep warning arrows. |
| **Orbital Laser: Base Damage** (`TENKI_BEAM_DAMAGE`) | `1–9999` int (`50/75/100/150/200/300/500`) | `100` | **Uniformly scales** boss and player follower tactical/token [天基激光] base damage; halved for players, Mangmire, Mangelune, and both friendly followers (default `50`), and halved again in Caves. |

</ComparisonTable>

<ShowcaseBlock video="/videos/66hl_web.webm">

#### Wartime Reinforcements {#_66号令}

When raised, [芒伊月]'s laser strikes can follow up with meteor strikes ([启迪袭击阵列]), dropping [常规型敌意虚影·耀斑] scaled by nearby player count; inactive during the near-death phase.

See [Mangelune: Wartime Reinforcements](/en/mechanics/yue#moon-order-66) for trigger rules and player scaling.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/qmzz_web.webm">

#### Total War {#全面战争}

Strengthens [芒伊月]'s attacks against multiple players, adding multi-target Gestalt Fields and lasers, AOE melee swings, and upgraded [月光龙鳞甲·碎晶] shard volleys.

See [Mangelune: Total War](/en/mechanics/yue#moon-total-war) for target caps and armor rules.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/zyjt_web.webm">

#### Lunar Scorched Earth {#灼夷焦土}

Boss [芒伊月]'s [天基激光] lays **45-second** lunar energy tiles along sweeps (25 Lunar Burn DPS and drowsiness slow, halved in Caves) and hides sweep warning arrows.

Player follower lasers never leave lunar energy tiles. See [Mangelune: Lunar Scorched Earth](/en/mechanics/yue#moon-scorched-earth) for exact rules and exemptions.

</ShowcaseBlock>

### 8. <DSTIcon icon="shadowmem" />Mangmire Boss {#荒尹沐}

<ComparisonTable label-id="荒尹沐">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Mangmire: Max Health** (`SHADOWMEM_HEALTH`) | `100–50000` int (`500–3000`) | `1000` | Boss max HP; **large increases are not recommended**, as higher missing HP amplifies her [魂魄刻印] planar detonation bursts. |
| **Mangmire: Erimgnam Max Health** (`MINION_HEALTH`) | `10–10000` int (`150–1000`) | `250` | Hostile [沐尹荒] max HP (also scales their missing-HP mark detonation damage). |
| **Mangmire: Recovery** (`SHADOWMEM_REGEN_MULTIPLIER`) | `0.01–10` (`0.5×–5×`) | `1` (×1) | Scales P1 out-of-combat regen, P2 passive heal, [编织梦魇] sacrifice heal, and mark-kill healing. |
| **Mangmire: Soul Echo** (`SHADOWMEM_REUNION_CHANCE`) | `0–1` (`0%–100%`) | `0` (0%) | Chance to spawn an autonomous P2 [沐尹荒] beside a hostile target hit by Mangmire's Ghost Fires. |
| **Mangmire: Soul Dissipation** (`SHADOWMEM_SOUL_DISSIPATION_CHANCE`) | `0–1` (`0%–100%`) | `0` (0%) | Chance on eligible hits (`≥ 10` single-hit damage) to fire an extra relay [鬼火] to an ally. |
| **Mangmire: Invisible Presence** (`SHADOWMEM_INVISIBLE_PRESENCE`) | Off / On | Off | Sane players (neither insane, wearing Nightmare Amulet, nor in Lunacy) already see P2 [沐尹荒] and [编织梦魇] as invisible; enabling this also prevents clicking, F-targeting, and force-attacking. |
| **Mangmire: Always in Sync** (`MEM_SHADOWMEM_ALWAYS_SYNC`) | Off / On | Off | During P2 head-body separation, the headless body continues commanding 2 stationary shadows that echo its attacks. |

</ComparisonTable>

<ShowcaseBlock reverse video="/videos/lhhs_web.webm">

#### Soul Echo {#灵魂回声}

Whenever [荒尹沐]'s Ghost Fires hit players or hostile targets, rolls to spawn **1 autonomous P2 [沐尹荒]** nearby; absorbed or parried Ghost Fires do not trigger this.

See [Mangmire: Soul Echo](/en/mechanics/shadowmem#shadow-soul-echo) for exact rules and exceptions.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/yhys_web.webm">

#### Soul Dissipation {#幽火溢散}

Whenever [荒尹沐]'s main body, P2 head, body, or P2 shadows take `≥ 10` single-hit damage from a player or direct follower, rolls to launch an extra relay [鬼火] to an eligible ally (untargetable Phase One shadows excluded).

See [Mangmire: Optional Combat Settings](/en/mechanics/shadowmem#shadow-settings) for thresholds and cooldowns.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/rzzd_web.webm">

#### Invisible Presence {#认知遮断}

When off, sane players (neither insane, wearing Nightmare Amulet, nor in Lunacy) cannot see P2 [沐尹荒] and [编织梦魇] but can still force-attack them; when enabled, sane players **cannot click, F-target, or Ctrl+F force-attack them**, requiring low Sanity, Nightmare Amulet, or Lunacy to engage.

See [Mangmire: Optional Combat Settings](/en/mechanics/shadowmem#shadow-settings).

</ShowcaseBlock>

<ShowcaseBlock video="/videos/rysx_web.webm">

#### Always in Sync {#如影随形}

During [荒尹沐]'s P2 head-body split, the headless body retains **2 stationary shadows** echoing its attacks alongside the head's encircling shadows.

See [Mangmire: Optional Combat Settings](/en/mechanics/shadowmem#shadow-settings).

</ShowcaseBlock>

## 9. Followers & 10. Custom Names {#随从相关}

Both groups start collapsed. Boss-specific options do not directly apply to friendly followers; shared Ghost Fire damage, Orbital Laser damage, and Soul Mark factors are in their groups above.

### 9. Followers {#友善的芒伊月}

<span id="友善的荒尹沐" class="dst-anchor"></span>

<ComparisonTable label-id="随从相关">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Friendly Mangelune: Max Health** (`YUE_PET_HEALTH`) | `100–50000` int (`600–5000`) | `1000` | [友善的芒伊月] max Health. |
| **Friendly Mangelune: Recharge Time** (`YUE_PET_CD`) | `0.01–10` (`0.25×–2×`) | `1` (×1) | Cooldown multiplier across both standard wheel orders and Enlightened Crown [引导信标] tactics. |
| **Friendly Mangelune: Combat Duration** (`YUE_PET_P2_TIME`) | `1–99999` s int (`2/4/8/12/16/24 min`) | `480` s (8 min) | Glass Cutter melee duration (Brightshade Sword is 2×); destroys weapon on expiry. |
| **Friendly Mangmire: Max Health** (`SHADOW_PET_HEALTH`) | `100–50000` int (`500–5000`) | `1000` | [友善的荒尹沐] main body max Health. |
| **Friendly Erimgnam: Max Health** (`SHADOW_PET_MINION_HEALTH`) | `10–10000` int (`100–2000`) | `250` | [友善的沐尹荒] max Health. |
| **Friendly Mangmire: Summon Cost** (`SHADOW_PET_COST`) | `0.01–10` (`0.25×–2×`) | `1` (×1) | Scales Soul costs and refunds across standard shadows, Head Out, and Sage four-shadow summoning; unlike the legacy version, summoning does not consume held-item durability. |
| **Friendly Mangmire: Planar Defense** (`shadowmem_planar_buff`) | None (`0`) / +10 Planar Def (`1`) / Planar Entity Resistance (`2`) / Both (`3`) | None (`0`) | Grants planar defense and/or Planar Entity Resistance to [友善的荒尹沐] and her derivatives. |

</ComparisonTable>

See [Friendly Mangelune & Beacon](/en/mechanics/yue-pet) and [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) for full command wheels and advanced tactics.

### 10. Custom Names {#custom-names}

Name overrides apply globally to all players on the server: the client input box caps at **30 bytes** (~10 CJK characters); editing `modoverrides.lua` directly on panels keeps up to **150 bytes** (~50 CJK characters), automatically truncating any excess.

<ComparisonTable label-id="custom-names">

| Option (Config Key) | Default | Notes |
| :--- | :---: | :--- |
| **Mangelune: Custom Name** (`custom_yue_name`) | `Mangelune` | Globally renames hostile [芒伊月]. |
| **Mangmire: Custom Name** (`custom_shadowmem_name`) | `Mangmire` | Globally renames hostile [荒尹沐]; automatically splits into head and body names on head-body separation and mirroring (for non-CJK names, camelCase, spaces, hyphens, or middle dots are recommended). |
| **Friendly Mangelune: Custom Name** (`custom_yue_pet_name`) | `Friendly Mangelune` | Globally renames [友善的芒伊月]. |
| **Friendly Mangelune: Custom Token Name** (`custom_yue_bond_name`) | `Radiant Will` | Globally renames [光辉意志]. |
| **Friendly Mangmire: Custom Name** (`custom_shadowmem_pet_name`) | `Friendly Mangmire` | Globally renames [友善的荒尹沐]; also splits automatically during Head Out. |
| **Friendly Mangmire: Custom Token Name** (`custom_shadowmem_bond_name`) | `Pioneer Will` | Globally renames [先驱意志]. |

</ComparisonTable>
