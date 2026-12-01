---
pageClass: ink-archive archive-enemies
title: Mangelune
description: "Lunar-faction boss Mangelune: Lunar Rift bonuses, Phase One Gestalt Erosion Zones and Lunar Laser, transition Restorative Gestalt interception, Phase Two melee and rage, and the 54-second near-death countdown and execution."
outline: [2, 3]
prev:
  text: Parasitism & Enemies
  link: /en/mechanics/enemies
next:
  text: Mangmire
  link: /en/mechanics/shadowmem
---

<script setup>
import PhaseRail from '../../.vitepress/theme/components/PhaseRail.vue'
import GestaltZoneDiagram from '../../.vitepress/theme/components/GestaltZoneDiagram.vue'
import MoonP2MeleeDiagram from '../../.vitepress/theme/components/MoonP2MeleeDiagram.vue'
</script>

# [#芒伊月]Mangelune {#芒伊月}

[#月亮位面寄生]When [月亮位面寄生] triggers, an Incursive Gestalt enters [芒芒的尸体] and revives it as the boss **Mangelune**. See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for trigger conditions and lockdown rules.

<section class="yue-combat">

Mangelune belongs to the **Lunar faction** across both phases. In P1, she restricts movement with [虚影侵蚀区] and periodically calls [月能激光]; once Health drops to **1**, she collapses under the "Moonlight" veil to rest and heal via [修复型虚影]. Once she rises into P2, she switches to high-speed melee, gains rage, and periodically calls [天基激光].

**Dropping to 1 HP does not kill her immediately in either phase.** Dropping to 1 HP in P1 enters the transition; dropping to 1 HP again in P2 enters her **near-death phase** (lasting 54 seconds) — intercept incoming [修复型虚影] and dodge burrowing Brightshade Vines, and **keeping her HP below `30%` at the 54-second mark completes the standard moonlight execution**.

Numbers below assume default settings; the [Optional Enhancement Settings](#moon-settings) at the end of this page (Orbit Drop, Total War, Scorched Earth, and Undeclared War) are off by default and can be skipped on a first-time clear (standard numeric settings for Health, Healing, and Laser Damage are also summarized there).

<span id="def-月光灼烧" class="dst-anchor"></span><span id="def-位面实体降格" class="dst-anchor"></span><span id="def-月能灼烧伤害" class="dst-anchor"></span><span id="def-极限催眠" class="dst-anchor"></span>

Primary debuffs: [月光灼烧] deals damage over time and slows, while [位面实体降格] strips planar resistance or increases incoming damage; see [Status Effects](/en/mechanics/statuses#战斗状态) for full definitions and immunity rules while wearing an Enlightened Crown filled with Celestial Jewels.

<PhaseRail label="Mangelune fight phases" :phases="[{ id: 'p1-虚影侵蚀区', label: 'P1 · Gestalt Zones & Laser', note: 'Drop to 1 HP to enter transition: Gestalt Erosion Zones, Lunar Laser & mid/long-range counters', span: 48, tone: 'p1' }, { id: 'p2-阶段-背叛月光', label: 'P2 · Transition & Melee', note: '1 HP in P1 triggers resting heal transition; rises into high-speed melee, rage & Orbital Laser', span: 48, tone: 'p2' }, { id: '不死暗影', label: 'Near-Death Phase', note: '1 HP in P2 enters near-death phase: keep HP below 30% at 54s for standard moonlight execution', span: 4, tone: 'end' }]" :links="[{ id: 'moon-attributes', label: 'Base Stats' }, { id: '特殊机制-战时补给', label: 'Gear & Upgrades' }, { id: '死亡掉落', label: 'Drops' }, { id: 'moon-settings', label: 'Optional Settings' }]" />

<span id="moon-common-rules" class="dst-anchor"></span>

## Base Stats & Traits {#moon-attributes}

Values shown as **A → B** represent **P1 → P2** changes.

<CreatureDossier 
  title="Mangelune"
  image="/mem_yue.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable; P1/P2 lock at 1 HP to enter transition or near-death phase)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: 'Unarmed 68 (uses held Glass Cutter / Brightshade Sword stats)'},
    { label: 'Physical Defense', value: 'Worn armor reduction halved (infinite weapon & armor durability)' },
    { label: 'Planar Damage', value: 'Only while Lunar Rift open: +15 on P1 Melee Counterattack, P2 Weakened Counterattack & P2 Leaping Cleave landing (plus weapon)' },
    { label: 'Planar Defense', value: 'No rift 0 → Lunar Rift open +10 (plus armor)' },
    { label: 'Move Speed', value: 'Walk 4.0 · P1 Run 6.0 → P2 Chase 11.0 (weakened 0.6× = 6.6)' },
    { label: 'Attack Range', value: '10–12 → 3 (Triple Strike) / 10–12 (Leaping Cleave)' },
    { label: 'Attack Period', value: '4.0 s' },
    { label: 'Sanity Aura', value: '+40 / min (permanent positive sanity aura in P1 & P2)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar (both phases)', icon: '/icons/icon_moonaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Lunar Rift open: 0.9× damage from Lunar faction / 1.1× vs Shadow faction' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Targets attacking her > Shadow faction > Players (neither phase actively targets Lunar-aligned units unless they are attacking her)' },
    { label: 'Traits', value: 'Planar Entity Resistance (only while Lunar Rift is open)\nSmall humanoid hitbox\nNot attacked or possessed by gestalts, epic creature, explosion resistance\nOut of combat, Health recovers by 5% × recovery multiplier every 5s; immune to freeze/sleep/burn/teleport/electric stun' }
  ]"
/>

### Lunar Rift Effects & Awakening Light Pillar {#动态月球裂隙亲和与苏醒「天光」压制}

<div class="archive-rules">

- **Lunar Rift bonuses** When no Lunar Rift is open, Mangelune carries **no Planar Entity Resistance** and **0** base planar defense. While an active Lunar Rift exists in the shard, she immediately gains the following bonuses (reverting if the rift closes):
  - **Stats & rift affinity**: gains Planar Entity Resistance, **+10 planar defense**, **0.9×** damage taken from Lunar faction, and **1.1×** damage dealt to Shadow faction (any active [位面实体降格] on her immediately switches to stripping Planar Entity Resistance without resetting its remaining duration);
  - **Move & supply upgrades**: P1 [近战反击], P2 weakened [近战反击], and P2 [跳劈] landings all deal **+15** bonus planar damage, P2 [跳劈] additionally applies [月光灼烧] within **2.5 units** of its landing center, and supply drop pods switch to the **Lunar Rift equipment pool**.
- **Awakening light pillar** From rising out of the corpse until she finishes equipping her initial supply drop, Mangelune is shielded by the light pillar and remains **invincible**. As she rises, the **< 5.5-unit** inner ring launches nearby players and their direct followers airborne and extinguishes all non-campfire flames and smoldering, while the **5.5–11-unit** middle ring slides players and their direct followers back without knocking them down. Her initial [启迪陷阱空投仓] then drops along the pillar, and the pillar retracts once she finishes equipping that gear to start combat.

</div>

## P1: Gestalt Erosion Zones & Lunar Laser {#p1-虚影侵蚀区}

<div class="phase-condition">

**P1 Health > 1 (reaching 1 HP triggers transition).** Mangelune restricts movement with three [虚影侵蚀区] and periodic [月能激光], backing off to pause and regroup on cooldown (does not heal).

</div>

<span id="def-虚影轰炸区" class="dst-anchor"></span>

### Standard Attack: Gestalt Erosion Zones {#moon-p1-1}

On each attack, Mangelune raises her hand toward the target and creates three flashing markers spaced roughly **0.8 seconds** apart, forming 3 [虚影侵蚀区][#虚影侵蚀区]. The first lands ~60% along the line from Mangelune to the target; the next two read the target's position and velocity when each marker appears, leading by **0.5 s / 0.8 s** and offsetting **2.5 / 4.0 units** toward sideways movement (or a fixed side when stationary).

<GestaltZoneDiagram />

Each zone has a **3.5-unit** radius, lasting **3.0 seconds** after a roughly **1.2-second** warning; small gestalts rushing inward are purely visual — the entire circle is hazardous. Targets inside continually receive or refresh [月光灼烧] and suffer 1 point of true damage every **1.5 seconds** (overlapping zones share the 1.5-second cadence; only non-player creatures suffer hit-stagger interrupts, while players are not staggered).

### Special Attack: Lunar Laser {#moon-p1-3}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase1-bombardment-laser.webm"
  caption="Gestalt Erosion Zones and Lunar Laser strike"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

[月能激光][#月能激光] runs on an **independent combat timer**, called every **20–40 seconds** against players or every **40–60 seconds** against non-player targets, tracking the target for 10 seconds with a **3.0-unit** beam radius:

- **Damage & multipliers** (shared base value for Boss and [引导信标] calls; adjustable in [Server Settings](/en/mechanics/settings#芒伊月)):
  - **Against players & core bosses/followers (`0.5×`, default 25/s)**: applies to players (including body and head during Head Out), [芒伊月], [荒尹沐] (P1/P2), both of their friendly follower main bodies, and [身体(友善的荒尹沐)] (excluding [沐尹荒] and [友善的沐尹荒]);
  - **Against other creatures (`1.0×`)**: **50** [月能灼烧伤害]/s by default;
  - **Friendly-fire protection (`×0.2`)**: when cast by an allied [引导信标], hits against the owner, caster, or other allied units of the same owner multiply both beam damage and applied [月光灼烧] burn damage by **0.2×**;
  - **Caves (`×0.5`) & earthquakes**: halved in the Caves (default **12.5**/s vs. players), rolling **10% major quake / 25% minor quake / 65% no quake** whenever earthquake cooldown is ready.
- **Additional effects**: continually refreshes [月光灼烧] (players affected by [月光灼烧] also build [极限催眠]); treats the area within **25 units** of the beam as an Enlightenment zone (putting players into Enlightenment), where struck players’ <StatRate stat="sanity">Sanity recovers by <strong>10</strong> per second</StatRate> (raising Enlightenment while enlightened).
- **Heals lunar gestalt creatures instead**: when the beam hits the Celestial Champion, gestalts, or other lunar gestalt creatures, <StatRate stat="health">Health recovers by <strong>150</strong> per second</StatRate> (does not heal Brightshade plants).

</div>

### Counterattacks on Attack Cooldown {#moon-p1-2}

Between attacks, Mangelune backs off and pauses to regroup (**unlike the old version, no longer heals during this pause**). P1 triggers two counterattacks based on hit distance:

<span id="moon-p1-4" class="dst-anchor"></span>

<div class="archive-rules">

- **[#近战反击]Melee counterattack (`< 4` units, regrouping only)** only when taking an attack from within 4 units while pausing to regroup (checks attacker distance, not weapon type — close-range ranged shots also qualify), has a **40%** chance to launch a sweeping counter after a **0.55-second** telegraph (**3.0-second** CD; adds **+15 planar damage** while Lunar Rifts are open), heavily knocking back targets with a **5-second 60% slow** before pausing to taunt.
- **Mid/long-range counter (`≥ 4` units, anytime)** when hit from **`≥ 4` units** away in P1 while not in an uninterruptible action or transitioning (not limited to regrouping), she retaliates toward the attacker with a full sequence of 3 [虚影侵蚀区] on an independent **5.0-second** cooldown.

</div>

## P2: Transition & Melee {#p2-阶段-背叛月光}

<div class="phase-condition">

**Triggered when P1 drops to 1 HP.** Mangelune collapses into a transition under the "Moonlight" veil to rest and recover Health while summoning [修复型虚影] and `Brightshade Vines`; once she rises, P2 combat begins — switching to high-speed melee ([三连击] and [跳劈]), enabling rage, and periodically calling [天基激光].

</div>

### Transition: "Moonlight" Veil & Restorative Gestalt Interception {#moon-transition}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/yue-moonlight-transition.webm"
  caption="&quot;Moonlight&quot; veil, Restorative Gestalt interception, and burrowing Brightshade Vines (recorded during the near-death phase; omits the transition's suppression field)"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

Once Mangelune's Health drops to **1**, the fight enters **Phase Two** (she first collapses into a transition to rest and recover Health before rising into Phase Two melee): enveloped by the "Moonlight" veil, she becomes **invincible** and deploys a **20-unit suppression field**.

- **Suppression field & meteors**: the **20-unit** suppression field launches 1 gestalt toward each visible living player inside every **0.5 seconds** — **30%** are Greater Gestalts (resolved at **60** base damage on hit) and **70%** are ordinary Gestalts (no combat damage, raising Sanity and applying drowsiness on hit). Inside the field (extending to roughly **21 units** at the outer edge) counts as an Enlightenment zone, putting players into Enlightenment; **2 seconds** after opening, it also drops **10** meteors ([启迪袭击阵列]) in waves, spawning **1–4** [常规型敌意虚影-耀斑] while the rest become `Enlightened Traps`.
- **Summoning [修复型虚影]**: spawns [修复型虚影] from the perimeter every **2 seconds** during transition (up to **4** concurrent) to heal her upon arrival; see [修复型虚影] below for movement, healing, and repulsion rules.
- **Brightshade Vine harassment**: every **4–8 seconds**, a `Brightshade Vine` erupts beneath a target within **15 units** of the boss, swings once (**2-unit** radius, **70** physical + **15** planar damage), and retracts. (See [Total War](#moon-total-war) below for multi-player targeting range.)
- **Transition end**: stops spawning after at most **30 seconds** (or immediately once healed to `≥ 40%`), with a **60-second** hard end; awakens between **40% and 70%** HP.

</div>
</div>

### Standard Attacks: Triple Strike, Leaping Cleave & Rage {#利用月光的野兽}

P2 no longer pauses to regroup, keeps **super armor** outside weakness, and **her 1st attack after waking from transition is always [跳劈]** (10–12 units):

- **[#三连击][三连击] (70% base chance)**: three consecutive lunging melee swings (standard hits knock back; unlike the old version, the final hit no longer has a 30% chance to apply Lunar Burn); ends in **10 seconds** of weakness (speed multiplied by `0.6×` down to `6.6`).
- **[#跳劈][跳劈] (30% base chance)**: invincible from takeoff through glide; landing deals **3.5-unit** AOE damage with **no knockback** (only while Lunar Rifts are open, adds **+15 planar damage** across the full landing area and applies [月光灼烧] within the inner **2.5-unit** ring). At close range, takeoff scales down or cancels her pre-jump slide and shortens landing distance (`< 4` units cancels slide, `4 ≤ distance < 6` units slows slide, `≥ 6` units full speed) to avoid overshooting the target. Guaranteed after 3 consecutive non-leap attacks.
- **Non-weakened distant counter (`≥ 4` units)**: taking an attack from an attacker at **≥ 4 units** outside weakness has a **90%** chance to retaliate immediately with [跳劈] (shares a **3.0-second** CD with melee counter).

<MoonP2MeleeDiagram />

#### Mangelune Rage (Shared with Friendly Mangelune) {#yue-rage}

Mangelune P2 (outside transition/near-death) and [友善的芒伊月] melee mode share the **Rage mechanic** (**3 stacks** max, **1.0-second** internal stack CD, resets after **5.0 seconds** out of combat):

| Item | Rule |
| :--- | :--- |
| **Stack Sources** | ① Taking mid/long-range hits from **`≥ 4` units** while weakened always adds **1 stack**;<br>② Receiving [位面实体降格] during P2/melee has a **50% chance** to add **1 stack**. |
| **Live Effects** | Each stack gained while weakened cuts **2.0 seconds** off remaining weakness;<br>each stack increases damage she takes by `1 + 0.1 × stacks`, multiplied independently by `1 + 0.1 × stacks` when hit by Lunar-faction sources (at 3 stacks: takes **1.3×** damage from normal targets, **1.69×** damage from Lunar-faction sources). |
| **Spending Rage** | ① When a normal attack does not roll the 30% base Leaping Cleave, **25% chance** to spend 1 stack to switch to Leaping Cleave;<br>② When finishing Triple Strike, **25% chance** to spend 1 stack and **skip weakness entirely** (if the boss follows up immediately with Leaping Cleave, she plays an extra **0.45-second** fist-clench telegraph before jumping). |

### Special Attack: Orbital Laser {#moon-p2-1}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/tjjg_web.webm" 
  caption="Orbital Laser and Mangelune's melee pressure" 
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

[天基激光][#天基激光] runs independently of melee cooldowns (first call **15–20 seconds** after rising in P2, then every **20–40 seconds** vs. players or **40–60 seconds** vs. non-players) and **ignores armor**:

- **Damage & multipliers** (shared base value for Boss and player-side calls; adjustable in [Server Settings](/en/mechanics/settings#芒伊月)):
  - **Against players & core bosses/followers (`0.5×`, default 50)**: same target list as [月能激光] above (excluding [沐尹荒] and [友善的沐尹荒]);
  - **Against other creatures (`1.0×`)**: **100** [月能灼烧伤害] per hit by default;
  - **Friendly-fire protection (`×0.2`)**: player-side lasers hitting their source, owner, or other allied units of the same owner multiply damage by **0.2×**;
  - **Caves (`×0.5`) & earthquakes**: halved in the Caves (default **25** vs. players), rolling **10% major quake / 25% minor quake / 65% no quake** whenever earthquake cooldown is ready.
- **Additional effects**: treats the area within **40 units** as an Enlightenment zone while active (putting players into Enlightenment); each hit applies [位面实体降格], restores **+50 Sanity** to players (raising Enlightenment while enlightened), and directly thaws targets (or reduces freeze buildup).
- **Boss P2 distribution (two variants)**: each periodic call rolls **66%** for the 7-column sweep array (**50% chance** to follow up **4.8 seconds** later with an unwarned instant sweep along the same path) and **34%** for the tracking spiral (for trimmed telegraphs see [Undeclared War](#moon-undeclared-war); for scorched trails see [Scorched Earth](#moon-scorched-earth)):
  1. **Tracking Spiral**: targets living players only — the spiral center moves toward the target throughout, starting at a **14-unit** radius and shrinking across 3 outer-ring rounds to **11.5 / 9 / 6.5 units** (interspersed with center strikes); it then keeps pursuing, and **once the spiral center closes within `1 unit` of the target or `6 seconds` elapse, it locks position**, converges over **1.8 seconds** down to **0.9 units**, and **drops 8 finale beams simultaneously, each resolving damage independently**. (Locks onto her current living player target at any distance by default; if her current aggro target is not a player, locks onto the nearest living player within **30 units**, or skips the round if none is in range. See [Total War](#moon-total-war) below for extra multi-player spirals.)
  2. **7-Column Sweep Array**: 7 columns arranged in a V shape spanning `±7.5` units wide, **2.3-unit** beam radius, **0.4-second** hit interval per target; deals `-15` hull damage and can open leaks on boats.
  - For the fixed spiral variant used by player follower Broadcast Coordinates (converges at a fixed center without the 8 finale beams), see [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#def-光辉意志).
- **Destruction & healing**: boss beams destroy structures and plants along their path; player-called beams spare ordinary base structures and plants (though walls/fences can still be broken, and sweeps can still damage boats and open leaks). Hitting Celestial Champion, gestalts, and other lunar gestalt creatures deals no damage and instead **heals +100 HP** (does not heal Brightshade plants).

</div>
</div>

<span id="moon-p2-3" class="dst-anchor"></span>

**Planar Entity Ripple**: while affected by [位面实体降格], landing a melee attack cleanses her own Downgrade and spreads [位面实体降格] within **8 units** of the struck target.

### Counterattacks During Weakness {#虚弱状态-·-10-秒}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase2-counterattacks.webm"
  caption="Phase Two melee counterattack during weakness and Planar Entity Ripple"
  width="320px"
  :intrinsic-width="640"
  :intrinsic-height="360"
/>

After Triple Strike (when not skipped via rage), Mangelune enters **10 seconds** of weakness, loses super armor, and slows to `0.6×` (`6.6`). **Only while stopped and panting**, <StatRate stat="health">Health recovers by <strong>20</strong> per second</StatRate> before the recovery multiplier. The base falls to **10** per second under [位面实体降格], and moving or counterattacking pauses this recovery. Her hit reactions during weakness are as follows.

- **Close-range hit during weakness (`< 4` units)**: taking an attack from inside that distance (including ranged shots fired at close range) has an **80%** chance to launch [近战反击] after a **0.32-second** telegraph (**3.0-second** CD, no taunt lock; adds **+15 planar damage** while Lunar Rifts are open).
- <span id="moon-p2-2" class="dst-anchor"></span>**Distant hit (`≥ 4` units)**: taking an attack from an attacker at or beyond that distance while weakened only adds 1 rage stack and cuts 2 seconds of weakness (1.0s stack CD) without triggering a Leaping Cleave counter (unlike the old version, leap counters happen only outside weakness).

</div>

## Near-Death & Kill {#不死暗影}

<div class="phase-condition">

Dropping P2 to 1 HP enters a fixed 54-second near-death phase (countdown begins when the collapse animation finishes), still enveloped by "Moonlight". Unlike the transition, there is no 20-unit suppression field and no 70% heal cap. Keeping her HP below 30% at the 54-second mark completes the standard moonlight execution.

</div>

1. **Two-stage [修复型虚影] waves**:
   - **First 27 seconds**: spawns [修复型虚影] on the 25–30-unit ring with a cap of **3** concurrent gestalts.
   - **Final 27 seconds**: raises the cap to **6** concurrent gestalts; see [修复型虚影] below for repulsion and healing rules.
2. **Brightshade Vine harassment**: works the same as during [transition](#moon-transition) (a `Brightshade Vine` erupts beneath a target every **4–8 seconds** to swing once), with targeting range reduced to **14 units** (see [Total War](#moon-total-war) below).
3. **54-second settlement**: keeping her HP below **`30%`** when the countdown ends completes the standard moonlight execution, shattering her and dropping full loot; in the <span class="sp-yue-trigger" tabindex="0" role="button">usual case</span>, if her HP remains at <span class="sp-yue-target"><strong><code>30%</code> or above</strong></span>, Mangelune breaks free of the execution and returns to P2.
4. **Leaving or saving/reloading**: walking away to put the boss to sleep or saving/reloading during the near-death phase resets Mangelune straight to **100% full-HP P2**.

<p class="sp-yue-heimu-row"><span class="heimu sp-yue-heimu" tabindex="0" role="button" title="Behind the scenes"><strong>Corpse Repair?</strong>: accepts <span class="sp-yue-target">Salt Crystals or Brightshade Husk</span> from players to heal <code>20% × recovery mult</code> max Health.</span></p>

<SecondPersonCue scene="yue" />

## Equipment & Upgrades {#特殊机制-战时补给}

<div class="section-lead">

Mangelune calls a boss-exclusive [启迪陷阱空投仓] upon spawning to equip gear, and rerolls gear **at dawn each day during P1** (does not require being out of combat; deferred if busy mid-action, and stops once she enters P2).

</div>

The supply pool splits by **whether a Lunar Rift is open on the current shard** (unlike the old version, no longer by Surface vs. Caves):

- **While Lunar Rifts are closed**: wields `Glass Cutter`; armor rolls randomly from `Log Suit`, `Grass Suit`, `Marble Suit`, `Thulecite Suit`, `Gilded Knight's Chest Plate`, `Scalemail`, `Bramble Husk`, and `Craggy Carapace` (plus 3 corresponding standard armors when Uncompromising Mode is installed).
- **While Lunar Rifts are open**: switches weapon to `Brightshade Sword` and armor to the **Lunar Rift armor pool**, rolling from `Brightshade Armor`, `Brambleshade Armor`, and [W.A.R.B.I.S.盔甲-过载] (plus [月光龙鳞甲-碎晶] if Uncompromising Mode's Moonglass Mail exists in the world).
- **Difference from Friendly Mangelune's Smuggled Supply Drop Pod**: [友善的芒伊月]'s [走私空投仓] **does not check whether a Lunar Rift is open**, drawing temporary armor independently from `Brambleshade Armor` and [W.A.R.B.I.S.盔甲-过载] (plus [月光龙鳞甲-碎晶] when Uncompromising Mode is installed); see [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#def-光辉意志) for duration and rules.

### Boss-Exclusive Armor Upgrades [#启迪强化] {#boss-专属护甲强化}

<span id="启迪强化" class="dst-anchor"></span><span id="def-W.A.R.B.I.S.盔甲-过载" class="dst-anchor"></span><span id="def-月光龙鳞甲-碎晶" class="dst-anchor"></span>

The following two armors can only be worn by hostile [芒伊月] (from a supply roll made while a Lunar Rift is open) and [友善的芒伊月] (via [走私空投仓]); players cannot wear them, and they never drop from [引导信标]'s "Godsend" pod. When worn by the hostile boss, standard boss rules halve physical damage reduction and grant infinite durability, and their materials drop **only on final death**. See the loot table below for the ingredients and drop rates.

#### [W.A.R.B.I.S.盔甲-过载] {#warbis-overcharge}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/yue-overcharge-armor.webm"
  caption="W.A.R.B.I.S. Armor - Overcharge: discharge wave and 28-unit electric arc"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

Base stats: **85%** physical reduction (halved to **42.5%** on the boss), **+5 planar defense**, innate insulation.

- **Voltage gain (dual pools; spends temporary voltage first)**:
  - **Base voltage (0–6 stacks)**: gains `+1` stack every **6 seconds** in combat, decaying `-1` stack/s out of combat;
  - **Temporary voltage (0–6 stacks)**: while not in Overcharge, each hit with `≥ 20` pre-reduction total damage that deals actual HP loss grants `+1` stack (**0.5-second** CD; decays `-1` stack/s **3 seconds** after the last gain);
  - **[位面实体降格] counterplay**: Downgrade pauses combat charging and on-hit temporary voltage gain (out-of-combat decay continues normally).
- **6-stack charge-up & Overcharge**: reaching **6** combined base and temporary stacks enters charge-up (**40%** move speed reduction, locking voltage changes), entering **Overcharge** once finished; thereafter, she exits Overcharge immediately once total voltage **drops below 6 stacks**:
  - **Standard 6 stacks**: charges for **1.0 second** then unleashes a **4-unit** **discharge wave** (**12-second** CD) that heats nearby enemies up to **72°** (warms only, never cools) and adds **20** wetness to players or **40** wetness to non-player creatures before entering Overcharge;
  - **Reaching 6 stacks during discharge wave CD**: charges for just **0.5 seconds** straight into Overcharge without unleashing a discharge wave.
- **Overcharge discharges (`≥ 6` total stacks after charge-up)**: attacking spends **3 stacks** to fire a **28-unit** straight electric arc after a **0.55-second** ground-locked telegraph (half-width **0.8 units**, **50** base electric damage); taking `≥ 20` pre-reduction total damage that deals actual HP loss spends **3 stacks** to unleash a **4-unit** counter shock ring (**25** base electric damage). See [Total War](#moon-total-war) below for the hostile boss's expanded radii and star-volley bonuses.
- **3-stack melee shock**: at `≥ 3` total stacks outside charge-up (and not on the swing that just fired a 28-unit arc), melee attacks spend **2 stacks** to electrify the strike. When triggered by hostile Mangelune, [近战反击] **ignores insulation to force-ignite the target**, and non-insulated players also suffer a roughly **0.53-second** (**16-frame**) electrocution stun while sliding back; an electrified swing of [三连击] skips knockback in favor of an in-place shock stun.
- **Chain lightning & player damage scaling**: any electrified hit above against a non-insulated target jumps every **0.08 seconds** to the nearest unhit non-insulated hostile within **4 units** (1st, 2nd, and 3rd+ hops deal **50% / 25% / 10%** of raw total damage). Starts with **4** hops, rolling a chance equal to **the source target's** current wetness ratio (0%–100%) at each hop to avoid spending a hop, up to **10** hops per skill. Against players, bonus electric scaling is halved (**1.25×** dry, **1.75×** fully wet; base damage is not halved).

<details>
<summary>Details: discharge wave temporary moisture &amp; electric arc width</summary>

- **Discharge wave wetness**: units with native wetness gain `+20` wetness; pickable small creatures gain `+40` on their own wetness; other non-player creatures that are neither wet nor wet-immune (excluding Dragonfly) gain **`+40` temporary moisture** (capped at **100**), which counts toward all electric wetness multipliers across the game. Temporary moisture dries linearly with ambient temperature (**1.2/s** at `≤ 0°C`, **2.0/s** at `25°C`, **4.5/s** at `≥ 50°C`, plus **`+8/s`** while burning), pauses drying in rain or while swimming, and clears at zero (persisting across saves until dry).
- **28-unit arc hitbox width**: extends **0.8 units** on each side of the centerline plus the target's own hitbox radius.

</details>

</div>
</div>

#### [月光龙鳞甲-碎晶] {#moonglass-shatter}

- **Availability & base stats**: joins the armor pool only when Uncompromising Mode is installed and its Moonglass Mail exists; **70%** base physical reduction (halved to **35%** on the boss).
- **Shard reload & piercing volley**: starts with a full **8** orbiting shards on equip (max **8**), reloading **1** shard every **3 seconds** in P1 (and [友善的芒伊月] ranged mode) or **1** shard every **1.5 seconds** in P2 (and friendly follower melee mode); reloading pauses under [位面实体降格], and taking a hit shatters **1** shard (**0.3-second** internal CD). Attacking spends **1–2** shards to fire **20-unit**-long, **1.5-unit**-wide piercing moonglass lines dealing **30** pure planar damage:
  - **P1 / follower ranged**: fires forward roughly **0.33 seconds** after attack startup;
  - **P2 / follower melee**: hovers beside her for **0.8 seconds**, **flashes deep blue to lock its aim direction**, then fires **0.4 seconds** later along that locked line.
- See [Total War](#moon-total-war) below for the hostile boss's faster reload, reduced on-hit shatter chance, and multi-target split-fire bonuses.

## Drops {#死亡掉落}

<ComparisonTable label-id="死亡掉落" class="drop-table">

| Drop | Qty | Condition |
|--------|:----:|------|
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Pure Brilliance` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| Equipment crafting materials | Rolled per item | **Dismantled on final death only** (for both held weapon and worn armor): **50%** per item for `Brambleshade Armor` and [W.A.R.B.I.S.盔甲-过载] (pool: `Scrap` ×8, `Electrical Doodad` ×3, `Enlightened Shard` ×1); **80%** per recipe ingredient for `Brightshade Armor`, weapons, and [月光龙鳞甲-碎晶] (uses Uncompromising Mode's `Moonglass Mail` recipe; drops nothing if that recipe is disabled) |
| `Nightmare Fuel` | +1 | Caves |
| [被囚禁的虚影] | +1 | Surface (non-Caves) |

</ComparisonTable>

## [#被囚禁的虚影]<DSTIcon icon="qjdxy" />Imprisoned Gestalt {#被囚禁的虚影}

Non-stackable item obtained from: ① guaranteed 1 from defeating [芒伊月] on the surface; ② guaranteed 1 from hibernating [友善的芒伊月]; ③ right-click "Recall Gestalt" on a planted [共生亮茄] (with cooldown).

### Uses {#三大正式用途}

1. **Revive follower**: give to a grounded [芒芒的尸体] to revive [友善的芒伊月] (uses a follower slot; see [Follower Slots](/en/mechanics/followers#follower-lifecycle)).
2. **Dreadsaw upgrade**: give to [电锯惊魂] to permanently upgrade it to "Dreadsaw - Ascended"; see [8 Dreadsaw Forms](/en/mechanics/equipment#电锯升级).
3. **Grow Symbiotic Brightshade**: hold and Parasitize an eligible unburnt land plant to grow a friendly [共生亮茄]; see [Symbiotic Brightshade](/en/mechanics/symbionts#def-共生亮茄).

### Reclaim Cooldown {#收回充能冷却与硬锁}

An [被囚禁的虚影] reclaimed from [共生亮茄] enters a recharge cooldown:

$$\text{Cooldown} = \bigl(2 - \text{Symbiotic Brightshade HP Ratio at Reclaim}\bigr) \times 480\text{ s}$$

Reclaiming at full HP cools for **480 seconds (1 day)**, up to **960 seconds (2 days)** near zero HP. While cooling, it cannot parasitize plants, revive [芒芒的尸体], or upgrade Dreadsaw, but [芒式修补] can attempt to repair it under recharge rules — **a successful repair refills it immediately and clears the remaining cooldown**.

</section>

## Mangelune Derivatives {#芒伊月衍生}

### [#修复型虚影]<DSTIcon icon="mem_yue_heal_gestalt" />Restorative Gestalt {#修复型虚影}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" manual
  src="/videos/yue-heal-gestalt-idle.webm"
  caption="Restorative Gestalt idle animation (body and core mote)"
  width="220px" :intrinsic-width="360" :intrinsic-height="360"
/>

<div class="archive-copy">

Healing gestalts that spawn on a **25–30-unit** ring around Mangelune during her **transition** (spawning every **2 seconds**, up to **4** concurrent) and **near-death phase** (cap **3** for the first **27 seconds**, then **6** for the final **27 seconds**):

- **Movement & healing**: reveals over **1.0 second** with ground path preview lines, then charges toward the boss at **12.0** base speed (immune to external slows; approaches in segmented zigzags while **`> 8` units** from the boss, switching to a straight sprint within **8 units**). Each gestalt reaching her heals **`6% × recovery mult`** max HP (**60 HP** at default 1000 HP; transition heals cap at 70% HP).
- **Interception & repulsion**: only hits from living players count (followers and other creatures do not), and close vs. ranged is measured from the **player to the gestalt itself**:
  - **Close hit (attacker `≤ 3` units from gestalt)**: repelled in **1 hit** by default.
  - **Ranged hit (attacker `> 3` units from gestalt)**: requires **2 hits** to repel by default; mixed close/ranged hits accumulate reciprocals of their respective thresholds, triggering repulsion at **100%**.
  - **Repelled rather than killed**: once the repulsion threshold is reached, the gestalt enters a **0.5-second** fade-out — **it keeps moving toward the boss during fade-out and still heals her if it reaches `≤ 1` unit before finishing**; once faded, it reappears **6–10 units** farther out from its prior boss distance (at least **16 units** from the boss) at a new angle, resets its hit counter, and charges again.
- See [Total War](#moon-total-war) below for multi-player interception threshold and concurrent cap scaling.

</div>
</div>

### [#启迪袭击阵列]<DSTIcon icon="trap" />Enlightened Strike Array {#启迪陷阱阵列}

<span id="def-启迪陷阱空袭" class="dst-anchor"></span>

[启迪袭击阵列] is the descending projectile for drop pods and meteors, dealing **30** **armor-piercing** damage within **3.5 units** on impact (skips impassable tiles).

- Can be used for meteor airstrikes (spawning [常规型敌意虚影-耀斑] or `Enlightened Trap`) or supply pods.
- In the Caves, impacts roll **10% major quake / 25% minor quake / 65% no quake** whenever earthquake cooldown is ready, with a **50%** chance per meteor for airstrikes to be blocked by rock.

### [#常规型敌意虚影-耀斑]<DSTIcon icon="mem_gestalt_guard" />Standard Inimical Gestalt - Flare {#敌意虚影·启迪}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" manual
  src="/videos/gestalt-trap-spawn-4variants.webm"
  caption="Standard Inimical Gestalt - Flare: 4 Enlightened Strike Array emergence animations"
  width="220px" :intrinsic-width="724" :intrinsic-height="724"
/>

<div class="archive-copy">

A three-range hostile lunar gestalt guard spawned by meteor airstrikes (distinct from the allied [增援型敌意虚影-耀斑] summoned by [引导信标]). Appears during Mangelune's [transition](#moon-transition) meteor barrage, [友善的芒伊月] standard-wheel mishap barrages, and laser airstrikes when [Orbit Drop](#moon-order-66) is enabled.

- **Base stats & entry**: **600** HP (fixed, not configurable), innate Planar Entity Resistance, and a positive aura for players where <StatRate stat="sanity">Sanity recovers by <strong>40</strong> per minute</StatRate>; hostile spawns last **120 seconds** and drop `Pure Brilliance`. After emerging from its shell, it has a **0.4–1.0 second** in-place wind-up window (will not initiate attacks during it, but **taking damage ends it immediately** to retaliate).
- **Attacks**: melee swing deals **100 physical + 10 planar** damage (4-unit range, 3s CD, applying [月光灼烧] or [位面实体降格] on a 50% / 50% roll); mid-range launches a small gestalt for **40 physical + 15 planar** damage (12-unit range, 3.75s CD); long-range fires a triple spread for **50 physical + 5 planar** damage (20-unit range, 4.5s CD).
- **Calling allies within 15 units**: when attacked by a non-Mangelune, non-lunar target, calls up to **10** same-faction gestalts within **15 units** onto the attacker (including other Standard Flares and unowned vanilla gestalts, excluding allied Reinforcement Flares). Vanilla gestalts will not splash-aggro if the attacker wears `Enlightened Crown` or stands within **14 units** of a [友善的芒伊月] wearing an Enlightened Crown filled with 5 Celestial Jewels.

</div>
</div>

## Optional Enhancement Settings (Off by Default) {#moon-settings}

<div class="section-lead">

The 4 enhancement switches below are **not permanent mechanics**—they never trigger on default server settings and can be skipped on a first-time clear. See [Server Settings](/en/mechanics/settings#芒伊月) for video demos and exact config keys.

</div>

<details class="archive-disclosure">
<summary><span id="moon-order-66" class="dst-anchor"></span>Orbit Drop: Extra Laser Reinforcements<span class="disclosure-description">Rolls for meteor airstrikes and Flare gestalts on laser calls · Default 0%, enabled on Hard preset (25%)</span></summary>
<div class="archive-disclosure-body">

Default trigger chance is **0%** (**25%** on the Hard preset); applies only to the hostile boss and does not affect player follower skills. When enabled, each periodic boss laser call rolls to drop **10** [启迪袭击阵列] **1 second** later within **14 units** (centered on the combat target in P1, or on Mangelune herself in P2; in the Caves, each projectile has a **50%** chance to be blocked by rock), spawning **1** guaranteed [常规型敌意虚影-耀斑] plus independent **80% / 20% / 1%** rolls that each add 1 more (**1–4** per call by default).

When [Total War](#moon-total-war) is also enabled, counts up to **4** living players under the targeting rule (a living player primary target counts at any distance, with others added within **30 units**): **1–2 players** keep **10** arrays and **1** guaranteed Flare; **3 players** raise this to **12** arrays and **2** guaranteed Flares; **4 players** raise this to **14** arrays and **3** guaranteed Flares (the **80% / 20% / 1%** extra rolls still apply, up to **6** total per call).

</div>
</details>

<details class="archive-disclosure">
<summary><span id="moon-total-war" class="dst-anchor"></span>Total War: Multi-Player Targeting &amp; Melee AOE<span class="disclosure-description">Scales lasers, vines, armor, and Restorative Gestalts for up to 4 players within 30 units · Off in all presets by default (manual opt-in)</span></summary>
<div class="archive-disclosure-body">

**Off** by default (not managed by difficulty presets; must be enabled manually). When enabled, multi-player targeting unifies around **always counting her current target first if it is a living player (exempt from the 30-unit cap), then adding other living players within 30 units of the boss (up to 4 players total)**:

- **[虚影侵蚀区]**: primary target keeps all 3 zones; other secondary targets within 30 units always receive zone 2, have a **50%** chance to receive zone 1, and skip zone 3.
- **[月能激光] & [天基激光]**: Lunar Laser and Orbital Laser 7-column sweeps lock onto up to **4** targets under the rule above; alongside the primary target's **14-unit** Tracking Spiral, up to **3** other living players within **30 units** of the boss each receive an extra **8-unit** tracking spiral (**up to 4 players total**).
- **Melee & Burrowing Brightshade Vines**: [近战反击] and [三连击] expand into a 180° frontal arc with a **3-unit** radius; transition and near-death burrowing Brightshade Vines select up to **4** living players within **30 units** of the boss, erupting **0.4 seconds** apart.
- **[W.A.R.B.I.S.盔甲-过载]**: expands both the discharge wave and counter shock ring to **5.5 units**; when the primary target is a player or there is no primary target, the 28-unit electric arc fires in a star volley — counting the current primary target first and adding other living players within **30 units** (**up to 4** total), merging targets separated by **`< 12°`** into a single beam, each still reaching **28 units**; if the primary target is a non-player creature, fires only **1** beam at that target.
- **[月光龙鳞甲-碎晶]**: scales with the number of living players within **30 units** (up to **4**) — each reload becomes `1 + players` shards, on-hit shatter chance drops as `100% / 50% / 25% / 12.5%`, and attacks fire **1–2** shards at the primary target first before sending **remaining shards** toward other players (at most **1** shard each, so not everyone receives one when shards are low).
- **[修复型虚影]**: raises repulsion hit counts and concurrent caps based on living players within **30 units** of the boss (1 / 2 / 3 / 4 players) — close range requires **1 / 1 / 2 / 2 hits**, ranged requires **2 / 3 / 3 / 4 hits**, and the concurrent cap gains **+0 / +1 / +1 / +2**.

This setting applies to the hostile boss only and does not buff player-called lasers or follower armor.

</div>
</details>

<details class="archive-disclosure">
<summary><span id="moon-scorched-earth" class="dst-anchor"></span>Scorched Earth: Scorched Laser Trails<span class="disclosure-description">Orbital Lasers leave 45-second Lunar Energy Tiles along paths and impact points · Default off, enabled on Hard preset</span></summary>
<div class="archive-disclosure-body">

**Off** by default (enabled on the Hard preset); applies only to the hostile boss's [天基激光] ([友善的芒伊月]'s "Broadcast Coordinates" spiral and "Zenith - Enlightened" sweep never leave tiles). When enabled, sweep paths (on a **3.5-unit** grid) and actual spiral strike points leave **Lunar Energy Tiles** lasting **45 seconds** with a **2.0-unit** radius (see [月夷焦土]): targets stepping onto them take **25** [月能灼烧伤害]/s (halved in the Caves), scorching both rider and mount when mounted and continuously applying [极限催眠] slow; epic creatures and lunar gestalts are immune, while wearing an `Enlightened Crown` filled with Celestial Jewels **does not block it**. (Unlike the old version, this setting no longer controls laser telegraphs, which are handled separately by [Undeclared War](#moon-undeclared-war) below.)

</div>
</details>

<details class="archive-disclosure">
<summary><span id="moon-undeclared-war" class="dst-anchor"></span>Undeclared War: Trimmed Orbital Laser Telegraphs<span class="disclosure-description">Hides sweep ground telegraphs and trims tracking spiral beam cues · Default off, enabled on Hard preset</span></summary>
<div class="archive-disclosure-body">

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/yue-undeclared-war.webm"
  caption="Undeclared War: hidden sweep telegraphs, while tracking spirals keep pulsing foot-sparks until lock-on drops sky beams with ground area rings"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

**Off** by default (enabled on the Hard preset). Affects only the hostile boss's [天基激光], leaving player-side token and [引导信标] lasers unchanged:

- **Sweep mode**: **completely hides path arrows and the origin charge ring** during wind-up, leaving only the **2.8-second** heavy charge audio cue to read the strike.
- **Spiral mode**: hides the overhead sky columns by default, keeping ground foot-sparks that pulse in an alternating **2-second** cycle on only the **4** odd-numbered beams out of 8; sky lines drop and ground area rings appear only upon entering the **0.8-second** lock-on telegraph, then retract and vanish roughly **0.74 seconds** after impact.

</div>
</div>

</div>
</details>

<details class="archive-disclosure">
<summary id="moon-health-settings">Standard Numeric Settings: Health, Healing &amp; Laser Damage<span class="disclosure-description">Server multiplier reference (always active, not optional switches)</span></summary>
<div class="archive-disclosure-body">

<ComparisonTable label-id="moon-health-settings">

| Setting | Default | Combat Impact |
| :--- | :--- | :--- |
| Mangelune: Max Health | 1000 | Adjusts max HP; both P1 and P2 trigger phase shifts at 1 HP, and the near-death phase (54s) standard execution line scales at 30% max HP. |
| Mangelune: Healing | 1× | Applies the same multiplier to out-of-combat regen (<StatRate stat="health">Health recovers by <strong>5%</strong> every 5s</StatRate>), panting (**20** or **10** per second), feeding her Salt Crystals or Brightshade Husk (**20%**), and healing from each [修复型虚影] (**6%**). |
| Orbital Laser: Damage | 100 | Uniformly scales boss and player-called [天基激光] base damage (half-damage targets scale at `0.5×`, halved again `×0.5` in Caves). |
| Lunar Laser: Base DPS | 50 | Uniformly scales boss and [引导信标]-called [月能激光] base DPS (half-damage targets scale at `0.5×`, halved again `×0.5` in Caves). |

</ComparisonTable>

</div>
</details>
