---
pageClass: ink-archive archive-enemies
title: Mangmire
description: "Shadow-faction boss Mangmire: awakening ritual, Shadow Rift bonuses, Phase One hit blink, transition, Phase Two head-body split and Ghost Fire salvos, and Queen's Torch counterplay."
outline: [2, 3]
prev:
  text: Mangelune
  link: /en/mechanics/yue
next:
  text: Followers Overview
  link: /en/mechanics/followers
---

# [#荒尹沐]Mangmire {#荒尹沐}

[#暗影位面寄生]After [暗影位面寄生] triggers (or active corruption via `King's Staff`), [芒芒的尸体] completes a **7-second** countdown and a **~31-second** shadow ritual to awaken as the boss **Mangmire** (in P2 her headless body is "Mire" and floating head is "Mang"). See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for parasitism and `Queen's Torch` 16-unit blocking rules.

<section class="shadow-combat">

Mangmire's fight spans two phases. In P1, she fights in melee with Shadow Reaper (featuring triple-slash escalating planar damage and a 4-hit invincible blink) while shadows echo her moves. At P1 death she undergoes a ~21-second Phase Two transition spawning 2 early P2 shadows, then splits into floating head "Mang" and body "Mire" for P2. In P2 the head orchestrates encirclement, charged salvos, and Ghost Fire that relays across head, body, and shadows while the whole group shares 4-hit swaps.

**P2 is decided by the head's Health.** The body takes no direct HP loss and transfers 50% of damage taken to the head; reducing the head to zero HP ends the fight.

Numbers below assume default settings. Always in Sync, Invisible Presence, Soul Dissipation, and Soul Echo are configurable under [Optional Combat Settings](#shadow-settings).

<PhaseRail label="Mangmire fight phases" :phases="[{ id: 'p1-阶段-同步率100', label: 'P1 · Melee & Hit Blink', note: 'Shadow Reaper triple slash, echoing shadows & 4-hit invincible burrow blink', span: 1, tone: 'p1' }, { id: 'p2-阶段-女王馈赠', label: 'P2 · Split & Ghost Fire', note: '2 early shadows in transition; head-body split, Ghost Fire salvos, hit swaps, and defeating the head wins', span: 1, tone: 'p2' }]" :links="[{ id: 'shadow-attributes', label: 'Base Stats' }, { id: '特殊机制-灵魂驾驭', label: 'Mark Synergy' }, { id: 'shadow-settings', label: 'Combat Settings' }, { id: '荒尹沐-死亡', label: 'Drops' }, { id: '荒尹沐衍生', label: 'Derivatives' }]" />

## Base Stats & Traits {#shadow-attributes}

<CreatureDossier 
  title="Mangmire"
  image="/shadowmem.webp"
  :stats="[
    { label: 'Health', value: '1000 (P1 / P2 separate, configurable)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '38 (holding Shadow Reaper)'},
    { label: 'Physical Defense', value: '20% (from worn Sage\'s Masque)' },
    { label: 'Planar Damage', value: 'Weapon 28 + triple slash +0/+12/+24 (+10 more with Shadow Rift open)' },
    { label: 'Planar Defense', value: 'No rift 0 → Shadow Rift open +10' },
    { label: 'Move Speed', value: 'P1 Walk 3.0 / Run 4.0 · P2 Head Walk 3.0 / Run 5.0' },
    { label: 'Attack Range', value: '2.5 – 3.0' },
    { label: 'Attack Period', value: '3.0 s' },
    { label: 'Sanity Aura', value: '-40 / min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Shadow Rift open: 0.9× shadow taken / 1.1× vs lunar' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Players > Lunar faction' },
    { label: 'Traits', value: 'Gains Planar Entity Resistance, +10 planar damage & +10 planar defense while Shadow Rift is open\nSmall humanoid hitbox\nHeals 5% HP/s out of combat; immune to freeze/sleep/burn/teleport/electric stun\nExplosion resistance; counts as a masked creature and shares masked pack aggro' }
  ]"
/>

### Shadow Rift Effects {#动态暗影裂隙亲和}

Mirroring [芒伊月], Mangmire P1, P2 head, and [沐尹荒] are affected by Shadow Rift status: when no Shadow Rift is open, they carry **no Planar Entity Resistance** and **0 / 0** base planar bonus; only while a Shadow Rift is active do they gain Planar Entity Resistance, **+10 planar damage**, **+10 planar defense**, **0.9×** shadow damage taken, and **1.1×** damage against lunar targets.

## P1: Melee & Hit Blink {#p1-阶段-同步率100}

<div class="phase-condition">

**Head and body joined, equipped with `Shadow Reaper` (38 physical + 28 planar) upon awakening.** 2 P1 [沐尹荒] wear faceless parasite masks, stay invincible and untargetable, appear only to echo moves, and vanish immediately after swinging.

</div>

### Standard Attacks & Shadow Echoes {#shadow-p1-1}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/shadowmem-phase1-dual-dash.webm"
  caption="Mangmire Phase One coordinated dash with shadows"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

<span id="shadow-p1-2" class="dst-anchor"></span>

Mangmire rotates through three melee attacks, each applying [魂魄刻印] on hit:

- **[#横扫][横扫]**: attacks a 180° forward arc; after a short delay, shadows appear on both flanks in front and echo the sweep inward.
- **[#冲刺][冲刺]**: dashes forward after wind-up, damaging targets along the path; after a short delay, shadows appear behind both flanks and echo the dash in parallel.
- **[#劈砍][劈砍] (Triple slash, escalating planar damage)**: slashes a single target 1–3 times, adding **`+0 / +12 / +24`** temporary planar damage on hits **1 / 2 / 3**.

</div>

### Hit Reactions: Blink, Ranged Counter & Summoning Woven Nightmares {#特殊机制-编织生命}

<div class="archive-rules">

- **Hit blink** While fighting solo in Phase One, each unredirected hit that deals actual damage adds 1 shadow stack (darkening her visuals; decays 1 stack every **4 seconds**); at **4 stacks** she performs an invincible burrow blink within **10 units** (about **0.9 seconds**). Mid-combo, she finishes the current slash with super armor, cancels remaining swings, and blinks immediately.
- **Ranged counter** when hit by an eligible enemy from **> 4 units** (independent **1.0-second** CD), fires a straight non-homing Ghost Fire at speed **24.5** (3.5× normal Ghost Fire speed).
- **Summoning Woven Nightmares** taking a single hit `≥ 10` from a player or direct follower has a **40%** chance to summon a [编织梦魇] nearby (3s CD, halved in Caves). Lit `Queen's Torch` burns Woven Nightmares directly within 10 units; see [Woven Nightmare](#def-编织梦魇).

</div>

## P2: Phase Two Transition & Head-Body Split {#p2-阶段-女王馈赠}

<div class="phase-condition">

**P1 near-death triggers a ~21-second phase transition.** Spawns **2 early P2 [沐尹荒]** nearby to fight immediately and join the encirclement once P2 starts.

</div>

### Transition & Four-Unit Roles {#shadow-transition}

<span id="shadow-p2-roles" class="dst-anchor"></span>

After transition, Mangmire splits into floating head **Mang** (wearing `Sage's Masque`, 1000 HP, ignores terrain) and headless body **Mire**, maintaining up to 4 encircling [沐尹荒]:

<ComparisonTable label-id="shadow-p2-roles" class="shadow-role-table">

| Unit | Combat Role | Damage & Behavior Rules |
| :--- | :--- | :--- |
| Floating Head "Mang" | Resummons shadows, commands encirclement, standard shots & charged salvos | Walks 3.0 / runs 5.0 over obstacles; heals `5 × recovery mult` HP/s; **reaching zero HP ends the fight** |
| Headless Body "Mire" | Relentlessly chases targets with Sweep, Dash & Triple Slash | Immune to direct HP loss, transfers **50%** of damage taken to the head; joins 4-hit swaps |
| [沐尹荒] (P2 Shadows) | 14-unit encirclement, melee marking & Ghost Fire relays | Targetable and killable (default 250 HP, 40s resummon); affected by Invisible Presence; joins 4-hit swaps |
| [编织梦魇] | Summoned on head (80%/5s) or body (40%/3s) hits, crawls to heal head | Burned directly by a lit `Queen's Torch` within 10 units; active kills no longer spawn shadow creatures |

</ComparisonTable>

### Standard Attacks: Shadow Encirclement & Hit Swaps {#合围与补充影子}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_hym.webp" 
  caption="Encircling Erimgnams (left) and pursuing headless body (bottom)" 
  width="320px"
/>

<div class="archive-copy">

- **14-unit encirclement & replenishment**: the head positions 4 P2 [沐尹荒] on a **14-unit** ring around the player; they break formation to melee when approached, and the head resummons 1 every **40 seconds** when below cap.
- **Hit swap**: in P2, the head, body, and each P2 [沐尹荒] count hits independently; whenever any unit reaches **4 stacks**, it swaps coordinates with a random idle living ally on the field with about **0.9 seconds** of invincibility.

</div>
</div>

### Special Attacks: Shots, Salvos & Ghost Fire Relay {#鬼火传递}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/shadowmem-ghost-fire-relay.webm"
  caption="Ghost Fire relaying between P2 head, body, and shadows"
  width="320px"
  :intrinsic-width="960"
  :intrinsic-height="540"
/>

- **Standard shot cycle**: the head fires a homing Ghost Fire every **6.0 seconds** on the surface or **3.0 seconds** in the Caves (including a **1s** wind-up counted within the cycle), dealing base damage from [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印) (default **10**) at speed **7.0** with **15.0s** max lifetime; players within **1.8 units** of a projectile are hit.
- **Charged salvo**: every **6.0 seconds** (**12.0 seconds** while understaffed and regrouping), the head stores 1 extra Ghost Fire up to a cap of **`1 (head) + living body (1) + living P2 shadows`** (max **6**); once full, fires them consecutively at **0.25-second** intervals on the next normal attack.
- **Relay & recall**: against players, Ghost Fire relays between allies in turn after a brief delay and disappears upon returning to the head; once **`≥ 10`** homing Ghost Fires are airborne at once, that batch returns directly to the head on its next hop.
- **Parry compatibility**: all hostile Ghost Fires support external parries/interceptions; parried projectiles disappear harmlessly without dealing damage, detonating marks, or triggering Soul Echo.

</div>

### Hit Reactions, Recovery & Reattachment {#恢复与接头}

<div class="archive-rules">

- **Shadow rescue & ranged counter** hitting the head pulls shadows off the ring to assist; head, body, and P2 shadows all retain the **> 4-unit** ranged counter (independent 1.0s CD, straight speed-24.5 non-homing Ghost Fire).
- **Self-healing & reattachment** the head regenerates **`5 × recovery mult`** HP/s; losing player aggro for over **40 seconds** reattaches the body and reverts to P1.

</div>

## Soul Mark & Ghost Fire Detonation {#特殊机制-灵魂驾驭}

<div class="section-lead">

Mangmire's side stacks [魂魄刻印] with melee and detonates with [鬼火]; the detonator gains [闪萤] (formerly Shining Mark) equal to stacks and counts as having maxed [灵魂实体专精].

</div>

<span id="def-闪耀刻印" class="dst-anchor"></span>

<div class="flow-strip" aria-label="Mark synergy flow">

1. Melee applies Soul Mark
2. Ghost Fire detonates
3. Caster gains Glimmerflies

</div>

1. **Melee stack count**: hits from main body, detached body, or [沐尹荒] apply `1 + living shadows + living body` stacks of [魂魄刻印] (excluding Woven Nightmares; 3 stacks full P1, 6 stacks full P2); applied [魂魄刻印] always glows with light (and becomes a planar mark while a Shadow Rift is open).
2. **Detonation & payoff**: damaging Ghost Fires detonate marks and grant equal [闪萤] to the launcher (see [Status Effects: Glimmerflies](/en/mechanics/statuses#def-闪萤) for evasion and recovery).

## Optional Combat Settings {#shadow-settings}

<div class="section-lead">

All options below are off by default and raise P2 difficulty when enabled. See [Server Settings](/en/mechanics/settings#荒尹沐) for full options.

</div>

<div class="archive-rules">

- **Mangmire: Always in Sync** P2 headless body keeps commanding 2 extra echoing shadows (non-autonomous).
- **Mangmire: Invisible Presence** when enabled, players with normal Sanity (neither insane, wearing Nightmare Amulet, nor in Lunacy) not only cannot see P2 [沐尹荒] and [编织梦魇], but cannot target them or force-attack them with F.
- **Mangmire: Soul Dissipation** when main body, P2 head, body, or P2 shadow takes `≥ 10` single-hit damage from a player or direct follower (1.0s CD each), rolls to fire 1 extra relay Ghost Fire to an ally (P1 shadows excluded).
- <span id="shadow-soul-echo" class="dst-anchor"></span>**Mangmire: Soul Echo**: when Mangmire's Ghost Fires hit a living non-ally (homing, body-block, or ranged counter), rolls to spawn 1 autonomous P2 [沐尹荒] beside the victim; absorbed or parried Ghost Fires do not trigger this.

</div>

## Whispers & World Impact {#其他机制}

<div class="archive-rules">

- **Whispers, screen distortion & boss music** In combat with hostile Mangmire, local whispers, screen distortion effects, and boss music trigger on the client. Under `ESC → Options → Mangem Mod Settings`, `Screen Distortion` can be set to "Reduced" (whispers only) or "Off" (disables both), and boss music can be toggled separately; see [Interface, Keys & Guide](/en/mechanics/interface#audio-visual).
- **Herald of Tenebrau** while Mangmire is present, masked creatures whisper regardless of rifts or Caves; when a masked creature kills an eligible target, a Herald of Tenebrau (seen as Void Masque by players without Shadow Affinity) spawns immediately to parasitize it.

</div>

## Death & Drops {#荒尹沐-死亡}

At zero head HP, the Shadow Queen recombines and claims her body, dropping:

<ComparisonTable label-id="荒尹沐-死亡" class="drop-table">

| Drop | Qty | Condition |
|--------|:----:|------|
| `Fragile Rose` (ground) | 1 | Guaranteed |
| `Pure Horror` | 1 | Guaranteed |
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| `Nightmare Fuel` | +1 | Surface (non-Caves) |
| [无主的先驱] | +1 | **Caves** |

</ComparisonTable>

## [#无主的先驱]<DSTIcon icon="mem_herald" />Hostless Herald {#无主的先驱}

Non-stackable with no durability loss, obtained from: ① guaranteed 1 from defeating [荒尹沐] in the Caves; ② guaranteed 1 from hibernating [友善的荒尹沐] (or haunting [先驱意志] as a ghost). *Note: wild vanilla Void Masques (Heralds of Tenebrau) do not drop this item.*

### Uses {#三大正式用途}

1. **Revive follower**: give to a grounded [芒芒的尸体] to revive [友善的荒尹沐] (uses a follower slot; see [Follower Slots](/en/mechanics/followers#follower-lifecycle)).
2. **Dreadsaw upgrade**: give to [电锯惊魂] to permanently upgrade it to "Roaring Dreadsaw"; see [8 Dreadsaw Forms](/en/mechanics/equipment#电锯升级).
3. **Transform masks**: hold and right-click (`Transform Mask`) any of **18 unequipped vanilla masks** to consume both and forge an [替身面具] with 10 durability; see [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts#def-替身面具).

</section>

## Mangmire Derivatives {#荒尹沐衍生}

### [#沐尹荒]<DSTIcon icon="shadowmem_minion" />Erimgnam {#沐尹荒}

Shadows summoned by Mangmire. P1 shadows wear faceless parasite masks, echo attacks while invincible, and never join the Ghost Fire relay; P2 encircling shadows act autonomously, join hit swaps and Ghost Fire relays, and follow [Shadow Rift Effects](#shadow-attributes) and [Invisible Presence](#shadow-settings).

<CreatureDossier 
  title="Erimgnam (P2 Encircling Shadow)"
  image="/shadowmem_minion.webp"
  :stats="[
    { label: 'Health', value: '250 (configurable; P1 shadows stay invincible)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '68'},
    { label: 'Physical Defense', value: '0' },
    { label: 'Planar Offense/Def', value: 'Shadow Rift open +10/+10, closed 0/0' },
    { label: 'Move Speed', value: 'P1 fixed · P2 Walk 3.0 / Run 4.0 (floats over obstacles)' },
    { label: 'Attack Range', value: 'P1 2.0 / P2 2.5 – 3.0' },
    { label: 'Attack Period', value: '3.0 s' },
    { label: 'Sanity Aura', value: '-40 / min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Players > Lunar faction' },
    { label: 'Traits', value: 'Dynamically gains planar stats & resistance while Shadow Rifts are open\nP2 features ranged counter and hit swaps\nImmune to freeze/sleep/burn/teleport/electric stun; ignores terrain and entity collisions' }
  ]"
/>

### [#编织梦魇]<DSTIcon icon="stalker_minion" />Woven Nightmare {#编织梦魇}

Has **1** HP (30s max lifetime) and **3.0** speed; crawls toward Mangmire (`< 2` units) to self-destruct, healing her for **`50 × recovery mult`** HP with an **80%** chance (on an **8-second** internal CD) to spawn 1 shadow creature lasting **45 seconds** (Crawling Nightmare / Nightmarebeak / Lurking Nightmare on surface, Ink Blight in Caves; initially targets living players within 30 units).

- **Queen's Torch 10-unit incineration**: when a lit `Queen's Torch` is within **10 units**, Woven Nightmares are destroyed immediately upon emerging — **healing nothing and spawning zero shadow creatures**.
- **No active-kill penalty**: unlike the old version, killing Woven Nightmares directly no longer spawns shadow creatures.
- **Invisible Presence**: also governed by [Invisible Presence](#shadow-settings); when off, it is visually translucent at high Sanity and requires force-attacking.

### [#被侵蚀的虚影]<DSTIcon icon="shadow-gestalt" />Corrupted Gestalt (Legacy Compatibility) {#被侵蚀的虚影}

Cave Mangmire now always drops [无主的先驱]. Legacy [被侵蚀的虚影] remaining in older saves retain full compatibility (no spoilage, stacks to 20):

- Give to [芒芒的尸体] to revive [友善的荒尹沐], or give to [电锯惊魂] to upgrade it to "Roaring Dreadsaw" (equivalent to [无主的先驱]).
- Eating it as a player deals <DST icon="sanity">-15</DST> Sanity and grants **480 seconds** of [三个灵魂] (see [Status Effects](/en/mechanics/statuses#def-三个灵魂)); non-players eating it take 500 armor-piercing damage and spawn 1 Greater Gestalt and 1 Nightmarebeak.

<span id="def-三个灵魂" class="dst-anchor"></span>
