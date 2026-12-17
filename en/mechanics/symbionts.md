---
pageClass: ink-archive archive-enemies
title: Symbiotic Brightshade & Understudy's Masque
description: "Two categories of allies that use no grave follower slots: Symbiotic Brightshade for farm care and infecting wild Brightshades, and understudy creatures wearing Understudy's Masque to follow you in combat."
outline: [2, 3]
prev:
  text: Friendly Mangmire & Soul Chessmaster
  link: /en/mechanics/shadowmem-pet
next:
  text: Interface, Keys & Guide
  link: /en/mechanics/interface
---

# Symbiotic Brightshade & Understudy's Masque {#共生亮茄与替身小队}

<SectionRail :items="[
  { id: 'def-共生亮茄', label: 'Symbiotic Brightshade' },
  { id: 'def-致郁亮茄', label: 'Depressed Brightshade & Blight' },
  { id: 'def-替身面具', label: 'Understudy\'s Masque' },
  { id: 'understudy-squad', label: 'Understudy Creatures' }
]" />

This page covers two categories of allies that **use no [芒芒的坟墓] follower slots** and require no [死体精通]: the friendly plant guardian [共生亮茄] cultivated with [被囚禁的虚影] (which also infects wild Brightshades), and [替身面具] crafted by transforming vanilla masks with [无主的先驱] along with the understudy creatures that wear it.

---

## [#共生亮茄]<DSTIcon icon="mem_lunarthrall_ally" />Symbiotic Brightshade {#共生亮茄}

<div class="section-lead">

Hold an off-cooldown [被囚禁的虚影] and use "Parasitize" on an unburnt eligible land plant to cultivate the friendly plant guardian **Symbiotic Brightshade**. While parasitized, the original plant's growth is paused and it cannot be harvested or destroyed; reclaiming the gestalt restores it intact.

</div>

### Base Stats & Symbiotic Vines {#基础面板与共生藤蔓}

<ComparisonTable label-id="共生亮茄">

| Unit | Health & Defense | Attack Stats | Special Rules |
| :--- | :--- | :--- | :--- |
| **Symbiotic Brightshade (Core)** | **1000** HP · Innate Planar Entity Resistance | Melee counter **100 Physical + 30 Planar** (**4-unit** radius around core with knockback) | Controls at most **1** Symbiotic Vine at a time, entering roughly **9–10s** of tired and wake-up recovery if the vine is slain<br>Normally, <StatRate stat="health">Health recovers <strong>1</strong> point every 5s</StatRate>, with **2** extra in spring and **5** on Full Moon nights (up to **8** every **5s** on a spring Full Moon) |
| **Symbiotic Vine** | **200** HP · Innate Planar Entity Resistance | **65 Physical + 10 Planar** (initiates within **3 units**, **4-unit** hit radius, **2.0s** period) | Emerging from underground does not knock grounded items flying; the vine end displays its own name **Symbiotic Vine** (distinct from the burrowing `Brightshade Vines` summoned during [芒伊月]'s transitions) |

</ComparisonTable>

- **Farm-safe burning**: the Symbiotic Brightshade core and **Symbiotic Vine** can be frozen or ignited normally (taking **1.25×** fire damage), but **catching fire never ignites nearby crops or structures, radiates heat outward, or scorches players**, while the plant itself still takes self-burn and external fire damage normally.

### Farm Care, Moon Moth Spawning & Guarding {#_8-码农田照料、月蛾孕育与-12-码精准护卫}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/symbiotic-morning-dew.webm"
  caption="Symbiotic Brightshade waters and fertilizes nearby farm plots every morning"
  width="420px" :intrinsic-width="720" :intrinsic-height="450" />

<div class="archive-copy">
<div class="archive-rules">

- **Growth light & morning watering and fertilizing** emits constant growth light within **8.0 units**, and waters and fertilizes nearby farm plots each morning — normally **`+35` moisture and `+4` to all three nutrients**; doubled the morning after a Full Moon, Cave Full Moon, or Celestial Champion night to **`+70` moisture and `+8` to all three nutrients**.
- **Moon Moth spawning** spawns 1 `Moon Moth` nearby every **35 seconds** on a Full Moon night, or whenever **the core or its Symbiotic Vine** kills a [有灵魂的生物] with **`> 150` max Health** (**12-second** internal cooldown), pausing once **5** moths exist within **15 units**.
- **Guard targeting & multi-plant fire spreading** **12-unit** search radius (drops lock beyond **22 units**):
  - **Auto-aggro targets**: Lord of the Fruit Flies and hostile Fruit Flies, Shadow Thralls and corporeal rift shadows, Ruins nightmare creatures, monsters attacking players or allies, and **manifested sanity shadow creatures aggroed on players or allies**; ignores non-aggroed sanity hallucinations and `Bone Helm` neutral shadow creatures, and **slain shadow creatures drop** `Nightmare Fuel` **normally**.
  - **Multi-plant fire spreading**: when acquiring a new target, prioritizes enemies within **15 units** targeted by fewer than **3** allied plants, choosing the nearest target only once all of them already have **3**. Plants already in combat do not switch mid-fight to spread fire, retargeting only when hit in melee by another enemy (**20-second** cooldown).

</div>
</div>
</div>

### Reclaim Cooldown & Combat Death {#收回冷却-vs-战死损失}

- **Right-click "Recall Gestalt"**: interaction reach is **1.0 unit** farther than standard close-range actions (making it easy to reclaim past adjacent crops). Reclaiming restores the original plant intact and returns [被囚禁的虚影] on a **480–960-second** recharge cooldown — lower remaining HP means a longer cooldown, which [芒式修补] can clear early; see [Reclaim Cooldown](/en/mechanics/yue#收回充能冷却与硬锁) for the exact formula and restrictions.
- **Death at zero HP**: restores the original plant and drops `Brightshade Husk ×2 + Leafy Meat ×2`, **without refunding [被囚禁的虚影]**.

---

## [#致郁亮茄]<DSTIcon icon="mem_lunarthrall_diseased" />Depressed Brightshade & Blight {#致郁亮茄}

<div class="section-lead">

Whenever a wild `Deadly Brightshade` exists or emerges within **12 units** of a Symbiotic Brightshade, neither attacks the other directly; instead, the Symbiotic Brightshade launches spores to infect it into a **Depressed Brightshade**, weakening it so players can safely harvest Brightshade Husks.

</div>

<MediaCard position="center" manual
  src="/videos/symbiotic-brightshade-blight.webm"
  caption="Symbiotic Brightshade launches spores within 12 units to infect wild Deadly Brightshades into Depressed Brightshades"
  width="520px" :intrinsic-width="768" :intrinsic-height="432" />

<ComparisonTable label-id="致郁亮茄">

| Debuff | Depressed Brightshade / Depressed Vine Effect (vs. wild Deadly Brightshade) |
| :--- | :--- |
| **Physical Attack** | Core and vine physical damage **`×0.5`** (planar damage unchanged) |
| **Vine Health** | Vine and weak-point segment max HP **`×0.5`** (`200 → 100`) |
| **Extended Recovery** | Tired and wake-up stun durations **`×1.5`** |
| **Continuous HP Drain** | <StatRate stat="health">Health drops every <strong>30</strong> seconds</StatRate>: at full Health, steadily loses **90%** of max Health over **4 days (1920 seconds)**<br>Stops losing Health at the **10% floor (100 HP)** and stays withered without recovering (injured plants lose the same amount per tick and reach the floor sooner) |

</ComparisonTable>

---

## [#替身面具]<DSTIcon icon="mem_understudyhat" />Hostless Herald & Understudy's Masque {#替身面具}

<div class="section-lead">

Hold [无主的先驱] and right-click any of **18 unequipped vanilla masks** to "Transform Mask", consuming both to create a full-durability (**10 uses**) **Understudy's Masque**; place it on a creature to turn it into an understudy creature that uses no grave follower slots.

</div>

### Transformation, Assimilation & Repair Limits {#改造、对半分殖与十命不可修复规则}

<div class="archive-rules">

- **Transformation** — [无主的先驱] + any eligible vanilla mask → **1** full-durability (**10 uses**) [替身面具].
- **Assimilating another mask** — Hold an [替身面具] with **`≥ 2`** uses remaining and right-click another eligible vanilla mask to "Assimilate" it, dividing durability onto it: the new mask takes half (rounded down) while the original keeps the rest (such as `10 → 5 + 5` or `5 → 3 + 2`; cannot assimilate at **1** use remaining).
- **Durability spent per taming cycle** — Players cannot wear it. Combat hits on an understudy creature **never drain masque durability**; the masque spends **1** use and drops onto the ground only when the creature dies in combat (without triggering **Possession on death** below) or when the owner walks within **2 units** and right-clicks "Remove Mask" (**killing the creature on the spot**).
- **Crack warning & unrepairable** — Cracks appear at **1** use remaining, and reaching zero shatters it permanently; **`Sewing Kit`, `Trusty Tape`, and [芒式修补] cannot repair it**.

</div>

### Eligible Masks & Creatures {#understudy-whitelists}

<ComparisonTable label-id="understudy-whitelists">

| Category | Eligible Targets |
| :--- | :--- |
| **18 Transformable / Assimilable Vanilla Masks** | • **Eye Mask**: `Eye Mask` (1)<br>• **Stage Play Masks (12)**: `Doll Mask`, `Cracked Doll Mask`, `Shattered Doll Mask`, `Blacksmith Mask`, `Mirror Mask`, `Queen Mask`, `King Mask`, `Tree Mask`, `Fool Mask`, `Sage's Masque`, `Halfwit's Masque`, `Toady's Masque`<br>• **Ancient & Special Masks (5)**: `Elytra's Mask`, `Visionist's Mask`, `Artificer's Mask`, `Princess Mask`, `Queen's Visage` |
| **17 Eligible Creatures** | • **Pigs (2)**: `Pig Man`, `Guard Pig`<br>• **Merms (6)**: `Merm`, `Loyal Merm Guard`, `Shadow Merm`, `Shadow Merm Guard`, `Mutated Merm`, `Mutated Merm Guard`<br>• **Other Friendly / Cave Mobs (2)**: `Bunnyman`, `Rock Lobster`<br>• **Spiders (7)**: `Spider`, `Spider Warrior`, `Dangling Depth Dweller`, `Cave Spider`, `Spitter`, `Nurse Spider`, `Shattered Spider` |

</ComparisonTable>

## Understudy Creatures {#understudy-squad}

<div class="section-lead">

Placing [替身面具] on a whitelisted creature immediately clears aggro and turns it into an **understudy creature** that follows you in combat, bound to your account and using no [芒芒的坟墓] follower slots.

</div>

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/understudy-mask-squad.webm"
  caption="When an understudy creature dies with durability remaining (and without triggering possession), the masque drops and can immediately be placed on another creature"
  width="420px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">
<div class="archive-rules">

- **Cap** — Each player can lead up to **10** understudy creatures at once in the same shard by default (adjustable in Server Settings: "Understudy: Max Hosts"; setting it to `0` prevents placing masks on new creatures).
- **Planar enhancement & sleepless readiness** — Immediately gains **Planar Entity Resistance**, and **creatures without innate planar damage gain `+5` base planar damage** (those with innate planar damage keep their original values). <StatRate stat="health">Health rises about <strong>1%</strong> every 5 seconds</StatRate> (reaching **100%** in **1** game day); stays awake all day and will not turn into a Werepig on a Full Moon or undergo lunar or Hallowed Nights mutations.
- **Siege rotation & safe spacing**
  - **Dual melee slot rotation**: when surrounding an enemy, at most **2** understudy creatures claim melee slots at once (dropping pursuit beyond **30 units**); when a slot opens, more heavily injured members tend to yield it to healthier standby allies, while members already in melee do not step back mid-fight.
  - **Standby orbiting & escort alerts**: while waiting for a melee slot or on attack cooldown, they orbit within roughly **12 units** around the owner and keep about **10 units** from the enemy (expanding up to roughly **14 units** if recently hit from afar by that target). Out of combat, if past **12 units** from the owner, they run back within **6 units**; taking a hit also alerts friendly followers under the same owner to engage.
  - **Native habits preserved**: `Rock Lobsters` and `Cave Spiders` keep shell hiding, and `Spitters` keep ranged kiting.
- **Possession on death (25% free transfer)** — When an understudy creature dies in combat, if the killer is an unparasitized hostile creature from the eligible list above, [替身面具] has a **25%** chance to fly onto the killer's head and possess it as a new understudy creature (knocking off existing headgear and clearing aggro) with **zero masque durability spent**; otherwise, it spends **1** durability and drops onto the ground.
- **Excluded from Resurrected Types** — [替身面具] takes over a living creature directly (without dying and reviving), so an understudy creature's death **does not count toward** [死体精通] or [魂魄棋手] `Resurrected Types` (even if the creature is a `Shattered Spider`, `Mutated Merm`, or unmasked or transferred mid-life); only if an understudy creature is killed by hostile [荒尹沐] and revived with a Void Masque into a hostile masked creature does killing that hostile masked creature count normally.
- **Muting & chorus echo** — No longer speaks its native voice lines; whenever the owner speaks or chats, nearby understudy creatures share a **20%** chance to echo a broken, stuttering version of the owner's line in unison (with a **10%** chance upon triggering to chant vanilla Herald of Tenebrau prayers instead).
- **Follows after switching characters** — After switching characters at the Celestial Portal, walking within **40 units** of your previous understudy creatures makes them follow again automatically; if you are already at your cap, excess understudy creatures die on the spot, spending **1** masque durability and dropping the mask onto the ground.

</div>
</div>
</div>
