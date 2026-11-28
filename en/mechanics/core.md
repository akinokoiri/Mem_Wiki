---
pageClass: ink-archive
title: Character Mechanics
description: Mangem's core stats, Soul and Soul Pool, death and revival penalties, three forms, Wraith Halo, and Ghost Fire rules.
outline: [2, 3]
prev:
  text: What's New
  link: /en/mechanics/whats-new
next:
  text: Equipment
  link: /en/mechanics/equipment
---

<script setup>
import SoulContinuationSimulator from '../../.vitepress/theme/components/SoulContinuationSimulator.vue'
import GhostFireDemo from '../../.vitepress/theme/components/GhostFireDemo.vue'
</script>

<header class="archive-profile-heading">

<span id="一、-基础属性与常驻机制" class="dst-anchor"></span>

# Mangem {#芒伊木}

<p class="archive-lead">Title: Phantom Fox Illusion · Core stats, Soul resource, death/revival, and three forms</p>
<img class="archive-avatar" src="/mem_card.webp" alt="Mangem character portrait" width="88" height="130" />

</header>

<SectionRail :items="[
  { id: 'core-stats', label: 'Core Stats' },
  { id: 'death-revival', label: 'Death & Revival' },
  { id: 'three-forms', label: 'Three Forms' },
  { id: 'form-synergy', label: 'Form Stacking & Ghost Fire' }
]" />

<CharacterDossier
  name="Mangem"
  image="/mem_card.webp"
  :stats="[
    { label: 'Health', value: '75', icon: '/icons/icon_health.webp' },
    { label: 'Sanity', value: '200', icon: '/icons/icon_sanity.webp' },
    { label: 'Hunger', value: '150', icon: '/icons/icon_hunger.webp' },
    { label: 'Soul', value: '150', icon: '/icons/icon_soul.webp' }
  ]"
  attack="×0.5"
  starting-item="Seal Collar Lv.I (Collar Slot · 14-Slot Inventory)"
/>

In vanilla and near-vanilla environments, Mangem is designed as a survival character with many tools but low individual baselines: human form attacks at only `×0.5`, requiring switching across [灵魂值], [兽化], and [怨灵], paired with [封印项圈] and [电锯惊魂].

- **Skin**: "Mangem - Phantom Apparition".
- **Inventory & equipment slots**: base inventory has **14 slots**, plus a **dedicated collar slot** accepting only [封印项圈]; the native head slot equips hats directly. See [Equipment](/en/mechanics/equipment#collar-slot).

## Core Stats {#core-stats}

<div class="section-lead">

Beyond Health, Hunger, and Sanity, Mangem wields [灵魂值] replenished by overhealing, skills, and dishes, converting back into Health out of combat; she has innate shadow affinity and [嘲讽]s nearby creatures at low Sanity.

</div>

### [#灵魂值系统]Soul {#灵魂值系统}

Mangem's unique energy resource, replenished by dishes, skills, or overflow healing. [休养死息] raises conversion efficiency across overhealing, out-of-combat regeneration, death conversion, and crafting exchanges simultaneously.

<SoulCycleDiagram />

#### Soul Pool & Soul {#灵魂池与灵魂值}

[#灵魂池]**Soul Pool** stores overflow healing received at full Health: overflow enters the pool at the base conversion rate in the [conversion table](#conversion-label) below.

[#灵魂值]Resources in the pool repair [灵魂裂痕] 1:1 first, then gradually release into active [灵魂值]. Release speed is **0.1 + Pool × 3%** per second — the fuller the pool, the faster it releases; around **30–40 points**, release reaches roughly **1 point/s**.

#### Out-of-Combat Healing, Death Conversion & Invincibility Protection {#生命维持、死亡转换与无敌保护}

- **Out-of-combat healing**: while out of combat and eligible to heal, spends **2 [灵魂值]** per second to restore Health at the base conversion rate. Enters a **10-second** cooldown after taking damage and pauses during [灵魂震荡] or when Soul falls below **3 points** (resuming once Soul recovers to 3 or higher).
- **Death conversion**: on death, remaining `Health` converts into [灵魂值] at the base conversion rate.
- **No Soul loss while invulnerable**: while invulnerable (including brief i-frames) or teleporting, all negative Soul deductions, ongoing Soul-draining states (such as Head Out and Soulfire Orbit), and new [灵魂裂痕] do not take effect.

#### Health / Soul Conversion Reference {#conversion-label}

Values below are defaults. **Crafting-bar two-way exchange** always costs **20 points** and takes an extra **10%** yield loss on top of the base conversion rate (`20 × base rate × 0.9`). While Soul recovery is blocked (such as during [灵魂震荡]), crafting is **blocked outright with a reason message** so resources are not wasted; Creative Mode (free crafting) does not deduct Soul.

<ComparisonTable label-id="conversion-label">

| Restful Death | Base Conversion Rate | Soul Spent / s | Health Healed / s | Crafting Cost | Crafting Yield |
|---|---:|---:|---:|---:|---:|
| Not learned | 30% | 2 | 0.6 | 20 | 5.4 |
| Level I | 50% | 2 | 1.0 | 20 | 9.0 |
| Level II | 70% | 2 | 1.4 | 20 | 12.6 |

</ComparisonTable>

Learning [顷刻炼化] restores Soul on barehanded hits, and [融魂术] restores Soul on killing large souled creatures; certain [食物] also replenish Soul.

### Shadow Affinity & Fear of Darkness {#暗影亲和与畏惧黑暗}

Mangem has innate `Shadow Affinity`: she sees the true names of creatures like Ink Blights, understands Shadow Reapers, and can craft `Nightmare Fuel` from `Dark Petals` **without a prototyping station**.

#### [#嘲讽]Low-Sanity Taunt {#低理智嘲讽}

<p class="archive-rule-summary"><span>Sanity &lt; <strong>50%</strong></span><span>Rolls every <strong>15–30 s</strong></span><span><strong>40%</strong> insane, else <strong>20%</strong></span><span>Taunts within <strong>20 units</strong></span></p>

Triggers checks whenever `Sanity` is **below 50%**:

- **Frequency & chance**: rolls every **15–30 seconds**; **40%** chance to [嘲讽] while insane, otherwise **20%**.
- **Radius**: creatures within **20 units**; shrinks to **8 units** with [幽灵体质], and halves again during [分头行动].
- **Paired spawn check**: the same check independently rolls whether [潜伏恐惧] spawns; see [Spawn Conditions](/en/mechanics/enemies#terror-spawn-conditions).

#### Darkness Pressure {#黑暗压力}

Standing in pitch darkness at night or in the Caves while the world is not under [位面封锁] gradually accumulates pressure, inducing auditory/visual hallucinations.

## Death & Revival {#death-revival}

<div class="section-lead">

Mangem leaves [芒芒的尸体] instead of a skeleton on death; as a ghost she can right-click anchors on the map to teleport and haunt to revive.

</div>

### Ghost Traits & Mechanics {#鬼魂特质与机制}

<div class="media-float-section">

<MediaCard position="right" manual src="/mechanics/ghost-map-right-click.png" caption="Right-clicking on the map as a ghost to teleport" width="280px" :intrinsic-width="412" :intrinsic-height="252" />

#### Death Changes & Ghost Speech {#死亡变化与鬼魂双轨台词}

- **Death conversion**: remaining `Health` converts to [灵魂值] at **30% / 50% / 70%**.
- **Death butterfly**: normal deaths have a **20%** chance to spawn a Butterfly; [灵魂出窍] does not.
- **Ghost speech**: when speaking as a ghost, **only the speaker** sees the original text, while **all other players** (regardless of character or whether they are also ghosts) see `"ooOoooO"`.

#### Ghost Movement & Map Teleport {#鬼魂移动与地图传送}

Ghosts gain **+200% movement speed** and can reveal unexplored map areas. Open the map and right-click any valid [芒芒的尸体], [芒芒的坟墓], [狐狸的凶宅], or [归途之花] to teleport directly (unlike the legacy version, this is now a base ability and does not require [落叶归根]; still subject to standard map-teleport rules).

</div>

#### Haunting Revival & Stat Inheritance {#作祟复活与属性继承}

When haunting [芒芒的尸体] to revive:

- **Soul**: retains all [灵魂值] from death.
- **Sanity & Hunger**: inherited proportionally based on corpse freshness and embalming upgrade.
- [#最低三维比例]**Minimum Revival Stat Ratio**: any revival keeps at least **25%** of Health, Sanity, and Hunger, further increased by [死亡回归], grave revival, or [尸体防腐核心].
- **Masked creature interaction**: if slain by a creature wearing a `Herald of Tenebrau` mask, the corpse turns into a vanilla `Possessed Corpse`, where each haunt has a **40%** chance to revive (identical to haunting your own corpse).

### [#死亡复活惩罚]Death & Revival Penalties {#死亡复活惩罚}

<details class="archive-author">
<summary>Author's Note</summary>

This was added purely for supposed "game balance"; narratively it's quite forced.

</details>

<span id="def-灵魂震荡" class="dst-anchor"></span><span id="def-灵魂裂痕" class="dst-anchor"></span>

- **[灵魂震荡]**: reviving from a normal death (not [灵魂出窍]) adds a combined 125% reduction across Health, Sanity, and Soul caps (up to 225% cumulative, 25% floor per stat) and lowers movement, attack, and work efficiency; fades over time or clears immediately via `Telltale Heart` or `Shadow Atrium`.
- **[灵魂裂痕]**: every death (including [灵魂出窍]) reduces max Soul — Casual **10%** / Normal **15%** / Default **25%** (legacy 5% out-of-combat detachment exception removed), capped at **75%**; repaired 1:1 first by [灵魂池], while [魂墙(技能)] blocks Soul Rift from death and revival.
- **[死亡回归]**: reviving during its window prevents new shock and clears prior [灵魂震荡]; [魂墙(技能)] doubles shock recovery speed.

See [Status Effects: Death & Revival](/en/mechanics/statuses#死亡与复活) for full ratios and cures.

<span id="def-复生虚弱" class="dst-anchor"></span><span id="def-澎湃心核" class="dst-anchor"></span><span id="def-永恒心核" class="dst-anchor"></span>

::: info Legacy Mechanics Removed
`Resurrection Weakness`, `Surging Heart Core`, `Eternal Heart Core`, and their triggers have been removed; anchors remain here for historical reference only.
:::

### Death & Revival Skills {#死亡与复活相关技能}

<div class="media-float-section">

<MediaCard position="right" manual src="/videos/ghost-return-demo.webm" caption="Out of Body Experience and Death Return (with ink status bar, Second Person prompts, and key hints)" width="420px" :intrinsic-width="640" :intrinsic-height="452" />

#### [#灵魂出窍]Out of Body Experience {#灵魂出窍}

Press <kbd>C</kbd> while alive to die voluntarily **without dropping items**. Reviving from detachment **adds no new [灵魂震荡]**, though it still adds [灵魂裂痕] per current difficulty (blocked by [魂墙(技能)]). During [分头行动], <kbd>C</kbd> instead **reattaches**.

<SecondPersonCue scene="detach" />

#### [#死亡回归]Death Return {#死亡回归}

Press <kbd>X</kbd> as a ghost to open a **10-second** revival window (default cooldown **7 days**). Reviving by any method during this window clears [灵魂震荡], grants 30 seconds of [再一次的机会], and adds **+25%** to [最低三维比例].

In human form or [怨灵] mode, pressing <kbd>X</kbd> reports remaining Death Return cooldown; in [兽化], <kbd>X</kbd> toggles [捕猎姿态].

<span id="def-再一次的机会" class="dst-anchor"></span>

See [Status Effects](/en/mechanics/statuses#def-再一次的机会) for full [再一次的机会] parameters.

</div>

## Three Forms {#three-forms}

<div class="section-lead">

Mangem's baseline is **Human**; press <kbd>V</kbd> for [兽化]; remove [封印项圈] from the collar slot for [怨灵]. **Beast Form and Wraith Mode can stack simultaneously** — see [Form Stacking](#form-synergy).

</div>

### 1. Human Form {#_1-人类形态}

**0.5 attack multiplier**, no extra upkeep or equipment restrictions; ideal for base management and crafting.

<section class="beast-guide" aria-label="Beast Form">

### [#兽化]<DSTIcon icon="beast" />2. Beast Form {#_2-兽化形态-狐狸}

Press <kbd>V</kbd> to enter Beast Form. Excels at mobility, barehanded combat, and gathering, but enforces an equipment whitelist and doubles hunger drain.

<nav class="archive-section-index" aria-label="Beast Form section links">

[Stats & Combat Mode](#beast-attributes) · [Equipment Rules](#beast-equipment) · [Eating & Poisoning](#beast-food) · [Jump](#def-跳跃) · [Hunting](#def-捕猎姿态) · [Stash Food](#def-藏食物) · [Skill Bonuses](#beast-talents)

</nav>

Entering and leaving immediately deduct resources as a share of maximum (default 20%, configurable in Server Settings):

| Timing | Cost | Reduction |
| :--- | :--- | :--- |
| Enter Beast Form | **20%** of max <DST icon="hunger">Hunger</DST> | None |
| Leave Beast Form | **20%** of max <DST icon="sanity">Sanity</DST> | With [封印项圈] in the collar slot: Lv.II and Seal Collar Lv.III - Shadow ([暗项圈]) halve to **10%**, and Seal Collar Lv.III - Lunar ([月项圈]) **removes it completely** (see [Equipment](/en/mechanics/equipment#seal-collar)) |

<span id="兽化数值强化"></span>

#### Attributes & Passive Changes {#beast-attributes}

<div class="beast-stats">
<dl class="dossier-stats">
<div><dt>Unarmed Damage</dt><dd><img src="/icons/icon_damage.webp" alt="" width="28" height="28" />30</dd></div>
<div><dt>Hunger Drain</dt><dd><img src="/icons/icon_hunger.webp" alt="" width="28" height="28" />+100%</dd></div>
<div><dt>Move Speed</dt><dd>+35%</dd></div>
<div><dt>Damage Reduction</dt><dd>+65%</dd></div>
</dl>
<dl class="dossier-facts">
<div><dt>Attack Multiplier</dt><dd>1.0</dd></div>
<div><dt>Unarmed Range</dt><dd>Classic 2.5 / Modern 2.0</dd></div>
<div><dt>Barehanded Dig</dt><dd>2.0 s (was 2.5 s)</dd></div>
</dl>
</div>

Unarmed damage, damage reduction (calculated separately from armor, also applying to most damage over time), and hunger rate are defaults and can be adjusted in [Server Settings](/en/mechanics/settings).

- **Environment**: waterproofing **+50%**, winter insulation **+120** (shifts to **−120 overheating protection** in summer), wetness drying rate **−90%**.
- **Sanity recovery**: **+3** per minute as a [理智值修正].
- **Creature attitude**: treated as a monster by neutral creatures like Pigs (removed after learning [隐藏本能] I).

#### Barehanded Attack Cadence (Classic / Modern Modes) {#beast-combat}

[Server Settings: Beast Form Combat Mode](/en/mechanics/settings#stats-and-beast) governs Beast Form barehanded attack timing (requires world reload; affects unarmed attacks only):

| Mode | Attack Range | Player Hold-F Interval | Detached Body Interval | Walk-Cancel Cooldown |
| :--- | :---: | :---: | :---: | :---: |
| **Classic (Default)** | **2.5** | **12 frames** (0.40 s, 2.50 hits/s) | **8 frames** (~0.27 s, 3.75 hits/s) | **7 frames** (~0.23 s, max 4.29 hits/s) |
| **Modern** | **2.0** | **9 frames** (0.30 s, 3.33 hits/s) | **12 frames** (0.40 s, 2.50 hits/s) | **7 frames** (~0.23 s, max 4.29 hits/s) |

<BeastAttackRhythm />

Different attack speeds change how many hits fit inside a boss attack opening; drag the window below to compare hit counts:

<BeastAttackWindow />

Hits connect on frame **3**; moving afterward cancels recovery, but the **7-frame** cooldown still applies. [身体力行] puts the player in control of the body and uses the player cadence above. Barehanded work cadence after learning [野兽体质] stays fixed (Chop/Mine/Hammer every 7 frames at 40% efficiency; barehanded dig **2.0 seconds**) regardless of combat mode.

<span id="兽化局限与代价"></span>

#### Equipment Restrictions {#beast-equipment}

No weapons or tools can be held in the hand slot; the collar slot stays active; body and native head slots accept only whitelisted items, automatically unequipping disallowed gear into inventory upon transforming:

<BeastEquipSlots />

- **Armor & durability**: body/head armor damage mitigation is disabled in Beast Form, and taking hits consumes none of their durability.
- **Utility effects preserved**: Enlightened Crown gestalt attacks, 5-jewel [月光灼烧] immunity, Thulecite Crown shields, and lighting effects remain active.

#### Eating & Food Poisoning {#beast-food}

Beast Form ignores direct negative Health/Sanity stats on ordinary foods (but not scripted effects such as Grim Galette or Dark Petal Tea). Eating in Beast Form checks for [食物中毒]:

- **Raw / cooked mushrooms**: **20%** chance regardless of negative stats.
- **Any non-exempt food with a negative basic stat**: **10%** chance (the 5 exclusive body-part dishes such as [红烧芒肘] **never** trigger poisoning).

<span id="def-食物中毒" class="dst-anchor"></span>

Poisoning lasts **10 seconds**, rolling one of 3 stat-drain symptoms, 1 of 5 screen filters, and grogginess; see [Status Effects: Food Poisoning](/en/mechanics/statuses#def-食物中毒).

<span id="专属形态技能"></span>

#### [#跳跃]Jump {#beast-jump}

<div class="archive-illustrated">

<MediaCard src="/videos/ty_web.webm" caption="Jump speed comparison: with Beastly Constitution (top) vs. without (bottom)" width="280px" :manual="true" :intrinsic-width="320" :intrinsic-height="320" />

<div class="archive-copy">

Press <kbd>R</kbd> to leap across terrain; distance scales with movement speed. Grants **super armor** mid-flight and **10 frames (~0.33 s) of invincibility** from takeoff startup.

- **Cooldown & Hunger cost**: cooldown is **$1.0 + \text{actual distance} \times 0.2$ seconds**, Hunger cost is **$\min(6.0,\; 1.0 + \text{actual distance} \times 0.3)$**.
- **Room barriers & safe landings**: cannot cross room or arena teleport barriers; if blocked across a boundary, stays in place with **no Hunger cost and no cooldown**. With Safe Jump enabled, invalid targets refuse takeoff; with Safe Jump off, leaping onto ocean or void resolves drowning or falling normally.

<details class="archive-disclosure">
<summary id="其他"><span id="def-跳跃计算"></span>Jump Calculations<span class="disclosure-description">Distance, cooldown, hunger, and airtime formulas</span></summary>
<div class="archive-disclosure-body">

<details class="archive-author">
<summary>Author's Note</summary>

Skipping this affects nothing at all; you don't need these formulas for normal play.

</details>

##### 1. Maximum Jump Distance {#_1-基础物理距离公式}

When actual speed $v \le 10$, max jump distance equals $v$; when $v > 10$, excess speed counts at half rate with a hard cap of **12 units**:

$$\text{Max Distance} = \begin{cases} v, & v \le 10 \\ \min\big(12.0,\; 10 + (v - 10) \times 0.5\big), & v > 10 \end{cases}$$

##### 2. Airtime, Cooldown & Hunger Cost {#_2-滞空时间与飞行速度-落点动态解算}

Let actual landing distance be $d$ and max jump distance be $d_{\max}$:

$$\text{Airtime} = \left(0.25 + 0.4 \times \frac{d}{d_{\max}}\right) \times \begin{cases} 0.6 & \text{(with Beastly Constitution)} \\ 1.0 & \text{(without)} \end{cases}$$

$$\text{Cooldown} = 1.0 + d \times 0.2 \quad \text{(s)}, \qquad \text{Hunger Cost} = \min(6.0,\; 1.0 + d \times 0.3)$$

</div>
</details>

</div>
</div>

#### [#捕猎姿态]Hunting {#beast-hunt}

Press <kbd>X</kbd> to enter **Hunting Stance**, catching small animals, flying insects, birds, Frogs, Spiders, and more barehanded. Base success chance is **50%**:

- **Hunger modifier**: **+10% to −20%** by current Hunger percentage.
- **Aggro modifier**: **+10%** if target has no aggro; **−50%** if it holds aggro on anyone.
- **Rear sneak bonus**: after learning [隐藏本能] I, capturing in [捕猎姿态] from the target's **rear 180° semicircle** adds **+30 percentage points**.
- **Concealment**: ordinary enemies not targeting you have a **40%** chance to overlook you per scan (see [索敌忽视]), and enemy detection range is reduced by an extra **40%** (multiplied by six-tenths).

#### [#藏食物]Stashing Food & Holes {#beast-cache}

Hold food on the cursor and right-click the ground to bury it in a hole (reduces spoilage speed by **75%**, matching a Salt Box) retrievable only by its digger:

- **Who can see contents**: only Mangem players see `Hole (Food Name)` on hover; all other characters see only "Hole".
- **Capacity & world limit**: stores only the food on the cursor when digging; base world cap is **2 holes**, **+2** per additional Mangem.
- **Duration & preservation**: lasts **1 day** (**2 days** with [野兽体质]), then disappears and ejects the food; [参点防腐剂] **multiplies** with Salt Box preservation (snapshotted when dug).
- **Digging cost**: only **1 Hunger** and faster in Beast Form; non-Beast form can also dig for **5 Hunger**.

<p class="archive-caution"><strong>Note:</strong> digging up a hole with a Shovel or hitting it with structure-destroying attacks has a <strong>25%</strong> chance to destroy both the hole and its food.</p>

<span id="技能树天赋加成"></span>

#### Beast Form Skill Bonuses {#beast-talents}

- [野兽体质]: enables barehanded Chop, Mine, Hammer, and Dig in Beast Form (Dig 2.0 s; Chop/Mine/Hammer 40% efficiency), lets you command the body to work during Head Out, cuts jump airtime by 40%, and doubles food-hole duration.
- [隐藏本能]: from Lv.I, neutral creatures like Pigs stop treating Beast Form as a monster, hunt success **+10 percentage points**, stance speed **+20%**, rear bonus **+30 percentage points**, and targeting avoidance rises to **50%**; from Lv.II, non-[怨灵] Beast Form no longer startles small animals, cumulative success **+20 percentage points**, speed **+40%**, avoidance **60%**, and safe leap landings in [捕猎姿态] auto-attempt capturing the nearest inventory-eligible target within **3 units** (1 target, excluding non-inventory large flyers).
- [精准度“优化”]: greatly boosts Beast Form gathering and harvesting speed (while slowing crafting); Lv.I / II / III add cumulative **+5% / +10% / +15%** Beast unarmed damage, syncing live to the detached duplicate.

</section>

### [#怨灵]<DSTIcon icon="ghost" />3. Wraith Mode {#_3-怨灵形态}

<MediaCard position="right" manual src="/videos/wraith-soul-ring.webm" caption="Removing the collar to enter Wraith Mode with 4 wisps of the Wraith Halo orbiting behind the head" width="220px" :intrinsic-width="480" :intrinsic-height="440" />

Remove [封印项圈] from the collar slot to enter Wraith Mode. Low Sanity scales both damage dealt and taken, unlocking hit healing, lethal-damage Soul conversion, and [怨灵光轮].

<nav class="archive-section-index" aria-label="Wraith Mode section links">

[Stats & Sanity Curve](#怨灵数值与被动变化) · [Wraith Halo](#def-怨灵光轮) · [Hit Healing & Lethal Conversion](#专属技能-战斗续行) · [Shadow Watchers](#def-暗影观察者)

</nav>

**Collar-removal cost**: immediately deducts current Health equal to **20%** of max Health (keeps at least 1 HP; never lowers max Health). Lv.II and [月项圈] reduce this by **50%**, and [暗项圈] reduces it by **100%** (stagger only).

#### Wraith Stats & Passive Scaling {#怨灵数值与被动变化}

<div class="archive-illustrated">

<MediaCard src="/box_4.webp" caption="Ham Bat damage comparison: maxed Gradual Numbness 0-Sanity Mangem vs. Mighty Wolfgang" width="280px" :intrinsic-width="548" :intrinsic-height="256" loading="lazy" />

<div class="archive-copy">

Wraith's **attack multiplier equals its incoming-damage multiplier**, rising linearly as Sanity ratio falls; [怨灵光轮] grows brighter as Sanity drops.

Let $L$ be [逐渐麻木] level (0–3) and $p$ be current Sanity / max Sanity:

$$\text{Attack / Damage-Taken Multiplier} = 1 + (0.5 + 0.15L) \times (1 - p)$$

| Gradual Numbness | 100% Sanity | 50% Sanity | 0% Sanity |
| :--- | ---: | ---: | ---: |
| Not learned | ×1.00 | **×1.25** | ×1.50 |
| Level I | ×1.00 | **×1.325** | ×1.65 |
| Level II | ×1.00 | **×1.40** | ×1.80 |
| Level III | ×1.00 | **×1.475** | ×1.95 |

**Continuous Sanity drain**: base **−1 Sanity/s (−60/min)** as a [理智值修正], unaffected by Bee Queen Crown's aura inversion and softened by [逐渐麻木]; neutral creatures treat you as a monster.

</div>
</div>

#### [#怨灵光轮]Wraith Halo {#怨灵魂火环}

<span id="def-怨灵魂火环" class="dst-anchor"></span>

In Wraith Mode, **1–4** player-only wisps orbit behind Mangem's head to show how many resources remain to absorb lethal damage (hidden automatically during [身体力行]):

Shows **1** wisp at base; current Health **> 1**, current Soul **> 0**, and current Sanity **> 0** each light **1** additional wisp (1–4 total). Even when the Soul readout looks close to 0, its wisp stays lit until truly empty; seeing only 1 wisp left means Health is at floor and both Soul and Sanity are dry — the next lethal hit will kill you.

#### Hit Healing & Lethal Conversion {#专属技能-战斗续行}

<div class="combat-continuation">
<div class="combat-copy">

<p class="archive-rule-name">Heal on Hit</p>

<div class="archive-rules">

- **Trigger** every time an attack hits an enemy.
- **Deduction order** ① spend **1 [灵魂值]** to heal **1 Health**; ② if out of Soul, spend **2 Sanity** to heal **1 Health**; ③ if out of both, lose **1 Health** directly (can be lethal).

</div>

<p id="灵魂续行" class="archive-rule-name">Lethal Damage to Soul</p>

<div class="archive-rules">

- **Trigger** on lethal damage, retains **1 Health** and converts overflow damage into resource cost using the formula below.
- **Deduction order** spends [灵魂值] first, then `Sanity`; running out of both passes unpaid damage to Health and kills you.

</div>

<div class="archive-rule-note">

This effect converts only the lethal overflow portion, not ordinary hits; depleting resources is still fatal.

</div>

$$\text{Overflow} = \text{Actual Damage} - (\text{Current Health} - 1)$$

$$\text{Resource Cost} = \text{Overflow} \times \left( 0.40 + \frac{48}{40 + \text{Overflow}} \right)$$

| Overflow Damage | Calculation | Resource Cost |
| ---: | :--- | ---: |
| 50 pts | $50 \times (0.40 + 48/90)$ | ~**46.67 pts** |
| 10 pts | $10 \times (0.40 + 48/50)$ | **13.60 pts** |

</div>
<div class="combat-demo">

<SoulContinuationSimulator />

</div>
</div>

#### [#暗影观察者]Shadow Watchers {#核心机制-暗影观察者}

<div class="archive-illustrated">

<MediaCard src="/videos/aygcz_web.webm" caption="Shadow Watchers creeping into view and fading away" width="280px" manual :intrinsic-width="320" :intrinsic-height="180" />

<div class="archive-copy">

Shadow Watchers gradually thicken vision obstruction when your head and body are **8–20 units** apart during [身体力行], or pulse with your heartbeat in Wraith Mode (light pulse at `< 60%` Sanity, heavy pulse at `< 20%`); when both apply, the stronger effect is shown. It only obstructs vision and has no real mind control.

Ways to gain immunity:

- **Equipment**: wear `Enlightened Crown`, `Bone Helm`, `Nightmare Amulet`, or other shadow-immune gear (the collar slot frees the head slot for these).
- **Skill**: awakened [魂墙(技能)] grants full immunity.

</div>
</div>

## Form Stacking & Ghost Fire {#form-synergy}

**Beast Form + Wraith Mode**: while both are active, every unarmed hit adds **10 planar damage**, and all other bonuses and trade-offs stack.

### [#鬼火]Ghost Fire {#鬼火}

<div class="ghost-fire-section">
<div class="ghost-fire-copy">

**Launch & base stats**: while barehanded outside [捕猎姿态], spend **5 [灵魂值]** (configurable in Server Settings) to fire 1 homing Ghost Fire dealing **10** base damage at initial speed **7**.

- **Collision & misfire protection**: checks against the target's actual body edge; hitting invulnerable or Charlie-parried targets **does not** accidentally detonate [魂魄刻印].
- **Bounce rules**: barehanded casts have **0 bounces (single target)** by default; learning [灵魂实体专精一级] grants **10 extra bounces** after the first hit. Each bounce raises next flight speed and search radius by **+10%** of initial values (search expands from 10 to 11, 12, 13…).
- **Skill interactions**:
  - [彼世的光芒]: Ghost Fire and [魂魄刻印] emit light.
  - [本源协调]: when no enemy is in range and bounces remain, bounces **harmlessly** across players and eligible allies as relays (never detonating marks; see [Allied Bounce Targets](/en/mechanics/skilltree#mem_skill_body_medicine--友军跳板)).
  - [魂魄逸散]: after cumulatively losing **30 [灵魂值]**, your next attack hitting a primary target fires 1 Ghost Fire.

</div>
<div class="ghost-fire-visual">

<GhostFireDemo />

</div>
</div>
