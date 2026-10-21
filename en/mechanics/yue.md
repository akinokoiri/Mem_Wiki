---
pageClass: ink-archive archive-enemies
title: Mangelune
description: "Mangelune, the Lunar Parasitism boss: Gestalt Fields, the phase transition and melee, the laser finish, equipment empowerment, and optional combat settings."
outline: [2, 3]
prev:
  text: Enemies and Followers
  link: /en/mechanics/enemies
next:
  text: Mangmire
  link: /en/mechanics/shadowmem
---

<div class="archive-eyebrow">Creature Archive <span>Lunar boss</span></div>

# [#芒伊月]Mangelune {#芒伊月}

[#月亮位面寄生]When [月亮位面寄生] triggers, [芒芒的尸体] revives as the boss Mangelune. See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for the conditions.

<section class="yue-combat">


Mangelune has two combat phases: **P1 uses Gestalt Fields while continually retreating; at 30% health, P2 begins, switching to the Shadow faction and fighting in melee with Triple Strike and Leaping Cleave.** The transition also provokes an attack from lunar forces, affecting both players and Mangelune.

**Depleting its health alone does not kill it.** In P2, Mangelune retains at least 1 health and enters a near-death state. The eleven-column laser sweep near the end of that state must hit it to remove its survival safeguard and finish it off.

The following describes default settings. Multiplayer targeting, extra reinforcements, lingering laser zones, and healing parameters can be changed through [optional combat settings](#moon-settings).

<span id="def-月光灼烧" class="dst-anchor"></span><span id="def-位面实体降格" class="dst-anchor"></span><span id="def-月能灼烧伤害" class="dst-anchor"></span><span id="def-极限催眠" class="dst-anchor"></span>

Main additional effects: [月光灼烧] deals damage over time and slows targets; [位面实体降格] weakens resistance or increases damage taken. See [Statuses and Mechanics](/en/mechanics/statuses#战斗状态) for full effects and the rules for [月能灼烧伤害] and [极限催眠].

<PhaseRail label="Mangelune combat phases" :phases="[{ id: 'p1-阶段-轰炸信标', label: 'P1 · Gestalt Fields', note: 'Above 30% Health: Gestalt Fields, retreats while on cooldown', span: 70, tone: 'p1' }, { id: 'p2-阶段-背叛月光', label: 'P2 · Transition and Melee', note: 'From 30%: shadow-aligned, three-hit combo and leap', span: 29, tone: 'p2' }, { id: '不死暗影', label: 'Near Death and Finishing', note: 'Kept at 1 Health: only the lasers can finish it', span: 1, tone: 'end' }]" :links="[{ id: 'moon-attributes', label: 'Base Stats' }, { id: '特殊机制-战时补给', label: 'Equipment and Empowerment' }, { id: 'moon-settings', label: 'Combat Settings' }, { id: '死亡掉落', label: 'Death Drops' }]" />

<span id="moon-common-rules" class="dst-anchor"></span>

## Base Stats and Traits {#moon-attributes}

In the stats below, **A → B** indicates the change from **P1 → P2**.

<CreatureDossier
  title="Mangelune"
  image="/mem_yue.webp"
  :stats="[
    { label: 'Health', value: '1000 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: 'Depends on weapon'},
    { label: 'Physical Defense', value: 'Depends on armor' },
    { label: 'Planar Damage', value: 'Weapon stats + 10' },
    { label: 'Planar Defense', value: 'Armor stats + 10' },
    { label: 'Movement Speed', value: '6 → 11' },
    { label: 'Attack Range', value: '12 → 3 (Triple Strike) / 12 (Leaping Cleave)' },
    { label: 'Attack Interval', value: '4 → 10 (Triple Strike) / 0 (Leaping Cleave)' },
    { label: 'Sanity Aura', value: '+40/60 → -40/60', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar → Shadow', icon: '/icons/icon_moonaligned.webp' },
    { label: 'Faction Bonuses', value: '-10% damage taken from Lunar faction / +10% damage dealt to Shadow faction\n↓\n-10% damage taken from Shadow faction / +10% damage dealt to Lunar faction' },
  ]"
  :details="[
    { label: 'Target Priority', value: 'Players > Shadow faction → Players' },
    { label: 'Traits', value: 'Planar Entity resistance\nHeals 5% health every 5 seconds out of combat\nImmune to freezing/sleep/burning/teleportation/electric stun\nExplosion resistance\nGroup aggro' }
  ]"
/>

**Equipment rules**: Armor's physical damage reduction is halved; weapons and equipment have infinite durability. See [Equipment and Empowerment](#特殊机制-战时补给) for the equipment pool and extra abilities.

## P1: Gestalt Fields {#p1-阶段-轰炸信标}

<div class="phase-condition">

**Health > 30%.** Mangelune attacks with Gestalt Fields, retreats while its attack is on cooldown, then briefly rubs its hands after stopping. It also periodically summons a target-tracking Lunar Laser during combat.

</div>

<span id="def-虚影轰炸区" class="dst-anchor"></span>

### Regular Attack: Gestalt Field {#moon-p1-1}

Mangelune raises a hand toward the target, then creates three flashing markers about **0.8 seconds** apart, forming **3 [虚影侵蚀区]**[#虚影侵蚀区] in sequence. The first lands on the line between Mangelune and the target, about **60%** of the way from her. The other two aim at the target's position and velocity **at the moment they land**: each predicts where the target will be **0.5 s** / **0.8 s** later, then shifts **2.5 units** / **4.0 units** toward the side the target is moving; without sideways movement they shift to a fixed side. Each field has a **3.5-unit** radius.

<GestaltZoneDiagram />

After each flash, many small gestalts rush inward from the edge of a circular area. **These gestalts are visual effects; the entire circle is hazardous.** After a brief warning, each field deals damage for **3 seconds**. Targets inside repeatedly take **1 true damage** and have [月光灼烧] applied or refreshed, causing additional damage over time and grogginess-related slowing. The 1-damage hits share a roughly **1.5-second** interval per target, even where fields overlap.

### Special Attack: Lunar Laser {#moon-p1-3}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase1-bombardment-laser.webm"
  caption="Gestalt Fields and Lunar Laser strikes"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

[月能激光][#月能激光] is an extraterrestrial strike whose **independent timer starts when combat begins**. It is summoned every **20–40 seconds** and tracks its target for **10 seconds**. The laser deals **20 [月能灼烧伤害] per second** and applies [月光灼烧] and [极限催眠]. The latter causes ongoing slowing; further sleep effects from another source then put the target to sleep.

- **Other targets**: Deals double damage to [芒伊月] and [友善的芒伊月]; only heals targets such as `Gestalts`, the `Celestial Champion`, and [敌意虚影·启迪].
- **Players**: Also increases sanity in addition to the attack effects above.
- **In the Caves**: Damage is halved, and earthquakes occur.

</div>

### Cooldown Behavior and Counterattacks {#moon-p1-2}

While its attack is on cooldown, Mangelune keeps moving away from its target. After creating some distance, it stops for a **3-second hand-rubbing recovery animation**, healing **10 health per second** by default.

[#近战反击]Being hit while rubbing its hands has a **40%** chance to trigger [近战反击]. This counter has a wind-up, knocks the target back a considerable distance on hit, and **reduces its movement speed by 60% for 5 seconds**. Mangelune then pauses in a taunt animation.

<span id="moon-p1-4" class="dst-anchor"></span>

**Ranged counter**: When hit from beyond a certain distance, it additionally targets the attacker with Gestalt Fields, with a **3-second** cooldown.

## P2: Transition and Melee {#p2-阶段-背叛月光}

<div class="phase-condition">

**Triggers at 30% health or below.** The corpse's lingering Shadow Affinity corrupts Mangelune, switching it to the <DSTIcon icon="shadowaligned" />**Shadow faction**. It first sleeps through an attack by lunar forces, then switches to melee upon waking.

</div>

### Transition: Sleep and Lunar Assault {#moon-transition}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/myy_web.webm"
  caption="Mangelune and Mangem under attack by Greater Gestalts and an Enlightened Airstrike"
  width="320px" :intrinsic-width="427" :intrinsic-height="240" />

<div class="archive-copy">

As its faction changes, lunar forces launch an indiscriminate Greater Gestalt assault. Mangelune falls asleep, **rapidly regenerates health, and gains 99% damage reduction**. It resumes normal behavior after **30 seconds** of sleep or when attacks wake it.

[#启迪陷阱空袭]After a short delay, [启迪陷阱空袭] drops **10 [启迪陷阱阵列]** and spawns [敌意虚影·启迪]. These Gestalts **prioritize players, then Shadow-aligned creatures**.

**1 Gestalt** is guaranteed; three further rolls have **80%, 20%, and 1%** chances respectively to add one more each. See [Mangelune's Associated Creatures and Objects](#芒伊月衍生) for array and Gestalt details.

</div>
</div>

### Regular Attacks: Triple Strike and Leaping Cleave {#利用月光的野兽}

Outside its weakened state, Mangelune has **super armor**, preventing hit stun, and uses these two melee attacks:

- [#三连击]**[三连击] (base chance 70%)**: Each strike lunges slightly forward and causes a small knockback on hit. The final strike has a **30%** chance to apply [月光灼烧]; the full combo is followed by **10 seconds of weakness**.
- [#跳劈]**[跳劈] (base chance 30%)**: Invincible from takeoff through the slide. During the **0.43-second** wind-up it dashes toward the target at **10 units/s**; at takeoff it locks onto **where the target is at that moment** and does not track during the flight, and the jump covers the takeoff distance, at least **6 units** and at most **24 units**. The flight lasts only **0.4 seconds**, so starting to run after takeoff at normal speed usually does not get you out of the damage range. Landing deals area damage within **3.5 units** and also applies [月光灼烧] within the central **2 units**.<span class="heimu" title="Tip">Stay within 2.5 units at takeoff and it jumps over your head, landing outside the damage range (worked out from the code)</span><span class="heimu" title="Behind the scenes">The implementation draws on the **Wathom** character from Uncompromising Mode</span>

**Attack selection**: Each pick has a **30%** chance to be Leaping Cleave; after **3** picks in a row that are not, the next is always Leaping Cleave. The first attack after switching targets is always Leaping Cleave (Head-on Strike).

<MoonP2MeleeDiagram />

### Special Attack: Orbital Laser {#moon-p2-1}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/tjjg_web.webm"
  caption="Orbital Laser and Mangelune's Triple Strike"
  width="320px" :intrinsic-width="569" :intrinsic-height="320" />

<div class="archive-copy">

[天基激光][#天基激光] is an extraterrestrial strike that **runs independently of regular attacks**, firing every **20–40 seconds** in one of the two patterns below. Both deal **100 [月能灼烧伤害]** on hit and apply [位面实体降格].

- **Sweep (66%)**: Warning arrows appear, then rows of lasers sweep across the area. A seven-column sweep and a two-pass five-column sweep each have a **50%** chance.
- **Spiral (34%)**: **8 beams spiral inward** around Mangelune, pausing to strike three times. This also deals **10 armor-piercing damage** to Mangelune and forces **10 seconds** of weakness.

The spiral also gains additional targets in multiplayer: it counts **up to 5 living players within 30 units** of Mangelune. If the count N is greater than 1, it randomly selects **N − 1 players**, each receiving an extra spiral with an **8-unit** radius. This does not require "Total War" to be enabled.

**Target-specific effects**: Lasers deal only **10%** damage to Mangelune and [友善的芒伊月], only heal targets such as `Gestalts` and the `Celestial Champion`, and also increase players' sanity. In the Caves, damage is halved and earthquakes occur.

</div>
</div>

<span id="moon-p2-3" class="dst-anchor"></span>

**Status Effects and Spread**

[位面实体降格] removes the target's Planar Entity damage reduction; targets without that resistance instead take **20%** more damage. While affected, Mangelune also loses some equipment's damage-reflection or charging abilities and receives half as much healing. See the [status description](/en/mechanics/statuses#def-位面实体降格).

**Planar Entity Ripple**: When affected, Mangelune removes the status from itself by hitting another target, spreading Planar Entity Downgrade over a large area centered on that target.

### Cooldown Behavior and Counterattacks {#虚弱状态-·-10-秒}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase2-counterattacks.webm"
  caption="Phase two melee and ranged counterattacks"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

**Behavior while weakened**: After Triple Strike or a forced weakening from the spiral laser, Mangelune is **weakened for 10 seconds**. It loses super armor, stops regular attacks, and moves **40%** slower. It first tries to retreat, then pants in place, healing **10 health every 0.5 seconds**.

**Two counters remain available while weakened:**

- **Hit while panting**: Has an **80%** chance to use [近战反击]. Compared with P1, its wind-up is shorter and there is no taunt pause afterward.
- <span id="moon-p2-2" class="dst-anchor"></span>**Hit by a ranged attack**: Ignores the weakened state and immediately uses [跳劈] on the attacker, with a **3-second** cooldown. This ranged counter also works outside the weakened state.

</div>

## Near Death and Victory: Remove the Survival Safeguard with Lasers {#不死暗影}

<div class="phase-condition">

**At 1 Health it still cannot die.** The eleven-column laser sweep near the end of the near-death state must hit it to remove the safeguard and finish the fight.

</div>

In P2, Mangelune has a **survival safeguard** that keeps its health at a minimum of **1**. When health reaches this floor, the fight proceeds as follows:

1. **Near-death state lasts 50 seconds**: [编织梦魇] continually spawn, attempting to approach and heal Mangelune.
2. **Finishing lasers descend near the end**: [天基激光] targets Mangelune's position and summons an **eleven-column laser sweep**. A successful hit forcibly removes the survival safeguard and deals **99999 planar damage + 1 physical damage** to it and to nightmare creatures summoned by Woven Nightmares.
3. **If it survives**: When the near-death state ends, Mangelune immediately gains <DST icon="health">+30%</DST>.

The crucial question during near death is therefore **whether the eleven-column laser sweep hits Mangelune**. Simply continuing to reduce its health cannot bypass the survival safeguard and finish the fight.

## Equipment and Empowerment {#特殊机制-战时补给}

<div class="section-lead">

**Wartime Supplies**: Mangelune summons [启迪陷阱空投仓] and receives equipment on spawning. At each new day, if out of combat, it summons another pod and replaces its equipment.

</div>

- **Surface**: Uses a `Brightshade Sword`; armor is randomly chosen from `Bramble Husk`, `Brightshade Armor`, `Brambleshade Armor`, and `W.A.R.B.I.S. Armor`. With **Uncompromising Mode** enabled, it may also receive `Glassmail`.
- **Caves**: Uses a `Glass Cutter` instead, and draws armor from the **full vanilla + Uncompromising Mode armor pool**.

### Enlightened Upgrades[#启迪强化] {#启迪强化}

When wearing the following equipment, it is replaced with the version listed under [启迪强化]:

<ComparisonTable label-id="启迪强化" class="">

| Equipment | Enlightened Effect |
|------|----------|
| `W.A.R.B.I.S. Armor` | Retains its original movement-speed bonus. Continually gains stacks after entering combat; the next attack at full stacks consumes them all to summon three waves of [虚影侵蚀区] on the target. |
| `Glassmail` | Loses its original effect. Instead, regenerates 1 lunar glass shard every 3 seconds (loses 1 when hit; maximum 8). In P1, fires 1–2 after each attack; in P2, regenerates 1 every 1.5 seconds and fires 1–2 with a delay after each attack. Each shard deals 30 planar damage. |

</ComparisonTable>

<span class="heimu" title="Behind the scenes">**Corpse Repair?**: Accepts Salt Crystals or Brightshade Husks from players to restore 20% of maximum health.</span>

## Optional Combat Settings {#moon-settings}

<div class="section-lead">

"Orbital Deployment", "Total War", and "Moonscorched Earth" are off by default. Difficulty presets or changes to world settings may alter reinforcements, targeting, and laser zones; the world's settings take precedence.

</div>

See the [Mod Settings page](/en/mechanics/settings#芒伊月) for demonstration videos.

### Orbital Deployment: Reinforcements with Extraterrestrial Strikes {#moon-order-66}

The default trigger chance is **0%**. Increasing it gives each periodic extraterrestrial strike the configured chance to add an [启迪陷阱空袭], bringing [敌意虚影·启迪]. P1 Lunar Lasers and both P2 sweep and spiral attacks can trigger it; **the finishing laser at the end of near death cannot**.

The airstrike begins **1 second later**, choosing landing points within a **14-unit** radius around the current target in P1 or around Mangelune in P2.

**Reinforcement count**: Without "Total War", it counts 1 player. With both settings enabled, it counts **up to 5 living players within 25 units** of Mangelune, still counting 1 if no players are present.

<ComparisonTable label-id="moon-order-66" class="moon-count-table">

| Players Counted | Arrays | Base Gestalt Count |
| :--- | :--- | :--- |
| 1–2 players | 10 | 1 |
| 3 players | 12 | 2 |
| 4 players | 14 | 3 |
| 5 players | 16 | 4 |

</ComparisonTable>

On top of the base count, independent rolls of **80%, 20%, and 1%** can each add another Gestalt, resulting in **1–7 Gestalts** per wave.

In the Caves, each landing point has a **50%** chance to be blocked by rock, preventing the corresponding Gestalt from appearing. Landing points must also meet terrain requirements. This setting does not affect player-summoned lasers.

### Total War: Expanded Multiplayer Targeting and Melee Coverage {#moon-total-war}

**Off** by default. When enabled, the following attacks cover more targets:

<div class="archive-rules">

- **Field and laser targeting** Gestalt Fields search for players within **14 units**, P1 Lunar Lasers within **20 units**, and P2 Orbital Laser sweeps within **25 units**. Each locks onto at most **5 players**.
- **Field waves** The first selected target receives all three waves. Other targets always receive the second wave, have a **50%** chance of receiving the first, and never receive the third.
- **Melee Counterattack and Triple Strike** Become area attacks covering **180° in front with a 3-unit radius**, instead of single-target attacks. Target size also contributes to hit detection.
- **Glassmail - Enlightened** In addition to the main target, attempts to distribute shards to **up to 5 players within 20 units**; available shards still limit shots if ammunition is insufficient. The regeneration interval is unchanged, but each refill becomes **1 + players in range**, still capped at **8 shards**. The chance to lose a shard when hit decreases with player count: **100%** for 1 player, halved for each additional 1 player, reaching **6.25%** at 5 players.

</div>

Multiplayer targeting only counts living players; P2's existing additional spiral targeting is independent of this toggle. The setting does not strengthen player-summoned lasers or Glassmail worn by Friendly Mangelune.

### Moonscorched Earth: Lingering Laser Burn Zones {#moon-scorched-earth}

**Off** by default. When enabled, Orbital Lasers leave burning zones along their paths and lose their directional warning arrows. **The original path remains dangerous after the laser passes.** Straight sweeps, spiral patterns, and the finishing near-death sweep are all affected.

Targets in these zones continually take [月能灼烧伤害] and receive [极限催眠]. A sweep's damaging zone lasts up to **45 seconds**, while the ground effect can remain for **60 seconds**. The residual texture alone therefore cannot tell you whether damage has ended.

Burning zones exclude epic creatures and Gestalt-type targets. P1's tracking Lunar Laser does not create these tiles; player-summoned Orbital Lasers do not either, but this global setting still disables their warning arrows.

### Health and Healing {#moon-health-settings}

<ComparisonTable label-id="moon-health-settings">

| Setting | Default | Combat Effect |
| :--- | :--- | :--- |
| **Mangelune: Max Health** | 1000 | Changes maximum health; phase transitions still use health percentage. |
| **Mangelune: Healing** | 1× | Changes healing out of combat, during hand-rubbing, panting, transition sleep, at the end of near death, and from feeding. Transition sleep duration is also divided by this multiplier. |

</ComparisonTable>

For example, at **2×** healing, P2 panting restores a base **20 health every 0.5 seconds**, and transition sleep drops from **30 seconds to 15 seconds**. Healing penalties from [位面实体降格] and similar effects still apply.

## Death Drops {#死亡掉落}

<ComparisonTable label-id="死亡掉落" class="drop-table">

| Drop | Quantity | Condition |
|--------|:----:|------|
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Pure Brilliance` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| Equipment crafting materials | Rolled separately for each material; see below | Equipment shatters on death |
| `Nightmare Fuel` | +1 | In the Caves |
| [被囚禁的虚影] | +1 | Outside the Caves |

</ComparisonTable>

**Equipment material drops**: Each material from `Brambleshade Armor` and `W.A.R.B.I.S. Armor` has an independent **50%** drop chance; other equipment uses **80%**. Brambleshade Armor does not directly drop the Bramble Husk used in its recipe; that is further broken down into Bramble Husk's crafting materials.

## [#被囚禁的虚影]<DSTIcon icon="qjdxy" />Imprisoned Gestalt {#被囚禁的虚影}
An item that cannot be stacked.

- Give it to [芒芒的尸体] to revive [友善的芒伊月]. A grave must provide a follower slot; see [Obtaining Followers](/mechanics/followers#follower-lifecycle).
- Give it to [电锯惊魂] to upgrade it.
- Give it to **any plant** to have a `Deadly Brightshade` <DSTIcon icon="key" />**parasitize** it.

</section>

## Mangelune's Associated Creatures and Objects {#芒伊月衍生}

### [#启迪陷阱阵列]<DSTIcon icon="trap" />Enlightened Strike Array {#启迪陷阱阵列}

[启迪陷阱阵列] is the falling state of an `Enlightening Snare`, dealing 30 **armor-piercing damage** to targets at the landing point.
- Can form an [启迪陷阱空袭] (randomly spawning [敌意虚影·启迪] or `Enlightening Snares`) or an [启迪陷阱空投] (spawning only [启迪陷阱空投仓])
- Spawning in the Caves causes an **earthquake**, and an [启迪陷阱空袭] has a 50% chance to disappear because it cannot break through the surface
  - Any [敌意虚影·启迪] inside also disappear immediately.


### [#敌意虚影·启迪]<DSTIcon icon="mem_gestalt_guard" />Enlightened Inimical Gestalt {#敌意虚影·启迪}
<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy"
  src="/box_dyxy.webp"
  caption="Enlightened Inimical Gestalt (left) and Inimical Gestalt (right)"
  width="320px"
/>

<div class="archive-copy">

An upgraded `Inimical Gestalt`.

- Identical stats and attack mechanics, but a more solid appearance
- Randomly applies [月光灼烧] or [位面实体降格] on hit
- Does not self-destruct upon losing aggro
- Actively targets all <DSTIcon icon="moonaligned" />**non-Lunar** creatures, prioritizing the <DSTIcon icon="shadowaligned" />**Shadow faction**
- Those spawned by [芒伊月] prioritize **players**

</div>
</div>



::: info Woven Nightmare
Strictly speaking, [编织梦魇] are not derived from [芒伊月]; they are covered below in the [荒尹沐] section.
:::
