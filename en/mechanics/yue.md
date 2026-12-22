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
import SecondPersonCue from '../../.vitepress/theme/components/SecondPersonCue.vue'
</script>

# [#芒伊月]Mangelune {#芒伊月}

[#月亮位面寄生]When [月亮位面寄生] triggers, an Incursive Gestalt enters [芒芒的尸体] and revives it as the boss **Mangelune**. See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for trigger conditions and lockdown rules.

<section class="yue-combat">

Mangelune belongs to the **Lunar faction** across both phases. In P1, she restricts movement with [虚影侵蚀区] and periodically calls [月能激光]; once Health drops to **1**, she collapses under the "Moonlight" veil to rest and heal via [修复型虚影]. Once she rises into P2, she switches to high-speed melee, gains rage, and periodically calls [天基激光].

**Dropping to 1 HP does not kill her immediately in either phase.** Dropping to 1 HP in P1 enters the transition; dropping to 1 HP again in P2 enters her **near-death phase** (lasting 54 seconds) — intercept incoming [修复型虚影] and dodge burrowing Brightshade Vines, and **keeping her HP below `30%` at the 54-second mark completes the standard moonlight execution**.

Numbers below assume default settings; the [Optional Enhancement Settings](#moon-settings) at the end of this page (Orbit Drop, Total War, Scorched Earth, and Undeclared War) are off by default and can be skipped on a first-time clear (standard numeric settings for Health, Healing, and Laser Damage are also summarized there).

<span id="def-月光灼烧" class="dst-anchor"></span><span id="def-位面实体降格" class="dst-anchor"></span><span id="def-月能灼烧伤害" class="dst-anchor"></span><span id="def-极限催眠" class="dst-anchor"></span>

Primary debuffs: [月光灼烧] deals damage over time and slows, while [位面实体降格] strips planar resistance or increases incoming damage; see [Status Effects](/en/mechanics/statuses#战斗状态) for full definitions and immunity rules while wearing an Enlightened Crown filled with Celestial Jewels.

<PhaseRail label="Mangelune fight phases" :phases="[{ id: 'p1-虚影侵蚀区', label: 'P1 · Gestalt Zones & Laser', note: 'Drop to 1 HP to enter transition: Gestalt Erosion Zones, Lunar Laser, spacing regroup & counters', span: 48, tone: 'p1' }, { id: 'p2-阶段-背叛月光', label: 'P2 · Transition & Melee', note: '1 HP in P1 triggers resting heal transition; rises into high-speed melee (permanent 180° Triple Strike & Leaping Cleave), rage & Orbital Laser', span: 48, tone: 'p2' }, { id: '不死暗影', label: 'Near-Death Phase', note: '1 HP in P2 enters near-death phase: keep HP below 30% at 54s for standard moonlight execution', span: 4, tone: 'end' }]" :links="[{ id: 'moon-attributes', label: 'Base Stats' }, { id: '特殊机制-战时补给', label: 'Gear & Upgrades' }, { id: '死亡掉落', label: 'Drops' }, { id: 'moon-settings', label: 'Optional Settings' }]" />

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
    { label: 'Attack Range', value: '10–12 → 3 (Triple Strike 180° arc) / 10–12 (Leaping Cleave)' },
    { label: 'Attack Period', value: '4.0 s' },
    { label: 'Sanity Aura', value: '+40 / min (permanent positive sanity aura in P1 & P2)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar (both phases)', icon: '/icons/icon_moonaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Lunar Rift open: 0.9× damage from Lunar faction / 1.1× vs Shadow faction' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Shadow-aligned creatures > Players' },
    { label: 'Traits', value: 'Planar Entity Resistance (only while Lunar Rift is open)\nSmall humanoid hitbox\nNot attacked or possessed by gestalts, epic creature\nExplosion resistance, freeze resistance\nImmune to sleep\nOut-of-combat regen · P2 panting regen' }
  ]"
/>

### Lunar Rift Effects & Awakening Light Pillar {#动态月球裂隙亲和与苏醒「天光」压制}

When no Lunar Rift is open, Mangelune carries **no Planar Entity Resistance** and **0** base planar defense. While an active Lunar Rift exists in the shard, she immediately gains the following bonuses (reverting once the rift closes):

- **Stats & rift affinity**: gains Planar Entity Resistance, **+10 planar defense**, **0.9×** damage taken from Lunar faction, and **1.1×** damage dealt to Shadow faction.
- **Move & supply upgrades**: P1 [近战反击], P2 weakened [近战反击], and P2 [跳劈] landings all deal **+15** bonus planar damage, P2 [跳劈] additionally applies [月光灼烧] within **2.5 units** of its landing center, and supply drop pods switch to the **Lunar Rift equipment pool**.

From rising out of the corpse until she finishes equipping her initial gear, Mangelune is shielded by a light pillar and remains **invincible**:

<div class="archive-rules">

- **Inner launch** As she rises, the **`< 5.5`-unit** inner ring launches nearby players and their direct followers airborne and extinguishes all non-campfire flames and smoldering.
- **Middle slide** The **`5.5–11`-unit** middle ring slides players and their direct followers back without knocking them down.
- **Drop & engage** Her initial [启迪陷阱空投仓] then drops along the pillar, and the pillar retracts once she finishes equipping that gear to start combat.

</div>

### Targeting, Spacing & Ice/Fire Rules {#moon-aggro-rules}

<span id="moon-elemental-rules" class="dst-anchor"></span>

When facing multiple targets, Mangelune evaluates higher-threat enemies and uses flexible kiting and spacing:

- **Locking onto high-threat targets**: prioritizes enemies dealing sustained high damage and does not easily switch aggro from stray hits nearby; keeps her lock when her primary target briefly turns invincible, teleports, or crosses a phase transition.
- **Opportunistic swing mid-chase**: while chasing her primary target, if another enemy that recently attacked her steps within **3 units**, she swings at it once without dropping her primary target (**6-second** cooldown).
- **Same-faction immunity & out-of-combat regen**: she and the gestalts and vines she summons do not harm one another, and she does not actively attack unengaged wild lunar creatures; out of combat, <StatRate stat="health">Health recovers by <strong>5%</strong> every 5s</StatRate> (multiplied by the recovery multiplier).
- **Ice, fire, paralysis & teleport rules**: her body can be frozen, ignited, paralyzed by electric shock, and teleported by external effects (summoned gestalts are immune to freeze, burning, sleep, and electric stun); see [Ice, Fire, Paralysis & Teleport Rules](/en/mechanics/statuses#ice-fire-rules) for shared flesh-entity rules.

## P1: Gestalt Erosion Zones & Lunar Laser {#p1-虚影侵蚀区}

<div class="phase-condition">

**P1 Health > 1 (reaching 1 HP triggers transition).** Mangelune restricts movement with three [虚影侵蚀区] and periodic [月能激光]; during attack cooldowns she tries to keep a safe distance from her target, stopping in place for a 3-second regroup once positioned (does not heal).

</div>

<span id="def-虚影轰炸区" class="dst-anchor"></span>

### Standard Attack: Gestalt Erosion Zones {#moon-p1-1}

On each attack, Mangelune raises her hand toward the target and creates three flashing markers spaced roughly **0.8 seconds** apart, forming 3 [虚影侵蚀区][#虚影侵蚀区]. Zone 1 lands roughly **60%** along the line to the target; the remaining 2 read the target's position and velocity when each marker appears, leading by **0.5 s / 0.8 s** and offsetting **2.5 / 4.0 units** toward sideways movement (or a fixed side when stationary).

<GestaltZoneDiagram />

- **Full-circle hazard**: each zone has a **3.5-unit** radius, lasting **3.0 seconds** after a roughly **1.2-second** warning; small gestalts rushing inward are purely visual — the entire circle is hazardous.
- **Lunar Burn & true damage**: targets inside continually receive or refresh [月光灼烧] and take **1** point of true damage every **1.5 seconds** (overlapping zones share the **1.5-second** cadence; this damage interrupts non-player creatures only and does not stagger players).

### Special Attack: Lunar Laser {#moon-p1-3}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase1-bombardment-laser.webm"
  caption="Gestalt Erosion Zones and Lunar Laser strike"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

[月能激光][#月能激光] runs on an independent combat timer, calling a **3.0-unit**-radius beam that tracks its target for **10 seconds** (every **20–40 seconds** against players, or every **40–60 seconds** against non-player targets). She does not waste the skill on an isolated low-threat creature, firing only at players, epic creatures, high-threat combatants, or clusters of at least **3** engaged creatures within **30 units** (while skipping `Bright-Eyed Frogs` and lunar gestalt creatures):

- **Damage & target multipliers** (shared base value for Boss and [引导信标]; adjustable in [Server Settings](/en/mechanics/settings#芒伊月)):
  - **Other ordinary creatures (`1.0×`)**: **50** [月能灼烧伤害]/s by default.
  - **Players & core bosses/followers (`0.5×`, default 25/s)**: applies to players (including body and head during Head Out), [芒伊月], [荒尹沐] (P1/P2), both of their friendly follower main bodies, and [身体(友善的荒尹沐)] (excluding [沐尹荒] and [友善的沐尹荒]).
  - **Guidance Beacon friendly-fire protection (`×0.2`)**: when cast by an allied [引导信标], hits against the owner, caster, or other allied units of the same owner multiply direct beam damage by **0.2×** on top of target multipliers, and also settle applied [月光灼烧] damage over time at **0.2×** of its standard rate.
  - **Caves (`×0.5`) & earthquakes**: halved in the Caves (default **12.5**/s vs. players); rolls **10% major quake / 25% minor quake / 65% no quake** whenever earthquake cooldown is ready.
- **Lunar Burn & Enlightenment zone**: continually refreshes [月光灼烧] (players also build [极限催眠]) and unfreezes struck targets. Treats the area within **25 units** of the beam as an Enlightenment zone, where struck players' <StatRate stat="sanity">Sanity recovers by <strong>10</strong> per second</StatRate> (raising Enlightenment while enlightened).
- **Heals lunar gestalt creatures**: hitting the Celestial Champion, gestalts, or other lunar gestalt creatures deals no damage and instead makes <StatRate stat="health">Health recover by <strong>150</strong> per second</StatRate> (does not heal Brightshade plants).

</div>

### Safe Spacing & Cooldown Counterattacks {#moon-p1-2}

Between attacks, Mangelune retreats based on how far her target can reach. She usually stays about **10 units** away from melee attackers. If her primary target recently hit her from farther away, she may retreat as far as **14 units**.

Once she reaches a safe distance or has nowhere left to go, she stops to regroup for **3 seconds**. She does not heal during this time. If her target is out of range when she finishes, she gives chase.

<span id="moon-p1-4" class="dst-anchor"></span>

<div class="archive-columns">
<div>

#### [#近战反击]Melee Counterattack (`< 4` units, regrouping only) {#moon-p1-melee-counter}

Only when hit from within **4 units** while stopped to regroup (including close-range ranged shots), she has a **40%** chance to launch a sweeping counter after a **0.55-second** telegraph (**3.0-second** cooldown; ends the current regroup immediately and pauses to taunt).

- **Reach & effect**: **3-unit** reach (single-target by default, expanding to a **180°**, **3-unit** frontal arc under [Total War](#moon-total-war)), dealing melee damage (**+15** bonus planar damage while Lunar Rifts are open), knocking the target back, and slowing it by **60%** for **5 seconds**.

</div>
<div>

#### Mid/Long-Range Counter (`≥ 4` units, primary target only) {#moon-p1-ranged-counter}

Throughout P1 whenever she is not in an uninterruptible action or transitioning (not limited to regrouping), taking an attack from her **current primary target** at **`≥ 4` units** triggers immediately on an independent **5.0-second** cooldown.

- **Reach & effect**: retaliates toward the attacker with a round of **3** [虚影侵蚀区]. Strictly single-target (never splashes secondary targets under [Total War](#moon-total-war), and ranged hits from other targets do not trigger it).

</div>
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

Once P1 Health drops to **1**, Mangelune collapses into a resting transition to recover Health (rising into P2 melee afterward): enveloped by the "Moonlight" veil, she remains **invincible** while deploying a suppression field, meteor airstrikes, and healing gestalts.

- **20-unit suppression field**: fires **1** gestalt every **0.27 seconds**, rotating single-target shots among visible living players and any non-player primary target inside the ring (enabling [Total War](#moon-total-war) fires **1** gestalt at every eligible player inside) — **40%** base chance for a Greater Gestalt (spawn chance scaled by target luck: lower at positive luck, higher at negative luck; deals a fixed **90** damage on hit), and ordinary Gestalts otherwise (raising Sanity and drowsiness). The field and its outer edge (roughly **21 units**) count as an Enlightenment zone.
- **Meteor airstrike**: **2 seconds** after the field opens, drops **10** meteors ([启迪袭击阵列]) in waves, spawning **1–4** [常规型敌意虚影-耀斑] while the rest become [启迪陷阱-焦散].
- **Summoning [修复型虚影]**: spawns [修复型虚影] from the perimeter every **2 seconds** (up to **4** concurrent) to heal her upon arrival; see [Restorative Gestalt](#修复型虚影) below for movement and repulsion rules.
- **Brightshade Vine harassment**: every **4–8 seconds**, a `Brightshade Vine` erupts preferentially beneath her primary target within **15 units** (falling back to the nearest target), swings once (**2-unit** radius, **70** physical + **15** planar damage), and retracts (see [Total War](#moon-total-war) for multi-target locking).
- **When she wakes up**　Restorative Gestalts keep appearing for up to **30 seconds**. Mangelune stops summoning them early if her Health reaches **40%**. She wakes up once the remaining Restorative Gestalts are gone, and the transition lasts at most **60 seconds**. Upon waking, if her Health is below **40%**, it is raised to a **40%** minimum, up to **70%** at most.

</div>
</div>

### Standard Attacks: Triple Strike, Leaping Cleave & Rage {#利用月光的野兽}

<span id="heavy-push-slide" class="dst-anchor"></span>

P2 no longer pauses to regroup and keeps **super armor** throughout non-weakened combat. **Her 1st attack after waking from transition**, as well as **her opening attack when re-engaging after `≥ 5.0` seconds out of combat**, is always [跳劈] (**10–12-unit** takeoff range):

- **[#三连击][三连击] (70% base chance)**: three consecutive lunging slashes, each hitting a **`180°` frontal arc of radius `3` units (plus target hitbox)** for melee damage and knocking targets back (never applies Lunar Burn; an electrified swing from [W.A.R.B.I.S.盔甲-过载]'s 3-stack melee shock stuns non-insulated targets in place instead of knocking them back). Finishing swing 3 puts her into **10 seconds** of weakness (move speed multiplied by `0.6×` down to `6.6`) and makes her retreat immediately.
- **[#跳劈][跳劈] (30% base chance, 10–12-unit takeoff range)**:
  - **Campfire-extinguishing hazard**: **landing indiscriminately extinguishes all flames and smoldering within `5.5 units`, completely emptying fuel from player-placed Campfires and Fire Pits.**
  - **Damage & pity**: invincible from takeoff through landing glide, dealing melee area damage within **3.5 units** on impact (no knockback); while Lunar Rifts are open, adds **+15** planar damage and applies [月光灼烧] to living targets within **2.5 units** of the landing center. She locks the target's position when the wind-up begins and does not track later lateral movement; at close range, she shortens her leap to a minimum of **2.4 units**. After **3** consecutive non-leap attacks, her next attack is always a leap.
- **Non-weakened distant counter (`≥ 4` units, primary target only)**: taking an attack from her **current primary target** at `≥ 4` units outside weakness has a **90%** chance to retaliate immediately with [跳劈] (shares a **3.0-second** cooldown with melee counter; ranged attacks from other targets do not trigger it).

<MoonP2MeleeDiagram />

#### Mangelune Rage (Shared with Friendly Mangelune) {#yue-rage}

Mangelune gains Rage in Phase Two, except during the transition and near death. The same rules apply to [友善的芒伊月] in melee mode. She can hold up to **3 stacks** and must wait at least **1.0 second** between gains. She loses all Rage after **5.0 seconds** out of combat.

| Item | Rule |
| :--- | :--- |
| **Gaining Rage** | While weakened, she gains **1 stack** when hit from **4 units or farther away**.<br>Each time she receives [位面实体降格], she has a **50%** chance to gain **1 stack**. |
| **Live Effects** | Each stack gained while weakened cuts **2.0 seconds** off remaining weakness;<br>Rage multiplies damage she takes by `1 + 0.1 × stacks` (**+10%** per stack), multiplied independently by `1 + 0.1 × stacks` again when hit by Lunar-faction sources (at 3 stacks: takes **1.3×** damage from normal sources, **1.69×** damage from Lunar-faction sources). |
| **Spending Rage** | ① When a normal attack does not roll the 30% base Leaping Cleave, **25% chance** to spend 1 stack to switch to Leaping Cleave;<br>② When finishing Triple Strike, **25% chance** to spend 1 stack and **skip weakness entirely** (if the boss follows up immediately with Leaping Cleave, she plays an extra **0.45-second** fist-clench telegraph before jumping). |

### Special Attack: Orbital Laser {#moon-p2-1}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/tjjg_web.webm" 
  caption="Orbital Laser and Mangelune's melee pressure" 
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

[天基激光][#天基激光] runs independently of melee cooldowns and **ignores armor** (first call **15–20 seconds** after rising in P2, then every **20–40 seconds** vs. players or **40–60 seconds** vs. non-players). As in P1, she fires only when facing players, epic creatures, high-threat combatants, or clusters of at least **3** engaged creatures within **30 units** (skipping `Bright-Eyed Frogs` and lunar gestalt creatures):

- **Two Boss P2 variants** (**66%** sweep / **34%** spiral against a player primary target; always sweep against non-players):
  1. **7-Column Sweep Array**: **7** columns arranged in a V shape advancing across `±7.5` units wide, **2.3-unit** beam radius, **0.4-second** hit interval per target. Against a player primary target, has a **50%** chance to sweep along the same path **4.8 seconds** later **without warning** (canceled if she enters transition or near-death meanwhile).
  2. **Tracking Spiral** (triggers only when the primary target is a living player, at any distance): the spiral center pursues the target throughout, starting at a **14-unit** radius and shrinking across **3** rounds to **11.5 / 9 / 6.5 units** (interspersed with center strikes); it then keeps pursuing, **locking position once within `1 unit` or after `6 seconds`**, converging over **1.8 seconds** down to **0.9 units**, and **dropping 8 finale beams simultaneously, each resolving damage independently**.
  - For the fixed spiral variant used by follower Broadcast Coordinates (without the **8** finale beams), see [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#def-光辉意志); see [Optional Enhancement Settings](#moon-settings) at the end for multi-player spirals, scorched trails, and trimmed telegraphs.
- **Damage & target multipliers** (shared base value for Boss and player-side calls; adjustable in [Server Settings](/en/mechanics/settings#芒伊月)):
  - **Other ordinary creatures (`1.0×`)**: **100** [月能灼烧伤害] per hit by default.
  - **Players & core bosses/followers (`0.5×`, default 50)**: same target list as [Lunar Laser](#def-月能激光) above (excluding [沐尹荒] and [友善的沐尹荒]).
  - **Friendly-fire & Cave scaling**: multiplied by **0.2×** against allied units when cast by an allied [引导信标] (standard-wheel Broadcast Coordinates does not receive this **0.2×** reduction); halved in the Caves (default **25** vs. players), rolling **10% major quake / 25% minor quake / 65% no quake** whenever earthquake cooldown is ready.
- **Additional effects, destruction & healing**:
  - While active, treats the area within **40 units** of the **sweep origin or spiral center** as an Enlightenment zone; each hit applies [位面实体降格], restores **+50 Sanity** to players, and unfreezes targets; hitting lunar gestalt creatures deals no damage and instead **heals +100 HP** (does not heal Brightshade plants).
  - **Structure & hull damage**: boss beams destroy structures and plants along their path; player-side beams spare ordinary structures and plants while still breaking walls and fences. **Both sweep and spiral lasers deal 15 hull damage and open leaks when hitting boats.**

</div>
</div>

<span id="moon-p2-3" class="dst-anchor"></span>

**Planar Entity Ripple**: while affected by [位面实体降格], landing a melee attack cleanses her own Downgrade and spreads [位面实体降格] within **8 units** of the struck target.

### Retreat, Healing and Counterattacks During Weakness {#虚弱状态-·-10-秒}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase2-counterattacks.webm"
  caption="Phase Two melee counterattack during weakness and Planar Entity Ripple"
  width="320px"
  :intrinsic-width="640"
  :intrinsic-height="360"
/>

After swing **3** of Triple Strike, Mangelune normally becomes weakened for **10 seconds**. She can spend [Rage](#yue-rage) to skip this period. While weakened, she loses super armor and her movement speed drops to **6.6** (`0.6×` her normal speed).

She retreats until she is about **10–14 units** from her target, then stops to catch her breath. If she has nowhere to retreat, she stops immediately.

**When she stops to catch her breath, a hit from any distance interrupts her healing.** If she is still weakened, she tries to move away from her target again.

- **Healing rate**　She does not heal while moving or counterattacking. While she catches her breath, <StatRate stat="health">Health recovers by <strong>20</strong> per second</StatRate>. Under [位面实体降格], she recovers only **10** per second. The recovery multiplier applies to both rates.
- **Closer than 4 units**　Hitting her has an **80%** chance to trigger [近战反击], even with a ranged weapon. She swings at the attacker, knocking the target back and slowing it by **60%** for **5 seconds**. The counter deals **15** extra planar damage while a Lunar Rift is open. It has a **3.0-second** cooldown and normally hits a single target within **3 units**. With [Total War](#moon-total-war) enabled, it hits a **180°** arc extending **3 units** in front of her.
  - **Before the counter**　Mangelune faces the attacker and raises her fist. She normally swings **0.32 seconds** later. If her armor would stagger the attacker, she delays the swing. Reflective armor such as `Brightshade Armor` extends the warning to **0.52 seconds**. `Bramble Husk` and `Brambleshade Armor` extend it to **0.58 seconds** unless the attacker is immune to thorns. While she is under [位面实体降格], her armor's reflection and thorns are temporarily disabled (so attackers are not staggered), keeping the counter warning at the normal **0.32 seconds**.
- <span id="moon-p2-2" class="dst-anchor"></span>**4 units or farther away**　Hitting her does not trigger a Leaping Cleave counter, but it grants her **1 stack** of [Rage](#yue-rage). Each stack she gains cuts **2.0 seconds** off the remaining weakness. If her Rage is full or she gained a stack less than **1.0 second** ago, the hit grants no Rage and does not shorten her weakness.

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

The supply pool splits by **whether a Lunar Rift is open on the current shard**:

- **While Lunar Rifts are closed**: wields `Glass Cutter`; armor rolls randomly from **7** vanilla standard armors — `Log Suit`, `Grass Suit`, `Marble Suit`, `Gilded Knight's Chest Plate`, `Scalemail`, `Bramble Husk`, and `Craggy Carapace` (plus 3 corresponding standard armors — `Pyre Mantle`, `Shark Suit`, and `Reed Tunic` — when Uncompromising Mode is installed).
- **While Lunar Rifts are open**: switches weapon to `Brightshade Sword` and armor to the **Lunar Rift armor pool**, rolling from `Brightshade Armor`, `Brambleshade Armor`, and [W.A.R.B.I.S.盔甲-过载] (plus [月光龙鳞甲-碎晶] if Uncompromising Mode's `Moonglass Mail` exists in the world).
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

The wearer builds voltage through combat and incoming hits; reaching **6** stacks triggers a charge-up into **Overcharge**, unleashing high-damage electric arcs and chain lightning on attacks and hits taken (applying [位面实体降格] pauses charging). Base stats: **85%** physical reduction (halved to **42.5%** on the boss), **+5 planar defense**, and innate insulation.

- **Dual-pool voltage gain** (spends temporary voltage first; [位面实体降格] pauses both gains while out-of-combat decay continues):
  - **Base voltage (0–6 stacks)**: gains `+1` stack every **6 seconds** in combat, decaying `-1` stack/s out of combat.
  - **Temporary voltage (0–6 stacks)**: outside Overcharge, each hit with `≥ 20` pre-reduction damage that causes actual HP loss grants `+1` stack (**0.5-second** CD; decays `-1` stack/s **3 seconds** after the last gain).
- **6-stack charge-up & discharge wave**: reaching **6** total stacks slows move speed by **40%** to charge up (locking voltage), entering Overcharge upon completion and exiting once total voltage **drops below 6 stacks**:
  - **Standard 6 stacks**: charges for **1.0 second** then unleashes a **4-unit** discharge wave (**12-second** CD) that heats nearby enemies to **72°** (warms only, never cools) and adds **20** wetness to players or **40** wetness to non-player creatures.
  - **Reaching 6 stacks during wave CD**: charges for **0.5 seconds** straight into Overcharge without a discharge wave.
- **Overcharge discharges (`≥ 6` total stacks in Overcharge)** (hostile boss shocks skip boss-faction units; see [Total War](#moon-total-war) for multi-target scaling):
  - **Attack straight arc (spends 3 stacks)**: locks origin and facing with a **0.55-second** ground telegraph (does not track movement), firing a **28-unit**-long arc with a **0.8-unit** half-width (**50** base electric damage).
  - **Counter shock ring on hit (spends 3 stacks)**: taking `≥ 20` pre-reduction damage that causes actual HP loss unleashes a **4-unit** shock ring (**25** base electric damage).
- **3-stack melee shock**: outside charge-up at `≥ 3` total stacks (when not firing a **28-unit** arc), a melee swing spends **2 stacks** once to electrify every target hit in that swing, sharing one chain-lightning hop pool (up to **10** hops total). An electrified swing of [三连击] stuns non-insulated targets in place instead of knocking them back; when hostile or friendly Mangelune lands an electrified [近战反击], each confirmed hit also **ignores insulation to force-ignite the target** (when hitting a non-insulated player, the target additionally suffers a roughly **0.53-second** shock stun during the knockback slide).
- **Chain lightning hops**: any electrified hit against a non-insulated target jumps every **0.08 seconds** to the nearest unhit non-insulated enemy within **4 units** (hops 1, 2, and 3 onward have base damage equal to **50% / 25% / 10%** of the chain-starting attack's base panel damage, before applying each struck target's own electric multiplier); starts with **4** hops, with a chance equal to the source target's wetness ratio (**0%–100%**) on each hop from a wet target not to spend a hop, up to **10** hops max.
- **Player electric scaling**: against players, vanilla bonus electric damage (**+50%** dry, **+150%** fully wet) is halved, bringing the total multiplier to **1.25×** dry and **1.75×** fully wet (base damage is unchanged).

</div>
</div>

##### Follower Wearing Synergy: `W.A.R.B.I.S. Head Gear` {#warbis-headgear-synergy}

When a wearer (such as [友善的芒伊月]) equips an unbroken `W.A.R.B.I.S. Head Gear` alongside this armor, it leaves the hat's own effects untouched and enters a **3-second** sync window (locking voltage stacks and deferring decay, releasing steam on completion) to activate close-range shock synergy: a **3-unit** ground static ring pulses visually every **0.60 seconds** around her feet to indicate trigger range (hidden during [位面实体降格], charge-up, or full Overcharge); whenever the hat's locked living target enters **3 units**, she automatically unleashes **25** base electric damage with **4-unit** chain lightning, with cooldown shortened by how long the hat has tracked that target — **6 seconds** upon initial lock (Stage 0), dropping to **5 / 4 / 3 seconds** after **10 / 16 / 20 seconds** of continuous lock (Stages 1 / 2 / 3; charging and triggers pause under [位面实体降格]).

#### [月光龙鳞甲-碎晶] {#moonglass-shatter}

Joins the armor pool only when Uncompromising Mode is installed and its `Moonglass Mail` exists (**70%** base physical reduction, halved to **35%** on the boss). While worn, it periodically reloads orbiting shards and fires piercing linear volleys on attack (applying [位面实体降格] pauses reloading, while attacking her shatters loaded shards):

- **Reloading & on-hit shatter**: starts at **`0`** shards on equip (max **8**); reloads **1** shard every **3 seconds** in P1 (and [友善的芒伊月] ranged mode) or **1** shard every **1.5 seconds** in P2 (and follower timed melee), pausing under [位面实体降格]. Each hit taken shatters **1** shard (**0.3-second** internal CD).
- **Piercing shard volley**: attacking spends **1–2** shards to fire **20-unit**-long, **1.5-unit**-wide piercing moonglass lines dealing **30** pure planar damage (hostile boss shards skip boss-faction units):
  - **P1 / follower ranged**: fires straight forward roughly **0.33 seconds** after attack startup.
  - **P2 / follower melee**: hovers beside her for **0.8 seconds**, **flashes deep blue to lock aim direction**, then fires **0.4 seconds** later along that locked line.
- **Deconstruction & multi-target scaling**: upon final boss death, if the `Moonglass Mail` recipe is registered in the world, each recipe ingredient drops independently at an **80%** rate (see [Drops](#死亡掉落) below); see [Total War](#moon-total-war) for multi-player reload and split-fire bonuses.

## Drops {#死亡掉落}

<ComparisonTable label-id="死亡掉落" class="drop-table">

| Drop | Qty | Condition |
|--------|:----:|------|
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Pure Brilliance` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| Equipment crafting materials | Rolled per item | **Dismantled on final death only** (for both held weapon and worn armor):<br>• `Brambleshade Armor` &amp; [W.A.R.B.I.S.盔甲-过载] (pool: `Scrap` ×8, `Electrical Doodad` ×3, `Enlightened Shard` ×1): **50%** independent chance per material;<br>• `Brightshade Armor`, weapons &amp; [月光龙鳞甲-碎晶] (uses Uncompromising Mode's `Moonglass Mail` recipe; drops nothing if disabled): **80%** independent chance per material |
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

### [#修复型虚影]<DSTIcon icon="mem_yue_heal_gestalt" class="heading-icon-tall" />Restorative Gestalt {#修复型虚影}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" manual
  src="/videos/yue-heal-gestalt-idle.webm"
  caption="Restorative Gestalt idle animation (body and core mote)"
  width="220px" :intrinsic-width="360" :intrinsic-height="360"
/>

<div class="archive-copy">

Healing gestalts that spawn on a **25–30-unit** perimeter around Mangelune during her **transition** (every **2 seconds**, up to **4** concurrent) and **near-death phase** (cap **3** for the first **27 seconds**, then **6** for the final **27 seconds**), which must be repelled before reaching her:

- **Movement & healing**: reveals over **1.0 second** with ground path preview lines, then charges toward the boss at **12.0** speed (immune to slows; zigzags while **`> 8` units** away, sprinting straight in within **8 units**). Each gestalt reaching her heals **`6% × recovery mult`** max HP (**60 HP** at default **1000** HP; transition heals cap at **70%**).
- **Repulsion hits (measured from attacker to gestalt)**: hits from any unit outside Mangelune's boss faction (players, followers, understudies, and other creatures) count toward repulsion (see [Total War](#moon-total-war) for multi-player scaling):
  - **Close range (`≤ 3` units)**: repelled in **1** hit by default.
  - **Ranged (`> 3` units)**: requires **2** cumulative hits by default; mixed hits accumulate proportionally to **100%**.
- **Fade-out movement hazard**: once the threshold is reached, the gestalt fades out over **0.5 seconds** — **it keeps moving during fade-out and still heals the boss if it closes within `≤ 1` unit before vanishing**. Afterward it reappears **6–10 units** farther out (at least **16 units** from the boss) at a new angle, resets progress, and charges again.

</div>
</div>

### [#启迪袭击阵列]<DSTIcon icon="trap" />Enlightened Strike Array {#启迪陷阱阵列}

<span id="def-启迪陷阱空袭" class="dst-anchor"></span>

Both supply pods and meteors appear as [启迪袭击阵列] while airborne. Mangelune calls in meteor airstrikes during her [phase transition](#moon-transition) and [Orbit Drop](#moon-order-66). Issuing an order through [友善的芒伊月]'s standard command wheel can also trigger an airstrike if [the disguised signal is detected](/en/mechanics/yue-pet#yue-pet-signal-mishap). Meteors only land on passable ground.

- **Supply pods and Flares** A meteor carrying a supply pod or a [常规型敌意虚影-耀斑] deals **30** damage within **3.5 units** on impact, ignoring armor.
- **Snares** A meteor carrying an [启迪陷阱-焦散] explodes on a direct hit. Otherwise, it leaves a snare on the ground.
- **Airstrikes in the Caves** Overhead rock blocks each meteor with a **50%** chance. Airstrikes and supply drops can also cause earthquakes. There is a **10%** chance of a major quake, a **25%** chance of a minor quake, and a **65%** chance of no quake. The game checks once per airstrike and waits **15 seconds** before checking again.

### [#启迪陷阱-焦散]<DSTIcon icon="trap" />Enlightening Snare - Caustic {#启迪陷阱-焦散}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" manual
  src="/videos/yue-caustic-snare.webm"
  caption="The snare charges and releases pulses. Its light draws inward 1 second before it explodes."
  width="260px" :intrinsic-width="520" :intrinsic-height="420"
/>

<div class="archive-copy">

**A snare meteor from an [airstrike](#启迪陷阱阵列) explodes on a direct hit. Otherwise, it leaves a snare on the ground.** The snare releases waves of pulses that burn nearby creatures and can put them to sleep. It eventually explodes. **Mining the snare also sets it off.**

**Friendly fire** Mangelune's meteors and snares spare her and her allies. An airstrike triggered by [an exposed signal](/en/mechanics/yue-pet#yue-pet-signal-mishap) **can hurt anyone**, including you and your followers. For allied snares from the [引导信标], see [支援型启迪陷阱-焦散].

**Damage radius** The impact, pulses, and explosion all deal [月能灼烧伤害] within **3 units**, measured from the impact point to the nearest edge of each target. Damage from multiple snares stacks. Walls and structures are safe.

#### Damage and effects of meteors and snares {#caustic-snare-damage}

A meteor scores a direct hit if the center of any target is within **1 unit** of the impact point. The explosion then hits everyone in the damage radius, including targets near the outer edge.

<div class="archive-stack-table">

| Trigger | Base damage | Effect |
| :--- | :--- | :--- |
| **Direct hit** | **60** | The impact and immediate explosion each deal **30** damage. No snare remains. |
| **No direct hit** | **30** | The meteor leaves a snare that lasts **20–30 seconds**. It starts charging **3 seconds** after landing, then releases its first series of pulses. |
| **Snare pulses** | <StatRate stat="health">Health drops by <strong>5</strong> per second</StatRate> | Targets in range grow drowsier every **0.8 seconds** and fall asleep for **3 seconds** once enough drowsiness builds up. Sleep immunity does not prevent the damage. The snare pauses for **3 seconds** before charging again. |
| **Snare explodes** | **30** | The pulses stop and the light draws inward **1 second** before the snare explodes on its own. Setting it off early deals the same damage. |

</div>

Each hit ignores physical armor, accounts for lunar resistance and planar defense, and deals **half damage in the Caves**.

#### Ways to set off a snare early {#caustic-snare-detonation}

- **Mining** The snare explodes after **3** hits with a pickaxe. Mining, natural expiry and other non-laser attacks never release a Gestalt.
- **Lasers** An [天基激光], a [月能激光], the Celestial Champion’s beam or the Scrappy Werepig’s laser cannon can detonate a snare on the ground. Each snare releases one Greater Gestalt where it stood.

**The snare determines which side the Greater Gestalt fights for.** Even your own laser can release a **Standard Greater Gestalt - Caustic** from a hostile snare or one dropped when your spoofed signal is exposed. If hostile Mangelune deployed the snare, the Gestalt initially prioritizes her target. You can also lure an enemy laser over a [支援型启迪陷阱-焦散] to release a **Support Greater Gestalt - Caustic** that prioritizes your current target.

Both variants have **200 Health** and last up to **30 seconds**. If a charge misses, the Gestalt looks for a target again. A hit deals **90 physical damage** and applies [月光灼烧], then the Gestalt dissipates.

Only the Celestial Champion’s and the Scrappy Werepig’s lasers release a normal Gestalt from a vanilla Enlightening Snare.

</div>
</div>

### [#常规型敌意虚影-耀斑]<DSTIcon icon="mem_gestalt_guard" class="heading-icon-tall" />Standard Inimical Gestalt - Flare {#敌意虚影·启迪}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" manual
  src="/videos/gestalt-trap-spawn-4variants.webm"
  caption="The 4 ways a Standard Inimical Gestalt - Flare emerges from a meteor"
  width="220px" :intrinsic-width="724" :intrinsic-height="724"
/>

<div class="archive-copy">

These hostile Gestalts emerge from some of the meteors that land during an [airstrike](#启迪陷阱阵列). They choose attacks based on distance. **Both melee swings and the three-way volley can inflict debuffs.**

- **Health and loot** Each Flare has **600 Health** and Planar Entity Resistance. It lives for up to **120 seconds** and drops `Pure Brilliance` on death. Nearby players' <StatRate stat="sanity">Sanity recovers by <strong>40</strong> per minute</StatRate>.
- **Targets** A Flare pauses for **0.4–1.0 seconds** after emerging but retaliates immediately if attacked. If Mangelune's target is within **40 units** of the Flare, it prioritizes that target and rarely switches after a stray hit. It also attacks Lunar allies on your side, including [友善的芒伊月] and [增援型敌意虚影-耀斑].
- **Calling for help** When hit, a Flare calls up to **10** other Gestalts within **15 units** to attack its assailant. In spring, the range increases to about **20 units**. Gestalts that already have a target and Reinforcement Flares summoned by players ignore the call.
- **Wild Gestalts** Wild `Greater Gestalts` and `Inimical Gestalts` may join the attack. They ignore the call if you are Lunar-aligned or protected by an `Enlightened Crown`, `Brightshade Helm`, `Brightshade Armor`, `Lune Tree Blossom Tea`, or [your Guidance Beacon](/en/mechanics/yue-pet#常态反哺与天体珠宝皇冠联动). Standard Flares can still attack you.

<div class="archive-stack-table flare-attacks">

| Attack | Range | Cooldown | Damage and effects |
| :--- | :--- | :--- | :--- |
| **Melee swing** | **4 units** | **3 s** | **100 physical + 10 planar**. Each hit applies either [月光灼烧] or [位面实体降格], with a **50%** chance of each. Players hit also regain **10 Sanity** and grow drowsy. |
| **Summon a Gestalt** | **12 units** | **3.75 s** | A small Gestalt appears near the target and charges at it, dealing **40 physical + 15 planar** damage. |
| **Three-way volley** | **20 units** | **4.5 s** | The Flare fires shards in three directions at once. Each shard deals **50 physical + 15 planar** damage and independently applies either [月光灼烧] or [位面实体降格] on hit, with a **50%** chance of each. |

</div>

</div>
</div>

## Optional Enhancement Settings (Off by Default) {#moon-settings}

<div class="section-lead">

The 4 enhancement switches below are **not permanent mechanics**—they never trigger on default server settings and can be skipped on a first-time clear. See [Server Settings](/en/mechanics/settings#芒伊月) for video demos and exact config keys.

</div>

<details class="archive-disclosure">
<summary><span id="moon-order-66" class="dst-anchor"></span>Orbit Drop: Extra Laser Reinforcements<span class="disclosure-description">Rolls for meteor airstrikes and Flare gestalts on laser calls · Default 0%, enabled on Co-op preset (25%)</span></summary>
<div class="archive-disclosure-body">

Default trigger chance is **0%** (**25%** on the Co-op preset), applying only to the hostile boss and leaving player follower skills unchanged:

- **Single airstrike composition**: on each periodic boss laser call, rolls to drop **10** [启迪袭击阵列] **1 second** later within **14 units** (centered on the target in P1, or on Mangelune herself in P2; in Caves, each projectile has a **50%** chance to be blocked by rock), spawning **1** guaranteed [常规型敌意虚影-耀斑] plus independent **80% / 20% / 1%** rolls that each add **1** more (**1–4** per call normally).
- **Player scaling with [Total War](#moon-total-war)**: counts up to **4** living players under the locking rule (a living player primary target counts at any distance, with others added within **30 units**) — **1–2 players** keep **10** arrays and **1** guaranteed Flare; **3 players** raise this to **12** arrays and **2** guaranteed Flares; **4 players** raise this to **14** arrays and **3** guaranteed Flares (extra roll odds unchanged, up to **6** total per call).

</div>
</details>

<details class="archive-disclosure">
<summary><span id="moon-total-war" class="dst-anchor"></span>Total War: Multi-Target Scaling &amp; Counter Cleave<span class="disclosure-description">Scales suppression field, lasers, counters, vines, armor, and Restorative Gestalts for up to 4 targets within 30 units · Default off, enabled on Co-op preset</span></summary>
<div class="archive-disclosure-body">

**Off** by default (enabled on the Co-op preset), applying to the hostile boss only. Unifies multi-target skills around multi-locking: **slot 1 always reserves her current primary target (living players at any distance, or valid non-player creatures), then adds other living players within 30 units of the boss up to 4 targets total**:

- **[虚影侵蚀区]**: primary target receives all **3**; added secondary targets always receive zone **2**, roll **50%** for zone **1**, and skip zone **3** (P1 mid/long-range counters stay single-target).
- **[月能激光] & [天基激光]**: Lunar Laser and Orbital Laser **7**-column sweeps lock onto up to **4** targets; Tracking Spiral triggers only against a living player primary target, adding **1** extra **8-unit** tracking spiral to up to **3** other living players within **30 units** alongside the primary's **14-unit** spiral (up to **4** players).
- **Transition suppression field**: fires **1** gestalt every **0.27 seconds** at **every** eligible living player inside **20 units** (plus **1** extra shot if a non-player primary target is inside).
- **Melee counterattack & Brightshade Vines**: P1 and P2 active [近战反击] expand into a **180°**, **3-unit** frontal arc ([三连击] already cleaves a **180°** arc by default); transition and near-death Brightshade Vines lock onto up to **4** targets within **30 units**, erupting **0.4 seconds** apart.
- **[W.A.R.B.I.S.盔甲-过载]**: expands discharge wave and counter shock ring radii to **5.5 units**; upgrades the **28-unit** straight arc into a star volley of up to **4** seats, staggering secondary beams by **`0.07` seconds** and deduplicating arcs separated by **`< 12°`**.
- **[月光龙鳞甲-碎晶]**: scales with up to **4** living players within **30 units** — reloads `1 + players` shards per tick; with **1 (or 0) / 2 / 3 / 4** players present, on-hit shatter chance is `100% / 50% / 25% / 12.5%`; attacks fire **1–2** shards at the primary target first before splitting remaining shards to other players (at most **1** each).
- **[修复型虚影]**: scales with living players within **30 units** (**1 / 2 / 3 / 4** players) — close repulsion requires **1 / 1 / 2 / 2** hits, ranged requires **2 / 3 / 3 / 4** hits, and concurrent caps gain **+0 / +1 / +1 / +2**.

</div>
</details>

<details class="archive-disclosure">
<summary><span id="moon-scorched-earth" class="dst-anchor"></span>Scorched Earth: Scorched Laser Trails<span class="disclosure-description">Orbital Lasers leave 45-second Lunar Energy Tiles along paths and impact points · Default off, enabled on Hard preset</span></summary>
<div class="archive-disclosure-body">

**Off** by default (enabled on the Hard preset), applying only to the hostile boss's [天基激光] ([友善的芒伊月]'s "Broadcast Coordinates" and "Zenith - Enlightened" leave no tiles; telegraph trimming is controlled separately by [Undeclared War](#moon-undeclared-war) below):

- **Lunar Energy Tiles & damage**: sweep paths (on a **3.5-unit** grid) and actual spiral strike points leave **Lunar Energy Tiles** lasting **45 seconds** with a **2.0-unit** radius (see [月夷焦土]), dealing **25** [月能灼烧伤害]/s to targets stepping onto them (halved in Caves), scorching both rider and mount when mounted, and continuously applying [极限催眠] slow.
- **Immunity exception hazard**: epic creatures and lunar gestalts are immune, **but wearing an `Enlightened Crown` filled with Celestial Jewels does not block these tiles**.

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
