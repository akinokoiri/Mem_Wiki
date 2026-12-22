---
pageClass: ink-archive
title: Character Mechanics
description: Mangem's core stats, Soul and Soul Pool, death and revival rules, Beast Form and Wraith Mode, Wraith Halo, and Ghost Fire.
outline: [2, 3]
prev:
  text: Changelog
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
import SecondPersonCue from '../../.vitepress/theme/components/SecondPersonCue.vue'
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

Alongside Health, Hunger, and Sanity, Mangem carries [灵魂值] — replenished through overhealing, skills, and dishes, and converted back into Health out of combat. She also has innate Shadow Affinity and triggers [嘲讽] against nearby creatures at low Sanity.

</div>

### [#灵魂值系统]Soul {#灵魂值系统}

Mangem's unique energy resource, replenished by dishes, skills, or overflow healing. [休养死息] raises conversion efficiency across overhealing, out-of-combat regeneration, death conversion, and crafting exchanges simultaneously.

<SoulCycleDiagram />

#### Soul Pool & Soul {#灵魂池与灵魂值}

[#灵魂池]**Soul Pool** stores overflow healing received at full Health: overflow enters the pool at the base conversion rate in the [conversion table](#conversion-label) below.

[#灵魂值]Released pool resources first repair max Soul lost to [灵魂裂痕] at **1 point of pool per 1 point of max Soul**, then convert into active [灵魂值] once no rifts remain. Release speed is **0.1 + Pool × 3%** per second — the fuller the pool, the faster it releases; at around **30–40 points** in the pool with no rifts diverting release, <StatRate stat="soul">Soul recovers by about <strong>1</strong> point per second</StatRate>.

#### Out-of-Combat Healing, Death Conversion & Invincibility Protection {#生命维持、死亡转换与无敌保护}

- **Out-of-combat healing**: after **10 seconds** out of combat (neither you nor your detached body holds a target, with no direct damage taken, hits landed, or recent ghost revival) while Health is below max, <StatRate stat="soul"><DST term="灵魂值" repeat>Soul</DST> drains by <strong>2</strong> points per second</StatRate> to restore Health at the base conversion rate (damage over time does not interrupt; disabled during [灵魂震荡]).
- **Wakeup threshold**: starting regeneration requires **> 2** current Soul (if holding residual Soul below **2**, you must reach **≥ 3** Soul to wake regeneration again); once active, it runs continuously until full Health or **0** Soul without stopping below **2**.
- **Death conversion**: on voluntary [灵魂出窍] or deaths before Health hits zero (such as drowning or mask possession), pre-death remaining Health converts into [灵魂值] at the base conversion rate.
- **No Soul loss while invulnerable**: while invulnerable (including brief action invincibility) or teleporting, direct Soul costs, ongoing Soul drain (such as [分头行动] and [四象离魂]), and new [灵魂裂痕] do not apply.

#### Health / Soul Conversion Reference {#conversion-label}

Values below are defaults. **Crafting-bar two-way exchange** always costs **20 points** with an extra **10%** loss on top of the base conversion rate (`20 × base rate × 0.9` — whether spending **20** Health for Soul or **20** Soul for Health, each exchange yields **5.4 / 9.0 / 12.6 points**); while Soul recovery is blocked (such as during [灵魂震荡]), the Soul-crafting recipe is disabled with a reason prompt so Health is never wasted.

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

<p class="archive-rule-summary"><span>Sanity &lt; <strong>50%</strong></span><span>Every <strong>15–30 s</strong></span><span><strong>20%</strong> sane / <strong>40%</strong> insane</span><span>Draws aggro within <strong>20 units</strong></span></p>

While Sanity is **below 50%**, Mangem may blurt out a taunt every **15–30 seconds**, forcing nearby creatures to target her (with [理智反转] active outside Enlightenment or forced insanity, this inverts to Sanity **above 50%**):

- **Trigger chance**: **20%** while sane, rising to **40%** while insane.
- **Radius & exclusions**: affects combat creatures within **20 units** (excluding allies, companions, small animals/birds/insects, and domesticated or bell-hitched Beefalo); shrinks to **8 units** with [幽灵体质], and during [分头行动] centers on your currently controlled entity at half radius (**10 units** without the skill, **4 units** with it).
- **Paired spawn check**: each check also independently rolls whether [潜伏恐惧] can spawn; see [Spawn Conditions](/en/mechanics/enemies#terror-spawn-conditions).

#### Darkness Hallucinations {#黑暗压力}

Purely atmospheric — causes no stat loss or monster spawns. At night or in the Caves, if most of the **18-unit** perimeter around Mangem lies in darkness while the world is not under [位面封锁] (even beside a small light source), after surviving **3–5 days** on a new character a brief eerie sound or fleeting dark silhouette may appear once every **5–10 days**.

## Death & Revival {#death-revival}

<div class="section-lead">

Mangem leaves [芒芒的尸体] instead of a skeleton on death; as a ghost she can right-click anchors on the map to teleport and haunt to revive.

</div>

### Ghost Traits & Mechanics {#鬼魂特质与机制}

<div class="media-float-section">

<MediaCard position="right" loading="lazy" src="/mechanics/ghost-map-right-click.webp" caption="Right-clicking on the map as a ghost to teleport" width="280px" :intrinsic-width="412" :intrinsic-height="252" />

#### Death Changes & Ghost Speech {#死亡变化与鬼魂双轨台词}

- **Death conversion**: on [灵魂出窍] or other deaths before Health reaches zero, pre-death remaining Health converts to [灵魂值] at **30% / 50% / 70%** (unlearned / Lv.I / Lv.II [休养死息]).
- **Death butterfly**: normal deaths have a **20%** chance to spawn a Butterfly; [灵魂出窍] does not.
- **Ghost speech & inspection**: as a ghost, inspecting targets or triggering action-failure prompts still shows Mangem's own character lines; when chatting, **only you** see the original text while all other players (including other ghosts) see `"ooOoooO"`.

#### Ghost Movement & Map Teleport {#鬼魂移动与地图传送}

Mangem's ghost moves at **2× vanilla player-ghost movement speed (+100%, actual move speed 12)** and can reveal unexplored map areas. Open the map and right-click [芒芒的尸体], [芒芒的坟墓], [狐狸的凶宅], or [归途之花] to teleport directly (unlike the old version, this is a base ability and does not require [落叶归根]; standard map-teleport rules still apply).

</div>

#### Haunting Revival & Stat Inheritance {#作祟复活与属性继承}

When haunting [芒芒的尸体] to revive:

- [#最低三维比例]**Minimum Revival Stat Ratio (revival floor)**: every revival restores at least **25%** of max Health, Sanity, and Hunger; [死亡回归], [芒芒的坟墓] revival, or embalming a corpse with [尸体防腐核心] each raise this floor by **+25 percentage points**.
- **Soul**: retains all [灵魂值] held on death.
- **Sanity & Hunger**: inherits pre-death values in tiers by corpse freshness (`≥ 75%`: **100%**, `50%–<75%`: **75%**, `25%–<50%`: **50%**, `< 25%`: **25%**), or [最低三维比例] whichever is higher.
- **Mask possession & haunting an `Inthralled Corpse`**: when slain by a masked creature carrying `Herald of Tenebrau` / `Void Masque` and entering hosted parasitism, you leave a vanilla `Inthralled Corpse` (still converting remaining Health to Soul and applying [灵魂裂痕]). Haunting any player's `Inthralled Corpse` as Mangem's ghost has a **40%** chance to revive per haunt; corpse freshness and embalming bonuses do not apply, and Hunger and Sanity restore to whichever is higher between **50%** of your pre-death values and [最低三维比例].

### [#死亡复活惩罚]Death & Revival Penalties {#死亡复活惩罚}

<details class="archive-author">
<summary>Author's Note</summary>

This was added purely for supposed "game balance"; narratively it's quite forced.

</details>

<span id="def-灵魂震荡" class="dst-anchor"></span><span id="def-灵魂裂痕" class="dst-anchor"></span>

- **[灵魂震荡]**: reviving from a normal death (not [灵魂出窍]) temporarily reduces Health, Sanity, and Soul caps (**125 percentage points** split randomly across the three caps, with each retaining at least **25%**), lowers movement, attack, and work efficiency, and blocks Soul recovery; fades over time or clears immediately when eating a `Telltale Heart` or `Shadow Atrium`.
- **[灵魂裂痕]**: every death (including [灵魂出窍] and mask-parasitized deaths) reduces max Soul by **25%** by default (**10%** on the Casual preset, configurable in Server Settings; death cap **75%**; unlike the old version, out-of-combat detachment gets no discount), repaired 1:1 first by [灵魂池] or prevented on death by [魂墙(技能)].
- **[死亡回归]**: reviving within its active window prevents new shock and clears existing [灵魂震荡]; awakened [魂墙(技能)] doubles natural shock recovery speed.

Full stacking caps, corpse-crafting limits, and cures are in [Status Effects: Death & Revival](/en/mechanics/statuses#死亡与复活).

<span id="def-复生虚弱" class="dst-anchor"></span><span id="def-澎湃心核" class="dst-anchor"></span><span id="def-永恒心核" class="dst-anchor"></span>

::: info Historical Term Anchors
Unlike the old version, `Resurrection Weakness`, `Surging Heart Core`, and `Eternal Heart Core` are not in the current version; these anchors remain for historical reference only, and details live in [What's New](/en/mechanics/whats-new).
:::

### Death & Revival Skills {#死亡与复活相关技能}

<div class="media-float-section">

<MediaCard position="right" manual src="/videos/ghost-return-demo.webm" caption="Out of Body Experience and Death Return (with ink status bar, Second Person prompts, and key hints)" width="420px" :intrinsic-width="640" :intrinsic-height="452" />

#### [#灵魂出窍]Out of Body Experience {#灵魂出窍}

While alive, unmounted, and not ice skating, **press <kbd>C</kbd> twice within 5 seconds** to confirm voluntary death (the first press only prompts confirmation) **without dropping items**. Reviving from detachment **adds no new [灵魂震荡]**, though it still adds [灵魂裂痕] per current difficulty (blocked by [魂墙(技能)]). During [分头行动], <kbd>C</kbd> instead **reattaches**.

<SecondPersonCue scene="detach" />

#### [#死亡回归]Death Return {#死亡回归}

Press <kbd>X</kbd> as a ghost to open a **10-second** revival window (default cooldown **7 days**). Reviving by any method during this window clears [灵魂震荡], grants 30 seconds of [再一次的机会], and adds **+25 percentage points** to [最低三维比例].

In human form or [怨灵], pressing <kbd>X</kbd> reports remaining Death Return cooldown; in [兽化], <kbd>X</kbd> toggles [捕猎姿态].

<span id="def-再一次的机会" class="dst-anchor"></span>

See [Status Effects](/en/mechanics/statuses#def-再一次的机会) for full [再一次的机会] parameters.

</div>

## Human, Beast & Wraith {#three-forms}

<div class="section-lead">

Mangem's baseline is **Human Form**; press <kbd>V</kbd> to toggle [兽化]; remove [封印项圈] from the collar slot to enter [怨灵]. **Beast Form and Wraith Mode can be active simultaneously** — see [State Stacking](#form-synergy).

</div>

### 1. Human Form {#_1-人类形态}

**0.5 attack multiplier** (unlike vanilla characters, mounted attacks take this penalty too), no extra upkeep or equipment restrictions; ideal for base management and crafting.

<section class="beast-guide" aria-label="Beast Form">

### [#兽化]<DSTIcon icon="beast" />2. Beast Form {#_2-兽化形态-狐狸}

Press <kbd>V</kbd> to toggle Beast Form (cannot be toggled while ice skating). Excels at mobility, barehanded combat, and gathering, but enforces an equipment whitelist and doubles hunger drain.

<nav class="archive-section-index" aria-label="Beast Form section links">

[Stats & Combat Mode](#beast-attributes) · [Equipment Rules](#beast-equipment) · [Eating & Poisoning](#beast-food) · [Jump](#def-跳跃) · [Hunting](#def-捕猎姿态) · [Stash Food](#def-藏食物) · [Skill Bonuses](#beast-talents)

</nav>

Entering and leaving immediately deduct resources as a share of maximum (default 20%, configurable in Server Settings):

| Timing | Default Cost | Collar Reduction (see [Seal Collar](/en/mechanics/equipment#seal-collar)) |
| :--- | :--- | :--- |
| Enter Beast Form | **20%** of max Hunger | None |
| Leave Beast Form | **20%** of max Sanity | Lv.II and [恐惧具象·封印项圈] ([暗项圈]) halve to **10%**; [封印项圈-凝神] ([月项圈]) **removes it completely** |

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

- **Environment**: waterproofing **+20%**, permanent **+80** winter insulation and **−80** summer insulation (more cold-resistant, but warms up and overheats faster in summer or near heat); natural drying speed when wet is reduced by **90%** (only **10%** of normal drying speed).
- **Sanity recovery**: <StatRate stat="sanity">Sanity recovers by <strong>3</strong> points per minute</StatRate> as a [理智值修正].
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

<div class="archive-rules">

- **Hit frame & walk-cancel cooldown** hits connect on frame **3** (**0.10 s**); moving afterward cancels recovery, though you must still wait the **7-frame** (~**0.23 s**) cooldown from **startup**.
- **Hands-On cadence** [身体力行] puts you in direct control of the body, using the player barehanded cadence above.
- **Fixed barehanded work cadence** after learning [野兽体质], Chop, Mine, and Hammer always run every **7 frames** (~**0.23 s**, **4.29 actions/s**, each hit doing **40%** of a basic Axe, Pickaxe, or Hammer swing's work) and barehanded Dig takes **2.0 seconds**, regardless of combat mode.

</div>

<span id="兽化局限与代价"></span>

#### Equipment Restrictions {#beast-equipment}

No weapons or tools can be equipped in the hand slot; the collar slot works normally; body and head slots accept only the allowed gear below, automatically unequipping anything else back into your inventory when transforming (dropping at your feet if your inventory is full):

<BeastEquipSlots />

- **Armor & durability**: body and head armor mitigation is disabled in Beast Form, and taking hits consumes none of their durability.
- **Utility effects preserved**: `Enlightened Crown` gestalt summons, **5**-jewel [月光灼烧] immunity, `Thulecite Crown` shields, and equipment lighting remain active.

#### Eating & Food Poisoning {#beast-food}

Beast Form ignores direct negative basic-stat penalties on food itself (though special effects like Grim Galette stat swapping or Dark Petal Tea still apply), while eating can trigger [食物中毒]:

- **Raw / cooked mushrooms**: **20%** chance regardless of negative stats.
- **Foods with a negative basic stat**: **10%** chance when any base Health, Hunger, or Sanity value is negative — **checked against the food's original stats even though Beast Form negates the direct stat loss** (for example, [热心肠血冻] with −30 base Sanity and [星期四特惠套餐] with −5 base Health both carry a **10%** poisoning chance).
- **Exempt items**: special edibles such as `Nightmare Fuel`, `Pure Horror`, `Telltale Heart`, and both `Shadow Atrium` variants never cause poisoning.

<span id="def-食物中毒" class="dst-anchor"></span>

Poisoning lasts **10 seconds**, rolling one of **3** stat-drain symptoms alongside [极限催眠] slow and a poisoning screen filter; see [Status Effects: Food Poisoning](/en/mechanics/statuses#def-食物中毒).

<span id="专属形态技能"></span>

#### [#跳跃]Jump {#beast-jump}

<div class="archive-illustrated">

<MediaCard src="/videos/ty_web.webm" caption="Jump speed comparison: with Beastly Constitution (top) vs. without (bottom)" width="280px" :manual="true" :intrinsic-width="320" :intrinsic-height="320" />

<div class="archive-copy">

Press <kbd>R</kbd> to leap across terrain obstacles; distance scales with current movement speed. Grants **super armor** throughout the leap and **~0.33 s of invincibility** starting from takeoff.

- **Maximum distance & airtime**: at movement speed up to **10**, max jump distance equals current speed (vanilla base speed is **6**, so unbuffed Beast Form's **+35%** gives **8.1**, for a max jump of ~**8.1 units**); speed above **10** counts at **0.5**× up to a **12-unit** cap, and learning [野兽体质] cuts jump airtime by **40%**.
- **Cooldown & Hunger cost**: for actual jump distance *d*, cooldown is **$1.0 + d \times 0.2$ seconds** (up to **3.4 s**) and Hunger cost is **$\min(6.0,\; 1.0 + d \times 0.3)$**.
- **Room barriers & safe landings**: cannot cross room or arena teleport barriers; if blocked by a barrier, you stay in place with **no Hunger cost and no cooldown**. With Safe Jump enabled, jumps that fall short over ocean or void do not take off; with Safe Jump off, leaping onto ocean or void causes drowning or falling.

<span id="其他" class="dst-anchor"></span><span id="def-跳跃计算" class="dst-anchor"></span><span id="_1-基础物理距离公式" class="dst-anchor"></span><span id="_2-滞空时间与飞行速度-落点动态解算" class="dst-anchor"></span>

<details class="archive-author">
<summary>Author's Note</summary>

Skipping this affects nothing at all; you don't need these formulas for normal play.

</details>

</div>
</div>

#### [#捕猎姿态]Hunting {#beast-hunt}

Press <kbd>X</kbd> to toggle **Prowl**: enters a slow stealth walk (reducing move speed to **40%** of current Beast Form speed, rising back to **60% / 80%** with [隐藏本能] Lv.I / Lv.II) to catch small animals, flying insects, birds, Frogs, Spiders, and other inventory-storable creatures barehanded. Base success chance is **50%**, with all modifiers below **added in percentage points** (clamped to **0%–100%**):

- **Hunger modifier**: `≥ 80%` Hunger **+10%**, `50%–<80%` **+5%**, `20%–<50%` **−10%**, `< 20%` **−20%**.
- **Target aggro modifier**: **+10%** if the target holds no aggro; **−50%** if it holds aggro on anyone.
- **Rear sneak bonus**: after learning [隐藏本能] I, capturing in [捕猎姿态] from the target's **rear 180° semicircle** adds **+30%** (on top of Lv.I / Lv.II's own **+10% / +20%** bonus; see [Skill Bonuses](#beast-talents)).
- **Concealment while active**:
  - **Targeting avoidance**: ordinary enemies not yet targeting you have a **40%** chance to ignore you when scanning for targets (ineffective against bosses; see [索敌忽视]).
  - **Extra detection-range cut**: if your detection range is already shortened by [分头行动], [幽灵体质], or the first **10 seconds** of [再一次的机会], Prowl multiplies that shortened range by **0.6** (without an active range cap, only targeting avoidance applies).

#### [#藏食物]Stashing Food & Holes {#beast-cache}

Hold food on the cursor and right-click the ground to bury it in a hole (reduces spoilage speed by **75%**, matching a Salt Box), directly retrievable only by Mangem players:

- **Who can see contents**: only Mangem players see `Hole (Food Name)` on hover; all other characters see only "Hole".
- **Capacity & world limit**: stores only the food on the cursor when digging; base world cap is **2 holes**, **+2** per additional Mangem.
- **Duration & preservation**: lasts **1 day** (**2 days** with [野兽体质]), then disappears and ejects the food; [参点防腐剂]'s spoilage-rate multiplier (Lv.I **0.9×** / Lv.II **0.8×** / Lv.III **0.7×**) **multiplies** with the hole's built-in **0.25×** spoilage rate (locked to your skill level when dug).
- **Digging cost**: only **1 Hunger** and faster in Beast Form; non-Beast form can also dig for **5 Hunger**.

<p class="archive-caution"><strong>Note:</strong> digging up a hole with a Shovel or hitting it with structure-destroying attacks has a <strong>25%</strong> chance to destroy both the hole and its food.</p>

<span id="技能树天赋加成"></span>

#### Beast Form Skill Bonuses {#beast-talents}

- [野兽体质]: enables barehanded Chop, Mine, Hammer, and Dig in Beast Form (Dig **2.0 s**; Chop/Mine/Hammer at **40%** of a basic tool's per-hit work), lets you command the body to work during Head Out, cuts jump airtime by **40%**, and doubles food-hole duration.
- [隐藏本能]: outside [怨灵], stops neutral creatures like Pigs from treating Beast Form as a monster (and stops startling small animals at Lv.II), raises [捕猎姿态] capture chance, move speed, and [索敌忽视], and unlocks Lv.I rear-sneak bonuses plus Lv.II auto-capture on safe leap landings; see [Skill Tree: Hiding Instinct](/en/mechanics/skilltree#mem_skill_instinct_hide_1).
- [精准度“优化”]: greatly boosts Beast Form gathering and harvesting speed (while slowing crafting); Lv.I / II / III add cumulative **+5% / +10% / +15%** Beast unarmed damage, syncing live to the body follower in standard Head Out.

</section>

### [#怨灵]<DSTIcon icon="ghost" />3. Wraith Mode {#_3-怨灵形态}

<MediaCard position="right" manual src="/videos/wraith-soul-ring.webm" caption="Removing the collar to enter Wraith Mode with 4 wisps of the Wraith Halo orbiting above and behind the head" width="220px" :intrinsic-width="480" :intrinsic-height="440" />

Remove [封印项圈] from the collar slot to enter Wraith Mode. Lower Sanity increases both damage dealt and damage taken, while enabling hit healing, lethal-damage survival, and [怨灵光轮].

<nav class="archive-section-index" aria-label="Wraith Mode section links">

[Stats & Sanity Curve](#怨灵数值与被动变化) · [Wraith Halo](#def-怨灵光轮) · [Hit Healing & Lethal Conversion](#专属技能-战斗续行) · [Shadow Watchers](#def-暗影观察者)

</nav>

**Collar-removal cost**: removing a collar to enter Wraith Mode deducts current Health equal to **20% of max Health** by default (configurable in Server Settings; retains at least **1** Health without lowering max Health):

- **Collar reductions**: Lv.I deducts **20%**; Lv.II and [月项圈] halve it to **10%**; [暗项圈] **waives the HP cost** (keeping only the transformation stagger).
- **Swapping & remote removal**: with Safe Collar Swap enabled, directly replacing a collar with another [封印项圈] costs no Health; when removing a collar remotely during [身体力行], the flat HP points that would be deducted from max Health are deducted as the same number of [灵魂值] points instead.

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

**Continuous Sanity drain**: <StatRate stat="sanity">Sanity drops by <strong>1</strong> point per second</StatRate> at base rate (60 points per minute) as a [理智值修正], unaffected by Bee Queen Crown's aura inversion and softened by [逐渐麻木]; neutral creatures treat you as a monster.

**Human-form & mounted multipliers**: in Wraith Mode, human form directly uses the attack multiplier above and is **no longer subject** to the standard human `×0.5` damage penalty; while riding a Beefalo or other mount, **both mounted attack damage dealt and damage taken by the mount** are multiplied by the current Wraith multiplier.

</div>
</div>

#### [#怨灵光轮]Wraith Halo {#怨灵魂火环}

<span id="def-怨灵魂火环" class="dst-anchor"></span>

In Wraith Mode, **1–4** player-only red wisps orbit above and behind Mangem's head to indicate how many resources remain to absorb lethal damage (hidden automatically during [身体力行]):

- **Lit wisp count**: **1** base wisp stays lit at all times; current Health **> 1**, current Soul **> 0**, and current Sanity **> 0** each light **1** extra wisp (**1–4** total; even if panel Soul looks close to **0**, its wisp stays lit until completely empty).
- **Final-wisp lethal warning**: having only **1** wisp left means Health is locked at **1** and both Soul and Sanity are empty — **the next lethal hit will kill you**. Each time the **1**-HP lock absorbs a lethal hit, [怨灵光轮] briefly spins faster.

#### Hit Healing & Lethal Conversion {#专属技能-战斗续行}

<div class="combat-continuation">
<div class="combat-copy">

<p class="archive-rule-name">Heal on Hit</p>

<div class="archive-rules">

- **Core effect** every attack hitting a non-wall, non-structure target heals **1 Health**, paying its cost in order:
  ① spend **1** [灵魂值]; ② if Soul is insufficient, spend **2 Sanity**; ③ if both are insufficient, **lose 1 Health directly as backlash** (can be lethal).
- **Area hits on multiple targets** when one swing hits multiple enemies under default settings, paying the cost once on the primary target lets secondary targets in that swing (up to [Body: Effect Limit](/en/mechanics/settings#灵魂与刻印)) heal you for free.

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

This mechanic covers only the lethal overflow past **1 Health** ($\text{Overflow} = D - \max(0,\; H - 1)$ for actual damage $D$ and pre-hit Health $H$) rather than acting as general damage reduction, with no extra discount against heavy single hits.

</div>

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

Shadow Watchers are a **purely visual screen obstruction** (dealing no damage and applying no mind control): they gradually thicken as head-body distance spans **8–20 units** during [身体力行], or pulse with your heartbeat in Wraith Mode (light pulse at `< 60%` Sanity, heavy pulse at `< 20%`); when both apply, the stronger effect is shown.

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

<div class="archive-rules">

- **Launch & base stats** right-click an enemy within **15 units** with `Cast Ghost Fire` to spend **5** [灵魂值] (configurable in Server Settings) and fire **1** homing Ghost Fire dealing **10** base damage at initial speed **7**. Works while holding standard weapons or tools; yields automatically when the held item uses right-click AOE targeting/charging or when the target offers another right-click action such as [捕猎姿态] captures or body work commands.
- **Hit detection** checks contact against the target's actual body edge; hitting targets completely immune to the projectile (such as ranged-parry shields) **does not** consume [魂魄刻印].
- **Bounces & accelerating search** defaults to **0 bounces** (dissipates on first hit); learning [灵魂实体专精一级] grants **10 extra bounces**. Each bounce raises the next flight speed and search radius by **+10%** of initial values (search radius expands from **10** to **11**, **12**, **13**…); automatic bounces skip ordinary ambient birds (mutated birds can still be bounced to).

</div>

- **Skill interactions**:
  - [彼世的光芒]: Ghost Fire and [魂魄刻印] emit light.
  - [本源协调]: **allows right-click launching directly at players or allies**; and when no valid enemy is in range while bounces remain, Ghost Fire bounces harmlessly across players and allies as relays (dealing no damage and never detonating marks; see [Allied Bounce Targets](/en/mechanics/skilltree#mem_skill_body_medicine--友军跳板)).
  - [魂魄逸散]: after cumulatively losing **30** [灵魂值], your next attack hitting a primary target fires **1** extra Ghost Fire.

</div>
<div class="ghost-fire-visual">

<GhostFireDemo />

</div>
</div>
