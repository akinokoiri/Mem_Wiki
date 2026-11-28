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

# [#芒伊月]Mangelune {#芒伊月}

[#月亮位面寄生]When [月亮位面寄生] triggers, an Incursive Gestalt enters [芒芒的尸体] and revives it as the boss **Mangelune**. See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for trigger odds and cooldown blocks.

<section class="yue-combat">

Mangelune belongs to the **Lunar faction** across both phases. In P1, she zones movement with [虚影侵蚀区] and calls [月能激光]; dropping to 1 HP envelops her in the "Moonlight" veil to enter the transition and spawn [修复型虚影]. After awakening, she enters P2 with melee attacks and rage.

**Reaching 1 HP does not kill her immediately in either phase.** Hitting 1 HP in P1 triggers the transition; hitting 1 HP again in P2 enters her **near-death phase** (lasting 54 seconds) — intercept incoming [修复型虚影] and dodge Tunneling Vines, and **if her HP is below 30% when the 54-second timer ends**, "Moonlight" executes and shatters her; at 30% or above, she returns to P2.

Numbers below assume default settings. Wartime Reinforcements, Total War, Lunar Scorched Earth, and Health/Recovery/Laser multipliers are configurable under [Optional Combat Settings](#moon-settings).

<span id="def-月光灼烧" class="dst-anchor"></span><span id="def-位面实体降格" class="dst-anchor"></span><span id="def-月能灼烧伤害" class="dst-anchor"></span><span id="def-极限催眠" class="dst-anchor"></span>

Primary debuffs: [月光灼烧] deals damage over time and slows, while [位面实体降格] strips planar resistance or increases incoming damage; see [Status Effects](/en/mechanics/statuses#战斗状态) for full definitions and immunity rules while wearing an Enlightened Crown filled with Celestial Jewels.

<PhaseRail label="Mangelune fight phases" :phases="[{ id: 'p1-阶段-轰炸信标', label: 'P1 · Gestalt Zones & Laser', note: 'Drop to 1 HP to enter transition: Gestalt Erosion Zones, Lunar Lasers & mid/long-range counters', span: 48, tone: 'p1' }, { id: 'p2-阶段-背叛月光', label: 'P2 · Transition & Melee', note: '1 HP in P1 triggers transition; awakens into Triple Strike, Leaping Cleave & rage', span: 48, tone: 'p2' }, { id: '不死暗影', label: 'Near-Death Phase', note: '1 HP in P2 enters near-death phase: finish below 30% HP at 54s for Moonlight execution', span: 4, tone: 'end' }]" :links="[{ id: 'moon-attributes', label: 'Base Stats' }, { id: '特殊机制-战时补给', label: 'Gear & Upgrades' }, { id: 'moon-settings', label: 'Combat Settings' }, { id: '死亡掉落', label: 'Drops' }]" />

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
    { label: 'Planar Defense', value: 'No rift 0 → Lunar Rift open +10 (plus armor)' },
    { label: 'Move Speed', value: 'Walk 4.0 · P1 Run 6.0 → P2 Chase 11.0 (weakened 0.6× = 6.6)' },
    { label: 'Attack Range', value: '12 → 3 (Triple Strike) / 10–12 (Leaping Cleave)' },
    { label: 'Attack Period', value: '4.0 s' },
    { label: 'Sanity Aura', value: '+40 / min (permanent positive sanity aura in P1 & P2)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar (both phases)', icon: '/icons/icon_moonaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Lunar Rift open: 0.9× damage from Lunar faction / 1.1× vs Shadow faction' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Players > Shadow faction' },
    { label: 'Traits', value: 'Gains Planar Entity Resistance & +10 planar defense while Lunar Rift is open\nSmall humanoid hitbox\nNot attacked or possessed by gestalts, epic creature, explosion resistance\nHeals 5% HP every 5s out of combat; immune to freeze/sleep/burn/teleport/electric stun' }
  ]"
/>

### Lunar Rift Effects & Awakening Light Pillar {#动态月球裂隙亲和与苏醒「天光」压制}

<div class="archive-rules">

- **Lunar Rift bonuses** When no Lunar Rift is open, Mangelune carries **no Planar Entity Resistance** and **0** base planar defense; as soon as a Lunar Rift opens, these bonuses take effect immediately: she gains Planar Entity Resistance, **+10 planar defense**, **0.9×** damage taken from Lunar faction, and **1.1×** damage against Shadow faction, switches active [位面实体降格] penalties to stripping Planar Entity Resistance instead of adding physical vulnerability (without resetting duration), and unlocks [月光灼烧] inside the inner 2-unit ring of P2 Leaping Cleave.
- **Awakening light pillar** When rising from a corpse, a pillar of light drops down — the **< 5.5-unit** inner ring knocks creatures flying and extinguishes all non-campfire flames and smoldering; the **5.5–11-unit** middle ring slides targets back until she picks up her initial gear.

</div>

## P1: Gestalt Erosion Zones & Lunar Laser {#p1-阶段-轰炸信标}

<div class="phase-condition">

**P1 Health > 1 (reaching 1 HP triggers transition).** Mangelune restricts movement with three [虚影侵蚀区] and periodic [月能激光], backing off to pause and regroup on cooldown (does not heal).

</div>

<span id="def-虚影轰炸区" class="dst-anchor"></span>

### Standard Attack: Gestalt Erosion Zones {#moon-p1-1}

On each attack, Mangelune raises her hand toward the target and creates three flashing markers spaced roughly **0.8 seconds** apart, forming 3 [虚影侵蚀区][#虚影侵蚀区]. The first lands ~60% along the line from Mangelune to the target; the next two read the target's position and velocity at cast time, leading by **0.5 s / 0.8 s** and offsetting **2.5 / 4.0 units** toward sideways movement (or a fixed side when stationary).

<GestaltZoneDiagram />

Each field has a **3.5-unit** radius, lasting **3.0 seconds** after a roughly **1.2-second** warning. Small gestalts rushing inward are purely visual — the entire circle is hazardous. Targets inside continually receive or refresh [月光灼烧] and suffer 1 point of action-interrupting true damage every **1.5 seconds** (overlapping zones share the 1.5-second cadence).

### Special Attack: Lunar Laser {#moon-p1-3}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase1-bombardment-laser.webm"
  caption="Gestalt Fields and Lunar Laser strike"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

[月能激光][#月能激光] runs on an **independent combat timer**, called every 20–40 seconds to track the target for 10 seconds with a **3.0-unit** beam radius ticking every **0.1 seconds**:

- **Damage**: both Mangelune and Friendly Mangelune (Guiding Beacon) deal **50 Lunar Burn damage/s** base; the following targets take half damage at **0.5× (25/s)**: players, [荒尹沐] P1/P2, [友善的荒尹沐] and body [excluding Erimgnam], [芒伊月], [友善的芒伊月], and Mangem's body and head during Head Out; halved again in the Caves (**×0.5**) with earthquakes.
- **Additional effects**: refreshes [月光灼烧] and [极限催眠] every second; treats the area within **25 units** of the beam as a Lunacy zone (placing players into Lunacy), and grants struck players **+10 Sanity/s** (raising Enlightenment while in Lunacy).
- **Heals Brightshades & Celestial Champion**: hitting Brightshades, Celestial Champion, and other lunar-gestalt creatures heals **150 HP/s** instead of dealing damage.

</div>

### Counterattacks on Attack Cooldown {#moon-p1-2}

Between attacks, Mangelune backs off and pauses to regroup (**unlike the old version, no longer heals during this pause**), and hits at any distance trigger retaliation:

<span id="moon-p1-4" class="dst-anchor"></span>

<div class="archive-rules">

- **[#近战反击]Melee counterattack (`< 4` units)** taking melee hits within 4 units while regrouping has a **40%** chance to launch a sweeping counter after a **0.55-second** telegraph (**3.0-second** CD), heavily knocking back targets with a **5-second 60% slow** before pausing to taunt.
- **Mid/long-range counter (`≥ 4` units)** taking hits from **≥ 4 units** drops a retaliatory Gestalt Erosion Zone on an independent **5.0-second** cooldown.

</div>

## P2: Transition & Melee {#p2-阶段-背叛月光}

<div class="phase-condition">

**Triggered when P1 drops to 1 HP.** Mangelune remains Lunar-faction, entering a transition under the "Moonlight" veil that summons [修复型虚影], then awakens into high-speed melee, rage, and [天基激光] strikes.

</div>

### Transition: "Moonlight" Veil & Restorative Gestalt Interception {#moon-transition}

At **1 HP** in P1, Mangelune is enveloped by the "Moonlight" veil and deploys a **15-unit** **suppression zone** (of the same kind as Friendly Mangelune's "Fixed Star"):

- **Suppression zone & meteors**: the suppression zone launches gestalts every **0.5 seconds** for **60** damage against intruders (treating roughly **16.5 units** around her as a Lunacy zone, placing players into Lunacy) and drops 10 meteors over the opening **2 seconds**, dismantling P1 special armor (50% material drop) or regular gear (80% material drop).
- **Summoning [修复型虚影]**: spawns [修复型虚影] from the perimeter every **2 seconds** during transition (up to **4** concurrent) to heal her upon arrival; see [修复型虚影] below for movement, healing, and repulsion rules.
- **Transition end**: stops spawning after at most **30 seconds** (or immediately once healed to `≥ 40%`), with a **60-second** hard end; awakens between **40% and 70%** HP.

### Standard Attacks: Triple Strike, Leaping Cleave & Rage {#利用月光的野兽}

P2 no longer pauses to regroup, keeps **super armor** outside weakness, and **her 1st attack after waking from transition is always [跳劈]** (10–12 units):

- **[#三连击][三连击] (70% base chance)**: three lunging melee swings, with a 30% chance of [月光灼烧] on the third hit; ends in **10 seconds** of weakness (speed ×`0.6×` to `6.6`).
- **[#跳劈][跳劈] (30% base chance)**: invincible from takeoff through glide; landing deals **3.5-unit** AOE damage (applying [月光灼烧] in the inner **2 units** only while Lunar Rifts are open). At close range, she automatically shortens her pre-jump slide and landing distance to avoid overshooting the target. Guaranteed after 3 consecutive non-leap attacks.
- **Non-weakened ranged counter (`≥ 4` units)**: taking a ranged hit from **≥ 4 units** outside weakness has a **90%** chance to retaliate immediately with [跳劈] (shares a **3.0-second** CD with melee counter).

<MoonP2MeleeDiagram />

#### Mangelune Rage (Shared with Friendly Mangelune) {#yue-rage}

Mangelune P2 (outside transition/near-death) and [友善的芒伊月] melee mode share the **Rage mechanic** (**3 stacks** max, **1.0-second** internal stack CD, resets after **5.0 seconds** out of combat):

| Item | Rule |
| :--- | :--- |
| **Stack Sources** | ① Taking mid/long-range hits from **`≥ 4` units** while weakened always adds **1 stack**;<br>② Receiving [位面实体降格] during P2/melee has a **50% chance** to add **1 stack**. |
| **Live Effects** | Each stack gained while weakened cuts **2.0 seconds** off remaining weakness;<br>each stack increases damage she takes by `1 + 0.1 × stacks`, multiplied independently by `1 + 0.1 × stacks` when hit by Lunar-faction sources (at 3 stacks: takes **1.3×** damage from normal targets, **1.69×** damage from Lunar-faction sources). |
| **Spending Rage** | ① When a normal attack does not roll the 30% base Leaping Cleave, **25% chance** to spend 1 stack to switch to Leaping Cleave;<br>② When finishing Triple Strike, **25% chance** to spend 1 stack and **skip weakness entirely** (boss shows a roughly **0.5-second** fist-clench warning before a refreshed leap). |

### Special Attack: Orbital Laser {#moon-p2-1}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/tjjg_web.webm" 
  caption="Orbital Laser and Mangelune's melee pressure" 
  width="320px" :intrinsic-width="569" :intrinsic-height="320" />

<div class="archive-copy">

[天基激光][#天基激光] runs independently of melee cooldowns (every **20–40 s** vs. players, **40–60 s** vs. non-players), **ignores armor**, treats the area within **40 units** as a Lunacy zone (placing players into Lunacy), applies [位面实体降格], grants struck players **+50 Sanity** (raising Enlightenment while in Lunacy), and thaws frozen targets:

- **Damage**: both boss and player-called Orbital Lasers share **100** base damage (controlled by [Server Settings: Orbital Laser Base Damage](/en/mechanics/settings#芒伊月)); the following targets take half damage at **0.5× (default 50)**: players, both bosses, [友善的芒伊月], [友善的荒尹沐] and body [excluding Erimgnam], and Mangem's body and head during Head Out; teammates take **0.2×**, halved again in the Caves (**×0.5**) with earthquakes.
- **Boss P2 distribution (two variants)**: P2 periodic calls roll **66%** 7-row sweep (half of which follow up **4.8 seconds** later with an unwarned second sweep along the same track) and **34%** tracking spiral:
  1. **Tracking Spiral**: 3 outer/center pairs shrinking from `14 → 4` units, tracking up to **6 seconds**, converging over **1.8 seconds** into **8 finale beams that drop simultaneously, each resolving damage independently**; only with Total War enabled, adds extra 8-unit spirals on up to **4** nearby living players.
  2. **7-Row Sweep Array**: 7 columns arranged in a V shape spanning `±7.5` units wide, **2.3-unit** beam radius, **0.4-second** hit interval per target; deals `-15` hull damage and creates leaks on boats.
  - For the fixed spiral variant used by player follower Broadcast Coordinates (converges at a fixed center without the 8 finale beams), see [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#def-光辉意志).
- **Destruction & healing**: boss beams destroy structures and plants; player-called beams destroy nothing. Hitting Brightshades, Celestial Champion, and other lunar-gestalt creatures **heals +100 HP** instead of damaging them.

</div>
</div>

<span id="moon-p2-3" class="dst-anchor"></span>

**Planar Entity Ripple**: while affected by [位面实体降格], landing a melee attack cleanses her own Downgrade and spreads [位面实体降格] within **8 units** of the struck target.

### Counterattacks During Weakness {#虚弱状态-·-10-秒}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/yue-phase2-counterattacks.webm"
  caption="Phase Two melee counterattacks and ranged retaliation"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

After Triple Strike (when not skipped via rage), Mangelune enters **10 seconds** of weakness — losing super armor, slowing to `0.6×` (`6.6`), and catching her breath — while keeping two reactions:

- **Melee hit during weakness (`< 4` units)**: **80%** chance to launch [近战反击] with a shorter wind-up and no taunt lock.
- <span id="moon-p2-2" class="dst-anchor"></span>**Ranged hit (`≥ 4` units)**: adds 1 rage stack and cuts 2 seconds of weakness (1.0s stack CD) without triggering a Leaping Cleave counter (unlike the old version, leap counters now happen only outside weakness).

</div>

## Near-Death & Kill {#不死暗影}

<div class="phase-condition">

Dropping P2 to 1 HP enters a fixed 54-second near-death phase, still enveloped by "Moonlight". Unlike the transition, there is no 15-unit suppression zone and no 70% heal cap. Finish the countdown at **< 30%** HP to execute her; otherwise she revives back into P2.

</div>

1. **Two-stage [修复型虚影] waves**:
   - **First 27 seconds**: spawns [修复型虚影] on the 25–30-unit ring with a cap of **3** concurrent gestalts.
   - **Final 27 seconds**: raises the cap to **6** concurrent gestalts; see [修复型虚影] below for healing and repulsion rules.
2. **Tunneling Vines**: **4–8 seconds** after each Tunneling Vine retreats, checks for enemies within **5 units** of Mangelune and erupts a vanilla `Tunneling Vine` after a **0.5-second** warning (**70 physical + 15 planar** damage).
3. **When the 54 seconds end**:
   - **Health `< 30%`**: "Moonlight" executes Mangelune directly and drops full loot.
   - **Health `≥ 30%`**: Mangelune wakes back into P2 at her current Health.
4. **Leaving or saving/reloading**: walking away to put her to sleep or saving/reloading during the near-death phase resets Mangelune straight to **100% full-HP P2**.

## Equipment & Upgrades {#特殊机制-战时补给}

<div class="section-lead">

Mangelune calls a boss-exclusive [启迪陷阱空投仓] upon spawning and rerolls gear at the start of each day if out of combat. If a player **opens the pod before the boss reaches it**, the pod shatters outright and she misses that round's gear.

</div>

- **Surface**: wields `Brightshade Sword`; armor rolls from `Bramble Husk`, `Brightshade Armor`, `Brambleshade Armor`, and [W.A.R.B.I.S.盔甲·过载] (plus [月光龙鳞甲·碎晶] if Uncompromising Mode's Moonglass Mail exists in the world).
- **Caves**: wields `Glass Cutter`; armor rolls from a fixed pool (Log Suit, Grass Suit, Marble Suit, Thulecite Suit, Gilded Knight's Chest Plate, Scalemail, Bramble Husk, Brightshade Armor, Brambleshade Armor, [W.A.R.B.I.S.盔甲·过载], plus applicable Uncompromising Mode armors and [月光龙鳞甲·碎晶] when present).

### Boss-Exclusive Armor Upgrades [#启迪强化] {#boss-专属护甲强化}

<span id="def-W.A.R.B.I.S.盔甲·过载" class="dst-anchor"></span><span id="def-月光龙鳞甲·碎晶" class="dst-anchor"></span>

These two armors belong to the **Boss-exclusive pool** (unlike the old version where follower drops could roll Enlightened variants, neither players nor followers can wear them and they never drop from Guiding Beacon Godsend), dismantling at **50%** material odds on transition or death:

<ComparisonTable label-id="启迪强化" class="">

| Exclusive Armor | Combat Mechanics |
| :--- | :--- |
| **[W.A.R.B.I.S.盔甲·过载]** (formerly Enlightened) | Stage 1 speed fixed at `1.0×`; Stage 2+ grants speed boosts; at max stacks, the next attack unleashes Ghost Fire and resets stacks. |
| **[月光龙鳞甲·碎晶]** (formerly Enlightened) | Orbiting moonglass shards fire piercing lines at the locked target; Total War scales multi-player targeting and shard replenishment. |

</ComparisonTable>

<span class="heimu" title="Behind the scenes">**Corpse Repair?**: accepts Salt Crystals or Brightshade Husk from players to heal 20% max Health.</span>

## Optional Combat Settings {#moon-settings}

<div class="section-lead">

Wartime Reinforcements, Total War, and Lunar Scorched Earth are off by default; Orbital Laser damage, max Health, and recovery multipliers can be tuned in Server Settings.

</div>

See [Server Settings](/en/mechanics/settings#芒伊月) for video demos and exact config keys.

### Wartime Reinforcements: Extra Laser Reinforcements {#moon-order-66}

Default chance is **0%**. When raised, each periodic laser call rolls to drop [启迪袭击阵列] within 14 units 1 second later and spawn [常规型敌意虚影·耀斑]. Counts 1 player when Total War is off, or up to 5 living players within 25 units when on (1–2 players: 10 arrays and 1 base gestalt; 3–5 players scale to 12/14/16 arrays and 2/3/4 base gestalts, plus independent 80%, 20%, and 1% chances to add extra Standard Inimical Gestalt: Flares). Cave drops have a **50%** chance to be blocked by rock. Does not affect player follower skills.

### Total War: Multi-Player Targeting & Melee AOE {#moon-total-war}

**Off** by default. When enabled: [虚影侵蚀区] (14u), [月能激光] (20u), and [天基激光] sweeps (25u) each target up to 5 living players; [近战反击] and [三连击] expand into 180°, 3-unit frontal arcs; [月光龙鳞甲·碎晶] distributes shards across up to 5 players within 20 units. Does not buff player-called lasers or follower armor.

### Lunar Scorched Earth: Scorched Laser Trails {#moon-scorched-earth}

**Off** by default. When enabled, boss Orbital Lasers lay **Lunar Energy Tiles** (see [月夷焦土] for the debuff) on a **3.5-unit** grid along sweeps and hide sweep warning arrows. Each tile covers a **2.0-unit** radius, lasts **45 seconds** as a batch, and deals **25 Lunar Burn damage/s** continuously (halved in Caves), scorching both rider and mount with drowsiness slow while sparing epic creatures and gestalts. Friendly Mangelune's Broadcast Coordinates and Enlightened Zenith sweeps never leave Lunar Energy Tiles.

### Health, Recovery & Laser Damage {#moon-health-settings}

<ComparisonTable label-id="moon-health-settings">

| Setting | Default | Combat Impact |
| :--- | :--- | :--- |
| Mangelune: Max Health | 1000 | Adjusts max HP; P1 and P2 still transition at 1 HP, and the near-death phase (54s) execution threshold scales at 30% max HP. |
| Mangelune: Recovery | 1× | Scales out-of-combat regen, panting, and healing per [修复型虚影] (`6% × mult`). |
| Orbital Laser Base Damage | 100 | Uniformly scales boss and player-called [天基激光] base damage (half-damage targets scale at `0.5×`). |

</ComparisonTable>

## Drops {#死亡掉落}

<ComparisonTable label-id="死亡掉落" class="drop-table">

| Drop | Qty | Condition |
|--------|:----:|------|
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Pure Brilliance` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| Equipment materials | Rolled per item | 50% for special armor (Brightshade Armor, W.A.R.B.I.S. Armor: Overcharge, etc.), 80% for regular craftables |
| `Nightmare Fuel` | +1 | Caves |
| [被囚禁的虚影] | +1 | Surface (non-Caves) |

</ComparisonTable>

## [#被囚禁的虚影]<DSTIcon icon="qjdxy" />Imprisoned Gestalt {#被囚禁的虚影}

Non-stackable item obtained from: ① guaranteed 1 from defeating [芒伊月] on the surface; ② guaranteed 1 from hibernating [友善的芒伊月]; ③ right-click "Recall Gestalt" on a planted [共生亮茄] (with cooldown).

### Uses {#三大正式用途}

1. **Revive follower**: give to a grounded [芒芒的尸体] to revive [友善的芒伊月] (uses a follower slot; see [Follower Slots](/en/mechanics/followers#follower-lifecycle)).
2. **Dreadsaw upgrade**: give to [电锯惊魂] to permanently upgrade it to "Dreadsaw: Pioneer"; see [8 Dreadsaw Forms](/en/mechanics/equipment#电锯升级).
3. **Grow Symbiotic Brightshade**: hold and Parasitize an unburnt land plant to grow a friendly [共生亮茄]; see [Symbiotic Brightshade](/en/mechanics/symbionts#def-共生亮茄).

### Reclaim Cooldown {#收回充能冷却与硬锁}

An [被囚禁的虚影] reclaimed from [共生亮茄] enters a save-persistent recharge cooldown:

$$\text{Cooldown} = \bigl(2 - \text{Symbiotic Brightshade HP Ratio at Reclaim}\bigr) \times 480\text{ s}$$

Reclaiming at full HP cools for **480 seconds (1 day)**, up to **960 seconds (2 days)** near zero HP. While cooling, it cannot parasitize plants, revive [芒芒的尸体], or upgrade Dreadsaw, and [芒式·修补] cannot reset its cooldown.

</section>

## Mangelune Derivatives {#芒伊月衍生}

### [#修复型虚影]<DSTIcon icon="mem_yue_heal_gestalt" />Restorative Gestalt {#修复型虚影}

Healing gestalts that spawn on a **25–30-unit** ring around Mangelune during her **transition** (spawning every **2 seconds**, up to **4** concurrent) and **near-death phase** (cap **3** for the first **27 seconds**, then **6** for the final **27 seconds**):

- **Movement & healing**: reveals over **1.0 second** with ground path preview lines, then rushes straight at the boss at a fixed **12.0** speed (immune to external slows). Each gestalt that reaches her heals **`6% × recovery multiplier`** max HP (**60 HP** at default 1000 HP).
- **Interception & repulsion (measured by attacker-to-gestalt distance, not distance to the boss)**:
  - **Close range (attacker `≤ 3` units from gestalt)**: repelled in **1 hit** by default.
  - **Ranged interception (attacker `> 3` units from gestalt)**: requires **2 hits** to repel by default.
  - **Repelled rather than killed**: once hit enough times to repel, the gestalt fades out over **0.5 seconds**, retreats **6–10 units** outward (at least **16 units** from the boss), resets its hit counter, and charges again from a new angle; **if it enters within `≤ 1` unit of the boss during the fade-out, it still heals her**.
- **Total War multi-player scaling**: with [Total War](#moon-total-war) enabled, thresholds and caps scale with living players within **30 units** of the boss (1 / 2 / 3 / 4 players) — close range requires **1 / 1 / 2 / 2 hits**, ranged requires **2 / 3 / 3 / 4 hits**, and concurrent cap gains **+0 / +1 / +1 / +2**.

### [#启迪袭击阵列]<DSTIcon icon="trap" />Enlightened Strike Array {#启迪陷阱阵列}

<span id="def-启迪陷阱阵列" class="dst-anchor"></span>

<span id="def-启迪陷阱空袭" class="dst-anchor"></span>

[启迪袭击阵列] is the descending projectile for drop pods and meteors, dealing **30** damage within 3 units on impact.

- Can be used for airstrikes (spawning [常规型敌意虚影·耀斑] or `Enlightening Snare`) or supply pods.
- Causes **earthquakes** in the Caves, with a **50%** chance for airstrikes to be blocked by rock.

### [#常规型敌意虚影·耀斑]<DSTIcon icon="mem_gestalt_guard" />Standard Inimical Gestalt: Flare {#敌意虚影·启迪}

<span id="def-敌意虚影·启迪" class="dst-anchor"></span>

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_dyxy.webp" 
  caption="Standard Inimical Gestalt: Flare (formerly Enlightened Inimical Gestalt, left) vs. vanilla Inimical Gestalt (right)" 
  width="320px"
/>

<div class="archive-copy">

Formerly **Enlightened Inimical Gestalt**, now split into hostile **Standard** (this entry, summoned by Mangelune's Wartime Reinforcements) and allied [增援型敌意虚影·耀斑] (summoned by [引导信标]).

- **Base stats**: **600** HP (configurable), innate Planar Entity Resistance and `+40 / min` sanity aura; hostile spawns last **120 seconds** and drop `Pure Brilliance`.
- **Attacks**: melee **100 physical + 10 planar** (4u, 3s CD, 50%/50% [月光灼烧] or [位面实体降格]); mid-range small gestalt **40 physical + 15 planar** (12u, 3.75s CD); long-range triple shot **50 physical + 5 planar** (20u, 4.5s CD).
- **Calling allies within 15 units**: when attacked by a non-Mangelune, non-lunar target, calls up to **10** same-faction gestalts within **15 units** onto the attacker (including other Standard Flares and unowned vanilla gestalts, excluding allied Reinforcement Flares). Vanilla gestalts will not splash-aggro if the attacker wears `Enlightened Crown` or stands within **14 units** of a [友善的芒伊月] wearing an Enlightened Crown filled with 5 Celestial Jewels.

</div>
</div>
