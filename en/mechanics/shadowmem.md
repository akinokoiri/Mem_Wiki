---
pageClass: ink-archive archive-enemies
title: Mangmire
description: "Mangmire, the Shadow Parasitism boss: main unit and shadow coordination, the P2 head-body split and encirclement, Ghost Fire relays, and optional combat settings."
outline: [2, 3]
prev:
  text: Mangelune
  link: /en/mechanics/yue
next:
  text: Friendly Followers
  link: /en/mechanics/followers
---

<div class="archive-eyebrow">Creature Archive <span>Shadow boss</span></div>

# [#荒尹沐]Mangmire {#荒尹沐}

[#暗影位面寄生]When [暗影位面寄生] triggers, [芒芒的尸体] revives as the boss Mangmire. See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for the conditions.

<section class="shadow-combat">


Mangmire has two combat phases: **in P1, the main unit fights in melee while shadows repeat certain moves after a delay. After reaching near death in P1, Mangmire revives and splits into a head and body, entering P2.** The body then pursues targets, the shadows surround players, and the head summons shadows and fires Ghost Fire that is relayed between units.

**In P2, the head's health determines the outcome.** The body takes no actual damage; **50%** of incoming damage is transferred to the head. The fight ends when the head's health reaches zero.

The following describes default settings. Shadow attack replication, targetability while invisible, and extra Ghost Fire when hit can be changed through [combat settings](#shadow-settings).

<PhaseRail label="Mangmire combat phases" :phases="[{ id: 'p1-阶段-同步率100', label: 'P1 · Main Unit and Shadows', note: 'The main unit fights in melee; shadows repeat some moves after a delay', span: 1, tone: 'p1' }, { id: 'p2-阶段-女王馈赠', label: 'P2 · Head-Body Separation', note: 'Revives and splits after P1 near death: the head decides the fight', span: 1, tone: 'p2' }]" :links="[{ id: 'shadow-attributes', label: 'Base Stats' }, { id: '特殊机制-灵魂驾驭', label: 'Mark Synergy' }, { id: 'shadow-settings', label: 'Combat Settings' }, { id: '荒尹沐-死亡', label: 'Death Drops' }, { id: '荒尹沐衍生', label: 'Associated Creatures' }]" />

## Base Stats and Traits {#shadow-attributes}

<CreatureDossier
  title="Mangmire"
  image="/shadowmem.webp"
  :stats="[
    { label: 'Health', value: '1000 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '38 (Shadow Reaper stats)'},
    { label: 'Physical Defense', value: '20% (mask stats)' },
    { label: 'Planar Damage', value: '18 (Shadow Reaper stats) + 20' },
    { label: 'Planar Defense', value: '10' },
    { label: 'Movement Speed', value: '4' },
    { label: 'Attack Range', value: '3' },
    { label: 'Attack Interval', value: '3' },
    { label: 'Sanity Aura', value: '-40/60', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
    { label: 'Faction Bonuses', value: '-20% damage taken from Shadow faction \n +20% damage dealt to Lunar faction' },
  ]"
  :details="[
    { label: 'Target Priority', value: 'Players > Lunar faction' },
    { label: 'Traits', value: 'Planar Entity resistance\nHeals 5% health per second out of combat\nImmune to freezing/sleep/burning/teleportation/electric stun\nExplosion resistance\nTreated as a masked creature\nMasked-creature group aggro' }
  ]"
/>

## P1: Main Unit and Shadow Coordination {#p1-阶段-同步率100}
<div class="phase-condition">

**Head and body connected.** Mangmire spawns with **2 [沐尹荒] (shadows)** to support its melee attacks. These shadows are **invincible and untargetable** in this phase. They do not act independently, appear only to repeat moves, and quickly turn invisible after attacking.

</div>


### Regular Attacks: Main Unit and Shadow Coordination {#shadow-p1-1}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/shadowmem-phase1-dual-dash.webm"
  caption="Mangmire and its shadows using Dash in phase one"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

<span id="shadow-p1-2" class="dst-anchor"></span>

The main unit randomly chooses one of these moves for each attack. Sweep and Dash also trigger delayed shadow attacks:

- [#横扫]**[横扫]**: The main unit attacks a **180°** arc in front. After a short delay, shadows appear **to either side in front** of it and repeat the sweep **toward the main unit**.
- [#冲刺]**[冲刺]**: After a brief wind-up, the main unit dashes forward, damaging targets along a straight line. After a short delay, shadows appear **to either side behind** it and repeat the attack in the same direction as its dash.
- [#劈砍]**[劈砍]**: Damages a single target, randomly repeating **1–3 times**.

Melee hits from the main unit and shadows also apply [魂魄刻印], which later [鬼火] can detonate. See [Soul Control and Mark Synergy](#特殊机制-灵魂驾驭).

</div>

### On-Hit Responses: Ranged Counter and Weaving Life {#特殊机制-编织生命}

<div class="archive-rules">

- **Ranged counter** When the main unit is hit by a valid hostile target **more than 4 units away**, it fires an **extremely fast, non-homing, non-bouncing** [鬼火] at the attacker, with a **1-second** cooldown.
- **Weaving Life** A single hit of at least **10 damage** from a player or their direct follower has a **40%** chance to summon [编织梦魇] nearby, with a **3-second** cooldown, halved in the Caves. It crawls toward the main unit, then self-destructs on approach to heal **50 health** (adjustable in mod settings). Self-destruction also has an **80%** chance to spawn extra enemies; see [Woven Nightmare](#def-编织梦魇).

</div>


## P2: Head-Body Separation and Encirclement {#p2-阶段-女王馈赠}
<div class="phase-condition">

**Begins after near death in P1.** The Shadow Queen takes Mangmire away. It **revives after 23 seconds**, enters **Head Out**<DSTIcon icon="ftxd" />, and separates into a head and body. The head summons **4 [沐尹荒]**, forming an encirclement and Ghost Fire relay formation with the body.

</div>

### Transition: Revival and Separation {#shadow-transition}

While awaiting revival, **2** `Terrorbeaks` spawn as a rear guard, actively attacking players and <DSTIcon icon="moonaligned"/>**Lunar-aligned creatures**.

### Roles of the Head, Body, and Shadows {#shadow-p2-roles}

<ComparisonTable label-id="shadow-p2-roles" class="shadow-role-table">

| Unit | Combat Role | Damage and Movement Rules |
| :--- | :--- | :--- |
| **Head** | Summons shadows, organizes encirclement, prepares and fires Ghost Fire | Does not actively pursue or use melee; ignores terrain barriers. The fight ends at zero health |
| **Body** | Continually pursues targets using P1's three melee moves | Takes no actual damage; **50% of incoming damage transfers to the head**. Does not trigger shadow replication by default |
| **[沐尹荒] (shadows)** | Surround players, fight in melee, and relay Ghost Fire | Targetable and damageable in P2; high sanity makes them visually invisible only by default |
| **[编织梦魇]** | Summoned when the head or body is hit; crawls to the head and self-destructs to heal it | Not prioritized by attacks, so usually requires force-attacking to target. High sanity makes it visually invisible only by default |

</ComparisonTable>

### Regular Attacks: Body Pursuit and Shadow Encirclement {#合围与补充影子}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy"
  src="/box_hym.webp"
  caption="Erimgnam spreading out into position (left)\nMangmire's body pursuing a player (bottom)\nMangem fleeing (right)"
  width="320px"
/>

<div class="archive-copy">

The body continually pursues its target with [横扫], [冲刺], and [劈砍]. Shadows act independently, using Sweep and Dash. Against players, the head prioritizes ordering shadows to surround the player at a **14-unit radius (roughly half a screen)**.

- **Target approaches a shadow**: The shadow leaves formation and attacks.
- **A shadow is killed**: The head replaces one every **40 seconds**.

</div>
</div>

### Special Attack: Ghost Fire Relay {#鬼火传递}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/shadowmem-ghost-fire-relay.webm"
  caption="Ghost Fire relay"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

The head prepares a [鬼火] every **6 seconds**, firing **1 second after it is ready**, with the lighting upgrade by default. In the Caves, the firing cooldown is **halved**.

**When targeting a player, Ghost Fire is relayed through participating units:**

1. **Head fires**: Sends Ghost Fire toward the body or [沐尹荒].
2. **Body/shadow relays**: Upon receiving Ghost Fire, fires a new one toward another associated unit.
3. **Ends on returning to the head**: There is **no limit** to relay count; it stops only when it returns to the head.

Relayed Ghost Fire does not harm allied associated units. It **only damages players it collides with, detonating their [魂魄刻印]**. The benefits of each detonation go to that Ghost Fire's shooter; see [Mark Synergy](#特殊机制-灵魂驾驭).

**Against non-player targets**: The head fires directly at the target, with up to **5 bounces**.

</div>

### On-Hit Responses, Healing, and Reattachment {#恢复与接头}

<div class="archive-rules">

- **Shadow support** When hit, the head randomly calls shadows out of formation to attack the target.
- **Ranged counter** The head, body, and P2 shadows all retain [Ranged Counter](#特殊机制-编织生命), firing fast Ghost Fire when attacked by valid hostile targets **more than 4 units away**, each with a **1-second** cooldown.
- **Weaving Life** When a single hit from a player or their direct follower deals at least **10 damage**, the head has an **80%** chance to summon [编织梦魇], with a **5-second** cooldown. The body retains a **40%** chance and **3-second** cooldown. Both cooldowns are halved in the Caves; all resulting Woven Nightmares crawl toward and **heal the head**. Although the body loses no health, the 10-damage threshold is checked before damage transfer.
- **Self-repair** The head heals **5 health per second**.
- **Reattachment** After losing player aggro for more than **40 seconds**, the head rejoins the body and returns to **P1**.

</div>

## Shared Mechanic: Soul Control and Mark Synergy {#特殊机制-灵魂驾驭}

<div class="section-lead">

Mangmire's side stacks [魂魄刻印] with melee and detonates it with [鬼火]: the more shadows and bodies on the field, the more stacks each hit applies and the harder the detonation hits.

</div>

<span id="def-闪耀刻印" class="dst-anchor"></span>

<div class="flow-strip" aria-label="Mark synergy flow">

1. Melee applies Soul Mark
2. Ghost Fire detonates it
3. The shooter gains Shining Mark

</div>

Mangmire and its associated units combine melee attacks and Ghost Fire as follows:

1. **Melee applies [魂魄刻印]**: A damaging melee hit from the main unit, body, or [沐尹荒] applies **1 + living shadows + living bodies** stacks. Only shadows and the body belonging to that Mangmire count; an existing body counts as 1, and Woven Nightmares do not count. For example, two shadows in P1 produce **3 stacks**; four shadows plus the body in P2 produce **6 stacks**. Marks have **planar and lighting upgrades** by default.
2. **Ghost Fire detonates marks**: A hit from a damaging [鬼火] detonates Soul Mark. The **Ghost Fire's shooter** gains [闪耀刻印] equal to the number of detonated stacks.
3. **The detonator gains buffs**: Mangmire and its associated units count as having **fully upgraded [灵魂实体专精]**, granting Shining Mark's evasion and recovery effects. See [status details](/en/mechanics/statuses#def-闪耀刻印) for full stack, duration, and recovery formulas.

## Optional Combat Settings {#shadow-settings}

<div class="section-lead">

The following options are off by default. Difficulty presets or changes to world settings may alter combat behavior.

</div>

See the [Mod Settings page](/en/mechanics/settings#荒尹沐) for demonstration videos and available values.

<div class="archive-rules">

- **Mangmire: In Lockstep** When enabled, the P2 body still commands **2** extra shadows to repeat its attacks. These two do not act independently and are distinct from the encircling shadows summoned by the head.
- **Mangmire: Cognitive Blockade** When enabled, [沐尹荒] and [编织梦魇] also become **untargetable** at high sanity. When disabled, high sanity only affects visibility.
- **Mangmire: Ghost Fire Overflow** Default chance **0%**. When enabled, a single hit of at least **10 damage** from a player or their direct follower against the main unit, P2 head, body, or P2 shadow has the configured chance to fire an extra [鬼火] toward an ally capable of receiving it. Each has a **1-second** cooldown. P1's invincible shadows do not trigger this on-hit effect.
- **Mangmire: Soul Echo** Default chance **0%**. Ghost Fire hits against enemies may spawn additional independently acting shadows; see below.

</div>

### Soul Echo {#shadow-soul-echo}

When Ghost Fire from [荒尹沐]'s side hits a living non-allied target, and its shooter is still valid, the configured chance may spawn **1 [沐尹荒]** near the target. Shadows spawned this way act independently and do not follow normal formation commands.

Homing Ghost Fire directed at a player, homing Ghost Fire intercepted by a player, and Ghost Fire fired by ranged counters can all trigger this check on hit. Hitting an ally on Mangmire's side instead resolves Ghost Fire absorption and does not trigger Soul Echo; not every relay between allies can create a shadow.

With "Ghost Fire Overflow" also enabled, taking damage may produce extra Ghost Fire, which may in turn create shadows if it hits players. Each effect still follows its own trigger conditions and probability.

## Muttering and World Effects {#其他机制}

<div class="archive-rules">

- **Planar Muttering** Occasionally speaks fragments of Mangem's dialogue, with a chance to cause **visual anomalies** on the screens of targeted players.
- **Shadow Forerunner** While Mangmire exists, `masked creatures` in that world can synchronize their muttering **regardless of rift state**. If a creature killed by a masked creature can be parasitized, a `Herald of Tenebrau` appears and parasitizes it, ignoring rift and Cave restrictions.

</div>

## Death and Drops {#荒尹沐-死亡}

When the head reaches zero health, the **Shadow Queen** rejoins head and body and takes them away.

<ComparisonTable label-id="荒尹沐-死亡" class="drop-table">

| Drop | Quantity | Condition |
|--------|:----:|------|
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Pure Horror` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| `Sage's Masque` | 1 | Guaranteed |
| `Nightmare Fuel` | +1 | Outside the Caves |
| [被侵蚀的虚影] | +1 | In the Caves |

</ComparisonTable>

</section>

## Mangmire's Associated Creatures {#荒尹沐衍生}

### [#沐尹荒]<DSTIcon icon="shadowmem_minion" />Erimgnam {#沐尹荒}

Shadows summoned by Mangmire. **In P1, they only repeat attacks and are invincible and untargetable; in P2, encircling shadows act independently, take damage, and relay Ghost Fire.** See [P1 Attacks](#shadow-p1-1) and [P2 Encirclement](#合围与补充影子) for each phase's coordination. The health and damage rules below primarily describe P2 encircling shadows. Extra shadows from [In Lockstep](#shadow-settings) still only repeat the body's moves.

<CreatureDossier
  title="Erimgnam (Shadow)"
  image="/shadowmem_minion.webp"
  :stats="[
    { label: 'Health', value: '250 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '68 (Dark Sword stats)'},
    { label: 'Physical Defense', value: '0' },
    { label: 'Planar Damage', value: '20' },
    { label: 'Planar Defense', value: '10' },
    { label: 'Movement Speed', value: '4' },
    { label: 'Attack Range', value: '3' },
    { label: 'Attack Interval', value: '4' },
    { label: 'Sanity Aura', value: '-40/60', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
    { label: 'Faction Bonuses', value: '-20% damage taken from Shadow faction \n +20% damage dealt to Lunar faction' },
  ]"
  :details="[
    { label: 'Target Priority', value: 'Players > Lunar faction' },
    { label: 'Traits', value: 'Planar Entity resistance\nImmune to freezing/sleep/burning/teleportation/electric stun\nExplosion resistance\nTreated as a masked creature/\nMasked-creature group aggro\nIgnores terrain and entity collision' }
  ]"
/>

**Visibility and damage**: Shadows share the traits of low-sanity nightmare creatures and are **more transparent** than regular ones. By default, P2 encircling shadows are **visually invisible only** at high sanity and remain targetable and damageable. Enabling [Cognitive Blockade](#shadow-settings) also makes them untargetable at high sanity. P1 shadows follow the invincibility and untargetability rules above.

**Attacks and inherited abilities**: Use [横扫] and [冲刺]; melee hits have Mangmire's [Soul Control](#特殊机制-灵魂驾驭) effect. Damageable P2 shadows also have [Ranged Counter](#特殊机制-编织生命). See [Encirclement](#合围与补充影子) for leaving formation and replenishment, and [Shadow Support](#恢复与接头) for their response when the head is hit.

### [#编织梦魇]<DSTIcon icon="stalker_minion" />Woven Nightmare {#编织梦魇}

Similar to the `Stalker's` `Woven Shadows`, these **approach a target and self-destruct to heal it**. They also appear when [Mangelune is near death](/mechanics/yue#不死暗影). For summon chances and cooldowns in Mangmire's phases, see [P1 Weaving Life](#特殊机制-编织生命) and [P2 Enhanced Weaving](#恢复与接头).

**Visibility and targeting**: Shares low-sanity nightmare creature traits and is **more transparent** than regular ones. By default, it is visually invisible only at high sanity and remains targetable; [Cognitive Blockade](#shadow-settings) also makes it untargetable at high sanity. When targetable, it is **not prioritized by attacks**, so usually requires force-attacking to select.<span class="heimu" title="Behind the scenes">This is actually a bug, but I thought it worked as a feature, so I left it.</span>

**Weaving Flesh**: Continually crawls toward its target after spawning, then self-destructs nearby to heal the target for **50 health** (adjustable in mod settings).

**Enemies after self-destruction**: Self-destruction has an **80%** chance to spawn a nightmare creature, with an **8-second** cooldown after each spawn. The species depends on the environment:

<div class="archive-rules">

- **Surface** Randomly spawns a `Crawling Horror`, `Terrorbeak`, or `Lurking Nightmare`.
- **Caves** Instead spawns an `Ink Blight`, randomly choosing `Rasp`, `Jitters`, `Shriek`, or `Rictus`.

</div>

These enemies prioritize players, also actively attack the <DSTIcon icon="moonaligned" />**Lunar faction**, and can be called by Mangmire's **group aggro**. Their death drops are scarcer. They disappear **after 45 seconds**, or **immediately** when outside the loaded area, producing no drops when they disappear.

### [#被侵蚀的虚影]<DSTIcon icon="shadow_gestalt" />Corrupted Gestalt {#被侵蚀的虚影}
A food item that never spoils, classified as **Goodies**, with a stack size of 20.

- Eating it gives <DST icon="sanity" >-15</DST>
- Players gain [三个灵魂] after eating it.
- Non-player creatures take 500 **armor-piercing damage** on eating it and summon 1 `Greater Gestalt` and 1 `Terrorbeak` at their position.

<span id="def-三个灵魂" class="dst-anchor"></span>

[三个灵魂] lasts **480 seconds (1 day)**, granting dual faction alignment and no entity collision. See [status details](/en/mechanics/statuses#def-三个灵魂) for creatures that become neutral toward the player and additional effects.
