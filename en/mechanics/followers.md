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
- <img src="/icons/icon_mem_lunarthrall_ally.webp" alt="" width="64" height="64" loading="lazy" /> [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts) Symbiotic Brightshade cares for farms and infects wild Brightshades; Understudy's Masque turns creatures into combat followers

</nav>

## Obtaining Followers & Follower Slots {#follower-lifecycle}

<div class="section-lead">

Both [友善的芒伊月] and [友善的荒尹沐] are revived from a grounded [芒芒的尸体]; **the surface and Caves are tracked separately, and their shared follower slots equal the number of standing [芒芒的坟墓] in the current world**. A Mangelune stowed in [光辉意志] via [蒙召] still occupies 1 slot.

</div>

### How to Obtain {#获得矩阵}

<ComparisonTable label-id="follower-lifecycle" class="follower-choice-table">

| Follower | Required Item | Target | Command & Slots |
| :--- | :--- | :--- | :--- |
| **[友善的芒伊月]** | Off-cooldown [被囚禁的虚影] | Grounded [芒芒的尸体] | Bound to [光辉意志]; **shares grave follower slots** with Friendly Mangmire; equip `Enlightened Crown` after learning [死体精通] to switch to [引导信标] |
| **[友善的荒尹沐]** | [无主的先驱] (compatible with legacy [被侵蚀的虚影]) | Grounded [芒芒的尸体] | Bound to [先驱意志]; **shares grave follower slots** with Friendly Mangelune; equip `Sage's Masque` after learning [死体精通] to switch to [魂魄棋手] |
| **[共生亮茄]** | Off-cooldown [被囚禁的虚影] | Eligible land plant | Stationary rooted guardian, does not move; **uses no grave slots**; right-click reclaim returns a gestalt with a 1–2 day cooldown |
| **Understudy Creatures** | Transform 18 vanilla masks with [无主的先驱] (or use an existing Understudy's Masque via "Infect" on another vanilla mask) | 17 whitelisted creatures | Follows in combat, up to **10** per player in the same world by default (adjustable in Server Settings: "Understudy: Max Hosts"); **uses no grave follower slots** |

</ComparisonTable>

### Follower Slots & Grave Build Cap Formula {#population-cap}

Tracked separately between the surface and Caves, the build cap for [芒芒的坟墓] in a world depends on the number of online Mangem players there:

$$\text{Grave Build Cap} = 2 + \max(0,\ \text{Online Mangem Players} - 1) \times 2$$

- **Follower slot rule**: standing [芒芒的坟墓] in the current world determine the **total follower slots** shared across all [友善的芒伊月] and [友善的荒尹沐] in that world (each standing grave grants 1 follower slot; see [Items & Food: Mangem's Grave](/en/mechanics/items#def-芒芒的坟墓)).
- **Stowed Mangelune still occupies a slot**: a [友善的芒伊月] stowed in [光辉意志] via "Ascension" **still occupies 1 follower slot** even while off-field, so stowing her cannot bypass the slot cap.
- **Reverting to corpses when over slots**: if awakening, Advent, or a destroyed grave pushes total followers past the slot limit, earliest-awakened followers are kept first and excess on-field followers automatically revert to corpses (refunding their gestalt or herald and carried gear as usual); a stowed Mangelune rechecks slots on her next Advent.

### Hibernation, Death & Revival {#休眠返还、战死与克制复活演出}

- **Starting HP & retained upgrades**: starting Health ratio upon revival is inherited from the source [芒芒的尸体]'s freshness; existing [尸体防腐核心] modifications or [易燃易爆] effects on the corpse are preserved intact when hibernating back into a corpse.
- **Hibernation vs. death**: issuing "Hibernate" on the wheel or **haunting the token as a ghost** reverts the follower into a matching-freshness [芒芒的尸体] and refunds [被囚禁的虚影] or [无主的先驱] (while dropping standard worn gear, Mangmire's stored weapon, and Mangelune's stored Celestial Jewels). If a follower dies in combat, she drops basic loot along with carried standard gear and items, **does not refund the gestalt or herald**, and her bound token vanishes.
- **Safe revival**: reviving either friendly follower causes no knockback, screen shake, extinguished fires, or Miasma.

## Shared Commands & Protection Rules for Both Boss Followers {#common-command}

<div class="section-lead">

[光辉意志] and [先驱意志] share the same targeting, owner-guard, stationing, and refusal rules; after learning [本源协调], your followers stop fighting one another and avoid hitting allies with standard moves.

</div>

<div class="archive-rules">

- **Follow-guarding & stationing** While you carry the token, an actively guarding follower ([友善的芒伊月] in both Standby and Alert; [友善的荒尹沐] in Alert stance only) assists against your current target and intercepts enemies attacking you or your other followers; once stationed by dropping the token, she stops guarding you from afar and instead acquires targets locally around the token according to her stance.
- **Focus targeting & cease-fire** Using the Combat (Standby) / Combat (Alert) command within **14 units** of the owner, place the **3-unit** reticle over an enemy to focus fire (holds lock for **5 seconds** if the target briefly becomes untargetable due to blinking or invincibility). Clicking at your own or the follower's feet (**≤ 2 units**) clears aggro and ceases fire for **4 seconds** (clicking at your own feet always prioritizes cease-fire; clicking at the follower's feet while an enemy is also inside the reticle resolves to cease-fire or focus fire based on which is closer to the reticle).
- **Standby & Alert stances** Clicking empty ground switches between the two stances (the wheel button displays **Combat (Standby)** or **Combat (Alert)** to match the current stance) —
  - **Combat (Standby)** [友善的芒伊月] keeps self-defense and follow-guarding while proactively clearing Shadow Creatures only; [友善的荒尹沐] stays peaceful — she does not auto-guard, initiate, or chase attackers when hit (attacking only targets you manually select on the wheel, though she still fires a counter-wisp when hit from afar).
  - **Combat (Alert)** Both keep self-defense and follow-guarding while proactively clearing nearby hostile monsters and opposing-faction creatures (Mangelune clears shadow creatures, Mangmire clears lunar creatures), and **neither provokes neutral creatures** (Mangmire searches **16 units** while following and **14 units** while stationed; Mangelune searches **14 units** in both).
- **Drop token to station** Dropping the token on the ground or placing it in a ground container stations the follower in place under her current stance — **Alert stance** deploys a **14-unit** guard ring (she stops chasing enemies that leave the **14-unit** ring; Friendly Mangelune automatically walks back if she moves past **18 units**), while **Standby stance** holds position with no ring. Stowing Mangelune via Ascension or handing the token to another player does not reset the current stance.
- **Refused items** Both followers refuse `Queen's Torch`, and Friendly Mangelune refuses a **6**th `Celestial Jewel` once holding **5** (refused whether handed directly to her or warped through the token).
- **Left-click inspection & low-HP callouts** **Left-click inspect the follower or token directly** for live status (Health, stance, stationing, Celestial Jewels, or Shadow Level inheritance); while alive with an owner, dropping from above **25%** HP to **≤ 25%** triggers a voice callout (**20-second** cooldown; HP must recover above **25%** before it can trigger again).
- **Idle behavior** When idle during Standby or Alert, both followers occasionally stroll somewhere safe, glance at companions and critters, or look over ordinary items on the ground; they stay away from dangerous targets and never pick up or disturb ground items.

</div>

### Origin Coordination Protections & Synergy {#【本源协调】对随从的保护与协同}

Learning [本源协调] applies the following effects to your followers (full skill description in [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine)):

1. **No faction infighting & friendly-fire protection**: followers under the same player stop attacking one another across lunar and shadow factions; follower melee counter-sweeps and Leaping Cleave do not harm the owner, teammates, or other players and their followers when PvP is off, and [Planar Entity Ripple](/en/mechanics/yue-pet#位面实体涟漪) spares ordinary allies as well (except other [友善的芒伊月]). Note: [天基激光] and [月能激光] are excluded from this immunity and settle friendly fire at **0.2×** only for the owner and their owned followers and duplicates; other players receive no reduction.
2. **Friendly Mangelune Downgrade penalty exemption**: when afflicted with [位面实体降格], [友善的芒伊月] is exempt from the resistance-strip and vulnerability penalties while keeping the debuff itself to build Rage and trigger [Planar Entity Ripple](/en/mechanics/yue-pet#位面实体涟漪) (including relaying with other Friendly Mangelunes).
3. **Ghost Fire bounces via allies**: bouncing Ghost Fires fired by [友善的荒尹沐] can bounce harmlessly off players and allied units to keep pursuing enemies.
4. **Shared permanent faction Synergy**: right-clicking to toggle [暗影协同] or [虚影协同] (consumes no item) shares the ±10% faction damage bonus and reduction with all followers under your ownership; followers that join afterward, as well as sub-units summoned by your followers, automatically gain this bonus too.

## Follower Comparison {#three-systems}

<ComparisonTable label-id="three-systems">

| Comparison | Friendly Mangelune / Mangmire | Understudy Creatures | Symbiotic Brightshade |
| :--- | :--- | :--- | :--- |
| **Slot Usage** | Shares standing [芒芒的坟墓] follower slots (stowed via Ascension still counts) | Up to **10** per player by default (configurable, independent cap) | No fixed cap (limited by [被囚禁的虚影] supply) |
| **Role Focus** | Core combat followers, labor crew, advanced Guidance Beacon & Soul Chessmaster playstyles | Durable melee followers that keep following after switching characters | Base 8-unit farm care, protects targets within 12 units, counters wild Brightshades |
| **Loss on Death** | Gestalt/Herald and token not refunded (hibernate when low or haunt the token as a ghost) | Usually masque durability −1 and drops onto the ground (max 10, unrepairable; 25% chance on combat death to parasitize the killer at no durability cost) | Reverts to the original plant and drops Brightshade Husks & Leafy Meat; **gestalt not refunded** |
| **Advanced Switch** | Requires [死体精通] + `Enlightened Crown` / `Sage's Masque` | Any whitelisted vanilla mask + 17 whitelisted creatures | No skill-tree prerequisite |

</ComparisonTable>
