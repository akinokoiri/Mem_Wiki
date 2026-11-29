---
pageClass: ink-archive archive-settings
title: Server Settings
description: "Mangem world configuration (modinfo.lua: 10 collapsible groups, 68 options), difficulty presets, dual-mode inputs, and summaries of all 9 boss enhancements (with selected demos)."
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

Under **Create / Edit World → Mods → Configure**, the host tunes world-shared mechanics, numbers, and boss enhancements. Tables below follow the exact order of `modinfo.lua`'s **10 groups and 68 options** (67 active + 1 in-game guidance placeholder).

::: info Adjust Local UI, Audio & Keybinds In-Game
Jump habit, Safe Jump, Soul floating text, Buff panel and timer format, Dreadsaw/Beast audio, and all 6 skill keybindings are configured locally in-game (unlike the old version, not in server settings). Adjust them anytime under **`ESC → Options → Mangem Mod Settings`**; see [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
:::

## Collapsible Groups, Input Methods & Preset Inheritance {#config-rules}

<div class="archive-rules">

- **10 collapsible groups** click any group header on the client config screen to expand or collapse, showing the group's option count on the right plus a live counter of items changed from default (excluding "Difficulty Preset" and the "UI, Audio & Keybinds" placeholder). **Basic Settings** and **Common Switches** expand by default while the other 8 start collapsed; web hosting panels display them flat automatically.
- **Two input methods (46 options)** **40 numeric options** and **6 custom-name options** support both input methods — the client host screen accepts free typed values within bounds (out-of-range inputs display an error and stay in the input box rather than silently clamping), while cloud/Pterodactyl web panels offer **5–7** built-in preset dropdown steps (the default step is marked ` (default)` and day/minute steps include units; custom names use the cross-language placeholder `Default` in `modinfo.lua`, shown as Default on panel servers, and renaming requires editing `modoverrides.lua` directly).
- **Ranges & precision** options marked "integer" round to whole numbers; others allow up to two decimal places, while `Soul Mark: HP Factor` allows three. Ratios and probabilities use decimals (`0.2` = 20%).
- **Automatic difficulty-preset inheritance** when "Difficulty Preset" is Casual, Normal, Default, or Hard (not Custom) in `modoverrides.lua` on panel servers, runtime checks **whether each option still equals its mod default** to decide whether to apply the preset table (it does not track manual edits: for example, picking Hard while writing default `YUE_HEALTH=1000` still overrides it to `2000`; pick Custom to preserve the original default). **Exception**: `Anti-Rollback Penalty` (`mem_anti_rollback`) is read directly by the anti-rollback module without preset inheritance — selecting Hard on the in-game host screen writes it on automatically, but on panel servers setting only `preset=hard` still requires manually enabling `mem_anti_rollback`.

</div>

<p class="archive-table-note">On narrow screens, scroll tables horizontally to view input ranges, defaults, and full notes.</p>

## 1. Basic Settings {#基础设置}

Expanded by default. Covers difficulty preset, language, dialogue style, and the in-game settings pointer (5 options).

<ComparisonTable label-id="基础设置">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Difficulty Preset** (`preset`) | Casual / Normal / Default / Hard / Custom | Default | Batch-switches balance profiles; see [Difficulty Presets](#难度预设) below. |
| **Language** (`language`) | Auto / Simplified Chinese (shown in Chinese in the selector) / English | Auto | Auto follows the game client's language. |
| **Taunt Style** (`taunt_style`) | Normal / Meme | Normal | Changes low-Sanity auto-[嘲讽] dialogue style; toggle the mechanic under "Taunt & Lurking Terror" below. |
| **Speech Style** (`speech_style`) | Old (Classic) / New (Complete) | **New (Complete)** | Chooses the inspection dialogue bank; defaults to New (Complete). |
| **UI, Audio & Keybinds** (`MEM_ZhanWeiFu`) | Set In-Game (placeholder) | `0` | Guidance placeholder reminding players to open `ESC → Options → Mangem Mod Settings` in-game to adjust local options. |

</ComparisonTable>

### Difficulty Presets {#难度预设}

**"Normal" and "Default" are two different presets.** When choosing a preset, any preset-controlled option not listed individually inherits the Default preset value; manually editing any preset-controlled option switches the preset to Custom. `Soul Mark: HP Factor`, **Mangelune: Total War**, **Friendly Mangmire: CD**, **Tactics: Growth Rate**, and **Understudy: Max Hosts** are **not managed by the difficulty preset table** (switching any preset keeps your manual value); **Mangmire: In Lockstep** and **Mangmire: Soul Persist** are preset-controlled, but both are set to Off across all four presets (including Hard).

<ComparisonTable label-id="难度预设">

| Preset | Beast Mode | Stat Caps (HP/San/Hun/Soul) | Penalties, Rift & Recipes | Awakening, Taunt & Rollback | Key Boss & Companion Changes |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Casual** (`casual`) | Modern | `150 / 200 / 200 / 500` | Beast unarmed `49` / def `85%` / hunger `1.2×`; Beast & collar penalty `0%`; Rift `10%`; Death Return CD `0`; Collar Recipe Cost `Easy` (half); Ghost Fire dmg `30`; Orbit & Head Out `0.25`; Chainsaw Mark `1`; Soul Mark Soul Factor `0.5` | Awakening Off; Taunt & Lurking Terror Disabled; Anti-rollback Off | Both bosses healing `0.5×` (all 8 preset-managed boss enhancements Off); Friendly Mangelune `2000` HP / CD `0.5×` / Melee `960s`; Friendly Mangmire `2000` HP / **Friendly Erimgnam `2000` HP** / Cost `0.5×` / Both Bonuses (planar defense and Planar Entity resistance, `3`); Friendly Mangmire: CD unmanaged by presets; Body: Effect Limit `10` |
| **Normal** (`normal`) | Modern | `100 / 175 / 175 / 300` | Beast unarmed `34` / def `75%` / hunger `1.5×`; Beast & collar penalty `10%`; Rift `15%`; Death Return CD `1800s` (3.75 days); Collar Recipe Cost `Easy (0.5x)`; Ghost Fire dmg `20`; Chainsaw Mark `2`; Soul Mark Soul Factor `0.3` | Awakening On; Terror Only; Anti-rollback Off | Both bosses healing `0.75×` (all 8 preset-managed boss enhancements Off); Friendly Mangelune CD `0.75×` / Melee `960s`; Friendly Mangmire Cost `0.75×` / Planar Entity (`2`); Friendly Mangmire: CD unmanaged by presets; Body: Effect Limit `5` |
| **Default** (`default`) | Classic | `75 / 200 / 150 / 150` | Beast unarmed `30` / def `65%` / hunger `2×`; Beast & collar penalty `20%`; Rift `25%`; Death Return CD `3360s` (7 days); Collar Recipe Cost `Default` (`1.0×`) | Awakening On; Taunt & Lurking Terror Both On; Anti-rollback Off | Restores all preset-managed options to standard balance and turns off all **8** preset-managed boss enhancements (Total War defaults to Off and is unmanaged by presets) |
| **Hard** (`hard`) | Classic | `75 / 125 / 150 / 150` | Beast & collar penalty `30%`; hunger `2.25×`; Rift `25%`; Death Return CD `9600s` (20 days); Collar Recipe Cost `Hard` (`2.0×`); Orbit & Head Out `1.0`; Chainsaw Mark `5`; Soul Mark Soul Factor `0.15` | **Strict** awakening; Taunt & Lurking Terror Both On; Anti-rollback **On** (written automatically only on the in-game host screen; on panel servers setting only `preset=hard` still requires manually enabling `mem_anti_rollback`) | Mangelune `2000` HP / healing `1.2×` / Orbit Drop `25%` / **Scorched Earth On** / **Undeclared War On** (Total War unmanaged by presets); Mangmire healing `1.5×` / Wisp Overflow `50%` / **Mind Blockade On** (**In Lockstep & Soul Persist Off**); Body: Cost Mode set to Per Target |
| **Custom** (`custom`) | Per option | Per option | Per option | Per option | Strictly uses manual values with no preset inheritance |

</ComparisonTable>

## 2. Common Switches {#common-switches}

<span id="模组设置补充" class="dst-anchor"></span>

Expanded by default (8 options). Covers passive healing, collar swapping, awakening, anti-rollback, repair mode, recipe scaling, and vanilla mask-parasitism fixes.

<ComparisonTable label-id="common-switches">

| Option (Config Key) | Choices | Default | Notes |
| :--- | :--- | :--- | :--- |
| **Soul-Fueled Healing** (`mem_soul_passive_regen`) | Off / On | On | Allows spending [灵魂值] to heal out of combat when not blocked by [灵魂震荡] or similar debuffs. |
| **Safe Collar Swap** (`SAFE_COLLAR_SWAP`) | Keep Penalty / Safe Swap | Safe Swap | Swapping [封印项圈] directly with another collar skips collar-removal HP loss and stagger (manually removing a collar to enter [怨灵状态] still follows "Collar Unequip Penalty"). |
| **In-Game Skill Awakening** (`mem_skill_challenge`) | Off (`0`) / On (`1`) / Strict (`2`) | On (`1`) | Controls whether skills marked `[Sealed]` require in-game challenges and when progress counts; see below. |
| **Taunt & Lurking Terror** (`mem_taunt_mode`) | Disabled (`2`) / Terror Only (`1`) / Both On (`0`) | Both On (`0`) | Switches low-Sanity [嘲讽] and [潜伏恐惧] spawns across three modes (`Disabled` turns both off, `Terror Only` keeps only Lurking Terror, `Both On` enables both; other vanilla shadow creatures are unaffected). |
| **Anti-Rollback Penalty** (`mem_anti_rollback`) | Off / On | Off | Detects rolling back to evade normal deaths, isolated per world save; see below. |
| **Mangem Repair Mode** (`mem_repair_mode`) | Gambler (`old`) / Reverse (`new`) | Reverse | Switches [芒式修补] success-rate and cost rules: default `Reverse` has success chance `1 − target durability ratio` (**more worn = higher success chance**, with tool cost scaling by target durability); `Gambler` has success chance equal to target durability ratio (**higher durability = higher success chance**, costing 10 uses per single item or `10 × items actually repaired` for stacked perishables on success; failure consumes ten tool uses, costs 30 Sanity, with a 50% chance to spawn a 1st shadow creature, and if spawned another 50% chance for a 2nd). See [Items & Food: Repair Simulator](/en/mechanics/items#修补模拟器). |
| **Collar Recipe Cost** (`mem_recipe_difficulty`) | `Hard (2x)` (`hard`) / `Default` (`default`) / `Easy (0.5x)` (`easy`) | `Default` | Scales only extra exploration materials for [封印项圈-凝神] and [恐惧具象·封印项圈] (prerequisite collar is always 1; Lv.I/II unaffected). See [Seal Collar Recipes](/en/mechanics/equipment#等级与制作配方). |
| **Mask Parasitism Fix** (`mem_fix_parasite_logic`) | Off / On | On | Experimental fix: attempts to clear lingering parasitism marks and abnormal movement left after dying to and reviving from vanilla masked creatures. |

</ComparisonTable>

### In-Game Skill Awakening {#技能局内觉醒}

<div class="archive-rules">

- **Off (`0`)** learned skills take effect immediately with no challenge required.
- **On (`1`)** skills marked `[Sealed]` require completing their challenge, and progress can be banked before learning the skill.
- **Strict (`2`)** progress starts recording only after learning the skill.

</div>

See [Skill Tree](/en/mechanics/skilltree#def-技能局内觉醒) for all awakening challenges and `/mem` progress commands.

### [#反回档惩罚]Anti-Rollback Penalty {#反回档惩罚}

**Off** by default. When enabled, tracks only Mangem's normal deaths (voluntary [灵魂出窍] is exempt), isolated per world save session so different saves or newly reset worlds never collide; **does not trigger on Days 1–3 (`cycles <= 2`) or in newly created/reset worlds** (there is no "exempt if rolled back over 2 days" rule). Trigger odds:

- **5%**: grants [再一次的机会];
- **95%**: inflicts a random **`100%–225%`** total [灵魂震荡].

New penalties stack with unrecovered shock (each of Health, Sanity, and Soul loses at most 75% of its cap); [魂墙(技能)] only speeds recovery and does not grant immunity.

## 3. Stats & 4. Beast Form {#stats-and-beast}

Both groups start collapsed on the config screen.

### 3. Stats {#_3-属性-4-项}

<ComparisonTable label-id="_3-属性-4-项">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Max Health** (`health_max`) | `1–999` int (`50/75/100/150/200/300`) | `75` | Character base [生命值] cap. |
| **Max Sanity** (`sanity_max`) | `1–999` int (`100/125/150/175/200/250`) | `200` | Character base [理智值] cap. |
| **Max Hunger** (`hunger_max`) | `1–999` int (`100/125/150/175/200/250`) | `150` | Character base [饱食度] cap. |
| **Max Soul** (`soul_max`) | `1–999` int (`100/150/200/300/400/500`) | `150` | Character base [灵魂值] cap. |

</ComparisonTable>

### 4. Beast Form {#_4-兽化-5-项}

<ComparisonTable label-id="_4-兽化-5-项">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **[兽化状态] Combat Mode** (`mem_beast_combat_mode`) | Classic (`classic`) / Modern (`modern`) | Classic | Affects Beast unarmed range and cadence only (requires world reload): Classic `2.5` range, hold-F main body `12` frames (`2.5`/s) / detached body `8` frames (`3.75`/s); Modern `2.0` range, hold-F main body `9` frames (~`3.33`/s) / detached body `12` frames (`2.5`/s); walk-cancel CD is `7` frames (~`4.29`/s max) in both. See [Attack Cadence](/en/mechanics/core#beast-combat). |
| **[兽化状态] Penalty** (`MEM_BEAST_PENALTY`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | Max-stat share spent entering (Hunger) and leaving (Sanity; wearing a Seal Collar reduces the exit cost). |
| **[兽化状态] Damage** (`MEM_BEAST_DMG`) | `1–999` (`20/25/30/34/40/49`) | `30` | Base unarmed damage in Beast Form (fast attack speed amplifies small tweaks). |
| **[兽化状态] Defense** (`MEM_BEAST_DEF`) | `0–0.99` (`50%/60%/65%/70%/75%/80%/85%`) | `0.65` (65%) | Innate damage reduction in Beast Form (calculated separately from armor), also mitigating most DOT effects. |
| **[兽化状态] Hunger Rate** (`MEM_BEAST_HUNGER_RATE`) | `0–10` (`x1/x1.2/x1.5/x2/x2.25/x2.5/x3`) | `2.0` (x2) | Natural hunger drain multiplier in Beast Form; `0` disables natural drain. |

</ComparisonTable>

## 5. Soul Skills (Including Head Out) {#灵魂与刻印}

<span id="机制结算设置" class="dst-anchor"></span><span id="分头行动" class="dst-anchor"></span>

Collapsed by default (10 options). Covers Ghost Fire, Soulfire Orbit, Dreadsaw Mark Mode, Head Out upkeep, and detached body hit resolution.

<ComparisonTable label-id="灵魂与刻印">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **[鬼火] Cast Cost** (`GHOST_FIRE_COST`) | `0.01–100` (`1/2/3/5/8/10`) | `5` | Soul spent casting [鬼火] barehanded. |
| **Ghost Fire Damage** (`GHOST_FIRE_DMG`) | `1–100` (`5/10/15/20/25/30`) | `10` | Applies to friendly, hostile, and [四象离魂] base [鬼火] damage; [友善的芒伊月]'s Ghost Fires deal **`×0.5`** (half) of this base value. |
| **Soulfire Orbit Drain** (`SXLH_DRAIN_RATE`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | Soul drained per second while [四象离魂] is active; `0` disables continuous drain. |
| **Soulfire Orbit Hit Cost** (`SXLH_COLLISION_COST`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | Base Soul spent per orbiting Ghost Fire hit; during [分头行动] / [身体力行], both rings check separately at half cost per hit. |
| **Chainsaw Mark Cost** (`mem_dj_soul_cost`) | `0.01–999` (`1/2/3/4/5/8/10`) | `3` | Soul spent per hit in [刻印形态] to apply [魂魄刻印]; also scales kill and [闪萤] Soul refunds. |
| **Soul Mark: Soul Factor** (`MARK_SOUL_CONSTANT`) | `0.01–1` (`0.05/0.1/0.15/0.2/0.3/0.5`) | `0.2` (20%) | When the detonator (or the living Boss anchored by a hostile unit) has [灵魂值], applies the soft cap to its missing Soul, multiplies by this factor and stacks, then adds stack base damage (see [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) for the full formula). |
| **Soul Mark: HP Factor** (`MARK_HEALTH_CONSTANT`) | `0.001–1` three decimals (`0.01/0.02/0.03/0.05/0.08/0.1`) | `0.02` (2%) | When the detonator (or the living Boss anchored by a hostile unit) lacks [灵魂值], applies the soft cap to its missing Health, multiplies by this factor and stacks, then adds stack base damage; also applies to [荒尹沐] and followers and is unmanaged by difficulty presets. |
| **Head Out Drain Rate** (`SPLIT_DRAIN_RATE`) | `0–50` (`0/0.25/0.5/0.75/1/1.5/2`) | `0.5` | Soul drained per second during [分头行动] or [身体力行] (Casual `0.25` / Hard `1.0`); `0` disables drain. |
| **Body: Effect Limit** (`mem_gjr_aoe_limit`) | `1–15` int (`1/2/3/5/10/15`) | `1` | Caps how many targets per AOE attack trigger on-hit bonus effects (such as Soul drain, marks, combo) without capping splash damage itself: on the detached body the cap includes the primary target (at one, main target only), whereas on Mangem's own area swings the primary mark resolves separately and the cap counts additional secondary targets. |
| **Body: Cost Mode** (`mem_gjr_aoe_durability_drain`) | `Once/Attack` (1 charge per swing) / `Per Target` | `Once/Attack` (1 charge per swing) | Whether AOE swings charge once (1 billing per attack regardless of target count) or separately for each effect-triggered target (bounded by the effect limit above): under `Per Target`, the detached body spends extra Dreadsaw durability and Soul on eligible secondary marks, while on Mangem's own area swings (with enough Soul) she can pay for both the primary mark and additional secondary marks up to the cap, and secondary-target Wraith healing pays its own resource cost. |

</ComparisonTable>

## 6. Death & Penalties {#death-penalties}

Collapsed by default (3 options). Controls Death Return cooldown, Soul Rift per death, and collar removal cost.

<ComparisonTable label-id="death-penalties">

| Option (Config Key) | Input Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Death Return Cooldown** (`revive_cd`) | `0–99999` s int (`None / 2 / 3.75 / 7 / 10 / 20 days`) | `3360` s (7 days) | Personal cooldown after using [死亡回归]. |
| **Death Soul Rift** (`SOUL_RIFT_PER_DEATH`) | `0–0.75` (`0%/5%/10%/15%/20%/25%`) | `0.25` (25%) | [灵魂裂痕] max-Soul loss added per death (Casual `10%` / Normal `15%` / Default & Hard `25%`), capped at `75%` from death sources (never lowering a higher existing rift from crafting corpses, etc.); [魂墙(技能)] exemption unchanged. |
| **Collar Unequip Penalty** (`MEM_xq_health`) | `0–0.99` (`0%/5%/10%/15%/20%/30%`) | `0.2` (20%) | Base max-HP share deducted when removing Lv.I [封印项圈] to enter [怨灵] (halved for Lv.II / [封印项圈-凝神], waived for [恐惧具象·封印项圈]; non-lethal, leaving 1 Health if the deduction meets or exceeds current Health); setting to `0%` waives only HP loss while keeping the transformation stagger. |

</ComparisonTable>

## 7. Mangelune Boss & 8. Mangmire Boss {#boss-强化设置}

<div class="section-lead">

Both groups start collapsed, tuned for solo vanilla / Uncompromising Mode play — scale up for multiplayer or high-power modpacks. All **9** special boss enhancements default to off (`0` for probabilities); see each boss's authoritative page for full mechanics and numbers.

</div>

### 7. <DSTIcon icon="yue" />Mangelune Boss {#芒伊月}

<ComparisonTable label-id="芒伊月">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Boss Cooldown Time** (`BOSS_COOLDOWN_TIME`) | `1–999` days int (`3/5/10/15/20/30 days`) | `10` days | [位面封锁] cooldown after spawning a parasitic boss, shared across Lunar/Shadow and tracked separately for Forest and Caves (during lockdown [潜伏恐惧] spawn rate is `×20%` and innate spawn planar buffs are removed, though active Shadow Rifts on the shard still grant rift planar offense/defense); failed parasitism triggers no cooldown. |
| **Mangelune: Max Health** (`YUE_HEALTH`) | `100–50000` int (`1000/1500/2000/3000/5000/8000/10000`) | `1000` | Boss maximum Health. |
| **Mangelune: Healing** (`YUE_REGEN_MULTIPLIER`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.2/x1.5/x2`) | `1` (x1) | Scales out-of-combat, catch-breath, Salt Crystal / Brightshade Husk (`20% × mult`), and arriving [修复型虚影] (`6% × mult`) healing; transition stops spawning gestalts at 40% HP or 30 seconds and waits for in-flight gestalts to settle (forcing remaining ones away at 60 seconds latest) before waking, so this multiplier indirectly affects transition duration; only the **54-second** near-death countdown is fixed. |
| **Mangelune: Orbit Drop** (`WARTIME_REINFORCEMENTS`) | `0–1` (`0%/10%/25%/50%/75%/100%`) | `0` (0%) | Chance when Lunar Support is off cooldown and [月能激光] (P1) or [天基激光] (P2, both target sweeps and self-targeted strikes) fires to trigger an extra meteor airstrike ([启迪袭击阵列]) dropping [常规型敌意虚影-耀斑]; uses solo count when "Total War" is off and scales with nearby players only when "Total War" is on. |
| **Mangelune: Total War** (`AREA_LOCK_ENABLED`) | Off / On | Off | Ranged and laser attacks prioritize valid living player primary targets and select additional players within **30 units** (up to **4 living players** total), turns single-target melee into AOE, and strengthens [W.A.R.B.I.S.盔甲-过载], [月光龙鳞甲-碎晶], and [修复型虚影] interception difficulty. |
| **Mangelune: Scorched Earth** (`BEAM_BURN_SETTING`) | Off / On | Off | Boss [天基激光] leaves Lunar Energy Tiles at impact points and along sweep paths; all tiles laid by a volley share a **45-second** expiry counted from that volley's start (later tiles keep only the remaining time; unlike the old version, this does not trim laser telegraphs, which are controlled separately by "Undeclared War" below). |
| **Mangelune: Undeclared War** (`BEAM_UNDECLARED_WAR`) | Off / On | Off (On in Hard) | Trims sweep and spiral telegraphs for Boss [天基激光] only (player-side tactical and bond lasers unaffected); see [Mangelune: Undeclared War](/en/mechanics/yue#moon-undeclared-war). |
| **Orbital Laser: Damage** (`TENKI_BEAM_DAMAGE`) | `1–9999` int (`50/75/100/150/200/300/500`) | `100` | **Uniformly scales** base [天基激光] damage for both Boss and player follower tactical/token strikes; resolved at **0.5×** vs players (including Head Out entities), [荒尹沐], [芒伊月], and both bosses' friendly variants (excluding [友善的沐尹荒]), with player-side lasers applying an additional **0.2×** vs own-side units, and halved again in Caves. |
| **Lunar Laser: Base DPS** (`LUNAR_BEAM_DPS`) | `1–9999` int (`25/35/50/75/100/150/200`) | `50` | **Uniformly scales** base [月能激光] DPS for both Boss and both empowered tiers of [引导信标] "Halo - Enlightened"; uses the same half-damage list, player-side `0.2×` friendly-fire multiplier, and Cave halving as above; see [Mangelune: Lunar Laser](/en/mechanics/yue#moon-p1-3) and [Guidance Beacon](/en/mechanics/yue-pet#def-引导信标). |

</ComparisonTable>

<ShowcaseBlock video="/videos/66hl_web.webm">

#### Orbit Drop {#_66号令}

When raised, both [芒伊月]'s Phase One tracking [月能激光] and Phase Two [天基激光] (target sweeps and self-targeted strikes alike) can follow up when support triggers with an extra meteor airstrike ([启迪袭击阵列]) dropping [常规型敌意虚影-耀斑]; scales with nearby player count only when "Total War" is on (fixed at solo tier when off), and inactive during the near-death phase.

See [Mangelune: Orbit Drop](/en/mechanics/yue#moon-order-66) for trigger rules and player scaling.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/qmzz_web.webm">

#### Total War {#全面战争}

Strengthens [芒伊月]'s pressure against multiple players: ranged and laser attacks prioritize valid living player primary targets and select additional players within **30 units** (up to **4 living players** total), turns melee into AOE, and simultaneously strengthens [W.A.R.B.I.S.盔甲-过载], [月光龙鳞甲-碎晶], and [修复型虚影] interception difficulty.

See [Mangelune: Total War](/en/mechanics/yue#moon-total-war) for full rules and armor scaling.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/zyjt_web.webm">

#### Scorched Earth {#灼夷焦土}

When enabled, [芒伊月]'s [天基激光] lays Lunar Energy Tiles at impact points and along sweep paths; all tiles laid by a volley share a **45-second** expiry counted from that volley's start (later tiles keep only the remaining time; 25 Lunar Burn DPS and drowsiness slow, halved in Caves; unlike the old version, sweep telegraph trimming is controlled separately by "Undeclared War").

Player follower lasers never leave Lunar Energy Tiles. See [Mangelune: Scorched Earth](/en/mechanics/yue#moon-scorched-earth) for exact rules and exemptions.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/yue-undeclared-war.webm">

#### Undeclared War {#不宣而战}

When enabled, [芒伊月]'s Orbital Laser sweeps hide standard ground warning arrows and charge rings; tracking spirals hide overhead columns during tracking while keeping breathing ground foot-sparks on select beams, then drop sky lines from above with ground area rings and brightening foot-sparks upon entering the **0.8-second** lock-on telegraph.

See [Mangelune: Undeclared War](/en/mechanics/yue#moon-undeclared-war) for full charge-audio cues and spiral beam-drop / retraction details.

</ShowcaseBlock>

### 8. <DSTIcon icon="shadowmem" />Mangmire Boss {#荒尹沐}

<ComparisonTable label-id="荒尹沐">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Mangmire: Max Health** (`SHADOWMEM_HEALTH`) | `100–50000` int (`500/1000/1500/2000/3000`) | `1000` | Boss max HP; **large increases are not recommended**, as higher missing HP amplifies her [魂魄刻印] detonation bursts. |
| **Erimgnam: Max Health** (`MINION_HEALTH`) | `10–10000` int (`150/250/400/500/750/1000`) | `250` | Hostile [沐尹荒] and materialized [寄生幻影] max HP; while linked to a living Boss, their [魂魄刻印] detonations anchor uniformly to the Boss's main body (or P2 head) missing HP, falling back to own missing HP only when unlinked or self-anchored. |
| **Mangmire: Healing** (`SHADOWMEM_REGEN_MULTIPLIER`) | `0.01–10` (`x0.5/x0.75/x1/x1.5/x2/x3/x5`) | `1` (x1) | Scales P1 out-of-combat regen, P2 head passive self-heal, [编织梦魇] sacrifice heal, and mark-kill healing. |
| **Mangmire: Soul Echo** (`SHADOWMEM_REUNION_CHANCE`) | `0–1` (`0%/5%/10%/25%/50%/100%`) | `0` (0%) | Chance to spawn an autonomous P2 [沐尹荒] beside a living non-ally hit by Mangmire's homing Ghost Fires (including eligible piercing hits) or straight ranged-counter shots (non-player bouncing Ghost Fires do not trigger it). |
| **Mangmire: Wisp Overflow** (`SHADOWMEM_SOUL_DISSIPATION_CHANCE`) | `0–1` (`0%/10%/25%/50%/75%/100%`) | `0` (0%) | Chance on eligible hits (`≥ 10` single-hit damage) to fire an extra relay [鬼火] to an ally. |
| **Mangmire: Mind Blockade** (`SHADOWMEM_INVISIBLE_PRESENCE`) | Off / On | Off | Visibility of P2 [沐尹荒], [编织梦魇], and materialized [寄生幻影] fades smoothly along the Sanity/Enlightenment curve; enabling removes aggro force-reveal and prevents lucid players (not insane, not wearing Nightmare Amulet, not in high Enlightenment, and not under forced Enlightenment from wearing a fully jeweled Enlightened Crown) from clicking, F-targeting, or force-attacking. |
| **Mangmire: In Lockstep** (`MEM_SHADOWMEM_ALWAYS_SYNC`) | Off / On | Off | Multiplayer pressure option (off across all four presets): projects [寄生幻影] under nearby living players during combat and materializes them when conditions are met (retaining Phase One's original shadows, while the P2 headless body draws them to echo moves; server-driven, unaffected by local "Visual interference", and disables purely cosmetic random mask shadows); see [Mangmire: Parasitic Phantom](/en/mechanics/shadowmem#def-寄生幻影). |
| **Mangmire: Soul Persist** (`SHADOWMEM_SOUL_CONTINUATION`) | Off / On | Off | Multiplayer anti-focus defense (off across all four presets, active on P1 main body and P2 head): living [编织梦魇] summons absorb raw damage at a boosted multiplier; with no summons, consumes in-flight homing [鬼火] to mitigate direct-hit damage. With Soul Persist enabled, the early-recall threshold for in-flight homing Ghost Fires is 15 regardless of surviving summons (10 when off); see [Mangmire: Soul Persist](/en/mechanics/shadowmem#shadow-soul-continuation). |

</ComparisonTable>

<ShowcaseBlock reverse video="/videos/lhhs_web.webm">

#### Soul Echo {#灵魂回声}

Whenever [荒尹沐]'s homing Ghost Fires (including eligible piercing hits) or straight ranged-counter shots hit a living non-ally (such as a player), rolls to spawn **1 autonomous P2 [沐尹荒]** nearby; non-player bouncing Ghost Fires, absorbed projectiles, and parried projectiles do not trigger this.

See [Mangmire: Soul Echo](/en/mechanics/shadowmem#shadow-soul-echo) for exact rules and exceptions.

</ShowcaseBlock>

<ShowcaseBlock video="/videos/yhys_web.webm">

#### Wisp Overflow {#幽火溢散}

Whenever [荒尹沐]'s main body, P2 head, body, P2 shadows, or materialized [寄生幻影] survive taking `≥ 10` single-hit damage from a player or direct follower while off cooldown and an eligible relay ally exists, rolls to launch an extra relay [鬼火] to that ally (untargetable Phase One shadows excluded).

See [Mangmire: Optional Combat Settings](/en/mechanics/shadowmem#shadow-settings) for thresholds and cooldowns.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/rzzd_web.webm">

#### Mind Blockade {#认知遮断}

P2 [沐尹荒], [编织梦魇], and materialized [寄生幻影] already fade smoothly in and out along a Sanity/Enlightenment curve; when off, lucid players (neither insane, wearing Nightmare Amulet, nor in high Enlightenment—merely stepping into an Enlightenment zone without reaching the high-Enlightenment threshold still counts as lucid) can still retaliate via force-attacks or aggro reveal. When enabled, forced reveal on local-player aggro is removed, and lucid players **cannot click-attack, F-target, or Ctrl+F force-attack them**, requiring low Sanity (insanity), a Nightmare Amulet, high Enlightenment, or wearing a fully jeweled Enlightened Crown to engage.

See [Mangmire: Mind Blockade](/en/mechanics/shadowmem#shadow-cognitive-blockade).

</ShowcaseBlock>

<ShowcaseBlock video="/videos/rysx_web.webm">

#### In Lockstep {#如影随形}

When enabled, [荒尹沐] projects [寄生幻影] beneath nearby living players during combat and materializes them to flank and fire Ghost Fire, while her P2 headless body draws them to echo sweeps and dashes.

See [Mangmire: Parasitic Phantom](/en/mechanics/shadowmem#def-寄生幻影) for player caps, charging, light-triggered materialization, and combat rules.

</ShowcaseBlock>

<ShowcaseBlock reverse video="/videos/shadowmem-soul-continuation.webm">

#### Soul Persist {#灵魂续行}

When enabled, [荒尹沐]'s P1 main body and P2 floating head redirect direct hits to surviving [编织梦魇] summons at a boosted multiplier, or consume airborne homing [鬼火] for a damage-mitigation shield when no summons are active; independently of whether summons are alive, enabling this option also raises the airborne homing Ghost Fire batch early-recall threshold from **10** to **15**.

See [Mangmire: Soul Persist](/en/mechanics/shadowmem#shadow-soul-continuation) for Woven Nightmare boosted damage absorption, in-flight homing Ghost Fire mitigation, and early recall details.

</ShowcaseBlock>

## 9. Companions & 10. Custom Names {#随从相关}

Both groups start collapsed. Boss-specific options do not directly apply to friendly followers; shared Ghost Fire damage, Orbital Laser damage, Lunar Laser damage, and Soul Mark factors are in their groups above.

### 9. Companions {#友善的芒伊月}

<span id="友善的荒尹沐" class="dst-anchor"></span>

<ComparisonTable label-id="随从相关">

| Option (Config Key) | Choices / Range (Panel Steps) | Default | Notes |
| :--- | :--- | :---: | :--- |
| **Friendly Mangelune: HP** (`YUE_PET_HEALTH`) | `100–50000` int (`600/1000/1500/2000/3000/5000`) | `1000` | [友善的芒伊月] max Health. |
| **Friendly Mangelune: CD** (`YUE_PET_CD`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Cooldown multiplier across both standard wheel orders and Enlightened Crown [引导信标] tactics (does not scale the fixed 3-second Channel toggle/break cooldown). |
| **Friendly Mangelune: Melee** (`YUE_PET_P2_TIME`) | `1–99999` s int (`2/4/8/12/16/24 min`) | `480` s (8 min) | Glass Cutter melee duration (Brightshade Sword is 2×); destroys the held weapon on expiry. |
| **Friendly Mangmire: HP** (`SHADOW_PET_HEALTH`) | `100–50000` int (`500/1000/1500/2000/3000/5000`) | `1000` | [友善的荒尹沐] main body max Health. |
| **Friendly Erimgnam: HP** (`SHADOW_PET_MINION_HEALTH`) | `10–10000` int (`100/250/500/1000/2000`) | `250` | [友善的沐尹荒] max Health. |
| **Friendly Mangmire: Cost** (`SHADOW_PET_COST`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales Soul costs and refunds across standard mode and Soul Chessmaster shadow/body summons (unlike the old version, summoning does not consume held-item durability). |
| **Friendly Mangmire: CD** (`SHADOW_PET_CD`) | `0.01–10` (`x0.25/x0.5/x0.75/x1/x1.5/x2`) | `1` (x1) | Scales command cooldowns and the 40-second shadow re-summon cooldown while wearing `Sage's Masque` (Soul Chessmaster mode); does not affect Health-to-wisp stockpiling speed or the 29-second duration of "Long Think"; unmanaged by difficulty presets. |
| **Friendly Mangmire: Planar** (`shadowmem_planar_buff`) | No Bonus (`0`) / +10 Planar Def (`1`) / Planar Entity (`2`) / Both Bonuses (`3`) | No Bonus (`0`) | Grants planar defense and/or Planar Entity Resistance to [友善的荒尹沐] and her derivatives. |
| **Tactics: Growth Rate** (`TACTICS_GROWTH_MULT`) | `0–10` (`x0.5/x0.75/x1/x1.5/x2/x3`) | `1` (x1) | Scales effective growth multiplier for both [引导信标] (crafted equipment types) and Soul Chessmaster (revenant kill compendium); affects resolved values only without changing saved counts; entering `0` zeroes both crafted-equipment and compendium count contributions (Soul Chessmaster holding a fully corrupted King's Staff still receives its bonus effective count). |
| **Understudy: Max Hosts** (`UNDERSTUDY_MAX_HOSTS`) | `0–50` int (`0/3/5/10/15/20`) | `10` | Maximum Understudy creatures one player can command at once (setting to `0` prevents placing [替身面具] on new creatures). See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具). |

</ComparisonTable>

See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet) and [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) for full command wheels and advanced tactics.

### 10. Custom Names {#custom-names}

Name overrides apply globally to all players on the server: `modinfo.lua` uses the cross-language default placeholder `Default` (shown as localized Default on panel servers), and at runtime `Default`, its localized label, an empty string, and default Chinese/English names are all treated as uncustomized and automatically follow the active mod language. The client host input box caps at **30 bytes** (~10 CJK characters); editing `modoverrides.lua` directly on panel servers keeps up to **150 bytes** (~50 CJK characters), automatically truncating excess at valid UTF-8 character boundaries.

<ComparisonTable label-id="custom-names">

| Option (Config Key) | Default | Notes |
| :--- | :---: | :--- |
| **Mangelune: Name** (`custom_yue_name`) | `Default` (`Mangelune`) | Globally renames hostile [芒伊月]. |
| **Mangmire: Name** (`custom_shadowmem_name`) | `Default` (`Mangmire`) | Globally renames hostile [荒尹沐]; splits by word segments into head and body names during head-body separation, and reverses segment order for shadow names (indivisible words stay intact; for non-CJK names, camelCase, spaces, underscores, hyphens, or middle dots are recommended). |
| **Friendly Mangelune: Name** (`custom_yue_pet_name`) | `Default` (`Friendly Mangelune`) | Globally renames [友善的芒伊月]. |
| **Friendly Mangelune: Bond** (`custom_yue_bond_name`) | `Default` (`Radiant Will`) | Globally renames [光辉意志]. |
| **Friendly Mangmire: Name** (`custom_shadowmem_pet_name`) | `Default` (`Friendly Mangmire`) | Globally renames [友善的荒尹沐]; the main body keeps the full name, while the detached body and spawned shadows split/mirror by the same word-segment rules. |
| **Friendly Mangmire: Bond** (`custom_shadowmem_bond_name`) | `Default` (`Pioneer Will`) | Globally renames [先驱意志]. |

</ComparisonTable>
