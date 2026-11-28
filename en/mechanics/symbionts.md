---
pageClass: ink-archive archive-enemies
title: Symbiotic Brightshade & Understudy Mask
description: "Two categories of allies that use no grave follower slots: Symbiotic Brightshade for farm care and infecting wild Brightshades, and Understudy creatures wearing Understudy's Masque to follow you in combat."
outline: [2, 3]
prev:
  text: Friendly Mangmire & Soul Chessmaster
  link: /en/mechanics/shadowmem-pet
next:
  text: Interface, Keys & Guide
  link: /en/mechanics/interface
---

# Symbiotic Brightshade & Understudy Mask {#共生亮茄与替身小队}

<SectionRail :items="[
  { id: 'def-共生亮茄', label: 'Symbiotic Brightshade' },
  { id: 'def-致郁亮茄', label: 'Depressed Brightshade & Blight' },
  { id: 'def-替身面具', label: 'Understudy\'s Masque' },
  { id: 'understudy-squad', label: 'Understudy Creatures' }
]" />

This page covers two categories of allies that **use no [芒芒的坟墓] follower slots** and require no [死体精通]: the friendly plant guardian [共生亮茄] cultivated with [被囚禁的虚影] (which also infects wild Brightshades), and [替身面具] crafted by transforming vanilla masks with [无主的先驱] along with the Understudy creatures that wear it.

---

## [#共生亮茄]<DSTIcon icon="mem_lunarthrall_ally" />Symbiotic Brightshade {#共生亮茄}

<div class="section-lead">

Hold a non-cooling [被囚禁的虚影] and use "Parasitize" on an unburnt eligible land plant to cultivate the friendly plant guardian **Symbiotic Brightshade**. While parasitized, the original plant is safely frozen, and reclaiming the gestalt restores it intact.

</div>

### Base Stats & Symbiotic Vines {#基础面板与共生藤蔓}

<ComparisonTable label-id="共生亮茄">

| Unit | Health & Defense | Attack Stats | Special Rules |
| :--- | :--- | :--- | :--- |
| **Symbiotic Brightshade (Core)** | **1000** HP · Innate Planar Entity Resistance | Melee **100 Physical + 30 Planar** | Controls at most **1** Symbiotic Vine at a time; self-heals every 5s: base `+1` HP, Spring `+2`, Full Moon night `+5` (Spring Full Moon peak **`+8 HP / 5s`**) |
| **Symbiotic Vine** | **200** HP | **65 Physical + 10 Planar** (**2.0s** period) | Emerging from underground does not knock grounded items flying |

</ComparisonTable>

### Farm Care, Moon Moth Spawning & Guarding {#_8-码农田照料、月蛾孕育与-12-码精准护卫}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/symbiotic-morning-dew.webm"
  caption="Symbiotic Brightshade waters and fertilizes nearby farm plots every morning"
  width="420px" :intrinsic-width="720" :intrinsic-height="450" />

<div class="archive-copy">
<div class="archive-rules">

- **Growth light & morning watering and fertilizing** emits constant growth light within **8.0 units**, and waters and fertilizes nearby farm plots each morning — normally **`+35` moisture and `+4` to all three nutrients**; doubled the morning after a Full Moon, Cave Full Moon, or Celestial Champion night to **`+70` moisture and `+8` to all three nutrients**.
- **Moon Moth spawning** spawns 1 `Moon Moth` nearby every **35 seconds** during Full Moon, or whenever it kills a souled creature (**12-second** internal cooldown), pausing once 5 moths exist within **15 units**.
- **Targeting** **12.0-unit** search radius (gives up chase at 22 units), with up to **3** plants attacking the same target together. Automatically attacks Lord of the Fruit Flies, hostile Fruit Flies, Shadow Minions, Shadow Creatures, monsters attacking players or allies, and **manifested shadow creatures aggroed on players**; ignores non-aggroed sanity hallucinations and Bone Helm neutral hallucinations; **slain shadow creatures drop `Nightmare Fuel` normally**.

</div>
</div>
</div>

### Reclaim Cooldown vs. Combat Death {#收回冷却-vs-战死损失}

- **Right-click Recall Gestalt**: restores the original plant intact and ejects a [被囚禁的虚影] carrying a save-persistent cooldown:
  $$\text{Cooldown} = \bigl(2 - \text{Current HP Ratio at Reclaim}\bigr) \times 480\text{ s}$$
  Reclaiming at full HP cools for **480 seconds (1 day)**, up to **960 seconds (2 days)** near zero HP. While cooling, it cannot parasitize plants, revive [芒芒的尸体], or upgrade Dreadsaw, and cannot be reset by [芒式·修补].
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

| Debuff | Depressed Brightshade / Depressed Vine Effect |
| :--- | :--- |
| **Physical Attack** | Core and vine physical damage **`×0.5`** (planar damage unchanged) |
| **Vine Health** | Vine and weak-point segment max HP **`×0.5`** (`200 → 100`) |
| **Extended Recovery** | Tired and wake-up stun durations **`×1.5`** |
| **Continuous HP Drain** | Drains Health every **30 seconds** over **4 days (1920 seconds)**, evenly reducing max HP by 90% down to a **10% floor (100 HP)**, then stops and remains withered without recovering |

</ComparisonTable>

---

## [#替身面具]<DSTIcon icon="mem_understudyhat" />Hostless Herald & Understudy's Masque {#替身面具}

<div class="section-lead">

Hold [无主的先驱] and right-click any of **18 unequipped vanilla masks** to "Transform Mask", consuming both to create a full-durability (**10 uses**) **Understudy's Masque**; place it on a creature to turn it into an Understudy creature that uses no grave follower slots.

</div>

### Transformation, Infection & Repair Limits {#改造、对半分殖与十命不可修复规则}

- **Transformation**: [无主的先驱] + any whitelisted vanilla mask → 1 full-durability (**10 uses**) [替身面具].
- **Infect to split**: hold an [替身面具] with **`≥ 2`** durability remaining and right-click another whitelisted vanilla mask to "Infect" it — the new mask takes half the remaining durability (rounded down) while the original keeps the rest (for example, 10 splits into 5 + 5, 5 splits into 3 + 2; cannot infect at **1** remaining).
- **Durability & repair limits**: players cannot wear it; Understudy creatures taking combat damage **never drain mask durability**; **Sewing Kit, Trusty Tape, [芒式·修补], and similar items cannot repair it**. Each time an Understudy creature dies in combat, or the owner approaches within **2 units** and right-clicks "Remove Mask" (executing the Understudy creature outright), mask durability takes **−1** and drops back onto the ground; cracks appear at **1** durability remaining, and reaching zero shatters it permanently.

### Eligible Masks & Creatures {#understudy-whitelists}

<ComparisonTable label-id="understudy-whitelists">

| Whitelist Category | Full Coverage |
| :--- | :--- |
| **18 Transformable / Infectable Vanilla Masks** | • **Eye Mask**: `Eye Mask` (1)<br>• **Stage Play Masks (12)**: `Doll Mask`, `Cracked Doll Mask`, `Shattered Doll Mask`, `Blacksmith Mask`, `Mirror Mask`, `Queen Mask`, `King Mask`, `Tree Mask`, `Fool Mask`, `Sage's Masque`, `Halfwit's Masque`, `Toady's Masque`<br>• **Ancient & Special Masks (5)**: `Elytra's Mask`, `Visionist's Mask`, `Artificer's Mask`, `Princess Mask`, `Queen's Visage` |
| **17 Infectable Creatures** | • **Pigs (2)**: `Pig Man`, `Guard Pig`<br>• **All Merms (6)**: `Merm`, `Loyal Merm Guard`, `Shadow Merm`, `Shadow Merm Guard`, `Mutated Merm`, `Mutated Merm Guard`<br>• **Other Friendly / Cave Mobs (2)**: `Bunnyman`, `Rock Lobster`<br>• **All Spiders (7)**: `Spider`, `Spider Warrior`, `Dangling Depth Dweller`, `Cave Spider`, `Spitter`, `Nurse Spider`, `Shattered Spider` |

</ComparisonTable>

## Understudy Creatures {#understudy-squad}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/understudy-mask-squad.webm"
  caption="When an Understudy creature dies, the mask drops to the ground and can be picked up and given to another creature right away"
  width="420px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">
<div class="archive-rules">

- **Cap** each player can have up to **10** living Understudy creatures per shard simultaneously, using no [芒芒的坟墓] follower slots.
- **Unified planar enhancement** Understudy creatures immediately gain **Planar Entity Resistance** and **`+20` base planar damage**; regenerate steadily (**full 100% HP per 1 game day**, roughly **1%** every **5 seconds**); stay awake all day; and are immune to Full Moon Werepig, lunar mutation, and Hallowed Nights mutation.
- **Siege positioning** when surrounding one enemy, at most **2** Understudy creatures engage in melee while the rest wait **8 units** away to rotate in without body-blocking; Rock Lobsters and Cave Spiders keep shell hiding, and Spitters keep ranged kiting.
- **Follows after switching characters** Understudy creatures bind to the owner's account; after switching characters at the Celestial Portal, walking within **40 units** of your previous Understudy creatures automatically makes them follow again (if already at the 10-creature cap, the 11th immediately dies, losing 1 mask durability and dropping the mask onto the ground).

</div>
</div>
</div>
