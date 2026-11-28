---
pageClass: ink-archive archive-enemies
title: Followers Overview
description: "Mangem's followers: how to obtain them, grave follower slots, and shared commands and protection rules for the two boss followers."
outline: [2, 3]
prev:
  text: Mangmire
  link: /en/mechanics/shadowmem
next:
  text: Friendly Mangelune & Beacon
  link: /en/mechanics/yue-pet
---

# [#友善随从]Followers Overview {#随从-友善随从}

<SectionRail :items="[
  { id: 'follower-lifecycle', label: 'Obtaining & Follower Slots' },
  { id: 'common-command', label: 'Shared Commands' },
  { id: 'three-systems', label: 'Follower Comparison' }
]" />

Followers in the current version fall into three categories: **two boss followers revived from corpses that share grave follower slots** ([友善的芒伊月] and [友善的荒尹沐]), plus **two categories that use no grave slots** — [共生亮茄] plant guardians and Understudy creatures wearing [替身面具]. This page summarizes how to obtain them, follower slots, and the shared rules for both boss followers; see each dedicated page for stats, command wheels, and headgear forms.

<nav class="creature-directory" aria-label="Follower and ally archive">

- <img src="/mem_yue_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Mangelune & Beacon](/en/mechanics/yue-pet) Command wheel, timed melee, and airdrops after equipping Enlightened Crown
- <img src="/shadowmem_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) Work and combat commands, Shadow Level scaling, and Soul Chessmaster
- <img src="/icons/icon_mem_lunarthrall_ally.webp" alt="" width="64" height="64" loading="lazy" /> [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts) Symbiotic Brightshade cares for farms and infects wild Brightshades; Understudy's Masque turns creatures into combat followers

</nav>

## Obtaining Followers & Follower Slots {#follower-lifecycle}

<div class="section-lead">

Both [友善的芒伊月] and [友善的荒尹沐] are revived from a grounded [芒芒的尸体], and **both share follower slots equal to the total number of living [芒芒的坟墓] in the world**; followers stored inside tokens (Ascended / hidden) still occupy 1 slot.

</div>

### How to Obtain {#获得矩阵}

<ComparisonTable label-id="follower-lifecycle" class="follower-choice-table">

| Follower | Required Item | Target | Command & Slots |
| :--- | :--- | :--- | :--- |
| **[友善的芒伊月]** | Non-cooling [被囚禁的虚影] | Grounded [芒芒的尸体] | Bound to [光辉意志]; **shares grave follower slots** with Friendly Mangmire; equip `Enlightened Crown` after [死体精通] to enter [引导信标] |
| **[友善的荒尹沐]** | [无主的先驱] (compatible with legacy [被侵蚀的虚影]) | Grounded [芒芒的尸体] | Bound to [先驱意志]; **shares grave follower slots** with Friendly Mangelune; equip `Sage's Masque` after [死体精通] to enter Soul Chessmaster |
| **[共生亮茄]** | Non-cooling [被囚禁的虚影] | Eligible land plant | Stationary rooted guardian, does not follow; **uses no grave slots**; right-click reclaim returns a gestalt with 1–2 day cooldown |
| **Understudy Creatures** | Transform 18 vanilla masks with [无主的先驱] (or use "Infect" on an existing Understudy's Masque to split off a new one) | 17 whitelisted creatures | Follows in combat, up to **10** per player per shard; **uses no grave follower slots** |

</ComparisonTable>

### Follower Slots & Grave Build Cap Formula {#population-cap}

The maximum number of [芒芒的坟墓] that can be built in a world scales with online Mangem players:

$$\text{Grave Build Cap} = 2 + \max(0,\ \text{Online Mangem Players} - 1) \times 2$$

- **Follower slot rule**: total living [芒芒的坟墓] in the world determine the **follower slots** shared across all [友善的芒伊月] and [友善的荒尹沐] combined (each living grave grants 1 follower slot; see [Items & Food: Mangem's Grave](/en/mechanics/items#def-芒芒的坟墓)).
- **Stored / hidden units still occupy slots**: followers stored in tokens via Ascension or shadow hiding **still occupy 1 follower slot** even while off-field, so storing them cannot bypass the cap.
- **Automatic removal when over slots**: if awakening, Advent, or destroying a grave pushes total followers over the available follower slots, earliest-created followers are kept first and excess on-field followers automatically revert to corpses; hidden followers are re-verified once back on the field.

### Hibernation, Death & Revival {#休眠返还、战死与克制复活演出}

- **Starting HP & inheritance**: starting Health scales with the source [芒芒的尸体]'s freshness; embalming via [尸体防腐核心] and [易燃易爆] upgrades persist cleanly when hibernating back into a corpse.
- **Hibernation vs. death**: issuing Hibernate on the wheel or **haunting the token as a ghost** safely reverts the follower into a matching-freshness [芒芒的尸体] and refunds [被囚禁的虚影] or [无主的先驱] (plus standard gear and Mangelune's stored Celestial Jewels). Dying at zero HP in combat drops only basic loot, **does not refund the gestalt or herald**, and destroys the token.
- **Safe revival**: reviving either friendly follower causes no knockback, no screen shake, no extinguishing nearby fires, and no Miasma.<!-- TODO: 先驱/光辉意志动画待补 -->

## Shared Commands & Protection Rules for Both Boss Followers {#common-command}

<div class="section-lead">

[光辉意志] and [先驱意志] now share unified targeting, owner-guard, stationing, and refusal logic; after learning [本源协调], followers no longer fight each other or harm allies.

</div>

<div class="archive-rules">

- **Auto-targeting & guarding owner** in both Standby and Alert modes, both followers automatically acquire targets and actively guard their owner — matching the owner's attack target and intercepting enemies attacking the owner or same-owner allies.
- **Focus targeting & cease-fire** using the Fight order within a **3-unit** selection circle focuses fire on an enemy; if the target becomes temporarily untargetable due to blinking or invincibility, the lock is held for up to **5 seconds**. Aiming within **≤ 2 units** of the owner or follower immediately clears aggro and enters a **4.0-second** cease-fire disengage.
- **Standby & Alert** clicking empty ground toggles between two stances —
  - **Standby** guards owner; Friendly Mangelune proactively clears Shadow Creatures only, while Friendly Mangmire stays peaceful and never initiates.
  - **Alert** guards owner and actively engages hostile mobs and opposing-faction creatures (Mangelune hunts shadow, Mangmire hunts lunar); **neither provokes neutrals**.
- **Drop token to station** dropping the token on the ground or in a grounded container preserves stance and orders — **Alert** deploys a **14-unit** guard ring (**18-unit** leash), while **Standby** holds position with no ring. Using Ascension or handing the token to another player preserves the current mode.
- **Refused items** both followers refuse `Queen's Torch`, and Friendly Mangelune also refuses a 6th `Celestial Jewel`.
- **Left-click inspection & low-HP alerts** **left-click inspect the follower or token directly** for live stats (Health, stance, stationing, Celestial Jewels, or Shadow Level inheritance); dropping **< 25%** HP triggers low-HP voice alerts.

</div>

### Origin Coordination Protections & Synergy {#【本源协调】对随从的保护与协同}

Learning [本源协调] applies the following changes to followers (full details in [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine)):

1. **No faction infighting & self-AOE protection**: followers under the same owner stop attacking each other across lunar/shadow factions. The following follower attacks do not harm the owner, teammates, or non-PvP players and followers: melee counter-sweeps, Leaping Cleave, and 8-unit Downgrade ripples ([天基激光] and [月能激光] are excluded and still apply **0.2×** friendly fire to teammates).
2. **Friendly Mangelune Downgrade immunity**: [友善的芒伊月] ignores negative penalties from [位面实体降格] (skips planar resistance stripping and 1.20× vulnerability while keeping visuals and normal rage gain).
3. **Ghost Fire bounces off allies**: bouncing Ghost Fires from [友善的荒尹沐] can bounce harmlessly off players and eligible allies and continue seeking enemies.
4. **Shared permanent faction Synergy**: right-clicking without consuming to toggle [暗影协同] or [虚影协同] shares the ±10% faction bonuses with all followers under your ownership; any followers that join after toggling, as well as sub-followers and summoned units spawned by your followers, automatically inherit this bonus.

## Follower Comparison {#three-systems}

<ComparisonTable label-id="three-systems">

| Comparison | Friendly Mangelune / Mangmire | Understudy Creatures | Symbiotic Brightshade |
| :--- | :--- | :--- | :--- |
| **Slot Usage** | Shares living [芒芒的坟墓] follower slots (hidden still counts) | Up to **10** per player (independent cap) | No fixed cap (limited by [被囚禁的虚影] supply) |
| **Role Focus** | Core combat followers, labor crew, advanced Guiding Beacon / Soul Chessmaster tactics | Durable melee followers that stay with you after switching characters | Base 8-unit farm care, protects targets within 12 units, counters wild Brightshades |
| **Loss on Death** | Gestalt/Herald and token not refunded (use Hibernate or ghost haunt) | Mask durability −1 and drops onto the ground (max 10, unrepairable) | Reverts to the original plant and drops Brightshade Husks & Leafy Meat; **gestalt not refunded** |
| **Advanced Switch** | Requires [死体精通] + `Enlightened Crown` / `Sage's Masque` | Any whitelisted vanilla mask + 17 whitelisted creatures | No skill-tree requirement |

</ComparisonTable>
