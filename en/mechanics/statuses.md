---
pageClass: ink-archive archive-statuses
title: Status Effects
description: How to read the ink status bar and filter all 25 statuses — Glimmerflies, Sanity Inversion, Planar Entity Downgrade, and related rules.
outline: [2, 3]
prev:
  text: Items & Food
  link: /en/mechanics/items
next:
  text: Skill Tree
  link: /en/mechanics/skilltree
---

# Status Effects {#状态与机制}

<SectionRail :items="[
  { id: 'status-bar-guide', label: 'Ink Status Bar' },
  { id: '战斗状态', label: 'Combat Statuses' },
  { id: '死亡与复活', label: 'Death & Revival' },
  { id: '食物与阵营', label: 'Food & Factions' },
  { id: '形态与随从', label: 'Forms & Followers' },
  { id: '冷却与封锁', label: 'Cooldowns & Lockdown' },
  { id: '原版机制', label: 'Related Rules' }
]" />

This page explains how to read the mod's ink status bar and catalogs every status's effects, numbers, duration, stacking, and removal rules; follow the source links inside each card to inspect triggering attacks, gear, or skills.

## Reading the Ink Status Bar {#status-bar-guide}

<div class="section-lead">

The status bar uses a single-column ink layout with four-color left accent bars. Timed statuses always sort above ongoing (`∞`) statuses, automatically folding beyond **8 items**.

</div>

<div class="status-bar-legend" aria-label="Status bar four-color guide">
  <div class="is-debuff">
    <strong>Red · Debuff</strong>
    <span>Lunar Burn, Planar Entity Downgrade, Soul Mark, Soul Shock, Soul Rift, Food Poisoning, and other penalties.</span>
  </div>
  <div class="is-cooldown">
    <strong>Blue · Cooldown &amp; Lockdown</strong>
    <span>Death Return Cooldown, Awaiting Bloom, Otherworld Light Cooldown, Planar Lockdown, and other timers.</span>
  </div>
  <div class="is-stance">
    <strong>Purple · Stance &amp; Ongoing</strong>
    <span>Beast Form, Wraith Mode, Head Out, Mangelune: Melee Mode; also Three Souls, Orbital Reinforcement, and Revved Up.</span>
  </div>
  <div class="is-buff">
    <strong>Gold · Buff</strong>
    <span>Glimmerflies, One More Chance, food buffs, Shadow Synergy, Gestalt Synergy, and other positive effects.</span>
  </div>
</div>

> [!NOTE] Mechanic Category vs. UI Bar Color
> 3 entries differ in left-bar color from their mechanical category in-game: **[三个灵魂]** (debuff), **[轨道增援]** (buff), and **[电锯轰鸣]** (buff) show **purple bars**. Cards below match the actual in-game UI color.

<StatusFilterBar />

## Combat Statuses {#战斗状态}

<div class="section-lead">

[月光灼烧] and [月夷焦土] are two distinct lunar burns; [位面实体降格] strips planar resistance; detonating [魂魄刻印] grants [闪萤], and holding Glimmerflies pauses [电锯轰鸣] combo decay.

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#月光灼烧]Lunar Burn {#月光灼烧}

<MediaCard position="right" manual src="/videos/lunar-burning-damage.webm" caption="Lunar Burn damage over time" width="160px" :intrinsic-width="80" :intrinsic-height="104" />

- **Duration & damage**: lasts **3.0 seconds**, base rate **10 Lunar Burn damage/s** (ticks every **0.2 seconds**, halved to `0.5×` in the Caves). Timers track **independently per damage source using the highest multiplier**, preventing low-multiplier (`0.2×`) friendly-fire burn from overwriting full enemy damage.
- **Control & Sanity**: each tick grants players **+3 Sanity** and maxes [极限催眠] slow (drowsiness clears when it expires); non-player creatures slow to **0.6×** speed and panic for **1 second**.
- **Full five-jewel Enlightened Crown cleanse & immunity**: equipping an `Enlightened Crown` socketed with **5 Celestial Jewels** in the head slot (including compatible multi-slot equipment head slots or Head Out / Hands-On duplicates), placing it in inventory, or socketing the final jewel immediately cleanses Lunar Burn and grants continuous immunity.

Sources: [芒伊月]'s [虚影侵蚀区], [月能激光], certain melee attacks, [常规型敌意虚影·耀斑], etc.

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#月夷焦土]Lunar Scorched Earth {#月夷焦土}

Ongoing scorch damage from standing on lunar energy tiles, independent from [月光灼烧]:

- **Damage rate**: base **25 Lunar Burn damage/s** (halved to `0.5×` in the Caves).
- **Immunity**: **not blocked** by a 5-Celestial-Jewel `Enlightened Crown`; leave the lunar energy tile area to stop taking damage.

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#位面实体降格]Planar Entity Downgrade {#位面实体降格}

<MediaCard position="right" manual src="/videos/planar-downgrade-effect.webm" caption="Planar Entity Downgrade visual effect" width="240px" :intrinsic-width="400" :intrinsic-height="400" />

- **Duration**: base **12.0 seconds** (non-stacking; extends to **18.0 seconds** if the target's innate + gear planar defense is **≥ 20**). When a player wearing an `Enlightened Crown` with **1–5 Celestial Jewels** hits an already-downgraded target with a gestalt summoned by the Enlightened Crown, remaining duration extends by **jewels × 0.4 seconds** (`+0.4s to +2.0s`), capped at **18.0 seconds** (only extends existing Downgrade duration; never applies it fresh, shortens it, or triggers Mangelune rage stacks).
- **Effect**: removes planar entity resistance (vanilla square-root reduction against non-planar damage); non-planar targets instead take **1.20× (+20%)** damage.
- **Not blocked by Enlightened Crown**: a 5-Celestial-Jewel `Enlightened Crown` **neither blocks nor cleanses** this debuff.
- **Origin Coordination exemption**: [友善的芒伊月] is exempt from the negative penalties while [本源协调] is active (still keeps 50% rage gain and melee splash).
- **Planar Entity Ripple**: when Mangelune or [友善的芒伊月] carries this debuff, melee hits clear their own Downgrade and spread [位面实体降格] in an **8-unit** radius around the target.

Sources: [天基激光], [常规型敌意虚影·耀斑], etc.

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#魂魄刻印]Soul Mark {#魂魄刻印}

<MediaCard position="right" manual src="/mechanics/soul-mark-vfx.webp" caption="Planar-upgraded Soul Mark (left) vs. normal Soul Mark (right)" width="260px" :intrinsic-width="420" :intrinsic-height="220" />

Stackable mark on a target detonated by damaging [鬼火].

<dl class="imprint-facts">
<div><dt>Max Stacks</dt><dd>10 stacks</dd></div>
<div><dt>Decay Delay</dt><dd>6 s</dd></div>
<div><dt>Decay Rate</dt><dd>1 stack/s</dd></div>
</dl>

#### Stacking, Locking & Detonation {#叠层、锁定与引爆}

- **Decay & Long Think lock**: decays by 1 stack per second after 6 seconds without new stacks; pauses decay while locked by [友善的荒尹沐]'s Soul Chessmaster Long Think. Cleared on death or turning into a ghost.
- **Detonation & misfire protection**: detonates all stacks when hit by damaging [鬼火] (the launcher counts as the detonator); hits against invulnerable targets, Charlie-parried targets, or allied bounces under [本源协调] **do not** detonate marks.
- **Detonation damage**: base damage depends on whether the detonator has [灵魂值], plus a flat stack bonus (marks applied by planar sources such as Dreadsaw: Pioneer convert fully to planar damage):

<div class="imprint-recovery">
<section aria-labelledby="soul-mark-soul-damage">
<p id="soul-mark-soul-damage" class="imprint-label">Units with Soul → Base Damage</p>
<p class="imprint-equation"><span class="formula-factor">Detonator missing <DST icon="soul">Soul</DST></span> <span class="formula-factor"><span class="formula-operator">×</span> Stacks</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>20%</strong></span></p>
</section>
<section aria-labelledby="soul-mark-health-damage">
<p id="soul-mark-health-damage" class="imprint-label">Units without Soul → Base Damage</p>
<p class="imprint-equation"><span class="formula-factor">Detonator missing <DST icon="health">Health</DST></span> <span class="formula-factor"><span class="formula-operator">×</span> Stacks</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>2%</strong></span></p>
</section>
</div>

<table class="imprint-bonus-table">
<thead><tr><th scope="col">Detonated Stacks</th><th scope="col">Flat Bonus Damage (non-cumulative)</th></tr></thead>
<tbody>
<tr><td>1–4 stacks</td><td>+0</td></tr>
<tr><td>5–9 stacks</td><td><strong>+5</strong></td></tr>
<tr><td>10 stacks</td><td><strong>+15</strong></td></tr>
</tbody>
</table>

#### Kill Recovery & Glimmerflies Gain {#击杀恢复与返层}

- **Kill recovery**: if detonation damage kills the target, Soul users recover `mark cost × stacks × 2` Soul (default mark cost 3); non-Soul users recover `max Health × stacks × 2%`.
- **Glimmerflies on detonation**: players, friendly followers, duplicates, and Mangmire's faction automatically gain equal stacks of [闪萤] on detonating [魂魄刻印] (unlike the legacy version, no longer requires learning [灵魂实体专精]).

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#闪萤]Glimmerflies {#闪萤}

<span id="def-闪耀刻印" class="dst-anchor"></span>

<section class="imprint-reference">

Formerly "Shining Mark". Detonating [魂魄刻印] grants equal stacks of [闪萤] (unlike the legacy version, no skill required); gaining more stacks adds onto the count and refreshes **10.0 seconds**, while overflow past 10 stacks settles immediately.

<dl class="imprint-facts">
<div><dt>Max Stacks</dt><dd>10 stacks</dd></div>
<div><dt>Duration</dt><dd>10.0 s</dd></div>
<div><dt>Evasion / Stack</dt><dd>5% <small>up to 50%</small></dd></div>
</dl>

#### Base Effects {#基础与技能效果}

<MediaCard position="right" manual src="/mechanics/shining-mark-evasion-vfx.webp" caption="Glimmerflies dodge visual effect" width="200px" :intrinsic-width="300" :intrinsic-height="300" />

- **Attack evasion**: **+5%** dodge chance per stack (50% cap); a successful dodge spends half of current stacks (rounded up; clears at 1 stack).
- **Pause Revved Up decay**: pauses time-based [电锯轰鸣] combo decay while held.

#### Settlement Recovery · Soul Entity Mastery III {#三级恢复结算}

After learning [灵魂实体专精] III, [闪萤] settles recovery on **natural expiry** or **stack overflow** (Mangmire and her derivatives have full-level settlement innately):

<div class="imprint-recovery">
<section aria-labelledby="imprint-soul-recovery">
<p id="imprint-soul-recovery" class="imprint-label">Units with Soul → Restore Soul</p>
<p class="imprint-equation">Single Mark Cost × Settled Stacks</p>

| Settled Stacks | Bonus Recovery |
| :--- | :--- |
| 5–9 stacks | **+5%** max Soul |
| ≥ 10 stacks | **+10%** max Soul |

</section>
<section aria-labelledby="imprint-health-recovery">
<p id="imprint-health-recovery" class="imprint-label">Units without Soul → Restore Health</p>
<p class="imprint-equation">Max Health × Settled Stacks × 0.5%</p>

| Settled Stacks | Bonus Recovery |
| :--- | :--- |
| 5–9 stacks | **+3%** max Health |
| ≥ 10 stacks | **+5%** max Health |

<p class="archive-table-note">Settlement healing for followers in Soul Chessmaster mode is scaled by <strong>0.25×</strong>.</p>

</section>
</div>

#### Light of the Otherworld & Duplicates {#彼世的光芒与分身}

- **On-hit stacks & light**: with [彼世的光芒] active, taking a hit grants a random **1–5 stacks** of [闪萤] (damage redirected to a mount, blocked/redirected hits, and Charlie's night attack excluded) and attaches a glowing Ghost Fire for light; dodging Charlie's night attack grants **1** bonus stack.
- **Mark attacker on dodge**: dodging an attack via [闪萤] under [彼世的光芒] transfers the consumed stacks onto the attacker as [魂魄刻印].
- **Duplicate merge**: applies equally to [分头行动] / [身体力行] duplicates; remaining stacks merge back onto the main body on reattach or despawn, and Mastery III recovery passes back to the main body.

</section>
</section>

<section class="status-entry" data-cat="buff" data-ui="stance">

### [#电锯轰鸣]Revved Up {#电锯轰鸣}

Timed combo state activated by feeding `Pure Horror` to [电锯惊魂] (shows a **purple bar** on the status bar), compatible with [刻印形态]:

| Dreadsaw State | Charge per Pure Horror | Max Duration Cap | Extra Effect |
| :--- | ---: | ---: | :--- |
| Without Hostless Herald upgrade | +60 s | 180 s | — |
| With Hostless Herald upgrade | **+120 s** | **360 s** | Restores **44** durability immediately |

- **Combo damage**: +1 stack per hit (uncapped), `+1 Physical` per stack by default, or `+1 Planar` per stack after the Imprisoned Gestalt upgrade.
- **Stack decay**: pausing for 1 second decays 1, 2, 3… stacks per second, taking a hit halves stacks, and holding [闪萤] pauses time-based decay.

See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw) for the three upgrades and their combinations.

</section>

## Death & Revival {#死亡与复活}

<div class="section-lead">

Normal deaths leave [灵魂震荡] and [灵魂裂痕]; [灵魂出窍] adds no Soul Shock but still adds Soul Rift; reviving during [死亡回归] clears Soul Shock and grants [再一次的机会].

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂震荡]Soul Shock {#灵魂震荡}

<MediaCard position="right" manual src="/videos/soul-shock-shadow-heart-cure.webm" caption="Clearing Soul Shock with a Shadow Atrium" width="220px" :intrinsic-width="640" :intrinsic-height="704" />

<p class="archive-rule-summary"><span>Health · Sanity · Soul Caps</span><span>Per death <strong>125%</strong></span><span>Cumulative cap <strong>225%</strong></span><span>Floor per stat <strong>25%</strong></span></p>

<div class="archive-rules">

- **Trigger & stacking** reviving from a normal death (not [灵魂出窍]) reduces Health, Sanity, and Soul caps by a combined 125 percentage points split randomly across the three (each keeps at least 25%); unrecovered penalty carries into the next revival up to 225% total. Reviving via [死亡回归] or [芒芒的坟墓] grants [再一次的机会], adding no new shock and clearing prior shock.
- **Active penalties** movement speed, attack, and work efficiency each **−20%**; pauses [灵魂值] recovery and [灵魂池] conversion to [灵魂值], and disables out-of-combat Soul-to-Health healing and crafting-bar exchanges.
- **Natural recovery** every 5 seconds each of the three stats recovers up to 2.5 percentage points; awakened [魂墙(技能)] doubles recovery to 5 percentage points every 5 seconds (unlike the legacy version, does not grant shock immunity).
- **Instant removal** eating a `Telltale Heart` clears Soul Shock; `Shadow Atrium` and `Possessed Shadow Atrium` also refill stats to usable caps and add to the Soul Pool (none clear [灵魂裂痕] directly).

</div>

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂裂痕]Soul Rift {#灵魂裂痕}

<p class="archive-rule-summary"><span>Max Soul Loss</span><span>Per death <strong>10% / 15% / 25%</strong></span><span>Cumulative cap <strong>75%</strong> (floor <strong>25%</strong>)</span></p>

<div class="archive-rules">

- **Trigger** every death (including [灵魂出窍]) reduces max Soul according to [Server Settings: Death Soul Rift](/en/mechanics/settings#death-penalties) — Casual **10%**, Normal **15%**, Default **25%**, up to **75%** total.
- **Repair & immunity** repaired 1:1 first by [灵魂池] or via Booster Shot; awakened [魂墙(技能)] blocks Soul Rift only from death and revival, not from crafting [芒芒的尸体].

</div>

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#完美复活][#再一次的机会]One More Chance {#再一次的机会}

Granted when reviving inside the [死亡回归] window (lasts **30.0 seconds**: bright light for the first 10s, soft light for the remaining 20s), clearing prior [灵魂震荡] and adding **+25%** to [最低三维比例].

- **First 10 seconds**: enemy detection range shrinks to **5 units** (stacks with [捕猎姿态]), and automatically picks up and equips nearby dropped gear every second (backpacks prioritized).
- **Full 30 seconds**: **+30%** movement speed, built-in light, and low-Sanity [嘲讽] disabled; ends early on death.

</section>

## Food & Factions {#食物与阵营}

<div class="section-lead">

Eating certain foods in [兽化] rolls [食物中毒]; the five dishes grant the timed buffs below; [本源协调] faction synergies are toggled by right-click and last permanently.

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#食物中毒]Food Poisoning {#食物中毒}

<MediaCard position="right" manual src="/videos/food-poisoning-filter.webm" caption="Food Poisoning screen filter" width="280px" :intrinsic-width="640" :intrinsic-height="360" />

**Sole trigger**: rolled only when Mangem eats a non-exempt food in [兽化] — **20%** chance from raw/cooked mushrooms, **10%** chance from any food with a negative basic stat (the 5 exclusive body-part dishes **never** trigger it).

- **Duration & symptom (1 of 3)**: lasts **10.0 seconds**, ticking once per second for one type — <DST icon="sanity">Sanity −1/s</DST>, <DST icon="health">Health −0.5/s</DST> (true damage), or <DST icon="hunger">Hunger −1/s</DST> (20% chance to drop Manure on expiry).
- **Drowsiness & filter**: applies max grogginess (does not clear prior grogginess on expiry) and picks **1 of 5** poisoning screen filters; re-triggering refreshes duration.

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#体温恒定]Constant Body Temp {#体温恒定}

Granted by eating [热心肠血冻] for **300 seconds (5 minutes)**, locking body temperature inside the safe **20°–50°** range.

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#理智反转]Sanity Inversion {#理智反转}

<span id="def-暗影臣民" class="dst-anchor"></span>

Granted by eating [凉拌脑花] for **300 seconds (5 minutes)** (replaces the legacy "Shadow Subjects" mechanic):

- **Continuous Sanity drain**: **−1 Sanity/s (−60/min)** as a [理智值修正], unaffected by Bee Queen Crown's aura inversion.
- **Sanity state inversion**: inverts the high/low Sanity direction for insanity, Lunacy, vanilla shadow creatures, and Mangem's [潜伏恐惧] spawns — **true Sanity > 50% counts as insane and spawns shadows, while true Sanity < 50% counts as sane and dismisses them**, without altering the displayed Sanity value.
- No longer grants legacy shadow neutrality or [暗影观察者] immunity; eating again refreshes the 300-second timer.

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#强壮搬运]Strong Porter · [#工作高效]High Efficiency {#强壮搬运-·-工作高效}

- **[强壮搬运]**: granted by eating [星期四特惠套餐] for **480 seconds (1 day)**, removing movement penalties while carrying heavy objects.
- **[工作高效]**: granted by eating [红烧芒肘], matching the vanilla work-efficiency buff with no extra downsides.

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#暗影协同]Shadow Synergy · [#虚影协同]Gestalt Synergy {#暗影协同-·-虚影协同}

A living player who has learned [本源协调] **right-clicks without consuming** `Dreadstone` or `Pure Brilliance` in inventory or on the ground to toggle a **permanent (`∞`)** buff:

- **[暗影协同]** (`Dreadstone`): grants shadow faction, **−10% (0.9×)** damage taken from shadow faction, **+10% (1.1×)** damage dealt to lunar faction.
- **[虚影协同]** (`Pure Brilliance`): grants lunar faction, **−10% (0.9×)** damage taken from lunar faction, **+10% (1.1×)** damage dealt to shadow faction.
- **Toggle, clear & follower sync**: right-click the same crystal again to remove, or the opposing crystal to switch seamlessly. Automatically applies across all followers and sub-followers (recalculated live on join or owner transfer), and strips automatically on owner death, skill reset, or follower departure; followers with an innate opposing faction do not gain the opposite Synergy.

</section>

<section class="status-entry" data-cat="debuff" data-ui="stance">

### [#三个灵魂]Three Souls {#三个灵魂}

Granted by eating a legacy [被侵蚀的虚影] from an older save (no new drop source in the current version), lasting **480 seconds (1 day)** (debuff mechanically; shows a **purple bar**):

- Grants both <DSTIcon icon="moonaligned" />**Lunar faction** and <DSTIcon icon="shadowaligned" />**Shadow faction** tags and can pass through creatures (ignores creature/entity collision, cannot cross terrain).
- Randomly wanders or speaks briefly every **10–20 seconds** (immediately interruptible by player input).

</section>

## Forms & Followers {#形态与随从}

<div class="section-lead">

These entries are live status-bar indicators (**purple bar**) tracking ongoing forms or timed durations on bound followers.

</div>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#兽化状态]Beast Form · [#怨灵状态]Wraith Mode {#兽化身躯}

<span id="def-兽化身躯" class="dst-anchor"></span><span id="def-怨灵身躯" class="dst-anchor"></span>

- **Beast Form**: ongoing (`∞`), press <kbd>V</kbd> to enter; default 65% damage reduction and 2.0× hunger rate; see [Beast Form](/en/mechanics/core#def-兽化).
- **Wraith Mode**: ongoing (`∞`), remove [封印项圈] from the collar slot to enter; lower Sanity boosts both attack and damage taken; see [Wraith Mode](/en/mechanics/core#def-怨灵).

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#分头行动状态]Head Out {#分头行动}

Ongoing (`∞`), covering both standard [分头行动] and [身体力行]. Drains 0.5 Soul/s by default with halved Soul recovery, and loses Sanity faster with distance; ends on reattach, exceeding range, or empty Soul; see [Equipment: Head Out](/en/mechanics/equipment#head-out).

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#芒伊月近战模式]Mangelune: Melee Mode · [#轨道增援]Orbital Reinforcement {#芒伊月-近战模式-·-轨道增援}

- **[芒伊月近战模式]**: displays remaining duration of your bound [友善的芒伊月]'s timed melee weapon (default 480s, paused while Ascended); see [Friendly Followers](/en/mechanics/followers).
- **[轨道增援]**: displays remaining duration of temporary armor from a Smuggled Supply Drop Pod on your bound [友善的芒伊月] (**240 seconds**, **purple bar**).

</section>

## Cooldowns & Lockdown {#冷却与封锁}

<div class="section-lead">

All personal skill cooldowns and [位面封锁] display as **blue bars** on the status bar.

</div>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#彼世的光芒冷却]Otherworld Light Cooldown {#彼世的光芒冷却}

- **Trigger**: triggered when [彼世的光芒] blocks Charlie's night attack in darkness.
- **Duration**: **40.0 seconds** (personal cooldown; not reset by save/load, shard travel, or skill resets). Entering pitch darkness during cooldown deals normal night-attack damage.

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#死亡回归冷却]Death Return Cooldown · [#花期未至]Awaiting Bloom {#死亡回归冷却-·-花期未至}

- **[死亡回归冷却]**: personal cooldown after using [死亡回归], default **3360 seconds (7 days)** (configurable in Server Settings); press <kbd>X</kbd> in human or Wraith form to check remaining time.
- **[花期未至]**: personal cooldown after reviving from a corpse and leaving a [归途之花] via [落叶归根], fixed **480 seconds (1 day)**; failing to spawn a bloom consumes no cooldown.

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#位面封锁]Planar Lockdown {#位面封锁}

World-shared cooldown triggered when a [位面寄生] boss spawns, default **10 days** (configurable in Server Settings), tracked separately for Forest and Caves. Blocks new Planar Parasitism during lockdown, cuts [潜伏恐惧] spawn rate to **0.2×**, and prevents planar-variant spawns; see [Planar Parasitism](/en/mechanics/enemies#def-位面寄生).

</section>

<span id="伤害与催眠机制" class="dst-anchor"></span>

## Related Rules {#原版机制}

<div class="section-lead">

Vanilla Don't Starve Together base rules and related mechanics used by this mod.

</div>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#月能灼烧伤害]Lunar Burn Damage {#月能灼烧伤害}

Vanilla damage type (commonly called "Lunar Burn damage") where planar defense mitigates only 1/4 as effectively as against ordinary planar damage:

$$\text{Actual Damage} = \max\left(0,\; \text{Base Value} \times \text{Lunar Faction Multiplier} - \frac{\text{Planar Defense}}{4}\right)$$

This mod's Lunar Burn damage is **halved in the Caves (×0.5)**; damage-over-time effects evaluate per-second damage first, then multiply by tick interval.

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#极限催眠]Max-Sleep {#极限催眠}

Pushes a target's drowsiness right below the sleep threshold, typically causing strong slowing so any further drowsiness puts the target to sleep. Both [月光灼烧] (clears drowsiness on expiry) and [食物中毒] (does not clear prior grogginess on expiry) apply this effect.

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#索敌忽视]Targeting Avoidance {#索敌忽视}

Mod effect: when an ordinary enemy picks you during routine target scanning, gives a chance to discard that pick (does not drop existing aggro; ineffective against bosses and epic creatures): [捕猎姿态] **40%**, [隐藏本能] I **50%**, II **60%**.

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#理智值修正]Sanity Modifier {#理智值修正}

Continuous Sanity change applied directly to the character with no distance falloff like sanity auras, **not inverted by `Bee Queen Crown`**. Examples include [兽化] (+3/min), [怨灵] (−60/min), and [理智反转] (−60/min).

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#暗影等级]Shadow Level {#暗影等级}

A level value on shadow equipment tracked separately from Sanity drain: buffs Maxwell's Shadow Duelists (+4 base damage per level) and governs [友善的荒尹沐]'s equipment inheritance and mitigation. Upgraded [电锯惊魂] reaches up to **Level 6** Shadow Level (Mangem is exempt from its −3/min per-level Sanity drain); Seal Collar Lv.III - Shadow ([暗项圈]) carries **Level 3** Shadow Level.

</section>
