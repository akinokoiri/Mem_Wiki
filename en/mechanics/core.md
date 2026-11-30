---
pageClass: ink-archive
title: Character Mechanics
description: Mangem's core stats, Soul and Soul Pool, death and revival rules, Beast Form and Wraith Mode, Wraith Halo, and Ghost Fire.
outline: [2, 3]
prev:
  text: What's New
  link: /en/mechanics/whats-new
next:
  text: Equipment
  link: /en/mechanics/equipment
---

<script setup>
import CharacterDossier from '../../.vitepress/theme/components/CharacterDossier.vue'
import BeastAttackRhythm from '../../.vitepress/theme/components/BeastAttackRhythm.vue'
import BeastEquipSlots from '../../.vitepress/theme/components/BeastEquipSlots.vue'
import BeastAttackWindow from '../../.vitepress/theme/components/BeastAttackWindow.vue'
import SoulCycleDiagram from '../../.vitepress/theme/components/SoulCycleDiagram.vue'
import SoulContinuationSimulator from '../../.vitepress/theme/components/SoulContinuationSimulator.vue'
import GhostFireDemo from '../../.vitepress/theme/components/GhostFireDemo.vue'
</script>

<header class="archive-profile-heading">

<span id="一、-基础属性与常驻机制" class="dst-anchor"></span>

# Mangem {#芒伊木}

<p class="archive-lead">Title: Phantom Fox Illusion · Core stats, Soul resource, death/revival, and Beast &amp; Wraith states</p>
<img class="archive-avatar" src="/mem_card.webp" alt="Mangem character portrait" width="88" height="130" />

</header>

<SectionRail :items="[
  { id: 'core-stats', label: 'Core Stats' },
  { id: 'death-revival', label: 'Death & Revival' },
  { id: 'three-forms', label: 'Human, Beast & Wraith' },
  { id: 'form-synergy', label: 'State Stacking & Ghost Fire' }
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

In vanilla and near-vanilla environments, Mangem plays as a versatile survival character with low individual baseline stats: her standard human form deals only `×0.5` damage, so combat revolves around managing [灵魂值], switching between [兽化] and [怨灵], and pairing [封印项圈] with [电锯惊魂].

- **Skin**: character skin is "Phantom Apparition Mangem" (the matching Seal and Corpse skins are "Phantom Apparition Seal" and "Phantom Apparition Corpse").
- **Inventory & equipment slots**: base inventory has **14 slots** (vanilla characters have 15), plus a **dedicated collar slot** for [封印项圈] only; the head slot equips hats normally. See [Equipment](/en/mechanics/equipment#collar-slot).

## Core Stats {#core-stats}

<div class="section-lead">

Alongside Health, Hunger, and Sanity, Mangem carries [灵魂值] — replenished through overhealing, skills, and dishes, and converted back into Health out of combat. She also has innate Shadow Affinity and [嘲讽]s nearby creatures at low Sanity.

</div>

### [#灵魂值系统]Soul {#灵魂值系统}

Mangem's unique energy resource, replenished by dishes, skills, or overflow healing. [休养死息] raises conversion efficiency across overhealing, out-of-combat regeneration, death conversion, and crafting exchanges simultaneously.

<SoulCycleDiagram />

#### Soul Pool & Soul {#灵魂池与灵魂值}

[#灵魂池]**Soul Pool** stores overflow healing received at full Health: overflow enters the pool at the base conversion rate in the [conversion table](#conversion-label) below.

[#灵魂值]Resources in the pool repair [灵魂裂痕] 1:1 first, then gradually release into active [灵魂值]. Release speed is **0.1 + Pool × 3%** per second — the fuller the pool, the faster it releases; around **30–40 points**, release reaches roughly **1 point/s**.

#### Out-of-Combat Healing, Death Conversion & Invincibility Protection {#生命维持、死亡转换与无敌保护}

- **Out-of-combat healing**: while out of combat and below max Health, spends **2** [灵魂值] per second to restore Health at the base conversion rate (disabled during [灵魂震荡]). Taking direct damage (excluding damage over time), reviving from a ghost, hitting a primary target yourself, or having your detached body land a hit resets the **10-second** cooldown. Starting healing requires Soul **> 2** (restoring from **0** above **2**, such as **2.5**, starts it immediately; if already holding a small amount below **2**, reaching **≥ 3** also starts it), and once active it keeps running until full Health or **0** Soul without stopping early below **2**.
- **Death conversion**: on death, remaining Health converts into [灵魂值] at the base conversion rate.
- **No Soul loss while invulnerable**: while invulnerable (including brief i-frames) or teleporting, direct Soul costs, ongoing Soul drain (such as [分头行动] and [四象离魂]), and new [灵魂裂痕] do not apply.
- **Electrified knockback & insulation**: when knocked sliding back by an electrified hit (such as a melee counterattack from hostile [芒伊月] wearing [W.A.R.B.I.S.盔甲-过载]), uninsulated players take a **16-frame (~0.53 s)** electric shock stun during the slide; insulated gear prevents the shock stun.

#### Health / Soul Conversion Reference {#conversion-label}

Values below are defaults. **Crafting-bar two-way exchange** always costs **20 points** with an extra **10%** loss on top of the base conversion rate (`20 × base rate × 0.9`). While Soul recovery is blocked (such as during [灵魂震荡]), the Soul-crafting recipe is **disabled with a reason prompt** so Health is never wasted; Creative Mode (free crafting) spends no Soul.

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

Triggers checks whenever Sanity is **below 50%** (excluding **50%**); with [理智反转] active in normal Sanity state (without Enlightenment or forced insanity), this inverts to Sanity **above 50%**:

- **Frequency & chance**: rolls every **15–30 seconds**; **40%** chance to [嘲讽] while insane, otherwise **20%**.
- **Radius**: creatures within **20 units**; shrinks to **8 units** with [幽灵体质], and halves again during [分头行动].
- **Paired spawn check**: each check also independently rolls whether [潜伏恐惧] can spawn; see [Spawn Conditions](/en/mechanics/enemies#terror-spawn-conditions).

#### Darkness Pressure {#黑暗压力}

Standing in pitch darkness at night or in the Caves while the world is not under [位面封锁] gradually accumulates pressure, inducing auditory/visual hallucinations.

## Death & Revival {#death-revival}

<div class="section-lead">

Mangem leaves [芒芒的尸体] instead of a skeleton on death; as a ghost she can right-click anchors on the map to teleport and haunt to revive.

</div>

### Ghost Traits & Mechanics {#鬼魂特质与机制}

<div class="media-float-section">

<MediaCard position="right" loading="lazy" src="/mechanics/ghost-map-right-click.webp" caption="Right-clicking on the map as a ghost to teleport" width="280px" :intrinsic-width="412" :intrinsic-height="252" />

#### Death Changes & Ghost Speech {#死亡变化与鬼魂双轨台词}

- **Death conversion**: remaining Health converts to [灵魂值] at **30% / 50% / 70%**.
- **Death butterfly**: normal deaths have a **20%** chance to spawn a Butterfly; [灵魂出窍] does not.
- **Ghost speech**: when speaking as a ghost, **only the speaker** sees the original text, while **all other players** (regardless of character or whether they are also ghosts) see `"ooOoooO"`.

#### Ghost Movement & Map Teleport {#鬼魂移动与地图传送}

Ghost movement speed doubles to **2× (+100%)**, and ghosts can reveal unexplored map areas. Open the map and right-click [芒芒的尸体], [芒芒的坟墓], [狐狸的凶宅], or [归途之花] to teleport directly (unlike the old version, this is a base ability and does not require [落叶归根]; standard map-teleport rules still apply).

</div>

#### Haunting Revival & Stat Inheritance {#作祟复活与属性继承}

When haunting [芒芒的尸体] to revive:

- **Soul**: retains all [灵魂值] from death.
- **Sanity & Hunger**: inherited from your pre-death values in tiers by corpse freshness (≥ 75% inherits 100%, ≥ 50% and below 75% inherits 75%, ≥ 25% and below 50% inherits 50%, < 25% inherits 25%), taking the higher value between that and [最低三维比例]; embalming a corpse with [尸体防腐核心] raises [最低三维比例] (**+25 percentage points**) rather than the freshness inheritance ratio.
- [#最低三维比例]**Minimum Revival Stat Ratio**: any revival keeps at least **25%** of Health, Sanity, and Hunger, further increased by [死亡回归], grave revival, or [尸体防腐核心].
- **Masked creatures & Inthralled Corpse**: if slain by a masked creature (parasitized by `Herald of Tenebrau` / `Void Masque`) into a vanilla `Inthralled Corpse` — or when haunting any player's `Inthralled Corpse` as a Mangem ghost — each haunt has a **40%** chance to revive; Hunger and Sanity restore to the higher of **50%** of your recorded death values or [最低三维比例] (being slain by a masked creature records no pre-death values, so revival uses the floor directly; corpse freshness tiers and embalming floors do not apply).

### [#死亡复活惩罚]Death & Revival Penalties {#死亡复活惩罚}

<details class="archive-author">
<summary>Author's Note</summary>

This was added purely for supposed "game balance"; narratively it's quite forced.

</details>

<span id="def-灵魂震荡" class="dst-anchor"></span><span id="def-灵魂裂痕" class="dst-anchor"></span>

- **[灵魂震荡]**: reviving from a normal death (not [灵魂出窍]) adds a combined **125%** cap reduction across Health, Sanity, and Soul (up to **225%** cumulative, keeping at least **25%** per stat) and lowers movement, attack, and work efficiency; fades over time or clears immediately when eating `Telltale Heart` or `Shadow Atrium`.
- **[灵魂裂痕]**: except when slain by a masked creature into an `Inthralled Corpse` (reviving from which clears existing Rift), every death (including [灵魂出窍]) reduces max Soul — Casual **10%** / Normal **15%** / Default **25%** (unlike the old version, out-of-combat detachment no longer drops to **5%**), with **death-added Rift capped at 75%** (crafting [芒芒的尸体] with max Soul can push it to **90%**, and an existing **> 75%** Rift never drops back to **75%** on subsequent deaths); repaired 1:1 first by [灵魂池], while [魂墙(技能)] blocks only Rift from death and revival.
- **[死亡回归]**: reviving during its active window prevents new shock and clears prior [灵魂震荡]; [魂墙(技能)] doubles shock recovery speed.

See [Status Effects: Death & Revival](/en/mechanics/statuses#死亡与复活) for full ratios and cures.

<span id="def-复生虚弱" class="dst-anchor"></span><span id="def-澎湃心核" class="dst-anchor"></span><span id="def-永恒心核" class="dst-anchor"></span>

::: info Historical Term Anchors
Unlike the old version, `Resurrection Weakness`, `Surging Heart Core`, and `Eternal Heart Core` are not in the current version; these anchors remain for historical reference only, and details live in [What's New](/en/mechanics/whats-new).
:::

### Death & Revival Skills {#死亡与复活相关技能}

<div class="media-float-section">

<MediaCard position="right" manual src="/videos/ghost-return-demo.webm" caption="Out of Body Experience and Death Return (with ink status bar, Second Person prompts, and key hints)" width="420px" :intrinsic-width="640" :intrinsic-height="452" />

#### [#灵魂出窍]Out of Body Experience {#灵魂出窍}

Press <kbd>C</kbd> while alive to die voluntarily **without dropping items**. Reviving from detachment **adds no new [灵魂震荡]**, though it still adds [灵魂裂痕] per current difficulty (blocked by [魂墙(技能)]). During [分头行动], <kbd>C</kbd> instead **reattaches**.

<SecondPersonCue scene="detach" />

#### [#死亡回归]Death Return {#死亡回归}

Press <kbd>X</kbd> as a ghost to open a **10-second** revival window (default cooldown **7 days**). Reviving by any method during this window clears [灵魂震荡], grants 30 seconds of [再一次的机会], and adds **+25 percentage points** to [最低三维比例].

In human form or [怨灵] mode, pressing <kbd>X</kbd> reports remaining Death Return cooldown; in [兽化], <kbd>X</kbd> toggles [捕猎姿态].

<span id="def-再一次的机会" class="dst-anchor"></span>

See [Status Effects](/en/mechanics/statuses#def-再一次的机会) for full [再一次的机会] parameters.

</div>

## Human, Beast & Wraith {#three-forms}

<div class="section-lead">

Mangem's baseline is **Human Form**; press <kbd>V</kbd> to toggle [兽化]; remove [封印项圈] from the collar slot to enter [怨灵]. **Beast Form and Wraith Mode can be active simultaneously** — see [State Stacking](#form-synergy).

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
| Enter Beast Form | **20%** of max Hunger | None |
| Leave Beast Form | **20%** of max Sanity | With [封印项圈] in the collar slot: Lv.II and [恐惧具象·封印项圈] ([暗项圈]) halve to **10%**, and [封印项圈-凝神] ([月项圈]) **removes it completely** (see [Equipment](/en/mechanics/equipment#seal-collar)) |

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
<div><dt>Barehanded Dig</dt><dd>2.0 s</dd></div>
</dl>
</div>

Unarmed damage, damage reduction (calculated separately from armor, also applying to most damage over time), and hunger rate are defaults and can be adjusted in [Server Settings](/en/mechanics/settings).

- **Environment**: waterproofing **+20%**, winter insulation **+80** (shifts to **−80 overheating protection** in summer), wetness drying rate **−90%**.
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

Hits connect on frame **3**; moving afterward cancels recovery, but the **7-frame** cooldown from **startup** still applies. [身体力行] puts the player in control of the body and uses the player cadence above. Barehanded work cadence after learning [野兽体质] stays fixed (Chop/Mine/Hammer every 7 frames at 40% efficiency; barehanded dig **2.0 seconds**) regardless of combat mode.

<span id="兽化局限与代价"></span>

#### Equipment Restrictions {#beast-equipment}

No weapons or tools can be equipped in the hand slot; the collar slot works normally; body and head slots accept only the allowed gear below, automatically unequipping anything else back into your inventory when transforming (dropping at your feet if your inventory is full):

<BeastEquipSlots />

- **Armor & durability**: body and head armor mitigation is disabled in Beast Form, and taking hits consumes none of their durability.
- **Utility effects preserved**: `Enlightened Crown` gestalt summons, **5**-jewel [月光灼烧] immunity, `Thulecite Crown` shields, and equipment lighting remain active.

#### Eating & Food Poisoning {#beast-food}

Beast Form ignores direct negative basic-stat penalties on food itself (though special effects like Grim Galette stat swapping or Dark Petal Tea still apply), while eating can trigger [食物中毒]:

- **Raw / cooked mushrooms**: **20%** chance regardless of negative stats.
- **Foods with a negative basic stat**: **10%** chance when any base Health, Hunger, or Sanity value is negative (checked against the food's original stats even though Beast Form negates the direct stat loss; among exclusive dishes, [热心肠血冻] has −30 base Sanity and [星期四特惠套餐] has −5 base Health, giving both a **10%** poisoning chance. Special edible items like `Nightmare Fuel`, `Pure Horror`, `Telltale Heart`, and both `Shadow Atrium` variants do not cause poisoning).

<span id="def-食物中毒" class="dst-anchor"></span>

Poisoning lasts **10 seconds**, rolling one of **3** stat-drain symptoms, **1** of **5** screen filters, and grogginess; see [Status Effects: Food Poisoning](/en/mechanics/statuses#def-食物中毒).

<span id="专属形态技能"></span>

#### [#跳跃]Jump {#beast-jump}

<div class="archive-illustrated">

<MediaCard src="/videos/ty_web.webm" caption="Jump speed comparison: with Beastly Constitution (top) vs. without (bottom)" width="280px" :manual="true" :intrinsic-width="320" :intrinsic-height="320" />

<div class="archive-copy">

Press <kbd>R</kbd> to leap across terrain obstacles; distance scales with current movement speed. Grants **super armor** throughout the leap and **10 frames (~0.33 s) of invincibility** starting from takeoff.

- **Cooldown & Hunger cost**: for actual jump distance *d*, cooldown is **$1.0 + d \times 0.2$ seconds** and Hunger cost is **$\min(6.0,\; 1.0 + d \times 0.3)$**.
- **Room barriers & safe landings**: cannot cross room or arena teleport barriers; if blocked by a barrier, you stay in place with **no Hunger cost and no cooldown**. With Safe Jump enabled, jumps that fall short over ocean or void do not take off; with Safe Jump off, leaping onto ocean or void causes drowning or falling.

<details class="archive-disclosure">
<summary id="其他"><span id="def-跳跃计算"></span>Jump Calculations<span class="disclosure-description">Distance, cooldown, hunger, and airtime formulas</span></summary>
<div class="archive-disclosure-body">

<details class="archive-author">
<summary>Author's Note</summary>

Skipping this affects nothing at all; you don't need these formulas for normal play.

</details>

##### 1. Maximum Jump Distance {#_1-基础物理距离公式}

At actual speed $v \le 10$, maximum jump distance (*d*<sub>max</sub>) equals $v$. When $v > 10$, excess speed counts at half rate up to a hard cap of **12 units**.

$$d_{\max} = \begin{cases} v, & v \le 10 \\ \min\big(12.0,\; 10 + (v - 10) \times 0.5\big), & v > 10 \end{cases}$$

##### 2. Airtime, Cooldown & Hunger Cost {#_2-滞空时间与飞行速度-落点动态解算}

Let *d* be the distance actually covered. For airtime in seconds, use *k* = **0.6** with Beastly Constitution or **1.0** without it.

$$t = \left(0.25 + 0.4 \times \frac{d}{d_{\max}}\right) \times k$$

- **Cooldown** is $1.0 + d \times 0.2$ seconds.
- **Hunger cost** is $\min(6.0,\; 1.0 + d \times 0.3)$.

</div>
</details>

</div>
</div>

#### [#捕猎姿态]Hunting {#beast-hunt}

Press <kbd>X</kbd> to enter **Prowl**, catching small animals, flying insects, birds, Frogs, Spiders, and more barehanded. Base success chance is **50%**:

- **Hunger modifier**: **+10% to −20%** by current Hunger percentage.
- **Aggro modifier**: **+10%** if target has no aggro; **−50%** if it holds aggro on anyone.
- **Rear sneak bonus**: after learning [隐藏本能] I, capturing in [捕猎姿态] from the target's **rear 180° semicircle** adds **+30 percentage points**.
- **Concealment**: ordinary enemies not yet targeting you have a **40%** chance to ignore you when scanning for targets (see [索敌忽视]; ineffective against bosses); if your detection range is already shortened by [分头行动], [幽灵体质], or the first **10 seconds** of [再一次的机会], Prowl multiplies that range by **60%** (an extra **40%** reduction; without an active range cap, only the ignore chance applies).

#### [#藏食物]Stashing Food & Holes {#beast-cache}

Hold food on the cursor and right-click the ground to bury it in a hole (reduces spoilage speed by **75%**, matching a Salt Box), directly retrievable only by Mangem players:

- **Who can see contents**: only Mangem players see `Hole (Food Name)` on hover; all other characters see only "Hole".
- **Capacity & world limit**: stores only the food on the cursor when digging; base world cap is **2 holes**, **+2** per additional Mangem.
- **Duration & preservation**: lasts **1 day** (**2 days** with [野兽体质]), then disappears and ejects the food; [参点防腐剂] **multiplies** with the hole's built-in preservation (using your skill level when dug).
- **Digging cost**: only **1 Hunger** and faster in Beast Form; non-Beast form can also dig for **5 Hunger**.

<p class="archive-caution"><strong>Note:</strong> digging up a hole with a Shovel or hitting it with structure-destroying attacks has a <strong>25%</strong> chance to destroy both the hole and its food.</p>

<span id="技能树天赋加成"></span>

#### Beast Form Skill Bonuses {#beast-talents}

- [野兽体质]: enables barehanded Chop, Mine, Hammer, and Dig in Beast Form (Dig **2.0 s**; Chop/Mine/Hammer **40%** base efficiency), lets you command the body to work during Head Out, cuts jump airtime by **40%**, and doubles food-hole duration.
- [隐藏本能]: from Lv.I, neutral creatures like Pigs stop treating Beast Form as a monster, hunt success **+10 percentage points**, Prowl move speed **+20%**, rear bonus **+30 percentage points**, and targeting avoidance during Prowl rises to **50%**; from Lv.II, Beast Form outside [怨灵] no longer startles small animals, cumulative success **+20 percentage points**, Prowl speed **+40%**, avoidance rises to **60%**, and safe leap landings in [捕猎姿态] auto-attempt capturing the nearest huntable target within **3 units** (**1** target, excluding non-inventory flyers like Bee Queen or Grumble Bees).
- [精准度“优化”]: greatly boosts Beast Form gathering and harvesting speed (while slowing crafting); Lv.I / II / III add cumulative **+5% / +10% / +15%** Beast unarmed damage, syncing live to the body follower in standard Head Out.

</section>

### [#怨灵]<DSTIcon icon="ghost" />3. Wraith Mode {#_3-怨灵形态}

<MediaCard position="right" manual src="/videos/wraith-soul-ring.webm" caption="Removing the collar to enter Wraith Mode with 4 wisps of the Wraith Halo orbiting above and behind the head" width="220px" :intrinsic-width="480" :intrinsic-height="440" />

Remove [封印项圈] from the collar slot to enter Wraith Mode. Lower Sanity increases both damage dealt and damage taken, while enabling hit healing, lethal-damage survival, and [怨灵光轮].

<nav class="archive-section-index" aria-label="Wraith Mode section links">

[Stats & Sanity Curve](#怨灵数值与被动变化) · [Wraith Halo](#def-怨灵光轮) · [Hit Healing & Lethal Conversion](#专属技能-战斗续行) · [Shadow Watchers](#def-暗影观察者)

</nav>

**Collar-removal cost**: removing a collar to enter Wraith Mode deducts current Health as a share of max Health (default **20%**, adjustable in Server Settings; retains at least **1** HP without lowering max Health, and if removed remotely during [身体力行], that HP cost converts into an equal [灵魂值] cost instead). By default, Lv.I deducts **20%**, Lv.II and [封印项圈-凝神] (Lunar Collar) halve it to **10%**, and [恐惧具象·封印项圈] (Shadow Collar) reduces it by **100%** (no HP loss, leaving only the transformation stagger); with Safe Collar Swap enabled, directly swapping to another Seal Collar costs no HP.

#### Wraith Stats & Passive Scaling {#怨灵数值与被动变化}

<div class="archive-illustrated">

<MediaCard src="/box_4.webp" caption="Ham Bat damage comparison: maxed Gradual Numbness 0-Sanity Mangem vs. Mighty Wolfgang" width="280px" :intrinsic-width="548" :intrinsic-height="256" loading="lazy" />

<div class="archive-copy">

Wraith's **attack multiplier equals its incoming-damage multiplier**, rising linearly as Sanity ratio falls; [怨灵光轮] grows brighter as Sanity drops.

To calculate the shared multiplier *M*, use $L$ for [逐渐麻木] level (0–3) and $p$ for current Sanity divided by max Sanity.

$$M = 1 + (0.5 + 0.15L) \times (1 - p)$$

| Gradual Numbness | 100% Sanity | 50% Sanity | 0% Sanity |
| :--- | ---: | ---: | ---: |
| Not learned | ×1.00 | **×1.25** | ×1.50 |
| Level I | ×1.00 | **×1.325** | ×1.65 |
| Level II | ×1.00 | **×1.40** | ×1.80 |
| Level III | ×1.00 | **×1.475** | ×1.95 |

**Continuous Sanity drain**: base **−1 Sanity/s (−60/min)** as a [理智值修正], unaffected by Bee Queen Crown's aura inversion and softened by [逐渐麻木]; neutral creatures treat you as a monster.

**Human-form damage & shared mount vulnerability**: in Wraith Mode, human form directly uses the damage multiplier above and is **no longer subject** to the standard human `×0.5` damage penalty; while riding a Beefalo or other mount, the mount's incoming damage is also multiplied by the current Wraith multiplier.

</div>
</div>

#### [#怨灵光轮]Wraith Halo {#怨灵魂火环}

<span id="def-怨灵魂火环" class="dst-anchor"></span>

In Wraith Mode, **1–4** player-only red wisps orbit above and behind Mangem's head to show how many resources remain to absorb lethal damage (hidden automatically during [身体力行]):

Shows **1** wisp at base; current Health **> 1**, current Soul **> 0**, and current Sanity **> 0** each light **1** additional wisp (**1–4** total). Even when the Soul readout looks close to **0**, its wisp stays lit until truly empty; seeing only **1** wisp left means Health is at floor and both Soul and Sanity are dry — the next lethal hit will kill you. Each time the **1**-HP lock triggers and absorbs lethal damage with Soul or Sanity, [怨灵光轮] briefly spins faster.

#### Hit Healing & Lethal Conversion {#专属技能-战斗续行}

<div class="combat-continuation">
<div class="combat-copy">

<p class="archive-rule-name">Heal on Hit</p>

<div class="archive-rules">

- **Trigger** every time an attack hits an enemy (area attacks hitting multiple targets are capped by [Body: Effect Limit](/en/mechanics/settings#灵魂与刻印); when "Body: Cost Mode" stays on its default Once/Attack setting, secondary targets hit in the same swing also trigger healing for free once the primary target pays).
- **Deduction order** ① spend **1** [灵魂值] to heal **1 Health**; ② if Soul is insufficient, spend **2 Sanity** to heal **1 Health**; ③ if both are insufficient, lose **1 Health** directly (can be lethal).

</div>

<p id="灵魂续行" class="archive-rule-name">Lethal 1-HP Lock &amp; Resource Offset</p>

<div class="archive-rules">

- **Effect** on lethal damage, retains **1 Health** first, then offsets the remaining **overflow damage** by spending [灵魂值] and Sanity in order.
- **Soul first (2.5×)** spends [灵魂值] first, with every **2.5** Soul deducted blocking **1** overflow damage (default **150** full Soul blocks up to **60** damage).
- **Sanity next (5.0×)** once Soul runs out, remaining overflow deducts Sanity, with every **5.0** Sanity deducted blocking **1** overflow damage (default **200** full Sanity blocks up to **40** damage).
- **Depletion & locked-pool bleed-through** damage blocked is based on the Soul and Sanity actually deducted; if both pools run dry or cannot be deducted due to invulnerability or redirection, uncovered overflow **penetrates the 1-HP lock and deducts Health directly**, killing you at **0** Health.
- **1-HP HUD feedback** while locked at **1** HP, the Health badge shows a lock border and the resource badge currently absorbing hits (Soul first, switching to Sanity once Soul is empty) lights up with a shield ring; each absorbed lethal hit pulses the badge and speeds up [怨灵光轮]'s spin.

</div>

<div class="archive-rule-note">

This effect covers only the overflow portion of a lethal hit rather than acting as general damage reduction, with no discount against heavy single hits; once Soul and Sanity run out or cannot be deducted, remaining damage penetrates the 1-HP lock.

</div>

- **Overflow damage** from a lethal hit is $D - \max(0,\; H - 1)$, where *D* is the actual damage taken and *H* is Health before the hit.
- **Damage blocked by Soul** is the Soul actually deducted divided by **2.5**. **Damage blocked by Sanity** is the Sanity actually deducted divided by **5.0**.

| Overflow Damage | Priority Cost (Soul 2.5×) | Overflow Fallback (Sanity 5.0×) | Notes |
| ---: | ---: | ---: | :--- |
| 10 pts | **25** Soul | 0 | Fully blocked with enough Soul, keeping 1 HP |
| 60 pts | **150** Soul | 0 | Full mitigation cap of default max Soul (150) |
| 100 pts | **150** Soul (blocks 60 HP) | **200** Sanity (blocks 40 HP) | Combined cap of default max Soul + max Sanity |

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

## State Stacking & Ghost Fire {#form-synergy}

**Beast Form + Wraith Mode**: while both are active, every unarmed hit adds **10 planar damage**, and all other bonuses and trade-offs stack.

### [#鬼火]Ghost Fire {#鬼火}

<div class="ghost-fire-section">
<div class="ghost-fire-copy">

**Launch & base stats**: right-click an enemy barehanded to spend **5** [灵魂值] (configurable in Server Settings) and fire **1** homing Ghost Fire dealing **10** base damage at initial speed **7** (in [捕猎姿态], catchable creatures prioritize the capture action, while other enemies can still be shot barehanded).

- **Collision & misfire protection**: checks contact against the target's actual body edge; hitting targets completely immune to the projectile (such as ranged-parry shields) **does not** accidentally detonate [魂魄刻印].
- **Bounce rules**: barehanded casts have **0 bounces (single target)** by default; learning [灵魂实体专精一级] grants **10 extra bounces** after the first hit. Each bounce raises the next flight speed and search radius by **+10%** of initial values (search radius expands from **10** to **11**, **12**, **13**…).
- **Skill interactions**:
  - [彼世的光芒]: Ghost Fire and [魂魄刻印] emit light.
  - [本源协调]: when no valid enemy is in range and bounces remain, bounces **harmlessly** across players and allies as relays (dealing no damage and never detonating marks; see [Allied Bounce Targets](/en/mechanics/skilltree#mem_skill_body_medicine--友军跳板)).
  - [魂魄逸散]: after cumulatively losing **30** [灵魂值], your next attack hitting a primary target fires **1** extra Ghost Fire.

</div>
<div class="ghost-fire-visual">

<GhostFireDemo />

</div>
</div>
