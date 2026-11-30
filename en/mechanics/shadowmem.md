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

[#暗影位面寄生]After [暗影位面寄生] triggers (or after corrupting a corpse with `King's Staff`), [芒芒的尸体] completes a **7-second** countdown and a **31.2-second** shadow-circle awakening ritual to awaken as the boss **Mangmire** (in P2 her headless body is "Mire" and floating head is "Mang"). See [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for parasitism conditions and `Queen's Torch` 16-unit blocking rules.

<section class="shadow-combat">

Mangmire's fight spans two phases. In P1, she fights in melee with `Shadow Reaper`, dealing escalating planar damage across her triple slash, triggering an invincible blink every 4 hits taken, and calling shadows to echo her moves after a delay. Roughly **24 seconds** after P1 collapses into near-death, the P2 entrance begins (2 early P2 shadows spawn to fight freely while she is down), splitting at the end of the entrance animation into floating head "Mang" and headless body "Mire" for P2. In P2, the floating head commands encircling shadows, stores charged mark salvos on a fixed 6-second cycle, and fires Ghost Fire that relays across head, body, and shadows; **only the floating head triggers a swap upon taking 4 hits** (randomly trading places with the headless body or an encircling shadow).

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
    { label: 'Traits', value: 'All units gain Planar Entity Resistance & +10 planar defense while Shadow Rift is open; only P1 body & P2 headless body gain +10 planar damage\nSmall humanoid hitbox\nP1 heals 5% × recovery mult HP every 5s out of combat (in P2, the floating head self-heals continuously based on active summon count); immune to freeze/sleep/burn/teleport/electric stun\nExplosion resistance; counts as a masked creature and shares aggro with nearby masked creatures' }
  ]"
/>

### Shadow Rift Effects & Shadow Awakening Circle {#动态暗影裂隙亲和}

<div class="archive-rules">

- **Shadow Rift bonuses** When no Shadow Rift is open, Mangmire's side carries **no Planar Entity Resistance**, and base planar damage and planar defense bonuses are **0 / 0**; as soon as a Shadow Rift opens, all units (P1 body, P2 floating head, headless body, and [沐尹荒]) gain Planar Entity Resistance, **+10 planar defense**, **0.9×** damage taken from Shadow-aligned attackers, and **1.1×** damage dealt to Lunar-aligned targets, while **`+10` planar damage applies only to the P1 body and P2 headless body** (the P2 floating head and [沐尹荒] do not receive this planar damage bonus). Hostile [魂魄刻印] **newly applied or stacked** while a rift is open also upgrades to a planar mark — melee hits and player-homing magenta Ghost Fire check whether a rift is open **on hit**, while bouncing magenta Ghost Fire aimed at non-players sets its mark type **on launch** (existing standard marks on the field do not directly upgrade if a rift opens mid-duration).
- **31.2-second shadow awakening circle** Once the 7-second Shadow Parasitism countdown ends, the corpse enters an invincible, untargetable awakening ritual (expanding the shadow circle over roughly 1.3 seconds) — the inner **4-unit** ring continuously applies vanilla miasma (0.4× slow, 2 HP drain every 2 seconds, and vision dimming; goggles/mounting negate the slow, and miasma-resistant gear negates the HP drain); 1 **temporary** shadow rift tears open on each flank (closing and vanishing after roughly **8 seconds**), each spitting out 1 `Nightmarebeak` lasting **45 seconds** after 2.5 seconds to harass players; at **31.2 seconds**, the main body erupts upright and summons 2 P1 shadows, knocking players and followers inside **`< 4` units** airborne and pushing targets in the **`4–8`-unit** mid ring back, then drops invincibility once the stand-up animation finishes to enter combat.

</div>

## P1: Melee & Hit Blink {#p1-阶段-同步率100}

<div class="phase-condition">

**Head and body joined, wielding `Shadow Reaper` (38 physical + 18 planar; gains `+10` bonus planar damage while a Shadow Rift is open) once the ritual finishes.** 2 P1 [沐尹荒] wear faceless parasite masks, stay invincible and untargetable, appear briefly only to echo moves, and vanish immediately after swinging.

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

Each melee attack randomly chooses one of the moves below, each applying [魂魄刻印] on hit:

- **[#横扫][横扫]**: attacks a 180° forward arc; after a short delay, shadows appear on both front flanks and echo the sweep inward.
- **[#冲刺][冲刺]**: charges briefly, then dashes forward to damage targets along the path; after a short delay, shadows appear on both rear flanks and echo the dash in the same direction.
- **[#劈砍][劈砍] (Triple slash, escalating planar damage)**: slashes a single target 1–3 times, adding **`+0 / +12 / +24`** temporary planar damage on swings **1 / 2 / 3**.

</div>

### Hit Reactions: Blink, Ranged Counter & Summoning Woven Nightmares {#特殊机制-编织生命}

<div class="archive-rules">

- **Hit blink** In Phase One, each damaging direct hit on the body (still counting as 1 stack even if final damage is mitigated to 0, including hits negated by [Soul Persist](#shadow-soul-continuation)) adds 1 shadow stack (darkening her appearance; decays 1 stack every **4 seconds**); at **4 stacks**, she looks for passable open ground within `≤ 10` units horizontally and vertically (up to roughly **14.1 units** straight-line) and performs an invincible burrow blink (about **0.9 seconds**; does not trigger if no valid landing spot exists). If triggered mid-triple-slash, she finishes the current swing with super armor, cancels the remaining slashes, and blinks immediately.
- **Ranged counter** when hit by an enemy from **> 4 units** away (independent **1.0-second** CD), fires a straight non-homing Ghost Fire at speed **24.5** (3.5× normal Ghost Fire speed).
- **Summoning Woven Nightmares (P1 rules)** When the P1 body takes a single hit `≥ 10` from a player or follower, it has a **40%** chance to summon a [编织梦魇] nearby (**3-second** CD, halved to **1.5 seconds** in the Caves). Woven Nightmares are incinerated within 10 units of a lit `Queen's Torch`; see [Woven Nightmare](#def-编织梦魇) for summon-kill backlash rules.

</div>

## P2: Phase Two Transition & Head-Body Split {#p2-阶段-女王馈赠}

<div class="phase-condition">

**P2 entrance begins roughly 24 seconds after P1 collapses into near-death, splitting head and body when the entrance animation finishes.** Spawns **2 early P2** [沐尹荒] nearby during the transition to fight freely, merging into the encirclement once P2 starts (saving and reloading mid-transition keeps surviving early shadows and finishes the entrance and head-body split once a nearby player loads the boss).

</div>

### Transition & Four-Unit Roles {#shadow-transition}

<span id="shadow-p2-roles" class="dst-anchor"></span>

After transition, Mangmire splits into floating head **Mang** (wearing `Sage's Masque`, default 1000 HP, ignores terrain) and headless body **Mire**, dynamically maintaining up to 4 encircling [沐尹荒] based on active shadow summons on the field:

<ComparisonTable label-id="shadow-transition" class="shadow-role-table">

| Unit | Combat Role | Damage & Behavior Rules |
| :--- | :--- | :--- |
| Floating Head "Mang" | Replenishes shadows, commands encirclement, standard shots & charged mark salvos | Walks 3.0 / runs 5.0 floating over obstacles; self-healing steps down by active shadow summons (**0 / 1 / ≥ 2** → **`5 / 2.5 / 0 × mult`/s**); **only the floating head triggers swaps at 4 hits**; **reaching zero HP ends the fight** |
| Headless Body "Mire" | Relentlessly chases targets with Sweep, Dash & Triple Slash | Takes no direct HP loss, transferring **50%** of damage taken to the head; **taking hits does not add swap stacks**, serving as a swap partner; gains **+10 planar damage** while Shadow Rift is open |
| [沐尹荒] (P2 Shadows) | Shrinking encirclement around players (14 / 11 / 8 units), melee marking & Ghost Fire relays | Replenishment cap **`max(0, 4 - active shadow summons)`**, resummoned every **35 / 24 / 16 / 12 seconds** when below cap; killable (default 250 HP), can be enhanced by [Mind Blockade](#shadow-cognitive-blockade); **taking hits does not add swap stacks**, serving as a swap partner; gains **+10 planar defense** while rift is open |
| [编织梦魇] | P2 head and body hits share the head's **80% / 5-second** (**2.5-second** in Caves) summon CD | Crawls to head to self-destruct and heal; in P2 **must sacrifice 1 available shadow in place** to summon a shadow creature; incinerated within 10 units by a lit `Queen's Torch`; killing its summon deals backlash true damage to the boss |

</ComparisonTable>

### Standard Attacks: Shadow Encirclement & Hit Swaps {#合围与补充影子}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_hym.webp" 
  caption="Encircling Erimgnams (left) and pursuing headless body (bottom)" 
  width="320px"
/>

<div class="archive-copy">

- **Shadow replenishment cap, shrinking encirclement & tiered resummon**: the replenishment cap for P2 encircling shadows is **`max(0, 4 - active shadow summons)`** (shadow creatures summoned by [编织梦魇] occupy encircling shadow slots). While targeting a player, the encirclement radius shrinks with living encircling shadows — **`≥ 4` shadows: 14 units**, **`3` shadows: 11 units**, **`≤ 2` shadows: 8 units**, breaking formation to melee when approached or when retargeting a non-player creature. When below cap by **1 / 2 / 3 / 4** shadows, resummons 1 every **35 / 24 / 16 / 12 seconds** respectively (scaling the remaining cooldown proportionally when the deficit changes).
- **Head-exclusive hit swap**: in P2, **only the floating head "Mang" accumulates hit stacks**, while the headless body and encircling [沐尹荒] serve only as swap partners. Each damaging direct hit on the floating head (still counting as 1 stack even if final damage is mitigated to 0, including hits negated by [Soul Persist](#shadow-soul-continuation)) adds 1 stack (decaying 1 stack every 4 seconds); at **4 stacks**, it swaps positions with 1 random swappable headless body or encircling [沐尹荒] on the field (allies mid-attack or mid-hit can also be chosen; does not trigger if no eligible partner or passable landing spot exists), granting both roughly **0.9 seconds** of invincibility.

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

- **Standard shot cycle**: the floating head fires a standard Ghost Fire every **6.0 seconds** on the surface or **3.0 seconds** in the Caves (including a **1-second** charge wind-up counted within the cycle; not fired during the entrance animation), with base damage following [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印) (default **10**), detonating [魂魄刻印] on hit. Against players, fires a homing relay Ghost Fire (speed **7.0**, **15.0-second** max lifetime, hitting players within **1.8 units**).
- **Fixed 6-second charged mark salvo**: the floating head **stores 1 magenta mark Ghost Fire every fixed 6.0 seconds** (unlike the old version, no longer extending to 12 seconds when shadows are missing); at the start of each charging round, the round's cap is set by living on-field **`1 (head) + body + all P2 shadows`** (6 at full default roster). Once full, fires them consecutively at **0.25-second** intervals after the next standard shot finishes:
  - **Magenta mark Ghost Fire**: deals **0.5×** standard Ghost Fire damage (default **5**), applying **1 stack** of [魂魄刻印] on hit **without detonating**; if another player steps in its path toward the locked player target, **it deals 1 hit to the blocking player and pierces straight through** (continuing toward its original target without dissipating).
- **Bounce rule against non-player targets**: whether firing standard shots (detonating marks) or magenta mark salvos (dealing base damage first, then applying 1 stack of [魂魄刻印] without detonating if the target survives and has a soul, excluding soulless creatures like clockworks), targeting a **non-player creature** converts both into bouncing Ghost Fire with **at most 5 additional bounces** after hitting the first target.
- **Ally relay, 12-pass cap & early recall**: against players, Ghost Fire relays across allies after a brief delay before returning to the head to be absorbed; a single projectile reaching **12 passes** flies straight back to the head to be absorbed; once airborne homing Ghost Fires reach **`≥ 10`** (threshold increases with [Soul Persist](#shadow-soul-continuation)), the active batch returns early to the head on its next pass.
- **Can be parried or intercepted**: all hostile Ghost Fires can be negated by parries or interception skills; parried projectiles dissipate harmlessly without dealing damage or detonating marks.

</div>

### Hit Reactions, Recovery & Reattachment {#恢复与接头}

<div class="archive-rules">

- **Shadow rescue & ranged counter** hitting the floating head calls untargeted encircling shadows off the ring to assist (calling one random shadow when hit by a player or follower, or all idle encircling shadows when hit by another creature); the floating head, headless body, and P2 shadows all trigger ranged counters when hit from **> 4 units** away (independent 1.0s CD each, firing a straight speed-24.5 non-homing Ghost Fire).
- **P2 Woven Nightmare shared cooldown** When the P2 floating head or headless body takes a single hit `≥ 10` from a player or follower, both share the floating head's summon cooldown (**80% chance, 5-second cooldown**, **2.5 seconds** in the Caves) to summon [编织梦魇] near the hit unit.
- **Self-healing (steps down with summons) & 46-second reattachment** The floating head's self-healing steps down by active shadow summon count — **`5 × recovery mult`/s** at **0** summons, **`2.5 × recovery mult`/s** at **1** summon, and **paused (`0/s`)** at **`≥ 2`** summons; going over **46 seconds** without locking onto a player causes the head to reattach the body and revert to P1.

</div>

## Soul Mark & Ghost Fire Detonation {#特殊机制-灵魂驾驭}

<div class="section-lead">

Mangmire's side stacks [魂魄刻印] through melee and magenta Ghost Fire, then detonates them with standard [鬼火]; whenever any hostile unit detonates a mark, damage and rewards are calculated from the on-field boss body, lost-HP scaling tapers smoothly under high-HP settings, and mark-kill healing, [闪萤] healing, and evasion are all halved.

</div>

<span id="def-闪耀刻印" class="dst-anchor"></span>

<div class="flow-strip" aria-label="Mark synergy flow">

1. Melee / magenta Ghost Fire stacks marks
2. Standard Ghost Fire detonates
3. Calculated on boss body & grants Glimmerflies

</div>

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-soul-mark-detonation.webm"
  caption="Mangmire stacking Soul Marks and detonating 10 stacks with standard Ghost Fire"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

1. **Melee stack count**: melee hits from the main body, headless body, or [沐尹荒] apply `1 + on-field regular shadows + on-field headless body` stacks of [魂魄刻印] (counting only the boss's regular echoing or encircling shadows, excluding [编织梦魇] and optional enhancement summons; 3 stacks at full P1 roster, 6 stacks at full P2 roster); applied [魂魄刻印] emits light (and upgrades to a planar mark when applied while a Shadow Rift is open).
2. **Unified hostile detonation rules**: detonating standard Ghost Fires trigger marks under the following hostile rules (for player and friendly follower rules, see [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) and [Glimmerflies](/en/mechanics/statuses#def-闪萤)):
   - **Calculated on the on-field boss body**: whenever any member of Mangmire's side detonates a mark, detonation damage is calculated from the lost HP of the currently on-field boss body (P1 body or P2 floating head, or the detonator itself if no boss is present), and kill-healing plus [闪萤] also go to that boss body, always counting as maxed [灵魂实体专精].
   - **High-HP scaling cap**: when that unit's max Health is **`> 1000`**, lost Health is scaled via $\text{Lost HP} \times \dfrac{2000}{\text{Max HP} + 1000}$ before multiplying by the mark factor (preventing one-shot bursts under raised boss HP settings).
   - **Planar mark hybrid damage**: if the target's [魂魄刻印] is already a planar mark, detonation damage resolves as a **50% physical + 50% planar** hybrid (as long as it was applied as a planar mark, it remains planar even if the Shadow Rift closes before detonation).
   - **Halved hostile healing & evasion**: hostile boss mark-kill healing, as well as [闪萤] expiry/overflow healing and per-stack evasion gained by the boss body, are all **halved** — **2.5%** evasion per stack, capped at **25%** at 10 stacks.

</div>
</div>

## Whispers & World Impact {#其他机制}

<div class="archive-rules">

- **Whispers, visual interference & boss music** In combat with hostile Mangmire, whispers, visual interference effects, and boss music play on the client. Under `ESC → Options → Mangem Mod Settings`, `Visual interference` can be set to "Reduced" (whispers only) or "Off" (disables both), and `Boss battle music` can be toggled separately; see [Interface, Keys & Guide](/en/mechanics/interface#audio-visual). *Note: adjusting `Visual interference` affects purely visual effects only and cannot bypass the combat mechanics of [In Lockstep](#shadow-always-sync).*
- **Herald of Tenebrau** while Mangmire is present, masked creatures whisper regardless of Shadow Rifts or Caves; when a masked creature kills an eligible target, a Herald of Tenebrau (seen as Void Masque by players without Shadow Affinity) spawns immediately to parasitize it.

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

Shadows summoned by Mangmire. P1 shadows wear faceless parasite masks, stay invincible, appear only to echo moves, vanish immediately after swinging, and never join Ghost Fire relays; P2 encircling shadows move and attack independently, join Ghost Fire relays, and swap places with the floating head at full hit stacks (taking hits themselves does not add swap stacks), gaining [Shadow Rift bonuses](#shadow-attributes) while a rift is open and affected by [Mind Blockade](#shadow-cognitive-blockade).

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
    { label: 'Aggro Priority', value: 'Hit retaliation & boss rescue first; otherwise prioritizes nearby players & lunar faction (4u with boss, 20u when leaderless)' },
    { label: 'Traits', value: 'Gains Planar Entity Resistance & +10 planar defense while Shadow Rift is open (no +10 planar damage)\nP2 features ranged counter and swaps places with the floating head (taking hits does not add stacks)\nImmune to freeze/sleep/burn/teleport/electric stun; ignores terrain and entity collisions' }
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

Has **1** HP (30s max lifetime) and **3.0** speed; crawls toward Mangmire (`< 2` units) to self-destruct and sacrifice itself, healing her for **`50 × recovery mult`** HP with an **80%** chance (on an **8-second** internal CD) to summon 1 shadow creature lasting **45 seconds** (Crawling Nightmare / Nightmarebeak / Lurking Nightmare on surface, Ink Blight in Caves; targets living players within 30 units first upon spawning):

- **P2 sacrifice transformation**: when triggering a summon in P2, must sacrifice **1** available encircling P2 [沐尹荒] on the field to transform at its spot into a shadow creature; if no shadow is available to sacrifice, heals only without summoning or triggering the 8-second CD (in P1, summons directly at the Woven Nightmare's position without consuming a shadow).
- **Summon-kill backlash**: when a player or third party actively kills a shadow creature summoned by Woven Nightmare, deals armor-piercing backlash true damage to the on-field Mangmire body (avoided while the boss is invincible; natural expiry or unloading when players move far away does not trigger):

$$\text{Backlash True Damage} = \frac{\text{Summon Max HP}}{20} + 50 \times \text{Recovery Multiplier}$$

- **Queen's Torch 10-unit incineration**: when a lit `Queen's Torch` is within **10 units**, Woven Nightmares are incinerated immediately upon emerging (and destroyed immediately if approaching while active) — **neither healing the boss nor spawning any shadow creatures**.
- **No active-kill penalty**: unlike the old version, killing Woven Nightmares directly no longer spawns shadow creatures.
- **Sanity visibility**: by default, fades visually with Sanity/Enlightenment, staying semi-transparent yet force-attackable when sane; can be enhanced by [Mind Blockade](#shadow-cognitive-blockade).

</div>
</div>

### [#被侵蚀的虚影]<DSTIcon icon="shadow-gestalt" />Corrupted Gestalt (Legacy Compatibility) {#被侵蚀的虚影}

Cave Mangmire always drops [无主的先驱]. Legacy [被侵蚀的虚影] remaining in older saves retain full compatibility (no spoilage, stacks to 20):

- Give to [芒芒的尸体] to revive [友善的荒尹沐], or give to [电锯惊魂] to upgrade it to "Roar-Driven Dreadsaw" (equivalent to [无主的先驱]).
- Eating it as a player applies **−15 Sanity** and grants **480 seconds** of [三个灵魂] (see [Status Effects](/en/mechanics/statuses#def-三个灵魂)); non-players eating it take 500 armor-piercing damage and spawn 1 Greater Gestalt and 1 Nightmarebeak.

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

- **P1 / P2 echo split**: P1 still uses its regular 2 echoing shadows; **only the P2 headless body**, when using Sweep or Dash, borrows up to **2** [寄生幻影] within **35 units** to echo the attack (**prioritizing unmaterialized ground foot-shadows**, falling back to idle, already spawned materialized phantoms only if needed).
- **Per-player projection & materialization progress**: during boss combat, selects up to **4** living players within **30 units** (shared across fighting Mangmires in the same shard, prioritizing the primary target and closer players), projecting a mimicking ground mask foot-shadow under each player and **tracking progress independently per player** — after **40 seconds** on the surface or **20 seconds** in the Caves, the shadow retracts underfoot and materializes into a combat unit (progress pauses during phase transitions). Leaving combat or moving past 30 units grants a **4-second** buffer before foot-shadow progress fades out at a **20-second** full-drain rate until gone (if bumped out when the cap is full by a higher-priority player, the displaced player's foot-shadow and phantom leave immediately). Each player can have at most **1** dedicated materialized phantom on the field at once, while their next foot-shadow pre-accumulates up to **50%** progress; when that player has no materialized phantom on the field, their foot-shadow has been active for **`≥ 3` seconds**, and they stand **in light**, there is a **0.4%** chance per second to materialize immediately (independent **75-second** cooldown per player).
- **Cannot be bypassed by client `Visual interference`**: foot-shadow projection and light materialization are server-driven combat mechanics; setting client `Visual interference` to "Reduced" or "Off" **cannot hide or bypass them**, and enabling this option automatically disables purely visual random mask-shadows.
- **Materialized combat stats & behavior**: default **250 HP** (scales with `Erimgnam: Max Health`), **68 physical damage**, **3-second** attack period, `-40 / min` sanity aura; while a Shadow Rift is open, gains Planar Entity Resistance, **+10 planar defense**, and Shadow Rift affinity (**0.9×** damage taken from Shadow-aligned attackers / **1.1×** damage dealt to Lunar-aligned targets, with no `+10` planar damage); visibility shifts with sanity transparency and is governed by [Mind Blockade](#shadow-cognitive-blockade).
- **Flanking, retaliation & mechanic interactions**: normally holds an **8-unit** flanking position behind the player along the "Boss → Player → Parasitic Phantom" line (stepping closer to **6 units / 4 units** when blocked by terrain) and melees targets entering its **4-unit** alert radius; when a player attacks the P2 floating head, their idle materialized phantom immediately enters a **6-second** retaliation window and chases that player within **32 units** (skipped while borrowed to echo the headless body). Fires 1 homing Ghost Fire into the relay network every **12 seconds** on the surface or **6 seconds** in the Caves (skipped while borrowed to echo; P1 fires standard detonating Ghost Fire, default **10** damage; P2 fires magenta mark Ghost Fire, default **5** damage + 1 stack). Materialized [寄生幻影] melee hits also apply [魂魄刻印] (without counting toward the melee mark-stacking shadow count), and join Ghost Fire relays and P2 [编织梦魇] sacrifices — **prioritizing** a living, unborrowed materialized [寄生幻影] (eligible even mid-attack) ahead of encircling P2 [沐尹荒] (so sacrificing a [寄生幻影] leaves all four existing encircling shadows intact); they **do not raise** the P2 charged mark salvo cap and **do not participate** in floating-head hit swaps.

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

Multiplayer anti-focus toggle that **protects only the P1 body and P2 floating head** (does not apply to the P2 headless body itself, damage shared from the headless body to the head, damage over time, or summon-kill backlash; triggers only on un-dodged direct attacks):

1. **Summon damage redirect**: while **`k`** living shadow creatures summoned by [编织梦魇] are on the field, the 1 earliest summon absorbs all raw damage of the attack at a **`150% + 50% × (k - 1)`** multiplier (the boss body takes none of that hit).
2. **Airborne Ghost Fire shield**: when no living summons are present and a single direct hit deals **`≥ 20`** pre-reduction raw total damage that would still deal HP loss after armor (independent **1-second** CD per attacker), consumes the **1** airborne homing Ghost Fire nearest to the boss to block **20** damage, doubling to **40** damage when the boss's pre-hit Health is **`≤ 25%`**.
3. **Swap stacks & Ghost Fire recall cap**: direct hits reduced to 0 damage by redirect or shield **still count as 1 stack toward hit blink or hit swaps**; enabling this toggle also raises the airborne homing Ghost Fire early batch-recall threshold from **10** to **15**.

</div>
</div>

</div>
</details>

<span id="shadow-other-settings" class="dst-anchor"></span>

<details class="archive-disclosure">
<summary><span id="shadow-cognitive-blockade" class="dst-anchor"></span>Mangmire: Mind Blockade<span class="disclosure-description">Prevents lucid players from targeting or force-attacking shadows &amp; Woven Nightmares · Off by default; enabled on Hard preset</span></summary>
<div class="archive-disclosure-body">

Applies to P2 [沐尹荒], [编织梦魇], and materialized [寄生幻影]. When off, their transparency shifts with Sanity/Enlightenment, and sane players can still force-attack them despite low visibility; when enabled, sane players (neither insane, wearing Nightmare Amulet, nor in high Enlightenment) cannot target or click-attack them, can only glimpse a faint silhouette along the Sanity/Enlightenment curve, and do not trigger a forced reveal even when aggroed.

</div>
</details>

<details class="archive-disclosure">
<summary>Mangmire: Wisp Overflow<span class="disclosure-description">Fires an extra relay Ghost Fire to allies on qualifying hits · Default 0%; enabled on Hard preset (50%)</span></summary>
<div class="archive-disclosure-body">

When the main body, P2 floating head, headless body, P2 [沐尹荒], or materialized [寄生幻影] takes a single hit `≥ 10` from a player or follower while a relay ally is on the field (independent 1.0s CD per unit), rolls the configured chance to fire 1 extra relay Ghost Fire to an ally (P1 echoing shadows do not trigger this).

</div>
</details>

<details class="archive-disclosure">
<summary><span id="shadow-soul-echo" class="dst-anchor"></span>Mangmire: Soul Echo<span class="disclosure-description">Chance to spawn an autonomous P2 shadow when Ghost Fire hits foes · Off on all presets (manual enable)</span></summary>
<div class="archive-disclosure-body">

When Mangmire's homing Ghost Fires (including body-block pierces) or ranged counter Ghost Fires hit a living hostile target, rolls the configured chance to spawn 1 autonomous extra P2 [沐尹荒] beside the hit target. These extra shadows **count toward** the P2 charged mark salvo cap (allowing a round's salvo to exceed the standard 6), but do **not** count toward the shadow count for melee [魂魄刻印] stacking; non-player bouncing Ghost Fires, self-absorbed projectiles, and parried projectiles do not trigger this effect.

</div>
</details>
