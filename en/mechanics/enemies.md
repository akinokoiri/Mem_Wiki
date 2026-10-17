---
pageClass: ink-archive archive-enemies
title: Enemies and Followers
description: "How Planar Parasitism turns Mangem's corpse into a boss, the dossiers for both bosses and their friendly followers, and Lurking Terror."
outline: [2, 4]
prev:
  text: Items and Cooking
  link: /en/mechanics/items
next:
  text: Mangelune
  link: /en/mechanics/yue
---

<div class="archive-eyebrow">Creature Archive <span>Encounters and Companions</span></div>

# Enemies and Followers {#三、-敌人与随从}

The [芒芒的尸体] that Mangem leaves behind can be taken over by [位面寄生] and revive as one of two exclusive bosses. After defeating them, their drops can revive another corpse as a [友善随从]. This page explains the parasitism conditions and covers [潜伏恐惧], which appears at low Sanity. Each boss and follower has its own dossier page.

<nav class="creature-directory" aria-label="Creature dossiers">

- <img src="/mem_yue.webp" alt="" width="64" height="72" loading="lazy" /> [Mangelune](/en/mechanics/yue) Lunar Parasitism boss: Gestalt Fields, a melee second phase, and a laser finish
- <img src="/shadowmem.webp" alt="" width="64" height="72" loading="lazy" /> [Mangmire](/en/mechanics/shadowmem) Shadow Parasitism boss: shadows that repeat its moves, then a P2 head-body split
- <img src="/shadowmem_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Followers](/en/mechanics/followers) Reviving both bosses as followers: token commands, work modes, equipment, and inherited skills

</nav>


## [#位面寄生]<DSTIcon icon="shadowaligned" />Planar Parasitism {#位面寄生}

<div class="section-lead">

[芒芒的尸体] may be parasitized when it spawns and revive as a boss: local shadow or lunar energy decides the chance and type; once a boss appears, the current world enters [位面封锁].

</div>

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy"
  src="/box_jisheng.webp"
  caption="An Incursive Gestalt preparing to parasitize a corpse (left)\nand a corpse about to be parasitized by a Herald of Tenebrau (right)"
  width="320px"
/>

<div class="archive-copy">

Each newly spawned [芒芒的尸体] has a chance to trigger [位面寄生]. If it triggers, the corpse is parasitized and **revives as a boss**.

Planar Parasitism has two types, [暗影位面寄生] and [月亮位面寄生], which revive different bosses.

</div>
</div>

### Factors Affecting Parasitism Chance {#寄生概率因素}

[#位面能量]The chance and type of parasitism depend on the [位面能量] at that location. The bonuses below apply to their respective types of parasitism.

<span id="暗影能量" class="dst-anchor"></span><span id="def-暗影能量" class="dst-anchor"></span><span id="-1"></span><span id="月亮能量" class="dst-anchor"></span><span id="def-月亮能量" class="dst-anchor"></span>

<ComparisonTable label-id="寄生概率因素" class="energy-table">

| Factor | <DSTIcon icon="shadowaligned" /> Shadow Energy | <DSTIcon icon="moonaligned" /> Lunar Energy | Effect |
| :--- | :--- | :--- | :--- |
| Turf | Shadow-aligned Ruins turf<span class="energy-exclusion">Excludes Archive turf</span> | Turf associated with the Lunar Island, Lunar Rifts, or Lunar Grotto<span class="energy-exclusion">Excludes Moon Quay and Shell Beach turf</span> | Parasitism weight ↑ |
| Area | Shadow-aligned Ruins areas<span class="energy-exclusion">Excludes Archive areas</span> | Areas associated with the Lunar Island, Lunar Rifts, or Lunar Grotto<span class="energy-exclusion">Excludes Moon Quay and Hermit Island areas</span> | Parasitism weight ↑<br>Parasitism chance ↑ |
| Moon phase | New moon | Full moon | Parasitism weight ↑<br>Parasitism chance ↑ |
| Special conditions | Nightmare Cycle in the "Nightmare" phase | Inside a Moonstorm | Parasitism weight ↑<br>Parasitism chance ↑ |
| Rifts | Shadow Rift stage and distance<span class="energy-exclusion">Not Nightmare Fissures activated during the Nightmare phase</span> | Lunar Rift stage and distance<span class="energy-exclusion">Not Celestial Fissures on the Lunar Island</span> | Parasitism weight ↑<br>Parasitism chance ↑ |

</ComparisonTable>

<div class="archive-table-note">

Use [芒芒尸体的设计图] to check the parasitism chance at your current location.

</div>

<span id="def-位面封锁" class="dst-anchor"></span>

::: info Planar Lockdown
After a parasitic boss spawns, the current world enters [位面封锁] for **10 days** by default; the Forest and Caves have separate timers. No new parasitism triggers during lockdown, and other corpses already undergoing parasitism also fail. See [Planar Lockdown](/en/mechanics/statuses#def-位面封锁) for the status.
:::

### Shadow Affinity Bias {#暗影亲和偏向}
Because of Mangem's `Shadow Affinity`, when both shadow and lunar parasitism are possible:
- **Shadow parasitism weight** gains an additional +10%
- [月亮位面寄生] has a chance to be **converted into [暗影位面寄生]**

### Parasitism Lock-in {#寄生锁定}
Once [位面寄生] is confirmed, that [芒芒的尸体] can no longer be **ignited**: planar forces extinguish the flames. You must stop parasitism by other means.
- Examples include destroying the corpse with an explosion, applying a [尸体防腐核心] upgrade, or dismantling the corpse.

## Other Creatures {#其余生物}

<section class="creature-entry terror-guide">

### [#潜伏恐惧]<DSTIcon icon="mem_ruinsnightmare" />Lurking Terror {#潜伏恐惧}

[潜伏恐惧] is a nightmare-type shadow creature Mangem may attract at low sanity. Its base stats resemble the vanilla `Lurking Nightmare`, but it is harder to notice and wanders near the player. **Approaching it can provoke an attack even before you become insane.** It can still spawn in enlightenment zones.

<nav class="phase-links" aria-label="Lurking Terror quick reference">

[Stats](#terror-attributes) · [Spawning and Lurking](#terror-spawn) · [Attacking and Disengaging](#terror-combat) · [Planar Empowerment](#位面状态强化) · [Drops and Sanity Recovery](#terror-loot) · [Related Settings](#terror-settings)

</nav>

#### Base Stats and Traits {#terror-attributes}

<CreatureDossier
  title="Lurking Terror"
  image="/mem_ruinsnightmare.webp"
  :stats="[
    { label: 'Health', value: '850', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '50'},
    { label: 'Physical Defense', value: '0' },
    { label: 'Planar Damage', value: '25 (planar empowerment only)' },
    { label: 'Planar Defense', value: '0' },
    { label: 'Movement Speed', value: '5 → 6.5 (planar empowerment)' },
    { label: 'Attack Range', value: '3.5' },
    { label: 'Attack Interval', value: '1.5' },
    { label: 'Sanity Aura', value: '-100/60 (to insane players while it has aggro)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Active Targets', value: 'Players who are insane or enter within 3 units' },
    { label: 'Traits', value: 'Planar Entity resistance (planar empowerment only)\nImmune to freezing/sleep/burning/electric stun\nIgnores terrain and most entity collision' },
  ]"
/>

#### Spawning and Lurking {#terror-spawn}

##### Spawn Conditions {#terror-spawn-conditions}

<p class="archive-rule-summary"><span>Sanity &lt; <strong>50%</strong></span><span>Check every <strong>15–30 seconds</strong></span><span>Base <strong>40%</strong></span><span>Within <strong>15 units</strong> of the player</span><span>At most <strong>1</strong> at a time</span></p>

While Mangem is alive and below **50%** maximum sanity, a spawn check occurs every **15–30 seconds**. Each Mangem can maintain at most **1 Lurking Terror that has not begun dissipating** at a time. On a successful roll, it tries to spawn on passable ground within **15 units** of the player.

The base spawn chance is **40%**, modified by local [位面能量]: it is higher when [暗影能量] exceeds [月亮能量] (up to **2.5 times**), and lower in the reverse case (down to **0.2 times**); the final chance is clamped to **5%–95%**. If there is no valid location, nothing spawns on that check.

##### Visibility and Enlightenment Zones {#terror-visibility}

Outside combat, it wanders near its target rather than always keeping its distance like ordinary nightmare-type shadow creatures. It may pass right beside the player. It is more transparent than ordinary nightmare creatures, becoming harder to notice at higher sanity.

**Enlightenment does not prevent spawning**: Spawning still checks sanity percentage. Under enlightenment, a Lurking Terror that is not yet targeting you is completely transparent, becoming visible only after targeting you. Being unable to see one therefore does not mean none are nearby.

<span class="heimu" title="Behind the scenes">Redesigned around the "lurking" in its name. Even in enlightenment zones, it remains a manifestation of Mangem's inner shadow power.</span>

#### Attacks, On-Hit Responses, and Disengaging {#terror-combat}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/qfmy_web.webm"
  caption="A planar-empowered Lurking Terror resumes lurking after attacking a player"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

##### When It Attacks {#terror-aggro}

- **Insanity**: Actively searches for and pursues insane players.
- **Close contact**: Players entering within **3 units** may be targeted even if not insane.
- **Being attacked**: Gains aggro on the attacker and can share that target with nearby nightmare creatures.

The Shadow Lord's control effect still influences its willingness to attack.

##### Regular Attacks and On-Hit Counters {#terror-attacks}

Normally attacks in melee, with a base **1.5-second** interval and **3.5-unit** range. Planar empowerment also adds a forward lunge to melee attacks.

When hit, if it is not attacking, in a hit reaction, or in a state that prevents attacks, it has a **75%** chance to vanish, relocate, and summon a twin-horn attack. Otherwise, it vanishes, relocates, and reappears. After a regular attack, it has roughly a **1/3** chance to stop and taunt.

</div>
</div>

##### Losing Aggro and Dissipating {#terror-disengage}

Lurking Terror retains aggro on targets that remain insane. Non-insane players targeted through proximity must create distance: staying within **2.5 units** continually refreshes its disengagement timer. After leaving that range, disengagement usually takes **4 seconds**; recent attacks between the two can extend combat.

Once sanity recovers to **50% or above**, the spawning component requests existing Lurking Terrors to dissipate on its next check. Those already fighting first finish handling their current combat and actions before beginning to dissipate. **Restoring sanity does not immediately stop an incoming attack.**

#### Planar Empowerment {#位面状态强化}

Lurking Terror can gain planar empowerment in two ways:

- **Shadow Rift empowerment**: Gains planar empowerment while an open `Shadow Rift` exists in the current world. When the rift closes, individuals not innately empowered return to normal.
- **Random empowerment at spawn**: Innately empowered individuals can spawn even without a Shadow Rift. The base chance is **10%**, also modified by shadow and lunar energy at the spawn location, up to **30%**. Innate empowerment does not disappear when a rift closes.

Empowerment grants **25 planar damage** and **Planar Entity resistance**, increases movement speed from **5 to 6.5**, adds a melee lunge, and changes drops and sanity rewards for killing it.

**During [位面封锁]**: Spawn chance falls to **20%** of its normal value, and random empowerment chance at spawn becomes zero. This restriction applies to random empowerment; empowerment from an existing Shadow Rift still depends on the rift's state.

#### Drops and Sanity Recovery {#terror-loot}

For a normal player kill, rewards depend on the Lurking Terror's state when it dies:

<ComparisonTable label-id="terror-loot">

| State | Drops | Sanity Restored on Kill |
| :--- | :--- | :--- |
| Normal | `Nightmare Fuel` ×3; additional independent 50% and 25% chances to drop 1 each | +55 |
| Planar empowered | `Pure Horror` ×3, with a 50% chance of +1; `Nightmare Fuel` ×2, with a 67% chance of +1 | +66 |

</ComparisonTable>

Compared with a vanilla `Lurking Nightmare` in the same state, a normal Lurking Terror drops **1 extra Nightmare Fuel**; a planar-empowered one drops **1 extra Nightmare Fuel and 1 extra Pure Horror**. The sanity reward goes to the attacker who lands the kill, provided they have sanity.

#### Related Settings {#terror-settings}

"**Taunt & Lurking Terror**" is on by default, with these choices:

- **On (Taunt + Nightmare)**: Keeps low-sanity taunting and Lurking Terror spawning.
- **Nightmare Only**: Keeps Lurking Terror spawning and disables low-sanity taunting.
- **Disabled**: Disables both mechanics.

"Low-sanity taunting" here means Mangem's ability to draw aggro from nearby creatures. It is separate from Lurking Terror's taunt animation after attacking.

</section>
