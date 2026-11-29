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

<script setup>
import PhaseRail from '../../.vitepress/theme/components/PhaseRail.vue'
</script>

# [#荒尹沐]Mangmire {#荒尹沐}

[#暗影位面寄生]After [暗影位面寄生] triggers (or active corruption via `King's Staff`), [芒芒的尸体] completes a **7-second** countdown and a **31.2-second** pure-shadow resurrection circle ritual to awaken as the boss **Mangmire** (in P2 her headless body is "Mire" and floating head is "Mang"). See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for parasitism and `Queen's Torch` 16-unit blocking rules.

<section class="shadow-combat">

Mangmire's fight spans two phases. In P1, she fights in melee with Shadow Reaper (featuring triple-slash escalating planar damage and a 4-hit invincible blink) while shadows echo her moves after a delay. During the transition after P1 collapses into near-death, 2 early P2 shadows spawn to fight freely; roughly **24 seconds** after collapse, the P2 entrance begins, splitting at the end of the entrance animation into floating head "Mang" and body "Mire" for P2. In P2, the head orchestrates encirclement, constant 6-second charged salvos, and Ghost Fire that relays across head, body, and shadows; **only the floating head counts 4 hits independently to trigger swaps** (with the headless body and shadows serving as swap partners).

**P2 is decided by the head's Health.** The body takes no direct HP loss and transfers 50% of damage taken to the head; reducing the head to zero HP ends the fight.

Numbers below assume default settings; the enhancement toggles in [Optional Enhancement Settings](#shadow-settings) at the end of the page are off by default and can be skipped on a first-time run.

<PhaseRail label="Mangmire fight phases" :phases="[{ id: 'p1-阶段-同步率100', label: 'P1 · Melee & Hit Blink', note: 'Shadow Reaper triple slash, echoing shadows & 4-hit invincible burrow blink', span: 1, tone: 'p1' }, { id: 'p2-阶段-女王馈赠', label: 'P2 · Split & Ghost Fire', note: '2 early shadows in transition; head-body split, charged mark salvos, head hit swaps, and defeating the floating head wins', span: 1, tone: 'p2' }]" :links="[{ id: 'shadow-attributes', label: 'Base Stats' }, { id: '特殊机制-灵魂驾驭', label: 'Mark Synergy' }, { id: '荒尹沐-死亡', label: 'Drops' }, { id: '荒尹沐衍生', label: 'Derivatives' }, { id: 'shadow-settings', label: 'Optional Settings' }]" />

## Base Stats & Traits {#shadow-attributes}

<CreatureDossier 
  title="Mangmire"
  image="/shadowmem.webp"
  :stats="[
    { label: 'Health', value: '1000 (P1 / P2 separate, configurable)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '38 (holding Shadow Reaper)'},
    { label: 'Physical Defense', value: '20% (from worn Sage\'s Masque)' },
    { label: 'Planar Damage', value: 'Shadow Reaper base 18 + triple slash +0/+12/+24 (+10 more for P1 body & P2 headless body while Shadow Rift open, 28 base total)' },
    { label: 'Planar Defense', value: 'No rift 0 → Shadow Rift open +10' },
    { label: 'Move Speed', value: 'P1 Walk 3.0 / Run 4.0 · P2 Head Walk 3.0 / Run 5.0' },
    { label: 'Attack Range', value: '2.5 – 3.0' },
    { label: 'Attack Period', value: '3.0 s' },
    { label: 'Sanity Aura', value: '-40 / min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Shadow Rift open: 0.9× damage taken from Shadow-aligned attackers / 1.1× damage dealt to Lunar-aligned targets' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Current attackers > Lunar faction > Players' },
    { label: 'Traits', value: 'All units gain Planar Entity Resistance & +10 planar defense while Shadow Rift is open; only P1 body & P2 headless body gain +10 planar damage\nSmall humanoid hitbox\nP1 heals 5% × recovery mult HP every 5s out of combat (P2 uses head self-healing table); immune to freeze/sleep/burn/teleport/electric stun\nExplosion resistance; counts as a masked creature and shares masked pack aggro' }
  ]"
/>

### Shadow Rift Effects & Pure-Shadow Resurrection Circle {#动态暗影裂隙亲和}

<div class="archive-rules">

- **Shadow Rift bonuses** When no Shadow Rift is open, Mangmire's side carries **no Planar Entity Resistance** and **0 / 0** base planar offense/defense bonuses; as soon as a Shadow Rift opens, all units (P1 body, P2 floating head, headless body, and [沐尹荒]) gain Planar Entity Resistance, **+10 planar defense**, **0.9×** damage taken from Shadow-aligned attackers, and **1.1×** damage dealt to Lunar-aligned targets, while **`+10` planar damage applies only to the P1 body and P2 headless body** (the P2 floating head and [沐尹荒] do not receive this planar damage bonus). Hostile [魂魄刻印] **applied or restacked** while a rift is open also upgrades to a planar mark — melee hits and player-homing magenta Ghost Fire check rift state **on hit**, while bouncing magenta Ghost Fire aimed at non-players locks its mark type **on launch** (existing marks on the field do not auto-upgrade mid-duration when a rift opens).
- **31.2-second pure-shadow resurrection circle** Once the 7-second Shadow Parasitism countdown ends, the corpse enters an invincible, untargetable awakening ritual (expanding the shadow circle over roughly 1.3 seconds) — the inner **4-unit** ring continuously applies vanilla miasma (0.4× slow, 2 HP drain every 2 seconds, and vision dimming; goggles/mounting negate the slow, and miasma-resistant gear negates the HP drain); 1 **non-persistent** shadow rift tears open on each flank (beginning to close and vanish after roughly **8 seconds**), each spitting out 1 `Nightmarebeak` lasting **45 seconds** after 2.5 seconds to harass players; at **31.2 seconds**, the main body erupts upright and summons 2 P1 shadows, launching players and followers inside **`< 4` units** airborne and pushing those in the **`4–8`-unit** mid ring back, then drops invincibility once the stand-up animation finishes to begin combat.

</div>

## P1: Melee & Hit Blink {#p1-阶段-同步率100}

<div class="phase-condition">

**Head and body joined, equipped with `Shadow Reaper` (38 physical + 18 planar; gains `+10` bonus planar damage while a Shadow Rift is open) upon awakening.** 2 P1 [沐尹荒] wear faceless parasite masks, stay invincible and untargetable, appear only to echo moves, and vanish while invincible immediately after swinging.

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

Each melee attack randomly chooses one of the three moves below, each applying [魂魄刻印] on hit:

- **[#横扫][横扫]**: attacks a 180° forward arc; after a short delay, shadows appear on both flanks in front and echo the sweep inward.
- **[#冲刺][冲刺]**: dashes forward after wind-up, damaging targets along the path; after a short delay, shadows appear behind both flanks and echo the dash in parallel.
- **[#劈砍][劈砍] (Triple slash, escalating planar damage)**: slashes a single target 1–3 times, adding **`+0 / +12 / +24`** temporary planar damage on swings **1 / 2 / 3**.

</div>

### Hit Reactions: Blink, Ranged Counter & Summoning Woven Nightmares {#特殊机制-编织生命}

<div class="archive-rules">

- **Hit blink** In Phase One, each real direct hit on the joined body that would have dealt HP loss (still counting as 1 stack even if reduced to 0 at settlement, including hits mitigated by [Soul Persist](#shadow-soul-continuation)) adds 1 shadow stack (darkening her visuals; decays 1 stack every **4 seconds**); at **4 stacks**, she searches for a valid landing spot within `≤ 10` units on each axis (up to roughly **14.1 units** straight-line) and performs an invincible burrow blink (about **0.9 seconds**; skips if no valid spot exists). Mid-combo, she finishes the current slash with super armor, cancels remaining swings, and blinks immediately.
- **Ranged counter** when hit by an eligible enemy from **> 4 units** (independent **1.0-second** CD), fires a straight non-homing Ghost Fire at speed **24.5** (3.5× normal Ghost Fire speed).
- **Summoning Woven Nightmares (P1 rules)** When the P1 body takes a single hit `≥ 10` from a player or direct follower, it has a **40%** chance to summon a [编织梦魇] nearby (**3-second** CD, halved to **1.5 seconds** in the Caves). Lit `Queen's Torch` incinerates Woven Nightmares directly within 10 units; see [Woven Nightmare](#def-编织梦魇) for summon-kill backlash rules.

</div>

## P2: Phase Two Transition & Head-Body Split {#p2-阶段-女王馈赠}

<div class="phase-condition">

**P2 entrance begins roughly 24 seconds after P1 collapses into near-death, splitting head and body when the entrance animation finishes.** Spawns **2 early P2** [沐尹荒] nearby during transition to fight freely, joining the encirclement once P2 starts; saving and reloading mid-transition or mid-emergence preserves surviving vanguard shadows, resuming P2 emergence as soon as both a player is present on the shard and the boss is awake (starting immediately on load if both already hold, or once the remaining condition is met; saving mid-emergence replays the entrance animation from the start before completing the head-body split).

</div>

### Transition & Four-Unit Roles {#shadow-transition}

<span id="shadow-p2-roles" class="dst-anchor"></span>

After transition, Mangmire splits into floating head **Mang** (wearing `Sage's Masque`, default 1000 HP, ignores terrain) and headless body **Mire**, dynamically maintaining up to 4 encircling [沐尹荒] based on active summon count:

<ComparisonTable label-id="shadow-transition" class="shadow-role-table">

| Unit | Combat Role | Damage & Behavior Rules |
| :--- | :--- | :--- |
| Floating Head "Mang" | Resummons shadows, commands encirclement, standard shots & charged mark salvos | Walks 3.0 / runs 5.0 floating over obstacles; self-healing scales down by active summons (**0 / 1 / ≥ 2** → **`5 / 2.5 / 0 × mult`/s**); **only the floating head counts 4 hits independently to swap**; **reaching zero HP ends the fight** |
| Headless Body "Mire" | Relentlessly chases targets with Sweep, Dash & Triple Slash | Immune to direct HP loss, transfers **50%** of damage taken to the head; **does not accumulate swap stacks**, serving only as a swap partner; gains **+10 planar damage** while Shadow Rift is open |
| [沐尹荒] (P2 Shadows) | Dynamically shrinking encirclement around a player target (14 / 11 / 8 units), melee marking & Ghost Fire relays | Effective replenishment cap **`max(0, 4 - active summons)`**, tiered resummon at **35 / 24 / 16 / 12 seconds** when understaffed; killable (default 250 HP), can be enhanced by [Mind Blockade](#shadow-cognitive-blockade); **does not count stacks independently**, serving only as a swap partner; gains **+10 planar defense** (plus Planar Entity Resistance and rift affinity, with no planar damage bonus) while rift is open |
| [编织梦魇] | P2 head and body hits share the head's **80% / 5-second** (**2.5-second** in Caves) summon CD | Crawls to head to heal; in P2 **must sacrifice 1 available shadow in place** to transform into a shadow creature; incinerated within 10 units by a lit `Queen's Torch`; killing its summon deals backlash true damage to the boss |

</ComparisonTable>

### Standard Attacks: Shadow Encirclement & Hit Swaps {#合围与补充影子}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_hym.webp" 
  caption="Encircling Erimgnams (left) and pursuing headless body (bottom)" 
  width="320px"
/>

<div class="archive-copy">

- **Dynamic replenishment cap, shrinking encirclement & tiered replenishment**: the effective replenishment cap for formation P2 shadows is **`max(0, 4 - active summons)`** (shadow creatures summoned by Woven Nightmares occupy replenishment slots); encirclement forms around a player target with radius shrinking by living formation shadows — **`≥ 4` shadows: 14 units**, **`3` shadows: 11 units**, **`≤ 2` shadows: 8 units**, breaking formation to melee when approached or if aggro switches to a valid non-player target. When understaffed by **1 / 2 / 3 / 4** shadows, resummons 1 every **35 / 24 / 16 / 12 seconds** respectively (scaling remaining timer proportionally if the deficit changes).
- **Head-exclusive hit swap**: in P2, **only the floating head "Mang" counts hits**; the headless body and formation P2 [沐尹荒] can be pulled to swap. Each real direct hit on the floating head that would have dealt HP loss (still counting as 1 stack even if reduced to 0 at settlement, including hits mitigated by [Soul Persist](#shadow-soul-continuation)) adds 1 stack (decaying 1 stack every 4 seconds); at **4 stacks**, it swaps coordinates with 1 random living, swappable headless body or formation P2 [沐尹荒] on the field (allies mid-attack or mid-hit can also be chosen, provided a valid partner and landing spot exist; skips if no candidate exists), granting both roughly **0.9 seconds** of invincibility.

</div>
</div>

### Special Attacks: Shots, Salvos & Ghost Fire Relay {#鬼火传递}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/shadowmem-ghost-fire-relay.webm"
  caption="Ghost Fire relaying between P2 head, body, and shadows"
  width="320px"
  :intrinsic-width="640"
  :intrinsic-height="360"
/>

- **Standard shot cycle**: the head fires a standard Ghost Fire every **6.0 seconds** on the surface or **3.0 seconds** in the Caves (including a **1-second** charge wind-up counted within the cycle; suppressed during transition entrance animation), with base damage following [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印) (default **10**), detonating [魂魄刻印] on hit. Against players, fires a homing relay Ghost Fire (speed **7.0**, **15.0-second** max lifetime, hitting players within **1.8 units**).
- **Constant 6-second charged mark salvo**: the head **constantly stores 1 magenta mark Ghost Fire every 6.0 seconds** (unlike the old version, no longer doubling to 12 seconds when understaffed); at the start of each cycle, the cap is snapshotted from living units as **`1 (head) + body + all P2 shadows`** (6 at full default roster). Once full, fires them consecutively at **0.25-second** intervals after the next standard shot:
  - **Magenta mark Ghost Fire**: deals **0.5×** standard Ghost Fire damage (default **5**), applying **1 stack** of [魂魄刻印] on hit **without detonating**; if another player body-blocks its path toward a player target, **it pierces to resolve 1 hit on the blocker without dissipating** (continuing toward its original target).
- **Shared bounce rule against non-player targets**: whether firing standard shots (detonating marks) or magenta mark salvos (resolving base damage first, then applying 1 stack of [魂魄刻印] without detonating only if the target survives and is an eligible soul source, excluding soulless creatures like clockworks), targeting a **non-player creature** converts both into bouncing Ghost Fire with **at most 5 additional bounces** after the first hit.
- **Relay, 12-hop return & batch recall**: against players, Ghost Fire relays in turn across allies after a brief delay and disappears upon returning to the head; a single projectile reaching **12 hops** is forced back to the head to be absorbed; once airborne homing Ghost Fires reach **`≥ 10`** (threshold increases with [Soul Persist](#shadow-soul-continuation)), the active batch returns early to the head on its next hop.
- **Parry compatibility**: all hostile Ghost Fires support external parries/interceptions; parried projectiles disappear harmlessly without dealing damage or detonating marks.

</div>

### Hit Reactions, Recovery & Reattachment {#恢复与接头}

<div class="archive-rules">

- **Shadow rescue & ranged counter** hitting the head suggests the attacker as a target (to one randomly selected formation shadow for a player or direct-follower hit, or to all living formation shadows for another valid enemy), which pulls a shadow off the ring to assist only if it has no current target; head, body, and P2 shadows all retain the **> 4-unit** ranged counter (independent 1.0s CD, straight speed-24.5 non-homing Ghost Fire).
- **P2 Woven Nightmare shared cooldown** When the P2 floating head or headless body takes a single hit `≥ 10` from a player or direct follower, both share the head's **80% chance, 5-second cooldown** (**2.5 seconds** in the Caves) to summon [编织梦魇].
- **Self-healing (scales down with summons) & 46-second reattachment** The head's self-healing steps down dynamically by active summon count — **`5 × recovery mult`/s** at **0** summons, **`2.5 × recovery mult`/s** at **1** summon, and **halted (`0/s`)** at **`≥ 2`** summons; losing player aggro for over **46 seconds** reattaches the body and reverts to P1.

</div>

## Soul Mark & Ghost Fire Detonation {#特殊机制-灵魂驾驭}

<div class="section-lead">

Mangmire's side stacks [魂魄刻印] with melee and detonates with [鬼火]; hostile detonations unify around the living boss body, scale high max HP through a soft cap, and halve mark-kill healing, [闪萤] healing, and evasion.

</div>

<span id="def-闪耀刻印" class="dst-anchor"></span>

<div class="flow-strip" aria-label="Mark synergy flow">

1. Melee / magenta Ghost Fire stacks marks
2. Standard Ghost Fire detonates
3. Resolves on boss body & grants Glimmerflies

</div>

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-soul-mark-detonation.webm"
  caption="Mangmire stacking Soul Marks and detonating 10 stacks with standard Ghost Fire"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

1. **Melee stack count**: melee hits from main body, detached body, or [沐尹荒] apply `1 + living formation shadows + living body` stacks of [魂魄刻印] (counting formation boss shadows only, excluding [编织梦魇]; 3 stacks full P1, 6 stacks full P2); applied [魂魄刻印] emits light (and upgrades to a planar mark while a Shadow Rift is open).
2. **Unified hostile detonation rules**: detonating standard Ghost Fires trigger marks under the following unified hostile rules (for player and friendly follower rules, see [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) and [Glimmerflies](/en/mechanics/statuses#def-闪萤)):
   - **Anchored to living boss body**: whenever any member of Mangmire's side detonates a mark, lost-HP calculation plus kill-healing / [闪萤] rewards route to the currently living boss body (P1 body or P2 floating head, falling back to the detonator itself if no boss is alive), counting as maxed [灵魂实体专精].
   - **Hyperbolic soft cap at high max HP**: when the anchored unit's max Health is **`> 1000`**, lost Health scales via $\text{Lost HP} \times \dfrac{2000}{\text{Max HP} + 1000}$ before multiplying by the mark factor (preventing one-shot bursts at inflated HP settings).
   - **Planar mark hybrid damage**: if that [魂魄刻印] has upgraded into a planar mark, hostile detonation resolves as a **50% physical + 50% planar** hybrid (governed by whether that mark itself is already planar, not revoked immediately if a Shadow Rift subsequently closes).
   - **Halved hostile healing & evasion**: hostile boss mark-kill healing, as well as [闪萤] expiry/overflow healing and per-stack evasion gained by the hostile boss body, are all **halved** — **2.5%** evasion per stack, capped at **25%** at 10 stacks.

</div>
</div>

## Whispers & World Impact {#其他机制}

<div class="archive-rules">

- **Whispers, visual interference & boss music** In combat with hostile Mangmire, local whispers, visual interference effects, and boss music trigger on the client. Under `ESC → Options → Mangem Mod Settings`, `Visual interference` can be set to "Reduced" (whispers only) or "Off" (disables both), and `Boss battle music` can be toggled separately; see [Interface, Keys & Guide](/en/mechanics/interface#audio-visual). *Note: adjusting `Visual interference` affects purely visual anomalies only and does not bypass the combat mechanics of [In Lockstep](#shadow-always-sync).*
- **Herald of Tenebrau** while Mangmire is present, masked creatures whisper regardless of rifts or Caves; when a masked creature kills an eligible target, a Herald of Tenebrau (seen as Void Masque by players without Shadow Affinity) spawns immediately to parasitize it.

</div>

## Death & Drops {#荒尹沐-死亡}

At zero head HP, the Shadow Queen recombines and claims her body, dropping:

<ComparisonTable label-id="荒尹沐-死亡" class="drop-table">

| Drop | Qty | Condition |
|--------|:----:|------|
| `Flower` (ground rose) | 1 | Guaranteed |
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
2. **Dreadsaw upgrade**: give to [电锯惊魂] to permanently upgrade it to "Roar-Driven Dreadsaw"; see [8 Dreadsaw Forms](/en/mechanics/equipment#电锯升级).
3. **Transform masks**: hold and right-click (`Transform Mask`) any of **18 unequipped vanilla masks** to consume both and forge an [替身面具] with 10 durability; see [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#def-替身面具).

</section>

## Mangmire Derivatives {#荒尹沐衍生}

### [#沐尹荒]<DSTIcon icon="shadowmem_minion" />Erimgnam {#沐尹荒}

Shadows summoned by Mangmire. P1 shadows wear faceless parasite masks, only echo moves, vanish while invincible after swinging, and never join Ghost Fire relays; P2 encircling shadows act autonomously, join Ghost Fire relays, and serve as swap partners for the floating head (not counting swap stacks independently), governed by [Shadow Rift Effects](#shadow-attributes) and can be enhanced by [Mind Blockade](#shadow-cognitive-blockade).

<CreatureDossier 
  title="Erimgnam (P2 Encircling Shadow)"
  image="/shadowmem_minion.webp"
  :stats="[
    { label: 'Health', value: '250 (configurable; P1 shadows stay invincible)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '68'},
    { label: 'Physical Defense', value: '0' },
    { label: 'Planar Offense/Def', value: 'Shadow Rift open 0 / +10 (planar defense only, no planar damage), closed 0 / 0' },
    { label: 'Move Speed', value: 'P1 fixed · P2 Walk 3.0 / Run 4.0 (floats over obstacles)' },
    { label: 'Attack Range', value: 'P1 2.0 / P2 2.5 – 3.0' },
    { label: 'Attack Period', value: '3.0 s' },
    { label: 'Sanity Aura', value: '-40 / min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Hit retaliation & boss rescue first; autonomous search prioritizes nearby players & lunar faction (4u with leader, 20u without)' },
    { label: 'Traits', value: 'Gains Planar Entity Resistance & +10 planar defense while Shadow Rift is open (no +10 planar damage)\nP2 features ranged counter and serves as floating-head swap partner (does not count stacks independently)\nImmune to freeze/sleep/burn/teleport/electric stun; ignores terrain and entity collisions' }
  ]"
/>

### [#编织梦魇]<DSTIcon icon="stalker_minion" />Woven Nightmare {#编织梦魇}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-woven-nightmare.webm"
  caption="Woven Nightmare crawling to Mangmire to summon a Nightmarebeak, and instant incineration within 10 units of a lit Queen's Torch"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

Has **1** HP (30s max lifetime) and **3.0** speed; crawls toward Mangmire (`< 2` units) to self-destruct and sacrifice itself, healing her for **`50 × recovery mult`** HP with an **80%** chance (on an **8-second** internal CD) to spawn 1 shadow creature lasting **45 seconds** (Crawling Nightmare / Nightmarebeak / Lurking Nightmare on surface, Ink Blight in Caves; initially targets living players within 30 units):

- **P2 sacrifice transformation**: when triggering a summon in P2, must consume **1** available formation P2 [沐尹荒] on the field to transform in place into the shadow creature; if no available shadow exists, heals only without summoning or resetting the 8-second CD (in P1, summons directly at the Woven Nightmare's spot without consuming a shadow).
- **Summon-kill backlash**: when a player or third party actively kills a shadow creature summoned by Woven Nightmare, deals armor-piercing backlash true damage to the living Mangmire body (avoided if the boss is invincible; natural expiry or despawning after players move out of range does not trigger):

$$\text{Backlash True Damage} = \frac{\text{Summon Max HP}}{20} + 50 \times \text{Recovery Multiplier}$$

- **Queen's Torch 10-unit incineration**: when a lit `Queen's Torch` is within **10 units**, Woven Nightmares are destroyed immediately upon emerging (and rechecked whenever free to act) — **healing nothing and spawning zero shadow creatures**.
- **No active-kill penalty**: unlike the old version, killing Woven Nightmares directly no longer spawns shadow creatures.
- **Sanity visibility**: by default, fades visually along the Sanity/Enlightenment curve and remains force-attackable when lucid; can be enhanced by [Mind Blockade](#shadow-cognitive-blockade).

</div>
</div>

### [#被侵蚀的虚影]<DSTIcon icon="shadow-gestalt" />Corrupted Gestalt (Legacy Compatibility) {#被侵蚀的虚影}

Cave Mangmire always drops [无主的先驱]. Legacy [被侵蚀的虚影] remaining in older saves retain full compatibility (no spoilage, stacks to 20):

- Give to [芒芒的尸体] to revive [友善的荒尹沐], or give to [电锯惊魂] to upgrade it to "Roar-Driven Dreadsaw" (equivalent to [无主的先驱]).
- Eating it as a player deals <DST icon="sanity">-15</DST> Sanity and grants **480 seconds** of [三个灵魂] (see [Status Effects](/en/mechanics/statuses#def-三个灵魂)); non-players eating it take 500 armor-piercing damage and spawn 1 Greater Gestalt and 1 Nightmarebeak.

<span id="def-三个灵魂" class="dst-anchor"></span>

## Optional Enhancement Settings (Off by Default) {#shadow-settings}

<div class="section-lead">

The enhancement toggles below are **not standing mechanics**—all are off on a default server and can be skipped on a first-time run. Only Mind Blockade and Wisp Overflow (**50%**) are enabled on the **Hard** preset, while In Lockstep, Soul Persist, and Soul Echo stay off across all presets. See [Server Settings](/en/mechanics/settings#荒尹沐) for full options.

</div>

<details class="archive-disclosure">
<summary><span id="shadow-always-sync" class="dst-anchor"></span><span id="def-寄生幻影" class="dst-anchor"></span><DSTIcon icon="shadowmem_minion" />Mangmire: In Lockstep (Parasitic Phantom)<span class="disclosure-description">Projects &amp; materializes Parasitic Phantoms underfoot with P2 borrowed echoes · Off on all presets (manual enable)</span></summary>
<div class="archive-disclosure-body">

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/rysx_web.webm"
  caption="In Lockstep: Parasitic Phantom foot-shadow projection, materialization, flanking, and borrowed echo attacks"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Multiplayer pressure toggle: when enabled, projects and materializes **Parasitic Phantoms** beneath players' feet (unlike the old version, no longer grants constant extra echoing shadows to the P2 headless body).

- **P1 / P2 echo split**: P1 keeps its regular 2 echoing shadows; **only the P2 headless body**, when using Sweep or Dash, draws up to **2** [寄生幻影] within **35 units** to echo the attack (**strictly prioritizing unmaterialized foot shadows**, falling back to unborrowed, fully spawned materialized phantoms only if needed).
- **Per-player slots & materialization cadence**: while the boss is in combat, continually re-selects up to **4** living players within **30 units** across all fighting Mangmires on the shard sharing this four-player cap (prioritizing the primary target and closer players), **tracking an independent slot per player** and projecting a cloned ground mask-shadow at their feet — accumulating for **40 seconds** on the surface or **20 seconds** in the Caves before collapsing underfoot and materializing into a combat unit (progress freezes during phase transitions). Leaving combat or moving past 30 units while retaining a slot grants a **4-second** grace period before the foot-shadow charge smoothly decays to dissipation at a **20-second** full-drain rate (an already materialized phantom persists while the player remains in range of an awake Mangmire; however, if all four shared slots are full and a higher-priority newcomer — including one at another fight on the shard — takes a slot, an unselected player's slot can be cleared immediately, ending charge and dismissing their phantom). Each player can have at most **1** dedicated materialized phantom active at once, during which their foot shadow pre-charges to at most **50%**; while that player has no materialized phantom, their slot age is **`≥ 3` seconds**, and they are **in light**, there is a **0.4%** chance per second to materialize immediately — or fill charge and materialize upon return if the foot shadow is currently borrowed for an echo — (on an independent **75-second** per-player slot cooldown).
- **Cannot be bypassed by client `Visual interference`**: foot-shadow projection and light-triggered materialization are server-driven combat mechanics; setting client `Visual interference` to "Reduced" or "Off" **cannot hide or bypass them**, and enabling this option automatically disables purely visual random mask-shadows.
- **Materialized combat stats & behavior**: default **250 HP** (scales with `Erimgnam: Max Health`), **68 physical damage**, **3-second** attack period, `-40 / min` sanity aura; while a Shadow Rift is open, gains Planar Entity Resistance, **+10 planar defense**, and Shadow Rift affinity (**0.9×** damage taken from Shadow-aligned attackers / **1.1×** damage dealt to Lunar-aligned targets, with no `+10` planar damage); visibility shifts with sanity transparency and is governed by [Mind Blockade](#shadow-cognitive-blockade).
- **Flanking, retaliation & system integration**: normally holds an **8-unit** flanking position along the "Boss → Player → Parasitic Phantom" axis (falling back to **6 units / 4 units** when blocked by terrain) and melees targets entering its **4-unit** alert radius; when a player attacks the P2 floating head, their unborrowed materialized phantom immediately triggers a **6-second** retaliation window and chases that player within **32 units** (skipping retaliation while borrowed to echo the headless body). Fires 1 homing Ghost Fire into the relay network every **12 seconds** on the surface or **6 seconds** in the Caves (skipping shots due while borrowed to echo the headless body; P1: standard detonating Ghost Fire, default **10** damage; P2: magenta mark Ghost Fire, default **5** damage + 1 stack). Materialized [寄生幻影] melee hits also apply [魂魄刻印] (without counting themselves as formation shadows for stack count), join Ghost Fire relays, and participate in P2 [编织梦魇] sacrifices — **strictly prioritizing** a living, unborrowed materialized [寄生幻影] (eligible even mid-attack) ahead of formation P2 [沐尹荒] (when a [寄生幻影] is sacrificed, all four existing formation shadows can remain alongside the new summon); they **do not increase** the P2 charged mark salvo cap and **do not participate** in head hit swaps.

</div>
</div>

</div>
</details>

<details class="archive-disclosure">
<summary><span id="shadow-soul-continuation" class="dst-anchor"></span>Mangmire: Soul Persist<span class="disclosure-description">Summon damage redirect, airborne Ghost Fire shield &amp; higher batch recall cap · Off on all presets (manual enable)</span></summary>
<div class="archive-disclosure-body">

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-soul-continuation.webm"
  caption="Soul Persist: Woven Nightmare summon damage redirect and airborne Ghost Fire shield"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Multiplayer anti-focus toggle that **applies only to the P1 body and P2 floating head** (excluding the P2 headless body, Soul Link transferred damage, DoTs, and summon-kill backlash), resolving strictly inside vanilla single direct-attack handling (respecting vanilla dodges, redirects, and recoil):

1. **Summon damage redirect**: while **`k`** living [编织梦魇] summons exist, locks onto the 1 earliest surviving summon to absorb all raw damage of the attack at a **`150% + 50% × (k - 1)`** multiplier (the boss body takes none of that hit).
2. **Airborne Ghost Fire shield**: when no living summons are present and a direct hit deals **`≥ 20`** pre-reduction raw total damage that would still deal HP loss after armor (**1-second** CD per attacker), consumes the **1** airborne homing Ghost Fire nearest to the boss to block **20** damage, doubling to **40** damage when the boss's pre-hit Health is **`≤ 25%`**.
3. **Hit swap & airborne wisp cap synergy**: real direct hits reduced to 0 final HP loss by redirect or shield **still count as 1 stack toward hit blink / hit swaps**; enabling this toggle also raises the airborne homing Ghost Fire batch early-recall threshold from **10** to **15**.

</div>
</div>

</div>
</details>

<span id="shadow-other-settings" class="dst-anchor"></span>

<details class="archive-disclosure">
<summary><span id="shadow-cognitive-blockade" class="dst-anchor"></span>Mangmire: Mind Blockade<span class="disclosure-description">Prevents lucid players from targeting or force-attacking shadows &amp; Woven Nightmares · Off by default; enabled on Hard preset</span></summary>
<div class="archive-disclosure-body">

Covers P2 [沐尹荒], [编织梦魇], and materialized [寄生幻影]. When off, their visibility fades along Sanity/Enlightenment curves, and sane players can still force-attack them despite poor visibility; when enabled, sane players (neither insane, wearing Nightmare Amulet, nor in high Enlightenment) cannot target or click-attack them, may still glimpse a faint silhouette along the Sanity/Enlightenment curve, and are not shown a forced reveal even when aggroed.

</div>
</details>

<details class="archive-disclosure">
<summary>Mangmire: Wisp Overflow<span class="disclosure-description">Fires an extra relay Ghost Fire to allies on qualifying hits · Default 0%; enabled on Hard preset (50%)</span></summary>
<div class="archive-disclosure-body">

When the main body, P2 head, headless body, P2 [沐尹荒], or materialized [寄生幻影] takes a single eligible hit `≥ 10` from a player or direct follower while a relay ally exists on the field (1.0s CD each), rolls the configured chance to fire 1 extra relay Ghost Fire to an ally (P1 shadows excluded).

</div>
</details>

<details class="archive-disclosure">
<summary><span id="shadow-soul-echo" class="dst-anchor"></span>Mangmire: Soul Echo<span class="disclosure-description">Chance to spawn an autonomous P2 shadow when Ghost Fire hits foes · Off on all presets (manual enable)</span></summary>
<div class="archive-disclosure-body">

When Mangmire's homing Ghost Fires (including body-block pierces) or straight ranged counters hit a living non-ally, rolls to spawn 1 autonomous P2 [沐尹荒] (an off-formation echo shadow) beside the victim. Spawned echo shadows **count toward** the P2 charged mark salvo cap (allowing a cycle's cap to exceed the standard 6), but do **not** count as formation shadows for melee [魂魄刻印] stacking; non-player bouncing Ghost Fires, self-absorbed projectiles, and parried projectiles do not trigger this.

</div>
</details>
