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

Mangmire's fight spans two phases, with an invincible transition in between that spawns **2** shadows early to join combat:

- **Phase One (P1)**: the main body fights in melee with `Shadow Reaper`, dealing escalating planar damage across her triple slash while **2** invincible shadows echo her moves after a short delay; taking **4** cumulative hits triggers an invincible blink.
- **Phase Two (P2)**: at zero P1 HP, she turns into a ground rose, rises after roughly **24 seconds**, and splits into floating head "Mang" and headless body "Mire". The floating head maintains encircling shadows, stores charged mark salvos every **6 seconds**, and fires Ghost Fire that relays across allies; **only the floating head triggers a swap upon taking 4 hits**, randomly trading places with the headless body or an encircling shadow.

**P2 is decided by the floating head's Health.** The headless body loses no HP itself, directly transferring **50%** of its post-mitigation damage (including fire damage) to the floating head (without secondary mitigation from the floating head's mask or planar defense); reducing the floating head to zero HP ends the fight.

Numbers below assume default settings; the enhancement toggles in [Optional Enhancement Settings](#shadow-settings) at the end of the page are off by default and can be skipped on a first-time run (standard numeric settings for Health, Healing, and Ghost Fire Damage are also summarized there).

<PhaseRail label="Mangmire fight phases" :phases="[{ id: 'p1-阶段-同步率100', label: 'P1 · Melee & Hit Blink', note: 'Shadow Reaper melee, echoing shadows & 4-hit invincible burrow blink', span: 1, tone: 'p1' }, { id: 'p2-阶段-女王馈赠', label: 'P2 · Split & Ghost Fire', note: '2 early shadows in transition; head-body split, charged mark salvos, head hit swaps, and defeating the floating head wins', span: 1, tone: 'p2' }]" :links="[{ id: 'shadow-attributes', label: 'Base Stats' }, { id: '特殊机制-灵魂驾驭', label: 'Mark Synergy' }, { id: '荒尹沐-死亡', label: 'Drops' }, { id: '荒尹沐衍生', label: 'Derivatives' }, { id: 'shadow-settings', label: 'Optional Settings' }]" />

## Base Stats & Traits {#shadow-attributes}

Values shown as **A → B** represent **P1 → P2** changes.

<CreatureDossier 
  title="Mangmire"
  image="/shadowmem.webp"
  :stats="[
    { label: 'Health', value: '1000 (tracked separately in P1 & P2, configurable)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '38 (holding Shadow Reaper)'},
    { label: 'Physical Defense', value: '20% (from worn Sage\'s Masque; P2 headless body has 0% and directly transfers 50% of its post-mitigation damage to the floating head without secondary mitigation)' },
    { label: 'Planar Damage', value: 'Shadow Reaper base 18 + Cleave +0/+12/+24 (+10 more for P1 body & P2 headless body while Shadow Rift open, 28 base)' },
    { label: 'Planar Defense', value: 'No rift 0 → Shadow Rift open +10' },
    { label: 'Move Speed', value: 'Walk 3.0 · P1 & headless body Run 4.0 → P2 floating head Run 5.0' },
    { label: 'Attack Range', value: '2.5 – 3.0 (Sweep 180° frontal arc radius 3 / Dash pierces 5 units past target)' },
    { label: 'Attack Period', value: '3.0 s' },
    { label: 'Sanity Aura', value: '-40 / min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Shadow Rift open: 0.9× damage from Shadow faction / 1.1× vs Lunar faction' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Lunar-aligned creatures > Players' },
    { label: 'Traits', value: 'Planar Entity Resistance (only while Shadow Rift is open)\nSmall humanoid hitbox\nEpic creature, masked creature (shares aggro with nearby masked creatures)\nExplosion resistance, freeze resistance\nImmune to sleep\nOut-of-combat regen in P1 · Continuous floating-head self-healing in P2' }
  ]"
/>

### Shadow Rift Bonuses & Shadow Awakening Circle {#动态暗影裂隙亲和}

When no Shadow Rift is open, Mangmire's units carry **no Planar Entity Resistance** and **0** base planar defense. While an active Shadow Rift exists in the shard, all of her units immediately gain the bonuses below (reverting once the rift closes):

- **Planar protection & faction affinity**: the P1 body, P2 floating head, headless body, and [沐尹荒] all gain Planar Entity Resistance, **+10** planar defense, **0.9×** damage taken from Shadow faction, and **1.1×** damage dealt to Lunar faction.
- **Melee planar damage bonus**: only the **P1 body and P2 headless body** gain **`+10`** bonus planar damage (the P2 floating head and [沐尹荒] receive no damage bonus).
- **Mark upgrade**: hostile [魂魄刻印] **newly applied or stacked** while a rift is open upgrades to a planar mark (existing standard marks applied beforehand upgrade once stacked again).

Once the **7-second** Shadow Parasitism countdown ends, the corpse expands a shadow circle and enters a **31.2-second** invincible, untargetable awakening ritual:

<div class="archive-rules">

- **Inner miasma** Continuously applies vanilla miasma to players within **4 units**: **0.4×** move speed (**60%** slow), <StatRate stat="health">Health drops by <strong>2</strong> every 2 seconds</StatRate>, and vision dimming (goggles or mounting negate the slow; miasma-resistant gear negates the HP drain).
- **Flank fissures** Tears open **1** temporary ground fissure on each flank lasting roughly **8 seconds** (does not trigger the Shadow Rift bonuses above), each spawning **1** `Nightmarebeak` after **2.5 seconds** that lasts **45 seconds** to harass players (no backlash when killed).
- **Ritual eruption** At **31.2 seconds**, the main body erupts upright and summons **2** P1 shadows, knocking players and direct followers within **`< 4` units** airborne and sliding those within **`4–8` units** back without knocking them down, then drops invincibility once the stand-up animation finishes.

</div>

### Targeting, Spacing & Ice/Fire Rules {#shadow-aggro-rules}

<span id="shadow-elemental" class="dst-anchor"></span>

When facing multiple targets, Mangmire prioritizes enemies dealing sustained high damage and does not easily switch aggro from stray hits nearby; in Phase Two, her headless body pursues head-on while her floating head flanks from a distance:

- **Search & pursuit range**: the P2 floating head and headless body share threat evaluation, each searching within **20 units** and maintaining pursuit up to **40 units**; on entering Phase Two, both the floating head and the **2** early shadows inherit Phase One's locked target.
- **Phase Two flanking**: for example, floating head "Mang" picks a new hover point **6–12 units** off headless body "Mire" every **6–9 seconds** while keeping at least **8 units** away from her locked player to avoid close pursuit.
- **Shadow faction coordination**: when attacked, calls up to **5** vanilla masked creatures within **30 units** to join the fight (at most once every **2 seconds**); all of Mangmire's units, vanilla Shadow Rift creatures, and masked creatures never harm one another, and she does not attack unengaged wild shadow creatures.
- **Status & teleport rules**: the main body (including the P2 floating head and headless body) can be frozen, ignited, shocked, and teleported externally, while [沐尹荒] can be teleported externally but is immune to freezing, burning, sleep, and electric stun; see [Freezing, Burning, Shock & Teleport Rules](/en/mechanics/statuses#ice-fire-rules) for shared rules, and [Freeze Shift](#恢复与接头) below for Phase Two's formation change when the floating head freezes.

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

The main body (and P2 headless body) initiates melee from **2.5–3.0 units** on a **3.0-second** attack period, rolling evenly among the three moves below for `Shadow Reaper`'s base **38 physical + 18 planar** damage (**`+10`** bonus planar damage while a Shadow Rift is open), each applying [魂魄刻印] on hit. When P1's **2** shadows echo a move, they deal **68 physical damage** and apply [魂魄刻印] (the P2 headless body has no shadow echo by default, borrowing [寄生幻影] only when [In Lockstep](#shadow-always-sync) is enabled):

- **[#横扫][横扫] (33%)**: after a roughly **0.67-second** scythe wind-up, cleaves a **`180°` frontal arc of radius `3` units** (plus target hitbox). As the P1 body starts the swing, **2** shadows appear **4 units ahead and 4 units to each flank**, echoing the same sweep inward toward the body's cast origin after a short delay.
- **[#冲刺][冲刺] (33%)**: charges briefly in place, then lunges in a straight line to **`5` units past the target** (or dashes **8 units** ahead if the target becomes invalid), damaging foes along a **`3`-unit-wide** (**1.5-unit** half-width, plus target hitbox) path. As the P1 body lunges, **2** shadows appear **4 units behind and 4 units to each flank** of her takeoff spot, charging briefly before dashing **12 units** in the same direction (**3-unit** path width).
- **[#劈砍][劈砍] (Triple slash, 34%)**: slashes a single target **1–3** times consecutively (no shadow echo), adding **`+0 / +12 / +24`** temporary planar damage on swings **1 / 2 / 3**.

</div>

### Hit Reactions & Out-of-Combat Recovery {#特殊机制-编织生命}

<div class="archive-rules">

- **Invincible blink** Every **4** direct hits taken, the P1 body burrow-blinks to nearby open ground (within **10 units** horizontally and vertically, up to roughly **14 units** away) with about **0.9 seconds** of invincibility. **Blinking indiscriminately extinguishes all flames and smoldering within a `4.8-unit` radius of both takeoff and landing points, including emptying player-placed `Campfire` and `Fire Pit` fuel.**
- **Blink stacks** Each hit adds **1** stack and darkens her appearance (direct hits mitigated to **0** damage by armor still count as **1** stack), decaying by **1** stack every **4 seconds** while un-triggered. Reaching **4** stacks mid-melee attack lets her finish the current attack first (completing the current swing of [劈砍] and canceling follow-up slashes) before blinking immediately.
- **Ranged counter** When hit by an enemy from **`> 4` units** away, immediately fires **1** straight non-homing Ghost Fire at speed **24.5** (**3.5×** standard Ghost Fire speed; **1.0-second** CD) that hits only that locked target once and dissipates, dealing standard Ghost Fire damage (default **10**) and **detonating [魂魄刻印]**.
- **Woven Nightmares** Taking a single hit **`≥ 10`** from a player or follower gives a **40%** chance to summon [编织梦魇] **4–5 units** away (**3-second** CD, **1.5 seconds** in the Caves). **Woven Nightmares** emerging or approaching within **10 units** of a lit `Queen's Torch` are incinerated immediately; see [Woven Nightmare](#def-编织梦魇) below for sacrifice and summon-kill backlash rules.
- **Out-of-combat regen** While the P1 body is out of combat, <StatRate stat="health">Health recovers by <strong>5%</strong> of max HP every 5 seconds</StatRate> (scaled by the healing multiplier).

</div>

## P2: Phase Two Transition & Head-Body Split {#p2-阶段-女王馈赠}

<div class="phase-condition">

**At zero P1 HP, Mangmire turns into a ground rose and enters transition (invincible, untargetable, and fire-immune throughout): she rises after roughly 24 seconds and splits into floating head and headless body over an ~3.2-second entrance animation.** At the start of transition, **2 early P2** [沐尹荒] spawn beside her to chase players freely, merging directly into the P2 encirclement once head and body split.

</div>

### Transition & Four-Unit Roles {#shadow-transition}

<span id="shadow-p2-roles" class="dst-anchor"></span>

After transition, Mangmire splits into floating head "**Mang**" (wearing `Sage's Masque`, default **1000** HP, ignores terrain) and headless body "**Mire**", maintaining up to **4** encircling [沐尹荒] around the target:

<ComparisonTable label-id="shadow-p2-roles" class="shadow-role-table">

| Unit | Combat Role | Damage & Swap Rules |
| :--- | :--- | :--- |
| Floating Head "Mang" | Replenishes encircling shadows, fires standard Ghost Fire & magenta mark salvos | Takes direct damage and self-heals continuously (slower as more nightmares/Ink Blights summoned by [编织梦魇] are on the field); **only the floating head accumulates swap stacks when hit** (swapping with the headless body or an encircling shadow at 4 hits); **reaching zero HP ends the fight** |
| Headless Body "Mire" | Relentlessly chases the target using [横扫], [冲刺], and [劈砍] | Loses no HP itself, directly transferring **50%** of its post-mitigation damage (including fire damage) to the floating head (without secondary mitigation from the floating head's mask or planar defense); taking hits does not add swap stacks, and it can serve as a swap partner |
| [沐尹荒] (P2 Shadows) | Shrinks the encirclement around players, stacks marks in melee & relays Ghost Fire | Takes damage independently and can be killed (default 250 HP), resummoned by tier when below cap; taking hits does not add swap stacks, and it can serve as a swap partner |
| [编织梦魇] | Summoned by chance when the floating head or headless body takes qualifying hits, crawling toward the head to sacrifice itself | Self-destructs near the floating head to heal it, and sacrifices 1 available shadow to transform into a nightmare or Ink Blight; incinerated near a lit `Queen's Torch`, and killing the nightmares/Ink Blights it summons deals backlash true damage to the floating head |

</ComparisonTable>

### Shadow Encirclement & Head Hit Swaps {#合围与补充影子}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_hym.webp" 
  caption="Encircling Erimgnams (left) and pursuing headless body (bottom)" 
  width="320px"
/>

<div class="archive-copy">

In Phase Two, the floating head maintains up to **4** encircling [沐尹荒] around the target and trades places with an on-field ally whenever it takes **4** hits itself:

- **Shrinking ring & lunges**: while targeting a player, the encirclement radius shrinks with living encircling shadows — **`≥ 4` shadows: 14 units**, **`3` shadows: 11 units**, **`≤ 2` shadows: 8 units**. Approaching a shadow prompts one strike before it steps back to its post; targeting a non-player creature causes all shadows to break formation and swarm.
- **Cap reduction & tiered resummon**: for every **1** nightmare or Ink Blight summoned by [编织梦魇] on the field, the encircling shadow replenishment cap drops by **1** (minimum **0**). When below the current cap by **1 / 2 / 3 / 4** shadows, resummons **1** every **35 / 24 / 16 / 12 seconds** respectively (scaling remaining cooldown proportionally when the deficit changes).
- **Head-exclusive hit swap**: **only floating head "Mang" accumulates stacks when hit** (hits on the headless body or shadows do not count; each direct hit adds **1** stack, **0**-damage hits still count, and stacks decay by **1** every **4 seconds**). Every **4** cumulative direct hits, the floating head randomly swaps places with the headless body or **1** encircling [沐尹荒] (interrupting that ally's current action), granting both roughly **0.9 seconds** of invincibility; **both takeoff and landing points likewise extinguish all flames and smoldering within a `4.8-unit` radius and empty `Campfire` and `Fire Pit` fuel.**

</div>
</div>

### Ghost Fire Shots, Mark Salvos & Relay Web {#鬼火传递}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/shadowmem-ghost-fire-relay.webm"
  caption="Ghost Fire relaying between P2 head, body, and shadows"
  width="320px"
  :intrinsic-width="640"
  :intrinsic-height="360"
/>

The floating head alternates between **standard Ghost Fire that detonates marks** and **magenta Ghost Fire that stacks marks**; whenever the headless body or P2 shadows are present, both types are thrown among allies to weave a relay web. All hostile Ghost Fires can be negated by parries or interception skills, dissipating harmlessly without dealing damage or detonating marks:

- **Standard Ghost Fire (detonates)**: fires **1** shot every **6.0 seconds** on the surface or **3.0 seconds** in the Caves (including a **1-second** charge wind-up counted within the cycle), with base damage following [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印) (default **10**), **detonating** [魂魄刻印] on hit.
- **Magenta Ghost Fire (charged mark salvo)**: stores **1** shot on a fixed **6.0-second** cycle (unaffected by missing shadows), locking each charging round's cap at the start of the round to living on-field `1 (floating head) + headless body + all P2 shadows` (default **6** at full roster). Once full, fires consecutively into the web at **0.25-second** intervals after the next standard shot finishes; hits deal **0.5×** standard Ghost Fire damage (default **5**) and apply **1** stack of [魂魄刻印] (planar while a Shadow Rift is open) **without detonating existing marks**.
- **Ally relay & body-blocking for teammates**: while targeting a player with allies present, Ghost Fires relay back and forth across units (**0.2 seconds** per hop, speed **7.0**, **15.0-second** max lifetime; homing directly onto the player only when no relay allies remain). Projectiles resolve and dissipate upon hitting the first living player within **1.8 units** (or reaching within **1.0 unit** of the locked target) without piercing — **players can step into the trajectory to block Ghost Fire for a teammate**.
- **Pass cap & early recall**: relay Ghost Fires are absorbed and vanish upon returning to the floating head, and any single projectile reaching **12** passes always returns to the head. Once simultaneous airborne relay or homing Ghost Fires reach **`≥ 10`** (or **15** with [Soul Persist](#shadow-soul-continuation)), the active batch returns early to the head on its next pass.
- **Bouncing shots against non-players**: when the locked target is a non-player creature, both types fire directly at the target (initial speed **7.0**) and bounce **at most 5 additional times** after the first hit (**10-unit** initial search radius, with each bounce adding **`+10%`** of the initial value to both search radius and speed; bouncing harmlessly off allied shadow units to return when no other enemies are nearby). Standard bounces detonate marks before resolving direct damage; magenta bounces deal **0.5×** standard Ghost Fire direct damage (default **5**) first and apply **1** stack of [魂魄刻印] if the target survives and is a [有灵魂的生物].

</div>

### Freeze Shift, Hit Support & Self-Healing {#恢复与接头}

<div class="archive-rules">

- **Freeze shift** **When floating head "Mang" is frozen, the headless body does not freeze along with it but stops attacking immediately, while active P2 [沐尹荒] on the field (up to `4`) break out of their encirclement into autonomous melee pursuit!**
  - **Floating head & body**: while frozen, the floating head pauses firing and charging (keeping stored ammo to resume once thawed), and the headless body stops moving while canceling unfinished slash chains and pending swaps; freezing the headless body alone does not affect the floating head.
  - **Shadow melee pursuit**: freeze-immune P2 [沐尹荒] actively hunt melee targets within **16 units** of themselves (pursuit cap **20 units** from the target and **40 units** from the floating head, pausing ranged counters meanwhile), returning to their encirclement once the floating head thaws.
- **Shadow rescue & counters** Hitting the floating head calls **1** random idle encircling shadow to assist when struck by a player or follower (or all idle encircling shadows when struck by another creature). The floating head, headless body, and P2 shadows not in autonomous pursuit each independently trigger ranged counters when hit from **`> 4` units** away (**1.0-second** CD, firing a straight speed-**24.5** non-homing Ghost Fire).
- **Woven Nightmares** When the P2 floating head or headless body takes a single hit **`≥ 10`** from a player or follower, both share the floating head's summon cooldown (**80%** chance, **5-second** CD, **2.5 seconds** in the Caves) to summon [编织梦魇] **4–5 units** from the hit unit.
- **Floating-head self-healing** Self-healing steps down with the number of **nightmares/Ink Blights summoned by [编织梦魇]** on the field: at **0**, <StatRate stat="health">Health recovers by <strong>5</strong> per second</StatRate>, falling to **2.5** per second at **1** and **pausing** at **`≥ 2`** (all scaled by the healing multiplier).
- **Over-range shadow recall** Whether the P2 floating head, headless body, or an encircling [沐尹荒] is moved by external teleportation (such as a `Telelocator Staff`), whenever that leaves a unit more than **40 units** from the floating head and it has not returned within **40 units** after **5 seconds**, the headless body sinks into a shadow pool to emerge and encircling [沐尹荒] shadow-teleport directly back near the floating head (the floating head itself never teleports back to players). Returning preserves Health and statuses and does not grant the hit-swap invincibility or fire-extinguishing effects.
- **Reattachment** If both the floating head and headless body go over **46 seconds** without locking onto a valid player within **40 units** or taking a direct hit from a player or follower (**0**-damage hits do not refresh the timer), the floating head reattaches to the body, reverts to P1, and restores Phase One's initial Health.

</div>

## Soul Mark & Ghost Fire Detonation {#特殊机制-灵魂驾驭}

<div class="section-lead">

Mangmire's side stacks [魂魄刻印] through melee and magenta Ghost Fire, then detonates them with standard [鬼火]; whichever hostile unit triggers the detonation, damage, healing, and [闪萤] rewards are all resolved on the on-field boss body.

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

1. **Melee stack count**: melee hits from the main body, headless body, or [沐尹荒] apply `1 + on-field regular shadows + on-field headless body` stacks of light-emitting [魂魄刻印] (**3** stacks at full P1 roster, **6** stacks at full P2 roster; excludes [编织梦魇] and optional enhancement summons, and upgrades to a planar mark when applied while a Shadow Rift is open).
2. **Unified hostile detonation rules**: detonating standard Ghost Fires trigger marks under the following hostile rules (for player and friendly follower rules, see [Status Effects: Soul Mark](/en/mechanics/statuses#def-魂魄刻印) and [Glimmerflies](/en/mechanics/statuses#def-闪萤)):
   - **Resolved on the on-field boss body**: whenever any hostile unit detonates a mark, detonation damage is calculated from the lost HP of the currently on-field boss body (P1 body or P2 floating head, or the detonator itself if the boss has left the field); kill-healing and [闪萤] stacks also go to that body, healing it when [闪萤] expires or overflows.
   - **High-HP scaling cap**: when the on-field boss body's max Health is **`> 1000`**, lost Health is scaled via $\text{Lost HP} \times \dfrac{2000}{\text{Max HP} + 1000}$ before substituting into the [Soul Mark](/en/mechanics/statuses#def-魂魄刻印) detonation damage formula (preventing one-shot bursts under raised boss HP settings).
   - **Planar mark hybrid damage**: if the target's [魂魄刻印] is already a planar mark, detonation damage resolves as a **50% physical + 50% planar** hybrid (remaining planar once applied even if the Shadow Rift closes before detonation).
   - **Halved hostile healing & evasion**: compared to the standard settlement for friendly followers, hostile boss mark-kill healing (halved to **1%** max HP × healing multiplier per stack), [闪萤] expiry/overflow healing, and per-stack [闪萤] evasion gained by the boss body are all **halved** — **2.5%** evasion per stack, capped at **25%** at **10** stacks.

</div>
</div>

## Whispers & World Impact {#其他机制}

<div class="archive-rules">

- **Audio-visuals & music** In combat with hostile Mangmire, whispers, visual interference effects, and boss music play on the client. Under `ESC → Options → Mangem Mod Settings`, `Visual interference` can be set to "Reduced" (whispers only) or "Off", and `Boss battle music` can be toggled separately; see [Interface, Keys & Guide](/en/mechanics/interface#audio-visual). *Note: adjusting `Visual interference` affects visuals only and cannot bypass [In Lockstep](#shadow-always-sync).*
- **Cross-biome parasitism** While Mangmire is present, even on the surface or without an open Shadow Rift, eligible kills by Mangmire or on-field masked creatures immediately draw a `Void Masque` (seen as `Herald of Tenebrau` by players with Shadow Affinity) to parasitize the victim into a masked creature, while nearby masked creatures whisper along.

</div>

## Death & Drops {#荒尹沐-死亡}

At zero head HP, the Shadow Queen recombines and claims her body, leaving a pickable rose on the spot and dropping:

<ComparisonTable label-id="荒尹沐-死亡" class="drop-table">

| Drop | Qty | Condition |
|--------|:----:|------|
| `Pure Horror` | 1 | Guaranteed |
| `Nightmare Fuel` | 1 | Guaranteed |
| `Bone Shards` | 1 | Guaranteed |
| `Morsel` | 1 | Guaranteed |
| `Nightmare Fuel` | +1 | Surface (non-Caves) |
| [无主的先驱] | +1 | **Caves** |

</ComparisonTable>

## [#无主的先驱]<DSTIcon icon="mem_herald" />Hostless Herald {#无主的先驱}

Non-stackable with no durability loss, obtained from: ① guaranteed **1** from defeating [荒尹沐] in the Caves; ② guaranteed **1** from hibernating [友善的荒尹沐] (or haunting [先驱意志] as a ghost). *Note: wild vanilla Void Masques (Heralds of Tenebrau) do not drop this item.*

### Uses {#三大正式用途}

1. **Revive follower**: give to a grounded [芒芒的尸体] to revive [友善的荒尹沐] (uses a follower slot; see [Follower Slots](/en/mechanics/followers#follower-lifecycle)).
2. **Dreadsaw upgrade**: give to [电锯惊魂] to permanently upgrade it to "Roar-Driven Dreadsaw"; see [8 Dreadsaw Forms](/en/mechanics/equipment#电锯升级).
3. **Transform masks**: hold and right-click (`Transform Mask`) any of **18 unequipped vanilla masks** to consume both and forge an [替身面具] with **10** durability; see [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#def-替身面具).

</section>

## Mangmire Derivatives {#荒尹沐衍生}

### [#沐尹荒]<DSTIcon icon="shadowmem_minion" />Erimgnam {#沐尹荒}

Shadows summoned by Mangmire, taking distinct roles across the two phases (gaining [Shadow Rift bonuses](#动态暗影裂隙亲和) while a rift is open):

- **P1 echoing shadows**: wear faceless parasite masks and stay permanently invincible and untargetable; appear only to echo the body's [横扫] or [冲刺], vanish immediately after swinging, and never join Ghost Fire relays.
- **P2 encircling shadows**: move and take damage independently, rolling **50% / 50%** in melee between [横扫] (**180°** frontal arc, **3-unit** radius) and [冲刺] (piercing **6 units** past the target along a **3-unit**-wide path); join Ghost Fire relays and floating-head hit swaps (taking hits themselves does not add swap stacks), with visibility affected by [Mind Blockade](#shadow-cognitive-blockade).

<CreatureDossier 
  title="Erimgnam (P2 Encircling Shadow)"
  image="/shadowmem_minion.webp"
  :stats="[
    { label: 'Health', value: '250 (configurable; P1 shadows stay invincible)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '68'},
    { label: 'Physical Defense', value: '0' },
    { label: 'Planar Offense/Def', value: 'Shadow Rift open 0 / +10 (planar defense only, no planar damage), closed 0 / 0' },
    { label: 'Move Speed', value: 'Walk 3.0 / Run 4.0 (floats over obstacles; P1 echoing shadows do not walk on their own)' },
    { label: 'Attack Range', value: '2.5 – 3.0 (P2 melee initiation; P1 shadows only echo the body\'s 3-unit-radius sweep or 12-unit dash)' },
    { label: 'Attack Period', value: '3.0 s' },
    { label: 'Sanity Aura', value: '-40 / min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
    { label: 'Rift Affinity', value: 'Only while Shadow Rift open: 0.9× damage from Shadow faction / 1.1× vs Lunar faction' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Players and Lunar-aligned creatures (nearest first)' },
    { label: 'Traits', value: 'Planar Entity Resistance (only while Shadow Rift is open)\nExplosion resistance, immune to freezing and burning\nImmune to sleep and electric stun\nIgnores terrain and entity collisions\nP2 features ranged counterattack and swaps places with the floating head' }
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

Crawling shadows summoned when Mangmire takes qualifying hits (**1** HP, **3.0** speed, **30-second** max lifetime). **Killing Woven Nightmares directly carries no penalty, and placing a lit `Queen's Torch` nearby incinerates them within 10 units:**

- **Sacrifice & summoning**: upon reaching the **P1 body or P2 floating head** (within **`< 2` units**), self-destructs to heal her for **`50 × healing mult`** HP with an **80%** chance to summon **1** shadow creature lasting **45 seconds** (**8-second** CD; `Crawling Nightmare`, `Nightmarebeak`, or `Lurking Nightmare` on the surface, `Ink Blight` in the Caves, prioritizing living players within **30 units** upon appearing).
- **P2 consumes an encircling shadow**: P1 summons directly on the spot; in P2, triggering a summon must sacrifice **1** available encircling P2 [沐尹荒] on the field to transform at its position, healing only without summoning or triggering the **8-second** CD if none is available.
- **Queen's Torch 10-unit incineration**: when a lit `Queen's Torch` is within **10 units**, Woven Nightmares are incinerated immediately on emerging or approaching — **neither healing the boss nor spawning any shadow creatures**.
- **Summon-kill backlash**: when a player or third party actively kills one of the summoned shadow creatures above, deals armor- and reduction-piercing backlash true damage to the on-field **P1 body or P2 floating head** (preserving killer attribution, avoided while the boss is invincible; natural expiry or unloading far away does not trigger):

$$\text{Backlash True Damage} = \frac{\text{Summon Max HP}}{20} + 50 \times \text{Recovery Multiplier}$$

- **Sanity visibility**: by default, fades visually with Sanity or Enlightenment, staying semi-transparent yet force-attackable when sane; can be enhanced by [Mind Blockade](#shadow-cognitive-blockade).

</div>
</div>

### [#被侵蚀的虚影]<DSTIcon icon="shadow-gestalt" />Corrupted Gestalt (Legacy Compatibility) {#被侵蚀的虚影}

Cave Mangmire always drops [无主的先驱]. Legacy [被侵蚀的虚影] remaining in older saves retain full compatibility (no spoilage, stacks to **20**):

- Give to [芒芒的尸体] to revive [友善的荒尹沐], or give to [电锯惊魂] to upgrade it to "Roar-Driven Dreadsaw" (equivalent to [无主的先驱]).
- Eating it as a player applies **−15 Sanity** and grants **480 seconds** of [三个灵魂] (see [Status Effects](/en/mechanics/statuses#def-三个灵魂)); non-players eating it take **500** armor-piercing damage and spawn **1** Greater Gestalt and **1** Nightmarebeak.

<span id="def-三个灵魂" class="dst-anchor"></span>

## Optional Enhancement Settings (Off by Default) {#shadow-settings}

<div class="section-lead">

The enhancement toggles below are **not standing mechanics**—all are off on a default (Standard) server and can be skipped on a first-time run. Mind Blockade is enabled only on the **Hard** preset, In Lockstep is enabled on both **Hard and Co-op** presets, Soul Persist and Wisp Overflow (**25%**) are enabled on the **Co-op** preset, and Soul Echo stays off across all presets. See [Server Settings](/en/mechanics/settings#荒尹沐) for full options.

</div>

<details class="archive-disclosure">
<summary><span id="shadow-always-sync" class="dst-anchor"></span><span id="def-寄生幻影" class="dst-anchor"></span><DSTIcon icon="shadowmem_minion" />Mangmire: In Lockstep (Parasitic Phantom)<span class="disclosure-description">Projects &amp; materializes Parasitic Phantoms underfoot, with P2 borrowing phantoms to echo moves · Off by default; enabled on Hard &amp; Co-op presets</span></summary>
<div class="archive-disclosure-body">

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/rysx_web.webm"
  caption="In Lockstep: Parasitic Phantom ground shadow projection, materialization, flanking, and borrowed echo attacks"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Multiplayer pressure toggle: during combat, projects and materializes **Parasitic Phantoms** beneath players' feet and borrows phantoms to echo attacks when the P2 headless body strikes (automatically disables decorative random mask-shadows; projection and light checks are server-driven and cannot be bypassed via client `Visual interference`).

- **Underfoot projection & materialization**: locks onto up to **4** living players within **30 units** (prioritizing the primary target and closer players), projecting a mask ground shadow under each and tracking progress independently — materializing into **1** [寄生幻影] after **40 seconds** on the surface or **20 seconds** in the Caves (paused during transition; after leaving combat or moving past **30 units** for **4 seconds**, progress fades over **20 seconds**). Each player can have at most **1** dedicated materialized phantom on the field at once, while their next ground shadow pre-accumulates up to **50%**.
- **Early appearance in light**: while that player has no materialized phantom on the field and their ground shadow has been active for **`≥ 3` seconds**, standing **in light** carries an extra **0.4%** chance per second to materialize immediately (independent **75-second** CD per player).
- **P2 borrowing phantoms to echo**: P1 still uses its regular **2** echoing shadows; **only the P2 headless body**, when using [横扫] or [冲刺], draws up to **2** [寄生幻影] within **35 units** to echo the move (prioritizing unmaterialized ground shadows before idle materialized phantoms).
- **Materialized phantom stats**: default **250 HP** (scales with `Erimgnam: Max Health`), **68 physical damage**, and **3-second** attack period, with an aura where <StatRate stat="sanity">Sanity drops by <strong>40</strong> per minute</StatRate>; while a Shadow Rift is open, gains Planar Entity Resistance, **+10 planar defense**, and rift affinity (**0.9×** from Shadow / **1.1×** to Lunar, no planar damage bonus), with visibility governed by [Mind Blockade](#shadow-cognitive-blockade).
- **Rear flanking & guarding the head**: normally circles along the "Boss → Player" extension to **8 units behind that player** to pincer from front and back, actively meleeing players or Lunar-aligned creatures within **4 units** and applying [魂魄刻印]; if its player attacks the P2 floating head, an idle materialized phantom immediately chases that player for **6 seconds** (**32-unit** chase range).
- **Periodic relay Ghost Fire**: fires **1** Ghost Fire into the relay web every **12 seconds** on the surface or **6 seconds** in the Caves (paused while borrowed to echo; P1 fires standard detonating Ghost Fire at default **10** damage, P2 fires magenta mark Ghost Fire at default **5** damage + **1** mark stack).
- **Freeze & interaction boundaries**: while the P2 floating head is frozen, materialized phantoms keep fighting in melee but pause firing Ghost Fire, ranged counters, and Wisp Overflow (airborne Ghost Fires continue relaying, with no catch-up shots on thaw). Materialized phantoms join Ghost Fire relays, and P2 [编织梦魇] sacrifices **prioritize consuming** idle materialized phantoms (keeping all **4** encircling [沐尹荒] intact); however, they **do not count** toward melee mark-stacking shadow count, **do not raise** the P2 charged mark salvo cap, and **do not participate** in floating-head hit swaps.

</div>
</div>

</div>
</details>

<details class="archive-disclosure">
<summary><span id="shadow-soul-continuation" class="dst-anchor"></span>Mangmire: Soul Persist<span class="disclosure-description">Summons take damage in her stead, airborne Ghost Fire shield &amp; higher batch recall cap · Off by default; enabled on Co-op preset</span></summary>
<div class="archive-disclosure-body">

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-soul-continuation.webm"
  caption="Soul Persist: Woven Nightmare summons taking damage in her stead and airborne Ghost Fire shield"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Multiplayer anti-focus toggle: applies only when the **P1 body or P2 floating head** takes an un-dodged direct attack, mitigating damage in the order below (does not apply to the P2 headless body itself, damage transferred from the body to the floating head, damage over time, or summon-kill backlash true damage):

1. **Summons taking damage in her stead**: while living nightmares or Ink Blights summoned by [编织梦魇] are on the field, the **1** earliest one absorbs an amplified multiple of the hit's pre-mitigation raw total damage in her stead (preserving attacker attribution and ignoring summon damage reduction) — **150%** of raw total damage when only **1** is on the field, adding **`+50%`** for every **1** additional active one (for example, **200%** with **2**), leaving the boss body unharmed.
2. **Airborne Ghost Fire shield**: when no such living nightmares or Ink Blights are on the field and a single direct hit deals **`≥ 20`** pre-mitigation raw total damage that would still deal HP loss after armor (independent **1-second** CD per attacker), consumes the **1** airborne relay or homing Ghost Fire nearest to the boss to block **20** damage, doubling to **40** damage when the boss's pre-hit Health is **`≤ 25%`**.
3. **Hit stacks & Ghost Fire recall cap**: direct hits reduced to **0** damage by summon absorption or shield **still count as 1 stack toward hit blink or hit swaps**; the airborne relay or homing Ghost Fire early batch-recall threshold is also raised from **10** to **15**.

</div>
</div>

</div>
</details>

<span id="shadow-other-settings" class="dst-anchor"></span>

<details class="archive-disclosure">
<summary><span id="shadow-cognitive-blockade" class="dst-anchor"></span>Mangmire: Mind Blockade<span class="disclosure-description">Prevents lucid players from targeting or force-attacking shadows &amp; Woven Nightmares · Off by default; enabled on Hard preset</span></summary>
<div class="archive-disclosure-body">

Applies to P2 [沐尹荒], [编织梦魇], and materialized [寄生幻影]. When off, their transparency shifts with Sanity or Enlightenment, and sane players can still force-attack them despite low visibility. When enabled, sane players (neither insane nor in high-Sanity Enlightenment, and wearing neither `Nightmare Amulet` nor a fully jeweled `Enlightened Crown`) can only glimpse a faint silhouette, **cannot target or click-attack them**, and do not trigger a forced reveal even when aggroed.

</div>
</details>

<details class="archive-disclosure">
<summary>Mangmire: Wisp Overflow<span class="disclosure-description">Fires an extra relay Ghost Fire to allies on qualifying hits · Default 0%; enabled on Co-op preset (25%)</span></summary>
<div class="archive-disclosure-body">

While a relay ally is on the field, whenever the P1 body, P2 floating head, headless body, P2 [沐尹荒], or materialized [寄生幻影] takes a single hit **`≥ 10`** from a player or follower, rolls the configured chance to fire **1** extra relay Ghost Fire to an ally (independent **1.0-second** CD per unit; P1 echoing shadows never trigger this, and neither P2 [沐尹荒] nor materialized [寄生幻影] trigger it while the P2 floating head is frozen).

</div>
</details>

<details class="archive-disclosure">
<summary><span id="shadow-soul-echo" class="dst-anchor"></span>Mangmire: Soul Echo<span class="disclosure-description">Chance to spawn an autonomous P2 shadow when Ghost Fire hits foes · Off on all presets (manual enable)</span></summary>
<div class="archive-disclosure-body">

When Mangmire's relay or homing Ghost Fires (including hits on players who block them) or ranged counter Ghost Fires hit a living hostile target, rolls the configured chance to spawn **1** autonomous extra P2 [沐尹荒] beside the hit target. These extra shadows **count toward** the P2 charged mark salvo cap (allowing a round's salvo to exceed the standard **6**), but do **not** count toward the shadow count for melee [魂魄刻印] stacking; non-player bouncing Ghost Fires, self-absorbed projectiles, and parried projectiles do not trigger this effect.

</div>
</details>

<details class="archive-disclosure">
<summary id="shadow-health-settings">Standard Numeric Settings: Health, Healing &amp; Ghost Fire Damage<span class="disclosure-description">Server multiplier reference (always active, not optional switches)</span></summary>
<div class="archive-disclosure-body">

<ComparisonTable label-id="shadow-health-settings">

| Setting | Default | Combat Impact |
| :--- | :--- | :--- |
| Mangmire: Max Health | 1000 | Scales max HP for both the P1 body and P2 floating head; above **1000**, lost HP counted toward hostile [魂魄刻印] detonation scales under a soft cap. |
| Erimgnam: Max Health | 250 | Scales max HP for P2 encircling [沐尹荒] and materialized [寄生幻影] (P1 echoing shadows stay invincible). |
| Mangmire: Healing | 1× | Applies the same multiplier to P1 out-of-combat regen (<StatRate stat="health">Health recovers by <strong>5%</strong> of max HP every 5s</StatRate>), P2 floating-head self-healing (**5** or **2.5** per second), [编织梦魇] sacrifice healing (**50**) and the fixed term (**50**) of summon-kill backlash true damage, plus hostile [魂魄刻印] kill-healing and [闪萤] healing. |
| Ghost Fire Damage | 10 | Uniformly scales standard Ghost Fire direct damage (P2 magenta mark Ghost Fires scale at **`0.5×`**, or **5** by default). |

</ComparisonTable>

</div>
</details>
