---
pageClass: ink-archive archive-enemies
title: Followers Overview
description: "Mangem's followers: how to obtain them, grave follower slots, and shared commands and protection rules for the two boss followers."
outline: [2, 3]
prev:
  text: Mangmire
  link: /en/mechanics/shadowmem
next:
  text: Friendly Mangelune & Guidance Beacon
  link: /en/mechanics/yue-pet
---

# [#友善随从]Followers Overview {#随从-友善随从}

<SectionRail :items="[
  { id: 'follower-lifecycle', label: 'Obtaining & Follower Slots' },
  { id: 'common-command', label: 'Shared Commands' },
  { id: 'three-systems', label: 'Follower Comparison' }
]" />

Mod followers fall into three categories: **two boss followers revived from corpses that share grave slots** ([友善的芒伊月] and [友善的荒尹沐]), plus **two categories that use no grave slots** — stationary rooted [共生亮茄] and understudy creatures wearing [替身面具]. This page summarizes how to obtain each type, slot limits, and shared rules for both boss followers; see each dedicated page for stats, command wheels, and special headgear playstyles.

<nav class="creature-directory" aria-label="Follower and ally archive">

- <img src="/mem_yue_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet) Command wheel, timed melee, and airdrops after equipping Enlightened Crown
- <img src="/shadowmem_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) Work and combat commands, Shadow Level scaling, and Soul Chessmaster
- <img src="/icons/icon_mem_lunarthrall_ally.webp" alt="" width="64" height="64" loading="lazy" /> [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts) Symbiotic Brightshade cares for farms and blights wild Brightshades; Understudy's Masque turns creatures into combat followers

</nav>

## Obtaining Followers & Follower Slots {#follower-lifecycle}

<div class="section-lead">

Both [友善的芒伊月] and [友善的荒尹沐] are revived from a grounded [芒芒的尸体]; **the surface and Caves are tracked separately, and their shared follower slots equal the number of standing [芒芒的坟墓] in the current world**. A Mangelune stowed in [光辉意志] via [蒙召] still occupies 1 slot.

</div>

### How to Obtain {#获得矩阵}

<ComparisonTable label-id="follower-lifecycle" class="follower-choice-table">

| Follower | Required Item | Target | Command & Slots |
| :--- | :--- | :--- | :--- |
| **[友善的芒伊月]** | Off-cooldown [被囚禁的虚影] | Grounded [芒芒的尸体] | Bound to [光辉意志]; **shares grave follower slots** with Friendly Mangmire; after learning [死体精通], optionally equip `Enlightened Crown` to switch to [引导信标] |
| **[友善的荒尹沐]** | [无主的先驱] (compatible with legacy [被侵蚀的虚影]) | Grounded [芒芒的尸体] | Bound to [先驱意志]; **shares grave follower slots** with Friendly Mangelune; after learning [死体精通], optionally equip `Sage's Masque` to switch to [魂魄棋手] |
| **[共生亮茄]** | Off-cooldown [被囚禁的虚影] | Eligible land plant | Stationary rooted guardian, does not move; **uses no grave slots**; right-click reclaim returns a gestalt with a 1–2 day cooldown |
| **Understudy Creatures** | [替身面具] (crafted by transforming 18 vanilla masks with [无主的先驱], or via "Assimilate" from an existing Understudy's Masque) | 17 whitelisted creatures | Follows in combat, up to **10** per player in the same world by default (adjustable in Server Settings: "Understudy: Max Hosts"); **uses no grave follower slots** |

</ComparisonTable>

### Follower Slots & Grave Build Cap Formula {#population-cap}

Tracked separately between the surface and Caves, the build cap for [芒芒的坟墓] in a world depends on the number of online Mangem players there:

$$\text{Grave Build Cap} = 2 + \max(0,\ \text{Online Mangem Players} - 1) \times 2$$

- **Follower slot rule**: standing [芒芒的坟墓] in the current world determine the **total follower slots** shared across all [友善的芒伊月] and [友善的荒尹沐] in that world (each standing grave grants 1 follower slot; see [Items & Food: Mangem's Grave](/en/mechanics/items#def-芒芒的坟墓)).
- **Stowed Mangelune still occupies a slot**: a [友善的芒伊月] stowed in [光辉意志] via "Ascension" **still occupies 1 follower slot** even while off-field, so stowing her cannot bypass the slot cap.
- **Reverting to corpses when over slots**: if awakening, Advent, or a destroyed grave pushes total followers past the slot limit, earliest-awakened followers are kept first and excess on-field followers automatically revert to corpses (refunding their gestalt or herald and carried gear as usual); a stowed Mangelune rechecks slots on her next Advent.

### Hibernation, Death & Revival {#休眠返还、战死与克制复活演出}

- **Starting HP & retained upgrades**: starting Health ratio upon revival is inherited from the source [芒芒的尸体]'s freshness; existing [尸体防腐核心] modifications or [易燃易爆] effects on the corpse are preserved intact when hibernating back into a corpse.
- **Active hibernation**: choosing "Hibernate" on the token wheel or **haunting the token as a ghost** reverts the follower into a [芒芒的尸体] **whose freshness matches her current remaining Health percentage**, refunds [被囚禁的虚影] or [无主的先驱], and drops worn regular gear, Mangmire's stored weapon, and Mangelune's stored `Celestial Jewels`.
- **Combat death**: reaching zero HP drops basic loot along with carried regular gear and items, **does not refund the gestalt or herald**, and makes the bound token vanish.
- **Safe revival**: reviving either friendly follower causes no knockback, screen shake, extinguished fires, or Miasma.

## Shared Commands & Protection Rules for Both Boss Followers {#common-command}

<div class="section-lead">

[光辉意志] and [先驱意志] share the same targeting, guarding, and stationing rules. After you learn [本源协调], your followers stop fighting one another and avoid hitting allies with standard moves.

</div>

### Guard Targeting Priority {#guard-priority}

While you carry her token, each boss follower automatically escorts and guards you; dropping the token switches her to local targeting around it. Both choose combat targets in this fixed order:

1. **Wheel-selected target**: manual focus fire, holding the lock for **5 seconds** if the target briefly turns untargetable due to blinking or invincibility.
2. **Self-defense**: enemies attacking or targeting the follower herself (for [友善的荒尹沐], includes hits on her shadows and detached body).
3. **Owner's current target**: the enemy you are currently attacking while she follows you ([增援型敌意虚影-耀斑] summoned by [引导信标] likewise prioritizes your current target within **40 units**, falling back to self-defense if none).
4. **Protecting owner & companions**: enemies attacking or targeting you, or attacking other followers and understudy creatures under your ownership.
5. **Clearing nearby enemies**: Alert stance clears hostile monsters and opposing-faction creatures; in Standby stance, [友善的芒伊月] still clears Shadow Creatures while [友善的荒尹沐] stays peaceful.

Within the same priority tier, followers stay focused on enemies dealing sustained high damage rather than switching targets over stray hits nearby.

### Combat Stances, Focus Fire & Stationing {#combat-stance-station}

Using the wheel's Combat (Standby) / Combat (Alert) command within **14 units** around you, place the **3-unit** reticle to focus fire, cease fire, or switch stances:

<div class="archive-rules">

- **Focus fire & cease-fire** — Place the reticle over an enemy to focus fire (holding the lock for **5 seconds** if briefly untargetable); clicking at your own or the follower's feet (**≤ 2 units**) clears aggro and holds fire for **4 seconds**. Clicking at your own feet always prioritizes cease-fire; clicking at the follower's feet with an enemy also inside the reticle resolves to whichever is closer to the reticle.
- **Combat (Standby)** — Click empty ground to toggle. [友善的芒伊月] keeps self-defense and follow-guarding while proactively clearing Shadow Creatures only; [友善的荒尹沐] stays peaceful — she does not auto-guard, initiate, or chase attackers when hit (attacking only manually selected targets, though she still fires a counter-wisp when hit from afar).
- **Combat (Alert)** — Both defend themselves, guard you while following, and proactively clear nearby hostile monsters and opposing-faction creatures (Mangelune clears shadow creatures, Mangmire clears lunar creatures), **never provoking neutral creatures**. Follow search radius is **14 units** for Mangelune and **16 units** for Mangmire; stationed radius is **14 units** for both.
- **Drop token to station** — Dropping the token on the ground or placing it in a ground container stations the follower in place under her current stance: Alert deploys a **14-unit** guard ring (stopping pursuit once enemies leave the **14-unit** ring, while Friendly Mangelune walks back if past **18 units**), whereas Standby holds position with no ring. Stowing via Ascension or handing the token to another player preserves the current stance.
- **Kiting & movement bounds** — Ranged and orbiting allies automatically move around their target to keep distance during attack cooldowns, reversing at coastlines or obstacles; see [Friendly Mangelune](/en/mechanics/yue-pet#远程攻击模式-默认), [Friendly Mangmire](/en/mechanics/shadowmem-pet#shadow-pet-combat), and [Understudy Creatures](/en/mechanics/symbionts#understudy-squad) for each unit's spacing and tether rules.

</div>

### Freeze Effects, External Teleport & Refused Items {#freeze-fire-refusal}

<div class="archive-rules">

- **Indiscriminate fire extinguishing** — **[友善的芒伊月]'s melee Leaping Cleave landing (`5.5-unit` radius) and [友善的荒尹沐]'s Soul Chessmaster Transpose takeoff and landing points (`4.8-unit` radius) indiscriminately extinguish nearby fires, including player-placed `Campfires` and `Fire Pits` (emptying their fuel completely).** [友善的沐尹荒] automatically skips burning or smoldering labor targets.
- **Freezing locks both wheels** — Both followers have explosion resistance and freeze resistance (see [Status Effects](/en/mechanics/statuses#ice-fire-rules) for shared freeze, fire, shock, and teleport rules; burning followers can ignite nearby flammables). While either follower's main body is frozen, both of her command wheels lock: freezing [友善的芒伊月] during stationary Channeling immediately interrupts it and refunds any unexploded flare, while freezing [友善的荒尹沐] halts her detached body and standard shadows (Soul Chessmaster preserves "Long Think" and crafted wisps).
- **Automatic return after external teleport** — While the owner is alive and carrying her bound token on escort (not stationed by dropping or storing the token, not performing fixed-point labor, and not stowed via [蒙召] or in a hibernation/revival transition), if external teleportation such as a Telelocator Staff leaves a follower's main body more than **40 units** from her owner and still beyond **40 units** after **5 seconds**, she automatically teleports back near her owner (simply running far away uses normal following without starting the **5-second** timer). If [友善的荒尹沐]'s main body returns and leaves [身体(友善的荒尹沐)] or her shadows more than **40 units** away, her Body and shadows automatically regroup to her after **5 seconds** as well. Returning moves the original entity directly, preserving Health, gear, skill cooldowns, and control states such as freezing or shock: [友善的芒伊月] travels as lunar motes (without triggering [蒙召] cooldown), while [友善的荒尹沐] and her detached body sink into and rise from a shadow pool (without "Transpose" invulnerability or extinguishing `Campfires`/`Fire Pits`).
- **Refused items** — Both followers (including via token warp) refuse `Queen's Torch`. Mangelune also refuses [shadow gear and equipment with a Shadow Level](/en/mechanics/yue-pet#人偶武装) and [Celestial Jewels past her 5-jewel cap](/en/mechanics/yue-pet#尸骸修复).

</div>

### Token Indicators, Info Overlay & Low-HP Callouts {#bond-feedback}

<div class="archive-rules">

- **Token tile indicators** — [光辉意志] and [先驱意志] display the bound follower's live Health percentage at the bottom of the inventory tile by default; switching personal setting [Companion Bond Info](/en/mechanics/interface#bond-tile-info) to `Detailed (health + status)` adds top indicators for armor durability, Guidance Beacon passive recovery countdown, or Mangmire's live shadow / on-field wisp counts (or set to `Off`; see that page for color thresholds and formats).
- **Left-click Info Overlay** — When the owner left-click inspects a follower or token, the character speaks their normal examine quote while the screen [Info Overlay](/en/mechanics/interface#info-overlay) pops up live Health, stance, stationing, and scaling details for **8.5 seconds** (also shown when non-Mangem characters hold and inspect a bound token).
- **Low-HP voice callout** — While alive with an owner, dropping from above **25%** HP to **`≤ 25%`** triggers a voice callout (**20-second** cooldown; HP must recover above **25%** before it can trigger again).

</div>

### Origin Coordination Protections & Synergy {#【本源协调】对随从的保护与协同}

Learning [本源协调] applies the following effects to your followers (full skill description in [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine)):

1. **No faction infighting & melee friendly-fire protection**: followers under the same player stop attacking one another across lunar and shadow factions; follower melee counter-sweeps, Leaping Cleave, and Triple Strike cleaves do not harm the owner, teammates, or other players and their followers when PvP is off, and [Planar Entity Ripple](/en/mechanics/yue-pet#位面实体涟漪) spares ordinary allies as well (except other [友善的芒伊月]).
   - **Laser friendly-fire exception**: [天基激光] and [月能激光] are excluded from this immunity — only tactical lasers called by [引导信标] settle friendly fire at **0.2×** for the owner, their detached body, and owned followers, whereas [友善的芒伊月]'s standard-wheel "Broadcast Coordinates" laser and any laser hitting other players receive no reduction (dealing full damage).
2. **Friendly Mangelune Downgrade penalty exemption**: when afflicted with [位面实体降格], [友善的芒伊月] is exempt from the resistance-strip and vulnerability penalties while keeping the debuff itself to build Rage and trigger [Planar Entity Ripple](/en/mechanics/yue-pet#位面实体涟漪) (including relaying with other Friendly Mangelunes).
3. **Ghost Fire bounces via allies**: bouncing Ghost Fires fired by [友善的荒尹沐] can bounce harmlessly off players and allied units to keep pursuing enemies.
4. **Shared permanent faction Synergy**: right-clicking `Dreadstone` or `Pure Brilliance` to toggle [暗影协同] / [虚影协同] (consumes no crystal) shares the **+10% bonus damage against the opposing faction and −10% damage taken from the matching faction** with **non-opposing-faction** followers and derivative units under your ownership (e.g., Shadow Synergy applies to [友善的荒尹沐] and regular/shadow understudy creatures, not lunar-aligned [友善的芒伊月], and vice versa for Gestalt Synergy); qualifying units that join or are summoned afterward gain it automatically as well.

## Follower Comparison {#three-systems}

<ComparisonTable label-id="three-systems">

| Comparison | Friendly Mangelune / Mangmire | Understudy Creatures | Symbiotic Brightshade |
| :--- | :--- | :--- | :--- |
| **Slot Usage** | Shares standing [芒芒的坟墓] follower slots (stowed via Ascension still counts) | Up to **10** per player by default (configurable, independent cap) | No fixed cap (limited by [被囚禁的虚影] supply) |
| **Role Focus** | Core combat followers, labor crew, plus optional hands-on Guidance Beacon / Soul Chessmaster playstyles | Durable melee followers that keep following after switching characters | Base 8-unit farm care, protects targets within 12 units, counters wild Brightshades |
| **Loss on Death** | Gestalt/Herald and token not refunded (hibernate when low or haunt the token as a ghost) | Usually masque durability −1 and drops onto the ground (max 10, unrepairable; 25% chance on combat death to parasitize the killer at no durability cost) | Reverts to the original plant and drops Brightshade Husks & Leafy Meat; **gestalt not refunded** |
| **Prerequisites & Form Switch** | No skill prerequisite for standard mode; switching to optional tactical forms requires [死体精通] + `Enlightened Crown` / `Sage's Masque` (hands-on branches, not mandatory upgrades) | Any whitelisted vanilla mask + 17 whitelisted creatures | No skill-tree prerequisite |

</ComparisonTable>
