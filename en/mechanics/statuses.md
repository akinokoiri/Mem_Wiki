---
pageClass: ink-archive archive-statuses
title: Status Effects
description: How to read the ink status bar and filter all 27 statuses — Glimmerflies, Sanity Inversion, Planar Entity Downgrade, and related rules.
outline: [2, 3]
prev:
  text: Items & Food
  link: /en/mechanics/items
next:
  text: Skill Tree
  link: /en/mechanics/skilltree
---

<script setup>
import StatusFilterBar from '../../.vitepress/theme/components/StatusFilterBar.vue'
</script>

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
    <span>Beast Form, Wraith Mode, Head Out, Mangelune: Melee Mode, Beacon: Enlightened, Beacon: Revelation; also Three Souls, Orbital Reinforcement, and Revved Up.</span>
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

A **3.0-second** lunar fire debuff dealing **10** base [月能灼烧伤害]/s (halved to `0.5×` in the Caves), with distinct effects on players and creatures:

- **Against players**: <StatRate stat="sanity">Sanity recovers <strong>15</strong> points per second</StatRate>, and the burn continuously applies [极限催眠] heavy slow (clears drowsiness on expiry).
- **Against non-player creatures**: slows movement speed to **0.6×**; panicable creatures and shadow creatures panic throughout the burn (recovering ~**1 second** after it ends; hostile [荒尹沐]'s faction breaks free after at most **3 seconds** with brief immunity).
- **Multi-source priority**: timers track independently per source and apply the highest active multiplier, preventing low-multiplier friendly burns (such as `0.2×` friendly-fire burns from [引导信标] lasers) from overwriting full enemy damage.
- **Maxed crown cleanse & immunity**: wearing an `Enlightened Crown` socketed with **5** Celestial Jewels immediately cleanses and continuously blocks this debuff; see [Equipment: Enlightened Crown Interactions](/en/mechanics/equipment#启迪之冠与天体珠宝联动).

Sources: [芒伊月]'s [虚影侵蚀区], [月能激光], certain melee attacks, [常规型敌意虚影-耀斑], etc.

</section>

<section class="status-entry" data-cat="debuff" data-ui="none">

### [#月夷焦土]Lunar Scorched Earth {#月夷焦土}

**Non-default optional mechanic** (off by default, enabled in the Hard preset; **does not occupy an ink status-bar slot**, showing only the blue lunar-burn ring on the Health badge).

When "Mangelune: Scorched Earth" is enabled, hostile [芒伊月]'s [天基激光] leaves **45-second** `Lunar Energy Tiles`: targets stepping onto them take **25** base [月能灼烧伤害]/s (halved in the Caves) with continuous [极限催眠] slow, and a **5**-jewel `Enlightened Crown` **does not block it**. See [Mangelune: Scorched Earth](/en/mechanics/yue#moon-scorched-earth) for full rules and immune units.

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#位面实体降格]Planar Entity Downgrade {#位面实体降格}

<MediaCard position="right" manual src="/videos/planar-downgrade-effect.webm" caption="Planar Entity Downgrade visual effect" width="240px" :intrinsic-width="400" :intrinsic-height="400" />

A combat debuff that strips planar resistance or amplifies damage taken:

- **Core effect**: removes planar entity resistance (vanilla square-root mitigation against non-planar damage); targets without planar entity resistance instead take **+20% (1.20×)** damage.
- **Duration**: base **12.0 seconds** (non-stacking; extends initial duration to **24.0 seconds** if the target's innate and equipped planar defense totals **≥ 20**). Wearing an `Enlightened Crown` socketed with `Celestial Jewels` lets triggered crown gestalts or [引导信标] "Halo" hits extend remaining duration on an already Downgraded target (up to **24.0 seconds**); see [Equipment: Enlightened Crown Interactions](/en/mechanics/equipment#启迪之冠与天体珠宝联动).
- **Not blocked by Enlightened Crown**: a **5**-Celestial-Jewel `Enlightened Crown` **neither blocks nor cleanses** this debuff.
- **Origin Coordination exemption**: once her owner has unlocked and activated the [本源协调] skill, [友善的芒伊月] is permanently exempt from the resistance-strip and vulnerability penalties (no crystal synergy toggle required; still keeping the **50%** chance to gain Rage when Downgraded, plus the ripple spread below).
- **Planar Entity Ripple**: when [芒伊月] or [友善的芒伊月] carries this debuff, landing a melee hit clears her own Downgrade and spreads [位面实体降格] within **8 units** of the struck target (see [Friendly Mangelune: Planar Entity Ripple](/en/mechanics/yue-pet#位面实体涟漪) for ally exemptions).

Sources: [天基激光], [常规型敌意虚影-耀斑], etc.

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

- **Decay & Long Think lock**: if no new stack is applied for 6 seconds, stacks begin decaying by 1 per second; decay pauses with no duration cap while locked by [友善的荒尹沐]'s ["Long Think"](/en/mechanics/shadowmem-pet#sage-wheel) in [魂魄棋手] (shown as `∞` on the status bar). Cleared when the target dies or becomes a ghost.
- **Detonation conditions**: detonates all stacks when hit by damaging [鬼火] (the unit that fired the wisp counts as the detonator); hits against invulnerable targets, targets completely immune to the projectile (such as Charlie's parry stance), or allied bounces under [本源协调] **do not** detonate marks.
- **Detonation damage**: base damage depends on whether the detonator has [灵魂值], plus a flat tier bonus by stack count:

<div class="imprint-recovery">
<section aria-labelledby="soul-mark-soul-damage">
<p id="soul-mark-soul-damage" class="imprint-label">Units with Soul → Base Damage</p>
<p class="imprint-equation"><span class="formula-factor">Detonator missing Soul</span> <span class="formula-factor"><span class="formula-operator">×</span> Stacks</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>20%</strong></span></p>
</section>
<section aria-labelledby="soul-mark-health-damage">
<p id="soul-mark-health-damage" class="imprint-label">Units without Soul → Base Damage</p>
<p class="imprint-equation"><span class="formula-factor">Detonator missing Health</span> <span class="formula-factor"><span class="formula-operator">×</span> Stacks</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>2%</strong></span></p>
</section>
</div>

<p class="archive-table-note"><strong>High-Cap Scaling</strong>: at default max Soul (<strong>150</strong>) or max Health <strong>≤ 1000</strong>, actual missing values apply directly; only when usable max Soul <em>M</em> &gt; 150 (baseline <em>R</em> = 150) or usable max Health <em>M</em> &gt; 1000 (baseline <em>R</em> = 1000) is missing value scaled by <code>missing × 2R / (M + R)</code> (approaching at most <strong>300</strong> missing Soul or <strong>2000</strong> missing Health).</p>

<table class="imprint-bonus-table">
<thead><tr><th scope="col">Detonated Stacks</th><th scope="col">Flat Bonus Damage (non-cumulative)</th></tr></thead>
<tbody>
<tr><td>1–4 stacks</td><td>+0</td></tr>
<tr><td>5–9 stacks</td><td><strong>+5</strong></td></tr>
<tr><td>10 stacks</td><td><strong>+15</strong></td></tr>
</tbody>
</table>

- **Planar mark damage**: marks applied by a planar source (such as a ` - Ascended` Dreadsaw upgraded with [被囚禁的虚影]) convert in full into **planar damage** on direct single-hit detonations by players and standard-mode friendly followers; when hostile [荒尹沐]'s faction detonates one or [魂魄棋手] resolves it inside a delayed detonation window, damage splits **50% physical + 50% planar** (determined solely by whether that mark itself carries the planar upgrade).
- **Hostile Mangmire attribution**: when hostile [荒尹沐]'s shadows or body detonate a mark, missing Health and kill healing always apply to **the living Boss that summoned them** (her Phase One body or Phase Two floating head; falling back to the unit that fired the wisp only if that Boss is already dead or unlinked).

#### Kill Recovery & Glimmerflies Gain {#击杀恢复与返层}

- **Kill recovery**: if detonation damage directly kills the target, a **detonator** with Soul recovers **6** Soul per stack (calculated from server setting `Dreadsaw Mark Soul Cost × 2`, default cost **3**); a **detonator** without Soul recovers `max Health × stacks × 2%` Health (hostile [荒尹沐]'s own kill healing is halved to **×0.5**).
- **Glimmerflies on detonation**: players, friendly followers, split bodies, and Mangmire's faction automatically gain equal stacks of [闪萤] upon detonating [魂魄刻印] (unlike the old version, this does not require learning [灵魂实体专精]).

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#闪萤]Glimmerflies {#闪萤}

<span id="def-闪耀刻印" class="dst-anchor"></span>

<section class="imprint-reference">

A timed evasion buff that also preserves [电锯轰鸣] combos: detonating [魂魄刻印] grants equal stacks of [闪萤] (unlike the old version, no skill is required); gaining more stacks adds to the count and refreshes **10.0 seconds**, while overflow past **10 stacks** immediately triggers expiry recovery below.

<dl class="imprint-facts">
<div><dt>Max Stacks</dt><dd>10 stacks</dd></div>
<div><dt>Duration</dt><dd>10.0 s</dd></div>
<div><dt>Evasion / Stack</dt><dd>5% <small>up to 50%</small></dd></div>
</dl>

#### Base Effects {#基础与技能效果}

<MediaCard position="right" manual src="/mechanics/shining-mark-evasion-vfx.webp" caption="Glimmerflies dodge visual effect" width="200px" :intrinsic-width="300" :intrinsic-height="300" />

- **Attack evasion**: **+5%** dodge chance per stack (50% cap; halved on hostile [荒尹沐] herself to **+2.5%** per stack, **25%** cap); a successful dodge spends half of current stacks (rounded up; clears when 1 stack remains).
- **Pause Revved Up decay**: pauses time-based [电锯轰鸣] combo decay while held.

#### Expiry & Overflow Recovery · Soul Entity Mastery III {#三级恢复结算}

After learning [灵魂实体专精] III, [闪萤] restores Soul or Health on **natural expiry** or **stack overflow** (the hostile Mangmire faction has this recovery innately):

<div class="imprint-recovery">
<section aria-labelledby="imprint-soul-recovery">
<p id="imprint-soul-recovery" class="imprint-label">Units with Soul → Restore Soul</p>
<p class="imprint-equation">Dissipated Stacks × 3 Soul</p>

| Dissipated Stacks | Bonus Recovery |
| :--- | :--- |
| 5–9 stacks | **+5%** max Soul |
| ≥ 10 stacks | **+10%** max Soul |

<p class="archive-table-note">Regardless of how Glimmerflies were gained, base Soul restored per stack follows the server setting "Dreadsaw: Mark Cost" (default <strong>3</strong>).</p>

</section>
<section aria-labelledby="imprint-health-recovery">
<p id="imprint-health-recovery" class="imprint-label">Units without Soul → Restore Health</p>
<p class="imprint-equation">Max Health × Dissipated Stacks × 0.5%</p>

| Dissipated Stacks | Bonus Recovery |
| :--- | :--- |
| 5–9 stacks | **+3%** max Health |
| ≥ 10 stacks | **+5%** max Health |

<p class="archive-table-note">Expiry healing for hostile Mangmire herself is scaled by <strong>0.5×</strong>; expiry healing for followers in <a href="/en/mechanics/shadowmem-pet#def-魂魄棋手">Soul Chessmaster</a> is scaled by <strong>0.25×</strong>.</p>

</section>
</div>

#### Light of the Otherworld & Split Bodies {#彼世的光芒与分身}

- **On-hit stacks & light**: with [彼世的光芒] active, taking a hit grants a random **1–5 stacks** of [闪萤] (damage redirected to a mount, blocked/redirected hits, and Charlie's night attack excluded), and while holding any stacks the **orbiting fireflies** around you glow brighter and provide light; blocking Charlie's night attack grants **1** bonus stack.
- **Mark attacker on dodge**: dodging an attack via [闪萤] under [彼世的光芒] transfers the consumed stacks onto the attacker as [魂魄刻印].
- **Split-body merge**: applies equally to bodies separated via [分头行动] and [身体力行]; remaining stacks merge back onto the player on reattach or recall, and Mastery III recovery goes directly to the player.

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
- **Stack decay**: pausing for 1 second decays 1, 2, 3… stacks per second, taking a hit halves the wielder's current combo stacks, and holding [闪萤] pauses time-based decay.

See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw) for the three upgrades and their combinations.

</section>

## Death & Revival {#死亡与复活}

<div class="section-lead">

Normal deaths leave [灵魂震荡] and [灵魂裂痕]; [灵魂出窍] adds no Soul Shock but still adds Soul Rift; reviving during [死亡回归] clears Soul Shock and grants [再一次的机会].

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂震荡]Soul Shock {#灵魂震荡}

<MediaCard position="right" manual src="/videos/soul-shock-shadow-heart-cure.webm" caption="Clearing Soul Shock with a Shadow Atrium" width="220px" :intrinsic-width="640" :intrinsic-height="704" />

<p class="archive-rule-summary"><span>Health · Sanity · Soul Caps</span><span>Combined cut <strong>125%</strong> per death</span><span>Cumulative cap <strong>225%</strong></span><span>Floor per stat <strong>25%</strong></span></p>

<div class="archive-rules">

- **Trigger & stacking** reviving from a normal death (not [灵魂出窍]) reduces Health, Sanity, and Soul caps by a combined 125 percentage points split randomly across the three (each keeps at least 25%); unrecovered penalty carries into the next revival up to 225% total. Reviving via [死亡回归] or [芒芒的坟墓] grants [再一次的机会], adding no new shock and clearing prior shock.
- **Active penalties** movement speed, attack, and Chop/Mine/Hammer/Dig efficiency each **−20%**, with slowed picking and harvesting animations; blocks [灵魂值] recovery and rejects new overhealing — **resources already in [灵魂池] do not pause, continuing to drain and evaporate at their normal rate** (converting neither to Soul nor to [灵魂裂痕] repair) — while disabling out-of-combat healing and crafting-bar exchanges.
- **Natural recovery** every 5 seconds each of the three stats recovers up to 2.5 percentage points; awakened [魂墙(技能)] doubles recovery to 5 percentage points every 5 seconds (unlike the old version, it does not grant shock immunity).
- **Instant removal** eating a `Telltale Heart`, `Shadow Atrium`, or `Possessed Shadow Atrium` clears Soul Shock immediately (none clear [灵魂裂痕] directly; see [Special Edible Items](/en/mechanics/items#special-edibles) for Atrium refill and Soul Pool values).

</div>

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂裂痕]Soul Rift {#灵魂裂痕}

<p class="archive-rule-summary"><span>Max Soul Loss</span><span>Default <strong>25%</strong> per death (Casual <strong>10%</strong>)</span><span>Death cap <strong>75%</strong> · Corpse crafting up to <strong>90%</strong></span></p>

<div class="archive-rules">

- **Trigger** every death (including [灵魂出窍] and mask-parasitism deaths) reduces max Soul according to [Server Settings: Death Soul Rift](/en/mechanics/settings#death-penalties) — **25%** by default in Standard / Hard / Co-op presets and **10%** in the Casual preset (configurable across `0%–25%`); **death-added rift caps at 75%**, while crafting [芒芒的尸体] via the max-Soul recipe can stack up to **90%**.
- **Repair & immunity** repaired 1:1 first by [灵魂池] or via Booster Shot; awakened [魂墙(技能)] blocks Soul Rift only from death and revival, not from crafting [芒芒的尸体].

</div>

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#完美复活][#再一次的机会]One More Chance {#再一次的机会}

Granted when reviving inside the [死亡回归] window or by haunting [芒芒的坟墓] (lasts **30.0 seconds**: bright light for the first 10s, soft light for the remaining 20s), clearing prior [灵魂震荡] and raising [最低三维比例] for that revival by **+25 percentage points**.

- **First 10 seconds**: enemy detection range shrinks to **5 units** (stacks with [捕猎姿态]), and every second you automatically pick up nearby ground items, equipping gear into open slots (backpacks prioritized).
- **Full 30 seconds**: **+30%** movement speed, built-in light, and low-Sanity [嘲讽] disabled; ends early on death.

</section>

## Food & Factions {#食物与阵营}

<div class="section-lead">

Eating certain foods in [兽化] rolls [食物中毒]; timed buffs from exclusive dishes are listed below; [本源协调] faction synergies are toggled by right-clicking crystals and stay active permanently.

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#食物中毒]Food Poisoning {#食物中毒}

<MediaCard position="right" manual src="/videos/food-poisoning-filter.webm" caption="Food Poisoning screen filter" width="280px" :intrinsic-width="640" :intrinsic-height="360" />

**Trigger**: rolled only when Mangem eats a non-exempt food in [兽化] — **20%** chance from raw/cooked mushrooms, **10%** chance from any food with a negative base stat (checked against the food's original attributes, so [热心肠血冻] and [星期四特惠套餐], which carry negative base stats, also have a **10%** chance to trigger it).

- **Duration & symptom (1 of 3)**: lasts **10.0 seconds**, with one of three effects — <StatRate stat="sanity">Sanity drops <strong>1</strong> point per second</StatRate>, <StatRate stat="health">Health drops <strong>0.5</strong> points per second</StatRate> (true damage), or <StatRate stat="hunger">Hunger drops <strong>1</strong> point per second</StatRate> (20% chance to drop Manure on expiry).
- **Slow & screen filter**: continuously applies [极限催眠] heavy slow (does not clear prior drowsiness on expiry) with a random poisoning screen filter; re-triggering refreshes duration.

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#体温恒定]Constant Body Temp {#体温恒定}

Granted by eating [热心肠血冻] for **300 seconds (5 minutes)**, locking body temperature inside the safe **20°–50°** range.

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#理智反转]Sanity Inversion {#理智反转}

<span id="def-暗影臣民" class="dst-anchor"></span>

Granted by eating [凉拌脑花] for **300 seconds (5 minutes)**:

- **Continuous Sanity drain**: <StatRate stat="sanity">Sanity drops <strong>1</strong> point per second</StatRate> (60 points per minute) as a [理智值修正], unaffected by `Bee Queen Crown`'s aura inversion.
- **Sanity state inversion**: the displayed Sanity number stays unchanged, but **high Sanity acts as insane and low Sanity acts as sane** (reversed inside Enlightenment zones):
  - **Normal Sanity mode**: enters insanity at **≥ 85%** Sanity and returns to sanity at **≤ 82.5%**.
  - **Enlightenment mode**: enters enlightenment at **≤ 15%** Sanity and leaves enlightenment at **≥ 17.5%**.
  - **Shadow spawns & taunt** (normal Sanity mode without forced insanity/enlightenment only): vanilla shadow creatures spawn at **≥ 50%** Sanity (**< 50%** dismisses them), while Mangem's [潜伏恐惧] and low-Sanity [嘲讽] trigger at **> 50%** Sanity (**≤ 50%** dismisses them and suppresses taunts).
- **Refresh & scope**: eating again refreshes the 300-second timer (unlike the old version, it does not grant shadow neutrality or [暗影观察者] immunity).

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#强壮搬运]Strong Porter · [#工作高效]High Efficiency {#强壮搬运-·-工作高效}

- **[强壮搬运]**: granted by eating [星期四特惠套餐] for **480 seconds (1 day)**, removing movement penalties while carrying heavy objects.
- **[工作高效]**: granted by eating [红烧芒肘] for **240 seconds (4 minutes / half a day)**, raising Chop, Mine, and Hammer work efficiency to **2×** (matching vanilla `Honey Crystals` seasoning with no extra downsides).

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#暗影协同]Shadow Synergy · [#虚影协同]Gestalt Synergy {#暗影协同-·-虚影协同}

After learning and activating [本源协调], right-click `Dreadstone` or `Pure Brilliance` in your inventory or on the ground while alive (**without consuming the crystal**) to toggle an **ongoing (`∞`)** buff:

- **[暗影协同]** (`Dreadstone`): grants shadow faction, **−10% (0.9×)** damage taken from shadow faction, **+10% (1.1×)** damage dealt to lunar faction.
- **[虚影协同]** (`Pure Brilliance`): grants lunar faction, **−10% (0.9×)** damage taken from lunar faction, **+10% (1.1×)** damage dealt to shadow faction.
- **Toggle, clear & follower sync**: right-click the same crystal again to turn it off, or right-click the other crystal to switch directly. Syncs automatically across all of your followers and their summons (updating live on recruitment or ownership transfer), and removes itself automatically on player death, skill reset, or follower departure; followers natively aligned with the opposing faction do not gain the opposite Synergy.

</section>

<section class="status-entry" data-cat="debuff" data-ui="stance">

### [#三个灵魂]Three Souls {#三个灵魂}

A special debuff (**purple bar** on the status bar) that grants dual alignment and obstacle phasing alongside intermittent loss-of-control quirks: obtained only by eating a legacy [被侵蚀的虚影] from an older save (no new drop source), lasting **480 seconds (1 day)**.

- **Dual alignment & phasing**: grants both <DSTIcon icon="moonaligned" />**Lunar faction** and <DSTIcon icon="shadowaligned" />**Shadow faction** tags, allowing you to **pass through walls, trees, rocks, and creatures** (keeps world-edge and ground collision, so you still cannot cross ocean or void).
- **Intermittent quirks**: every **10–20 seconds** while you are neither attacking nor performing an action (including while walking), a parasitic voice may speak up, or your character may briefly emote or wander a few steps; moving or acting interrupts it immediately.

</section>

## Forms & Followers {#形态与随从}

<div class="section-lead">

These entries are live status-bar indicators (**purple bar**) tracking ongoing forms or timed durations on bound followers.

</div>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#兽化状态]Beast Form · [#怨灵状态]Wraith Mode {#兽化身躯}

<span id="def-兽化身躯" class="dst-anchor"></span><span id="def-怨灵身躯" class="dst-anchor"></span>

- **Beast Form**: ongoing (`∞`), press <kbd>V</kbd> to enter; default 65% damage reduction and 2.0× hunger drain; see [Beast Form](/en/mechanics/core#def-兽化).
- **Wraith Mode**: ongoing (`∞`), remove [封印项圈] from the collar slot to enter; lower Sanity raises both damage dealt and damage taken; see [Wraith Mode](/en/mechanics/core#def-怨灵).

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#分头行动状态]Head Out {#分头行动}

Ongoing (`∞`), covering both standard [分头行动] and [身体力行]. By default, <StatRate stat="soul">Soul drains <strong>0.5</strong> points per second</StatRate>. All positive Soul gain is halved, and Sanity drains faster the farther apart your head and body are. Head Out ends when you reattach, exceed its range, or run out of Soul. See [Equipment: Head Out](/en/mechanics/equipment#head-out).

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#芒伊月：近战模式]Mangelune: Melee Mode · [#轨道增援]Orbital Reinforcement {#芒伊月-近战模式-·-轨道增援}

- [芒伊月：近战模式]: displays remaining duration of your bound [友善的芒伊月]'s timed melee weapon (default 480s, paused while stored via Ascension); see [Friendly Followers](/en/mechanics/followers).
- [轨道增援]: displays remaining duration of temporary armor from a [走私空投仓] on your bound [友善的芒伊月] (**240 seconds**, **purple bar**, paused while stored via Ascension).

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#启迪强化]Beacon: Enlightened · [#天启强化]Beacon: Revelation {#启迪强化-·-天启强化}

Timed indicators (**purple bar**) synced to the owner's status bar while your bound [友善的芒伊月] is on the field in [引导信标] mode with flare empowerment time remaining:

- **Beacon: Enlightened**: feeding an ordinary `Flare` activates or refreshes **60 seconds** of Enlightened empowerment on detonation (without refilling tactical charges).
- **Beacon: Revelation**: feeding a `Hostile Flare` activates or refreshes **180 seconds** of Revelation empowerment on detonation (immediately refilling **3** charges each of "Zenith" and "Halo"; feeding an ordinary `Flare` while active extends remaining time by **+60 seconds**, up to **180 seconds**).
- **Pause & removal**: empowerment effects pause outside the Channeling stance while the status bar continues displaying the remaining countdown; cleared and removed from the status bar on [蒙召], unequipping `Enlightened Crown`, hibernation, or follower death. See [Guidance Beacon: Flare Empowerment](/en/mechanics/yue-pet#北冕弧-8-格战术轮盘与双阶信号弹强化).

</section>

## Cooldowns & Lockdown {#冷却与封锁}

<div class="section-lead">

Skill cooldowns and world [位面封锁] all display as **blue bars** on the status bar.

</div>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#彼世的光芒冷却]Otherworld Light Cooldown {#彼世的光芒冷却}

- **Trigger**: triggered when [彼世的光芒] blocks Charlie's night attack.
- **Duration**: **40.0 seconds** (tracked independently per player; not reset by skill resets). While on cooldown, staying in pitch darkness will not block Charlie's attack automatically, so step back into light in time.

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#死亡回归冷却]Death Return Cooldown · [#花期未至]Awaiting Bloom {#死亡回归冷却-·-花期未至}

- **[死亡回归冷却]**: skill cooldown after using [死亡回归], default **3360 seconds (7 days)** (tracked per player; configurable in Server Settings); press <kbd>X</kbd> in human form or [怨灵] to check remaining time.
- **[花期未至]**: cooldown after reviving from a corpse with [落叶归根] and leaving a [归途之花] nearby, fixed **480 seconds (1 day)** (tracked per player; if no open ground is available to spawn a flower, no cooldown is triggered).

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#位面封锁]Planar Lockdown {#位面封锁}

When [位面寄生] spawns a boss, that shard enters a server-wide lockdown for **10 days** by default (configurable in Server Settings; Surface and Caves tracked separately). During lockdown, no new Planar Parasitism triggers in that shard, [潜伏恐惧] spawns at **0.2×** its normal rate, and planar variants do not spawn; see [Planar Parasitism](/en/mechanics/enemies#def-位面寄生).

</section>

<span id="伤害与催眠机制" class="dst-anchor"></span>

## Related Rules {#原版机制}

<div class="section-lead">

Vanilla Don't Starve Together base rules and related mechanics used by this mod.

</div>

Note: the wetness applied by [W.A.R.B.I.S.盔甲-过载]'s discharge wave does not occupy an ink status-bar slot; see [Mangelune: Boss-Exclusive Armor Upgrades](/en/mechanics/yue#启迪强化).

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#月能灼烧伤害]Lunar Burn Damage {#月能灼烧伤害}

Vanilla damage type (commonly called "Lunar Burn damage") where planar defense mitigates only 1/4 as effectively as against ordinary planar damage:

$$\text{Actual Damage} = \max\left(0,\; \text{Base Value} \times \text{Lunar Faction Multiplier} - \frac{\text{Planar Defense}}{4}\right)$$

This mod's Lunar Burn damage is **halved in the Caves (×0.5)**; continuous burns apply the per-second formula first, then scale by each tick interval. Common sources include [月能激光], [天基激光], [月光灼烧], [月夷焦土], and [启迪陷阱-焦散] (including allied [支援型启迪陷阱-焦散]).

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### Freeze, Fire, Shock & Teleport Rules {#ice-fire-rules}

- **Flesh entities vs. pure shadows**: Hostile and friendly [芒伊月], [荒尹沐] (including her Phase Two floating head and headless body), and the detached [身体(友善的荒尹沐)] — 6 flesh entity types in total — all have explosion resistance and freeze resistance (repeated freezes gradually raise freeze resistance and shorten freeze duration), can be ignited, shocked (negated while wearing insulated gear), and externally teleported, and are immune to sleep; pure shadow entities ([沐尹荒], [友善的沐尹荒], and [魂魄棋手] tactical shadows) can likewise be externally teleported, but are immune to freezing, burning, sleep, and electric hitstun.
- **Burning & out-of-combat fire avoidance**: The 6 flesh entities above burn for **6 seconds** by default and have no built-in fire damage reduction. While burning, they radiate heat outward like ordinary creatures and can ignite nearby flammables (unlike [共生亮茄], which does not spread fire outward). Out of combat, they automatically steer clear of persistent ground fires and `Lunar Energy Tiles`.
- **Lunar Burn vs. ice & fire**: [月能灼烧伤害] from [月能激光], [天基激光], and similar sources operates as an independent damage system — laser hits unfreeze targets directly, while lunar burns and ordinary fire neither ignite nor extinguish one another.
- **Automatic regroup after distant external teleportation**: When external teleportation such as a Telelocator Staff leaves an escorting friendly follower's main body ([友善的芒伊月] or [友善的荒尹沐]) more than **40 units** from her owner and still out of range after **5 seconds**, she automatically teleports back near her owner (see [Followers Overview](/en/mechanics/followers#freeze-fire-refusal) for escort boundaries). Likewise, when external teleportation separates a detached headless body or shadow of hostile or friendly Mangmire ([身体(友善的荒尹沐)], [沐尹荒], [友善的沐尹荒], or [魂魄棋手] tactical shadows) more than **40 units** from the head and it remains out of range after **5 seconds**, it automatically teleports back near the head. Regrouping moves the original entity directly, preserving Health, gear, skill cooldowns, and control states such as freezing or shock: [友善的芒伊月] travels as lunar motes (without triggering [蒙召] cooldown), Mangmire's head and detached bodies sink into and rise from a shadow pool (without "Transpose" invulnerability or extinguishing `Campfires`/`Fire Pits`), and pure shadows shadow-blink directly. Hostile boss main bodies (hostile [芒伊月], Phase One [荒尹沐], and her Phase Two floating head) do not teleport back to players when externally teleported, while the Phase Two floating head remains the regroup anchor for her headless body and flanking [沐尹荒].

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#极限催眠]Near-Sleep Drowsiness {#极限催眠}

Pushes a target's drowsiness to the threshold right before falling asleep, causing heavy slowing so any further drowsiness puts the target to sleep immediately. [月光灼烧] (clears drowsiness on expiry), [月夷焦土], and [食物中毒] (the latter two do not clear prior drowsiness on expiry) all apply this effect.

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#索敌忽视]Targeting Avoidance {#索敌忽视}

When an ordinary monster that does not already hold aggro on you scans for targets, it has a chance to skip you (**does not drop existing aggro**, and is ineffective against bosses). Granted by Beast Form's [捕猎姿态] (**40%** at base, further increased by [隐藏本能]; see [Character Mechanics: Hunting](/en/mechanics/core#beast-hunt)).

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#理智值修正]Sanity Modifier {#理智值修正}

Continuous Sanity change applied directly to the character with no distance falloff like sanity auras, **not inverted by `Bee Queen Crown`**. For example, in [兽化], <StatRate stat="sanity">Sanity recovers <strong>3</strong> points per minute</StatRate>. Under each of [怨灵] and [理智反转], <StatRate stat="sanity">Sanity drops <strong>60</strong> points per minute</StatRate>.

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#暗影等级]Shadow Level {#暗影等级}

A level value on shadow equipment tracked separately from Sanity drain:

- **Where it applies**: buffs Maxwell's Shadow Duelists (+4 base damage per level) and governs [友善的荒尹沐]'s equipment inheritance, high-level Soul cost discounts, and direct Ghost Fire damage bonuses; see [Friendly Mangmire: Shadow Level Inheritance](/en/mechanics/shadowmem-pet#人偶武装·收集).
- **Mod gear levels**: [电锯惊魂] starts at **Level 1** and reaches up to **Level 5** when fully upgraded (for other characters holding it, <StatRate stat="sanity">Sanity drops <strong>3</strong> points per minute</StatRate> per level; Mangem is exempt); [恐惧具象·封印项圈] (Shadow Collar) carries **Level 3** Shadow Level.

</section>
