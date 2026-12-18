---
pageClass: ink-archive archive-enemies
title: Friendly Mangelune & Guidance Beacon
description: "Friendly Mangelune's standard stats, 5-slot Radiant Will command wheel, timed melee, and Smuggled Supply Drop Pods, plus the Guidance Beacon mode and 8-slot wheel unlocked by Enlightened Crown."
outline: [2, 3]
prev:
  text: Followers Overview
  link: /en/mechanics/followers
next:
  text: Friendly Mangmire & Soul Chessmaster
  link: /en/mechanics/shadowmem-pet
---

<script setup>
import CommandWheel from '../../.vitepress/theme/components/CommandWheel.vue'
import TierComparison from '../../.vitepress/theme/components/TierComparison.vue'
import BeaconGrowthCalc from '../../.vitepress/theme/components/BeaconGrowthCalc.vue'
import { computed, ref } from 'vue'

const beaconCount = ref(80)
const beaconChanneling = ref(true)
const beaconStats = ref({
  count: 80,
  effectiveCount: 80,
  growthMult: 1,
  cdMult: 1,
  cdr: 0.4,
  costRed: 0,
  damageMult: 1,
  channeling: true,
  signalRadius: 28,
})

const selectedNormalCmd = ref('recall')
const selectedBeaconCmd = ref('alpha')

const onBeaconStatsChange = (payload) => {
  beaconStats.value = payload
}

const normalWheelSlots = [
  {
    id: 'recall',
    angle: -90,
    name: 'Ascension / Advent',
    meta: '60s × mult CD after Advent',
    tag: 'Store & Summon',
    summary: 'Store Friendly Mangelune inside Radiant Will, or select a spot within 14 units for her to return via Advent (~2.4s transition, ~3s total from cast; invincible during the animation).',
    metrics: [
      { label: 'Ascension Range', value: '30 units (no CD of its own, but unavailable for 60s × mult after Advent)' },
      { label: 'Advent Range', value: '14 units' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'While stored in the token, she still occupies 1 shared follower slot and keeps her current Standby or Alert stance.',
      'Ascending pauses remaining duration on timed melee, Godsend temporary gear on the follower, and worn Smuggled temporary armor.',
    ],
  },
  {
    id: 'fight',
    angle: 198,
    name: 'Combat (Standby / Alert)',
    meta: '14-unit target',
    tag: 'Stance & Focus',
    summary: 'Click an enemy to focus fire, click at your own or the follower\'s feet for a 4s cease-fire, or click empty ground to toggle between Standby and Alert stances.',
    metrics: [
      { label: 'Order Radius', value: '14 units (3-unit reticle)' },
      { label: 'Keep Range', value: 'Stationed 14 u · Follow 18 u from owner' },
      { label: 'Cease-Fire', value: '4s (click feet ≤ 2 units)' },
    ],
    details: [
      'Standby stance: assists and guards the owner while following, and otherwise proactively clears Shadow Creatures only; when stationed on the ground, only defends herself and clears Shadow Creatures.',
      'Alert stance: assists and guards the owner while following; when stationed on the ground, deploys a 14-unit guard ring to proactively clear hostile monsters and Shadow Creatures inside (without provoking neutral creatures).',
      'Holds focus lock for 5s if the target briefly becomes untargetable; clicking your own feet prioritizes cease-fire, while clicking the follower\'s feet with an enemy inside the reticle resolves by whichever is closer.',
      'While Mangelune is frozen, targeting disappears and all wheel commands lock.',
    ],
  },
  {
    id: 'beam',
    angle: -18,
    name: 'Broadcast Coordinates',
    meta: '20 Soul · 120s',
    tag: 'Fixed Orbital Laser',
    summary: 'Calls down a fixed spiral Orbital Laser strike within 14 units; spares ordinary base structures and plants, but breaks walls and fences and damages boat hulls with leaks.',
    metrics: [
      { label: 'Soul Cost', value: '20 Soul' },
      { label: 'Base Cooldown', value: '120s × mult' },
      { label: 'Base Damage', value: 'Default 100 Lunar Burn Damage (configurable, 0.5× in Caves)' },
    ],
    details: [
      'The spiral converges at a fixed center on the selected spot and dissipates upward with no 8-beam finale and no Lunar Energy Tiles; lacks Guidance Beacon lasers\' 0.2× friendly-fire protection, so the owner and followers inside still take normal target-scaled damage.',
      'Has a 5% signal-exposure mishap chance on cast: this cast\'s cooldown drops to 3s, the laser fires normally, and after 0.5s drops 10 extra indiscriminate meteors within 14 units (spawning 1–4 Standard Inimical Gestalt - Flares and Enlightening Snares - Caustic; 50% ceiling block per meteor in Caves).',
      'On a fresh contract or when removing Enlightened Crown to return from Guidance Beacon to standard mode, starts on full cooldown (at least 120s × mult).',
    ],
  },
  {
    id: 'supply',
    angle: 54,
    name: 'Orbital Reinforcement',
    meta: '40 Soul · 480s',
    tag: 'Smuggled Supply Drop Pod',
    summary: 'Drops a Smuggled Supply Drop Pod within 14 units (any player can open it); if the bound follower is alive when opened, teleports her in and equips 240s indestructible temporary armor.',
    metrics: [
      { label: 'Soul Cost', value: '40 Soul' },
      { label: 'Base Cooldown', value: '480s × mult' },
      { label: 'Armor Duration', value: '240s (pod lasts 120s)' },
    ],
    details: [
      'Regardless of lunar rift status, draws randomly from Brambleshade Armor and W.A.R.B.I.S. Armor - Overcharge (plus Moonglass Mail - Shatter with Uncompromising Mode).',
      'Temporary armor cannot be repaired, and dissolves immediately if replaced or unequipped via a second right-click confirmation within 5s; Ascending while wearing it pauses the timer.',
      'Has a 5% mishap chance on cast: this cast\'s cooldown drops to 3s, dropping no pod and raining 10 indiscriminate meteors within 14 units after 1s instead. Starts on full cooldown on a fresh contract or upon removing the crown.',
    ],
    jumpTarget: '走私空投仓',
    jumpLabel: 'View Smuggled Pod details',
  },
  {
    id: 'hibernate',
    angle: 126,
    name: 'Hibernate',
    meta: 'Refunds Gestalt',
    tag: 'Refunds Imprisoned Gestalt',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding regular gear, Imprisoned Gestalt ×1, and all fed Celestial Jewels (hibernating during timed melee destroys her held weapon first).',
    metrics: [
      { label: 'Preserved', value: 'Preserves Embalming Core and Volatile effects; old token destroyed without retaining cooldowns' },
      { label: 'Ghost Hibernate', value: 'Player ghosts can haunt the token to force Hibernate' },
    ],
    details: [
      'Every fresh contract or revival from a corpse starts Ascension/Advent, Broadcast Coordinates, and Orbital Reinforcement on full cooldown.',
      'Dying in combat does not refund Imprisoned Gestalt; use Ascension or Hibernate promptly when in danger.',
    ],
  },
]

const effCd = (base) => {
  const s = beaconStats.value
  return Math.round((base * (s.cdMult ?? 1) * (1 - s.cdr) / (s.channeling ? 2 : 1)) * 10) / 10
}
const effDmg = (base) => Math.round(base * beaconStats.value.damageMult * 10) / 10

const beaconWheelSlots = computed(() => [
  {
    id: 'recall',
    slotType: 'center',
    name: 'Ascension / Advent',
    meta: 'Standard Recharge Stored',
    tag: 'Center Slot',
    summary: 'Store into Radiant Will or return via Advent; all 5 tactics continue recharging at standard non-Channeling speed (1×, still benefiting from crafted cooldown reduction) while Ascended.',
    metrics: [
      { label: 'Stored Recharge', value: 'Standard speed (1×, keeps crafted CDR)' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'Ascension itself adds no cooldown, but cannot be used again within 60s × mult after Advent (this shared cooldown is unaffected by removing the crown).',
      'While stored, Godsend temporary gear on the follower and worn Smuggled temporary armor pause their timers.',
    ],
  },
  {
    id: 'gamma',
    angle: -90,
    name: 'Fixed Star',
    meta: `48 / 54 / 60 Soul · ${effCd(960)}s`,
    highlight: 'brass',
    tag: 'Requires Channeling',
    summary: 'Deploys a 15s, 20-unit suppression zone firing a regular Gestalt or Greater Gestalt every 0.27s; Celestial Jewels in the follower\'s crown convert 0%–100% of Greater Gestalt damage into planar damage.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(960)}s (max 1)` },
      { label: 'Soul Cost', value: 'Std 48 · Enl 54 · Rev 60 (base 60)' },
      { label: 'Suppression Volley', value: '20 u · every 0.27s (Greater Gestalt fixed 90)' },
    ],
    details: [
      'Can only be cast while Channeling, with both the owner and target spot within the 28-unit signal radius; ending or interrupting Channeling immediately removes the zone and cancels unlaunched snare waves.',
      'Fixed Star - Enlightened adds 3 waves of up to 5 predictive Support Enlightening Snares - Caustic; Fixed Star - Revelation also summons a tracking spiral Orbital Laser with an 8-beam converging finale.',
    ],
    jumpTarget: 'tier-row-gamma',
    jumpLabel: 'Compare Fixed Star Tiers',
  },
  {
    id: 'alpha',
    angle: -45,
    name: 'Zenith',
    meta: `12 / 13.5 Soul · ${effCd(70)}s`,
    tag: '3 Charges',
    summary: 'Calls an orbital strike in a 2.5-unit radius after 0.8s and applies Planar Entity Downgrade; while flare-empowered, selecting a 2nd spot within 3s adds a 7-row Orbital Laser sweep.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(70)}s (max 3)` },
      { label: 'Soul Cost', value: 'Std 12 · Enl/Rev 13.5 (base 15)' },
      { label: 'Point Burst', value: `${effDmg(100)} Lunar Burn Damage` },
    ],
    details: [
      'Starts at 0 charges when first equipping (or re-equipping) Enlightened Crown; a Hostile Flare detonation immediately refills all 3 charges.',
      'The paired sweep travels a fixed 24 units from point 1 toward point 2 without leaving Lunar Energy Tiles; command and target-spot range share the unified stance radius (14 u Mobile / 28 u Channeling).',
    ],
    jumpTarget: 'tier-row-alpha',
    jumpLabel: 'Compare Zenith Tiers',
  },
  {
    id: 'supply',
    angle: 0,
    name: 'Godsend',
    meta: `24 / 27 / 30 Soul · ${effCd(480)}s`,
    tag: '1 Charge',
    summary: 'Drops a temporary gear pod (open manually within 120s), drawing at equal odds from a fixed tier pool of infinite-durability temporary equipment.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Soul Cost', value: 'Std 24 · Enl 27 · Rev 30 (base 30)' },
      { label: 'Gear Duration', value: 'Std/Enl 240s · Rev 480s' },
    ],
    details: [
      'Fixed per-tier equal-odds pools (independent of crafted count): Standard has 36 vanilla utility items (" - Notional", 240s); Enlightened has 5 Brightshade Forge items (" - Enlightened" with star, 240s, +5 planar defense on armor or +5 planar damage on weapons/tools); Revelation has 2 exclusive armors (480s).',
      'All three tiers have infinite durability, uses, and fuel with zero spoilage; cannot be bundled, used in crafting, deconstructed, or stacked, can be traded or stored in chests, and pause timers only while stored on an Ascended Mangelune.',
    ],
    jumpTarget: 'tier-row-supply',
    jumpLabel: 'Compare Godsend Tiers',
  },
  {
    id: 'beta',
    angle: -135,
    name: 'Halo',
    meta: `12 / 13.5 Soul · ${effCd(105)}s`,
    tag: '3 Charges',
    summary: 'Opens a 3.5-unit, 3s Gestalt Erosion Zone after a ~1.2s warning; while flare-empowered, selecting a 2nd spot within 3s adds a 6s Lunar Laser.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(105)}s (max 3)` },
      { label: 'Soul Cost', value: 'Std 12 · Enl/Rev 13.5 (base 15)' },
      { label: 'Lunar Laser', value: `${effDmg(50)}/s Lunar Burn Damage (0.5× in Caves)` },
    ],
    details: [
      'Paired points ≤ 6 units apart hold a stationary beam at their midpoint, while > 6 units sweeps evenly from point 1 to point 2 (laser direct damage scales with crafted-equipment growth above 80 effective points).',
      'With Celestial Jewels in the follower\'s crown, each 1 true-damage tick from the erosion zone extends existing Downgrade on targets by 0.4 × jewels s (remaining duration capped at 24s).',
      'A Hostile Flare detonation immediately refills all 3 charges; command and target-spot range share the unified stance radius (14 u Mobile / 28 u Channeling).',
    ],
    jumpTarget: 'tier-row-beta',
    jumpLabel: 'Compare Halo Tiers',
  },
  {
    id: 'reinforce',
    angle: 180,
    name: 'Heavenly Host',
    meta: `24 / 27 / 30 Soul · ${effCd(480)}s`,
    tag: '1 Charge',
    summary: 'Drops a meteor to summon an allied 240s Reinforcement Inimical Gestalt - Flare; Enlightened and Revelation add a 14-unit ringed meteor array and Support Restorative Gestalts.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Soul Cost', value: 'Std 24 · Enl 27 · Rev 30 (base 30)' },
      { label: 'Allies / Healing', value: 'Fixed 600-HP Flares · Enl/Rev heal gestalts' },
    ],
    details: [
      'Allied Flares have fixed 600 HP and 100 physical + 10 planar melee (no crafted scaling), prioritize the owner\'s current target within 40 units, can fight hostile Lunar and Boss-side units, have a 0.4–1.0s startup pause (cleared if hit), and drop no loot.',
      'Heavenly Host - Enlightened dispatches 4 Support Restorative Gestalts (2 each for Mangelune and the owner, healing 6% max HP on arrival); under Revelation, each initial gestalt that completes arrival dispatches 1 replacement to the same target (up to 8 total, max 4 concurrently in flight).',
    ],
    jumpTarget: 'tier-row-reinforce',
    jumpLabel: 'Compare Heavenly Host Tiers',
  },
  {
    id: 'channel',
    angle: 45,
    name: 'Channel / Stop Channeling',
    meta: '14→28 u · ×2 Recharge · 3s CD',
    highlight: 'brass',
    tag: 'Toggle Channel',
    summary: 'Toggles stationary Channeling: signal radius expands from 14 to 28 units (stepping outside 28 units auto-interrupts with a 3s CD), doubling recharge speed for all 5 tactics and unlocking Fixed Star plus flare feeding.',
    metrics: [
      { label: 'Toggle / Break CD', value: 'Fixed 3s (ignores CD multipliers)' },
      { label: 'Signal Radius / Recharge', value: '14 u → 28 u · ×2 Recharge' },
      { label: 'Vulnerability / Taunt', value: 'Follower dmg ×1.25 (Shadow ×1.5625) · triggers on cast or flare' },
    ],
    details: [
      'While Channeling, attack damage Mangelune takes becomes 1.25× (1.5625× from Shadow sources); if she takes actual HP loss from > 40 pre-mitigation physical + planar damage in one hit, loses > 100 cumulative HP within 5s, or gets frozen, Channeling is forcibly interrupted, refunding any unexploded flare and entering a 3s cooldown.',
      'Each tactic cast draws unaggroed Shadow enemies within the current signal radius (14/28 units); flare detonations forcibly taunt tauntable Shadow enemies and bosses within 28 units (including those targeting the owner), and Hostile Flares also draw unaggroed hostile monsters and bosses.',
      'Manual stops, leaving range, hit interrupts, and owner swaps do not clear active empowerment countdowns, resuming upon re-channeling.',
    ],
  },
  {
    id: 'hibernate',
    angle: 135,
    name: 'Hibernate',
    meta: 'Refunds Gestalt & Crown',
    tag: 'Refunds Imprisoned Gestalt',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding Imprisoned Gestalt ×1, Enlightened Crown, and all fed Celestial Jewels.',
    metrics: [
      { label: 'Preserved', value: 'Preserves Embalming Core and Volatile effects; old token destroyed, regular commands start on full cooldown on revival' },
    ],
    details: [
      'Unique crafted equipment counts are recorded on the player and are never lost across follower hibernation, skill resets, or character swaps.',
    ],
  },
])

const beaconTierRows = computed(() => [
  {
    id: 'alpha',
    anchorId: 'tier-row-alpha',
    name: 'Zenith',
    badge: '3 Charges',
    kpis: [
      { label: 'Recharge', value: `${effCd(70)}s`, base: '70s' },
      { label: 'Soul', value: '12 / 13.5', base: 'base 15' },
      { label: 'Burst', value: `${effDmg(100)}` },
    ],
    tier1: `After a 0.8s warning, deals ${effDmg(100)} armor-piercing Lunar Burn Damage (scales with crafted-equipment growth above 80 effective points) in a 2.5-unit radius and applies Planar Entity Downgrade (15 hull damage and leaks on boats; 0.5× vs players and core boss/follower bodies, 0.5× again in Caves, 0.2× friendly fire for own-side units; heals lunar Gestalts for 100 HP instead).`,
    tier2: `Zenith - Enlightened: selecting a 2nd spot within 3.0s of the first strike (spending a 2nd charge and Soul) adds a 7-row Orbital Laser sweep from point 1 toward point 2 (2.8s warning, sweeps 24 units in 3.0s; ${effDmg(100)} base damage per beam, scaling with crafted-equipment growth above 80 effective points, and leaves no Lunar Energy Tiles).`,
    tier3: 'Entering Revelation immediately refills all 3 charges; Soul cost stays at 13.5 (−10%), with the same effects as Zenith - Enlightened.',
    notes: 'Command and target-spot range share the unified stance radius (14 u Mobile / 28 u Channeling, passable ground away from sinkholes); sweep beams share Orbital Laser target multipliers, destruction rules, and 0.2× own-side friendly-fire protection.',
  },
  {
    id: 'beta',
    anchorId: 'tier-row-beta',
    name: 'Halo',
    badge: '3 Charges',
    kpis: [
      { label: 'Recharge', value: `${effCd(105)}s`, base: '105s' },
      { label: 'Soul', value: '12 / 13.5', base: 'base 15' },
      { label: 'Laser', value: `${effDmg(50)}/s` },
    ],
    tier1: 'After a ~1.2s warning, opens a 3.5-unit, 3.0s Gestalt Erosion Zone applying Lunar Burn and 1 true damage every 1.5s (interrupts non-player actions); with Celestial Jewels in the follower\'s crown, each true-damage tick extends existing Downgrade on targets by 0.4 × jewels s (remaining duration capped at 24s).',
    tier2: `Halo - Enlightened: selecting a 2nd spot within 3.0s of the first cast (spending a 2nd charge and Soul) opens a 2nd erosion zone and adds a 6.0s, 3.0-unit Lunar Laser (${effDmg(50)} Lunar Burn Damage/s, scaling with crafted-equipment growth above 80 effective points; 0.2× own-side friendly fire). Holds at midpoint if ≤ 6 units apart, or sweeps evenly to point 2 if > 6 units.`,
    tier3: 'Entering Revelation immediately refills all 3 charges; Soul cost stays at 13.5 (−10%), with the same effects as Halo - Enlightened.',
    notes: 'When hit from > 4 units in Guidance Beacon mode (5.0s CD), predicts the attacker\'s position 0.8s ahead (max 5.0-unit offset) to place 1 ally-safe Gestalt Erosion Zone; if the hit breaks Channeling, Channeling still interrupts with a 3s cooldown.',
  },
  {
    id: 'reinforce',
    anchorId: 'tier-row-reinforce',
    name: 'Heavenly Host',
    badge: '1 Charge',
    kpis: [
      { label: 'Recharge', value: `${effCd(480)}s`, base: '480s' },
      { label: 'Soul', value: '24 / 27 / 30', base: 'base 30' },
      { label: 'Duration', value: '240s' },
    ],
    tier1: 'Drops 1 meteor (30 armor-piercing damage within 3.5 units to non-allied, non-Lunar creatures) to summon 1 allied Reinforcement Inimical Gestalt - Flare lasting 240s (fixed 600 HP and 100 physical + 10 planar melee, prioritizing the owner\'s current target within 40 units and able to fight hostile Lunar and Boss-side units).',
    tier2: 'Heavenly Host - Enlightened: rains 5 meteors clockwise along a 14-unit semicircle (the guaranteed 1st Flare ignores Cave ceiling block; the other 4 have 50% Cave block, or 100% penetration when the follower\'s crown holds all 5 jewels), spawning 1–2 Flares and Support Enlightening Snares - Caustic on the rest; also sends 4 Support Restorative Gestalts (2 each for Mangelune and owner, healing 6% max HP on arrival).',
    tier3: 'Heavenly Host - Revelation: rains 10 meteors in two 14-unit waves (5 clockwise → 0.6s gap → 5 counterclockwise; same Cave block rule), spawning 2–3 Flares and Support Enlightening Snares - Caustic on the rest; each of the 4 initial Restorative Gestalts that completes arrival dispatches 1 replacement to the same target (up to 8 total, max 4 concurrently in flight).',
    notes: 'Allied Flares have a 0.4–1.0s emergence pause (cleared if hit), follow the owner (1–8 units), skip allies with ranged volleys, and drop no loot. See collapsible sections below for Support Caustic Snares and Restorative Gestalts.',
  },
  {
    id: 'supply',
    anchorId: 'tier-row-supply',
    name: 'Godsend',
    badge: '1 Charge',
    kpis: [
      { label: 'Recharge', value: `${effCd(480)}s`, base: '480s' },
      { label: 'Soul', value: '24 / 27 / 30', base: 'base 30' },
      { label: 'Duration', value: '240s / 480s' },
    ],
    tier1: 'Draws at equal odds from a fixed 36-item vanilla utility pool (11 tools, 5 weapons, 7 body items, 13 head items) to deliver 1 temporary item lasting 240s (" - Notional" suffix; pod lasts 120s); infinite durability, uses, and fuel, and never spoils.',
    tier2: 'Godsend - Enlightened: draws at equal odds from a fixed 5-item Brightshade Forge pool (Brightshade Sword, Brightshade Smasher, Brightshade Shoevel, Brightshade Armor, Brightshade Helm) to deliver 1 upgraded 240s temporary item (" - Enlightened" suffix with star); +5 planar defense on armor, +5 planar damage on weapons and tools.',
    tier3: 'Godsend - Revelation: draws at equal odds (50% each) from the fixed 2-item exclusive armor pool, delivering 480s indestructible W.A.R.B.I.S. Armor - Acceleration or Brightshade Armor - Invasion.',
    notes: 'The supply meteor deals 30 armor-piercing damage within 3.5 units to non-allied, non-Lunar creatures on impact; all three tiers cannot be bundled, used in crafting, deconstructed, or stacked, can be traded or stored in chests, and pause timers only while stored on an Ascended Mangelune. See collapsible lists below for full pools and exclusive armors.',
  },
  {
    id: 'gamma',
    anchorId: 'tier-row-gamma',
    name: 'Fixed Star',
    badge: 'Channel Only · 1 Charge',
    kpis: [
      { label: 'Recharge', value: `${effCd(960)}s`, base: '960s' },
      { label: 'Soul', value: '48 / 54 / 60', base: 'base 60' },
      { label: 'Zone', value: '20 u / fixed 90' },
    ],
    tier1: 'Deploys up to a 15.0s, 20-unit suppression zone firing 1 gestalt every 0.27s round-robin at enemies inside (passes through allies, interceptable along its path, skips unengaged wild Lunar creatures): 40% base chance (modified by target luck) for a Greater Gestalt (fixed 90 damage; each jewel in the follower\'s crown converts 20% = 18 to planar), otherwise a regular Gestalt (applies Enlightenment and drowsiness).',
    tier2: 'Fixed Star - Enlightened: on top of the zone, launches 3 predictive waves of up to 5 Support Enlightening Snares - Caustic at the nearest enemy within 20 units at 2.0s, 7.2s, and 12.0s (first impacts around 3s, 8s, and 13s; 50% Cave block per meteor, or 100% penetration when the follower\'s crown holds all 5 jewels).',
    tier3: `Fixed Star - Revelation: also summons a tracking spiral Orbital Laser (${effDmg(100)} base damage per beam, scaling with crafted-equipment growth above 80 effective points): locks onto the nearest enemy within 3 units of the selected spot on cast to track throughout (or keeps the spiral center fixed on the selected spot if no enemy is within 3 units on cast), alternates 3 outer/center rounds and continues pursuing up to 6s in the final phase, then converges 8 beams simultaneously (0.2× own-side friendly fire; 15 hull damage and leaks on boats).`,
    notes: 'Can only be cast while Channeling, with both owner and target spot within the 28-unit signal radius; ending or interrupting Channeling immediately removes the zone and in-flight gestalts and cancels unlaunched snare waves (already-warned meteors still land).',
  },
])
</script>

# [#友善的芒伊月]<DSTIcon icon="mem_yue_pet" />Friendly Mangelune & Guidance Beacon {#友善的芒伊月}

<SectionRail :items="[
  { id: 'yue-pet-attributes', label: 'Stats & Mode Switch' },
  { id: 'def-光辉意志', label: 'Radiant Will Wheel' },
  { id: 'yue-pet-combat', label: 'Ranged & Timed Melee' },
  { id: 'yue-pet-care', label: 'Care, Skills & Settings' },
  { id: 'guiding-beacon', label: 'Guidance Beacon Mode' }
]" />

While the world has a free shared [芒芒的坟墓] follower slot, give an off-cooldown [被囚禁的虚影] to a grounded [芒芒的尸体] to revive her as [友善的芒伊月] and obtain her bound token [光辉意志]. See [Followers Overview](/en/mechanics/followers#follower-lifecycle) for the shared follower cap, hibernation refunds, and shared guard rules.

## Base Stats & Mode Switching {#yue-pet-attributes}

Values shown as **A → B** represent **Standard Ranged → Timed Melee**.

<CreatureDossier 
  title="Friendly Mangelune"
  image="/mem_yue_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable in Server Settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical / Planar Dmg', value: 'Standard 3-shot Ghost Fire, 0.5× base Ghost Fire damage each (default 5) → Melee by held weapon' },
    { label: 'Defense', value: 'Determined by worn armor' },
    { label: 'Move Speed', value: 'Fixed 6.0 standard → 11.0 melee run (weakened 0.4×, i.e. 4.4)' },
    { label: 'Attack Range', value: '12 → 2.5–3 (Triple Strike, 180° front cleave) / 10–12 (Leaping Cleave)' },
    { label: 'Timed Melee / Weakness', value: 'Glass Cutter lasts 480s (Brightshade Sword 2×); 10.0s weakness after Triple Strike (skippable by spending Rage)' },
    { label: 'Sanity Aura', value: 'Mangem owner +25/min · Other owner +6.25/min · Non-owner 0 (Guidance Beacon ×1.5)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar', icon: '/icons/icon_moonaligned.webp' },
  ]"
  :details="[
    { label: 'Melee Switch', value: 'Give Glass Cutter or Brightshade Sword for timed melee; shares Mangelune Rage (max 3 stacks)' },
    { label: 'Beacon Switch', value: 'Optional parallel branch: after the owner learns Corpse Mastery, equip Enlightened Crown to give up armed melee for the 8-slot Guidance Beacon wheel' },
    { label: 'Core Traits', value: 'Explosion resistance, freeze resistance, immune to sleep\nBoth command wheels lock while frozen\nRefuses Queen\'s Torch and shadow gear\nActivates Lunar Planar Resonance when gear or jewel conditions are met\nExempt from Planar Entity Downgrade penalties once the owner learns Origin Coordination' },
  ]"
/>

## [#光辉意志]Radiant Will: Standard Wheel {#光辉意志}

[光辉意志] is bound to [友善的芒伊月]: **right-click** to open the **5-slot** standard command wheel, **left-click** to inspect her status, or hand supplies directly to the token to send them to her remotely. While Mangelune is frozen, all commands on both the standard and [引导信标] wheels grey out and lock — neither Ascension nor Hibernate can unfreeze her early.

<div class="archive-rules">

- **Status Info Overlay** — Left-click inspecting the follower or token displays her current Health, stored `Celestial Jewels`, remaining cooldowns, remaining melee duration, current stance, and Guidance Beacon status in the screen [Info Overlay](/en/mechanics/interface#info-overlay) (held for **8.5 seconds**).
- **Inventory Tile Indicators** — By default the token tile shows her live Health percentage at the bottom; setting [Companion Bond Info](/en/mechanics/interface#bond-tile-info) to `Detailed (health + status)` adds dual armor durability bars at the top in standard mode or the passive recovery countdown in [引导信标] mode.
- **Remote Item Warping** — Give the token [gear Mangelune accepts](#yue-pet-care), a `Brightshade Repair Kit`, `Brightshade Husk`, `Celestial Jewels`, or a [尸体防腐核心] to warp them to her remotely; you can also warp flares while she is channeling in place. `Salt Crystals` must be handed to her in person.
- **Fresh-Contract Cooldowns** — Every fresh contract or revival from a corpse starts Ascension / Advent, Broadcast Coordinates, and Orbital Reinforcement on full cooldown; dying or using Hibernate destroys the old token without preserving cooldown progress.
- **Automatic Return After External Teleport** — While following (the owner is alive and carrying [光辉意志], not stationed on the ground or in a container, and neither Ascended nor in a hibernation/revival transition), if external teleportation such as a `Telelocator Staff` leaves her more than **40 units** from the owner and she has not returned within **40 units** after **5 seconds**, she automatically turns into moonlight dust and returns near the owner (normal running away still uses vanilla following). This moves the original entity directly, preserving her Health, gear, statuses, and cooldowns without triggering the **60-second** Ascension / Advent cooldown; if teleported past **28 units** while Channeling in place, Channeling interrupts automatically for leaving range first, and she returns if still past **40 units** after **5 seconds** (see [Followers Overview](/en/mechanics/followers#freeze-fire-refusal) for shared rules).

</div>

<span id="轮盘菜单" class="dst-anchor"></span><span id="def-收回" class="dst-anchor"></span><span id="def-蒙召" class="dst-anchor"></span><span id="def-战斗" class="dst-anchor"></span><span id="yue-pet-orbital" class="dst-anchor"></span><span id="yue-pet-supply" class="dst-anchor"></span>

<CommandWheel
  v-model="selectedNormalCmd"
  :slots="normalWheelSlots"
  icon-set="yue-normal"
  title="Radiant Will · Standard Wheel"
  subtitle="Select a slot for cooldowns, costs, and usage conditions (cooldowns scale with Server Setting 'Friendly Mangelune: CD')"
/>

### Broadcast Coordinates, [#走私空投仓]Smuggled Supply Drop Pod & Signal Mishaps {#走私空投仓}

Broadcast Coordinates and Orbital Reinforcement on the standard wheel both spend Soul to call down orbital support, and each carries a **5%** chance of exposing a spoofed signal and triggering an indiscriminate meteor strike.

#### Broadcast Coordinates: Fixed Orbital Laser {#yue-pet-broadcast}

Costs **20 Soul** (cooldown **`120 s × Friendly Mangelune: CD`**) to call a fixed-center spiral [天基激光] within **14 units**: the beams converge around the selected spot and dissipate upward with no **8**-beam finale and no Lunar Energy Tiles.

This laser spares ordinary base structures and plants, **but still breaks walls and fences, and deals 15 hull damage and opens leaks on boats**; it also lacks the `0.2×` friendly-fire protection of [Guidance Beacon](#guiding-beacon) lasers, so the owner and followers inside the beams still take normal target-scaled damage (see [Mangelune: Orbital Laser](/en/mechanics/yue#def-天基激光) for target multipliers).

#### Orbital Reinforcement & Smuggled Supply Drop Pod {#yue-pet-smuggled-pod}

Costs **40 Soul** (cooldown **`480 s × Friendly Mangelune: CD`**) to drop a [走私空投仓] within **14 units** that remains for **120 seconds**. It is separate from the hostile boss's [启迪陷阱空投仓], and **hostile [芒伊月] never steals follower supply drops**.

- **Opening & Teleport Equip** — **Any player can open the pod**; if the bound Mangelune is still alive, opening teleports her over, equips **240-second** temporary armor, and hands any regular armor she was wearing directly to **the player who opened the pod** (if she has died, opening simply consumes the pod).
- **Independent Armor Pool (No Lunar Rift Required)** — Always draws randomly from `Brambleshade Armor` and [W.A.R.B.I.S.盔甲-过载] (plus [月光龙鳞甲-碎晶] when Uncompromising Mode is installed); see [Mangelune: Boss-Exclusive Armor Upgrades](/en/mechanics/yue#启迪强化) for Overcharge (including its wearing synergy with `W.A.R.B.I.S. Head Gear`) and Shatter effects.
- **Indestructible & Dissolves on Removal** — Smuggled temporary armor is indestructible and cannot be repaired with `Brightshade Repair Kit`; it dissolves automatically after **240 seconds**, when replaced by new armor, or when right-clicking the follower twice within **5 seconds** to confirm removal ([蒙召] while wearing it pauses remaining duration; unopened pods on the ground do not pause).

#### Signal-Exposure Mishap (5% Indiscriminate Airstrike) {#yue-pet-signal-mishap}

Casting Broadcast Coordinates (**20** Soul) or Orbital Reinforcement (**40** Soul) each has a **5%** chance of exposing a spoofed signal: **all summoned meteors, Flare gestalts, and caustic snares are indiscriminate, dealing full damage to players and followers alike.**

- **Cooldown Cut & Impact Timing** — Triggering a mishap reduces that command's cooldown on this cast directly to **3 seconds**. Broadcast Coordinates still fires its laser and adds meteors after **0.5 seconds**; Orbital Reinforcement drops no pod and rains meteors after **1 second** instead.
- **Barrage Scale & Cave Blocking** — Rains **10** meteors within **14 units** around the target spot (part of [启迪袭击阵列], spawning **1–4** [常规型敌意虚影-耀斑] without boss music and [启迪陷阱-焦散] on the rest; **50%** ceiling block chance per meteor in the Caves — see [Mangelune Derivatives](/en/mechanics/yue#启迪陷阱阵列) for damage rules).

## Standard Combat: Ranged Ghost Fire & Timed Melee {#yue-pet-combat}

<div class="section-lead">

In standard mode, [友善的芒伊月] defaults to firing ranged [鬼火] to stack marks on enemies, and switches into fast timed melee when handed a `Glass Cutter` or `Brightshade Sword`. Wearing **`≥ 2`** unbroken lunar planar gear pieces or feeding **`≥ 1`** `Celestial Jewel` also activates **Lunar Planar Resonance**, empowering her ranged marks and weakened melee counterattack.

</div>

### Ranged Ghost Fire, Multi-Target Volleys & Positioning {#远程攻击模式-默认}

<span id="明哲保身·强化" class="dst-anchor"></span>

While unarmed, Mangelune skirmishes at mid-range at a fixed **6.0** move speed, stacking marks continuously with homing [鬼火]:

- **Standard Attack (3-Shot Ghost Fire)** — Attacks every **6.0 seconds**, firing **3** non-bouncing homing [鬼火] at **0.25-second** intervals; each wisp deals **0.5 × base Ghost Fire damage** (default **5**) and applies **1 stack** of rose-red [魂魄刻印] (stacks without detonating; upgraded to **planar [魂魄刻印]** while [Lunar Planar Resonance](#lunar-planar-resonance) is active).
- **Ranged Hit Counterfire** — When hit from **`> 4` units** away in standard ranged mode (**5.0-second** cooldown), she immediately fires **3** [鬼火] back at **0.25-second** intervals.
- **Synchronized Multi-Target Volleys ([灵魂实体专精] II)** — Once the owner learns this skill, standard ranged attacks and hit counterfire lock onto up to **3** extra secondary targets within **12 units** by guard targeting priority for synchronized [鬼火] shots (hitting up to **1** primary + **3** secondary = **4** enemies per volley, applying **1 stack** per wisp).

#### Safe Spacing & Follow Rhythm {#yue-pet-spacing}

- **Combat Safe Distance** — In standard ranged mode, melee attack cooldowns, and non-Channeling [引导信标] mode, she moves around her target while trying to keep roughly **10.5 units** of safe distance; after taking ranged hits from **`> 5` units** away, safe distance widens up to **14 units** for **15 seconds**. Entering melee **weakness** stops orbiting so she retreats to **10–14 units** and waits to recover.
- **Tether & Follow Range** — In combat, she orbits within a **12-unit** tether around the owner while following, or stays strictly within **14 units** while stationed on the ground; out of combat while following, she stays within **5–7 units** while the owner moves and relaxes to **6–14 units** while the owner stands still.

### Lunar Planar Resonance {#lunar-planar-resonance}

Meeting **either** Gear Resonance or Jewel Resonance below activates **Lunar Planar Resonance** on [友善的芒伊月] in real time:

<div class="archive-cards">
<div class="archive-card">

Trigger A: Gear Resonance

Wearing **`≥ 2`** unbroken (**`> 0%`** current durability) valid lunar planar gear pieces at once across the head, body, and timed-melee hand slots listed below.

</div>
<div class="archive-card">

Trigger B: Jewel Resonance

Having fed **`≥ 1`** `Celestial Jewel` into the follower's body (up to **5**; stored jewels keep Resonance active regardless of worn armor).

</div>
<div class="archive-card">

Resonance Effects

Standard ranged [鬼火] (normal shots, hit counterfire, and multi-target volleys) upgrades to apply **planar [魂魄刻印]**; timed-melee weakened [近战反击] gains **+15 planar damage**.

</div>
</div>

<div class="archive-stack-table">

| Slot | Valid Gear Counting Toward Resonance (`> 0%` Durability) |
| :--- | :--- |
| **Head (3 types)** | `Brightshade Helm`, `W.A.R.B.I.S. Head Gear`, `Enlightened Crown` |
| **Body (9 types)** | `Bramble Husk` (bramble armor), `Brightshade Armor`, `Brambleshade Armor`, `W.A.R.B.I.S. Armor`, [W.A.R.B.I.S.盔甲-过载], [W.A.R.B.I.S.盔甲-加速], [亮茄盔甲-侵袭], plus Uncompromising Mode's `Moonglass Mail` and [月光龙鳞甲-碎晶] |
| **Hand (1 type)** | `Brightshade Sword` (counted during timed melee) |
| **Excluded Items** | `Glass Cutter`, other regular armors, and broken (**0%**) retained armors **do not count** |

</div>

### Timed Melee & Shared Rage {#月光注能-近战转换}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/myytp_web.webm" 
  caption="Friendly Mangelune fighting in timed melee mode" 
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Give `Glass Cutter` (lasts **480 seconds** by default, adjustable in [Server Settings: Friendly Mangelune: Melee](/en/mechanics/settings#随从相关)) or `Brightshade Sword` (**2×** duration) to enter timed melee: run speed rises to **11.0**, and she keeps super armor while targeting outside weakness. During melee the weapon loses no durability and cannot be disarmed, destroying itself automatically when timed melee ends or upon early hibernation (**[蒙召] pauses remaining melee duration**).

#### [跳劈] (10–12-Unit Takeoff Range) {#yue-pet-leap}

**Warning: landing indiscriminately extinguishes all flames and smoldering within `5.5 units`, including player-placed Campfires and Fire Pits (emptying their fuel completely).**

- **Damage & Radius** — Invincible from takeoff through her landing glide; landing deals melee damage within **3.5 units**, applies [月光灼烧] within the inner **2.5-unit** ring, and raises move speed to **1.5×** (`+50%`) for **2.0 seconds** upon completing the landing.
- **Ready on Entry & Kill Refresh** — Entering melee (or re-engaging after **8 seconds** out of combat) always readies **1** [跳劈] first; **only direct kills with [跳劈] immediately refresh [跳劈]** ([三连击] kills do not refresh it), while normal attacks roll **30%** to use it.

#### [三连击] & Weakness Window (70% Base Chance) {#yue-pet-triple}

- **Frontal Cleave & Knockback** — Three consecutive lunging slashes, each covering a **180°**, **3.0-unit** frontal sector (plus target hitbox) without applying [月光灼烧]; hit **3** knocks targets back on hit (an electrified swing from [W.A.R.B.I.S.盔甲-过载]'s **3-stack** melee shock stuns non-insulated targets in place instead of knocking them back).
- **Kill Chaining & Skipping Weakness** — If hit **1** or **2** kills the current target, she immediately retargets onto another enemy within **6 units** for the next swing; if no enemy is within **6 units**, she **skips weakness**, resets attack cooldown, and preserves the remaining combo step for **2.5 seconds** to continue directly upon reaching the next target.
- **10-Second Weakness & Rage Skip** — Completing hit **3** puts her into **10.0 seconds** of weakness: move speed is multiplied by `0.4×` down to **4.4**, and she retreats to a **10–14-unit** safe distance to stop and wait without passive health recovery; if holding Rage, she has a **25%** chance to spend **1 stack** to skip weakness.

#### Weakened Counterattack, Rage & Brightshade Sword Sustain {#yue-pet-melee-sustain}

- **[近战反击]** — When hit within `< 4` units during melee weakness, has an **80%** chance after a **0.32-second** warning to perform a sweeping counterattack (independent **3.0-second** cooldown; hits a **180°**, **3.0-unit** frontal sector, knocking targets back and slowing them by **60%** for **5.0 seconds**, plus **+15 planar damage** while [Lunar Planar Resonance](#lunar-planar-resonance) is active).
- **Shared Mangelune Rage** — Shares the hostile boss's **3-stack** Rage cap: taking attacks from **`≥ 4` units** away while weakened or receiving [位面实体降格] (**50%** chance) grants Rage, shortening remaining weakness by **2.0 seconds** per gain and giving a **25%** chance to spend **1 stack** to skip weakness or switch to [跳劈], while increasing her own damage taken per stack (see [Mangelune: Rage Mechanic](/en/mechanics/yue#yue-rage)).
- **Brightshade Sword Sustain** — While wielding `Brightshade Sword` outside weakness, <StatRate stat="health">Health recovers by <strong>3</strong> every 5 seconds</StatRate> (**4.5** per tick after a [尸体防腐核心] upgrade); each kill of a [有灵魂的生物] also restores **20%** total durability across worn regular [月亮装备] head/body armor (excluding temporary armor and `Enlightened Crown`), prioritizing the lower-percentage piece before splitting any remainder evenly.

</div>
</div>

### Planar Entity Ripple {#位面实体涟漪}

While carrying [位面实体降格], melee hits clear her own Downgrade and spread it within **8 units** around the struck target (**Planar Entity Ripple**). By default the ripple spares players, companions, and mod allies, and learning [本源协调] further skips hired ordinary followers; however, other [友善的芒伊月] **always receive Downgrade** regardless of that skill so they can relay it further (see [Skill Inheritance](#yue-pet-upgrades) below for Downgrade penalty exemption).

<span id="yue-pet-elemental" class="dst-anchor"></span>

## Gear, Care, Skills & Settings {#yue-pet-care}

<span id="-2" class="dst-anchor"></span><span id="yue-pet-restrictions" class="dst-anchor"></span>

### Equipping, Repairing & Removing Gear {#人偶武装}

<div class="section-lead">

Mangelune can wear head and body armor, and in standard mode can take designated weapons to enter melee. Whether offered in person or warped remotely through [光辉意志], she **refuses `Queen's Torch`, shadow gear, and any equipment with a [暗影等级]** (such as `Thulecite Suit` and `Thulecite Crown`).

</div>

- **Armor** — She can wear non-shadow head and body armor (equipping `Enlightened Crown` after the owner learns [死体精通] switches her into [Guidance Beacon](#guiding-beacon) mode).
- **Weapons** — In standard mode, she accepts only a `Brightshade Sword` or `Glass Cutter`, switching from ranged attacks to [timed melee](#月光注能-近战转换) (the weapon is destroyed automatically when melee ends or upon early hibernation). In [引导信标] mode, she **refuses all weapons**.

#### [#月亮装备]Even-Split Lunar Equipment Repair (7 Pieces) {#yue-pet-repairable}

Giving Mangelune a `Brightshade Repair Kit` (directly or warped via her token) provides **100%** total repair durability **shared across her worn regular [月亮装备] head and body armor** — prioritizing the piece at a lower durability percentage first, then **splitting any remainder evenly** once both match (for example, if her helm and armor are both at 50%, 1 kit repairs both to full). Killing a [有灵魂的生物] while wielding `Brightshade Sword` restores **20%** total durability using the same rule.

<div class="archive-rules">

- **Head (2 types)** `Brightshade Helm`, `W.A.R.B.I.S. Head Gear`
- **Body (5 types)** `Bramble Husk` (bramble armor), `Brightshade Armor`, `Brambleshade Armor`, `W.A.R.B.I.S. Armor`, and `Moonglass Mail` from Uncompromising Mode

</div>

Neither repair method works on `Enlightened Crown` or temporary armor from Smuggled and Godsend drops.

<div class="archive-columns">
<div>

#### Removing Armor {#yue-pet-unequip}

**Right-clicking Mangelune** retrieves regular armor first (any fed `Celestial Jewels` stay inside her).

Once only the following items remain, **right-click 2 times within 5 seconds** to confirm removal (if wearing both, they come off in this order):

1. **Smuggled temporary armor** vanishes upon confirmed removal.
2. **Enlightened Crown** ends Guidance Beacon mode on removal and [resets standard exclusive command cooldowns](#常态反哺与天体珠宝皇冠联动).

</div>
<div>

#### Replaced Armor Destination {#yue-pet-swap}

- **Back to your inventory** — The 7 pieces of [月亮装备] above and `Enlightened Crown`.
- **Dropped at her feet** — Other regular armor.
- **Gone immediately** — Temporary armor from a [走私空投仓].

</div>
</div>

### Healing & Repair Quick Reference {#尸骸修复}

<ComparisonTable label-id="尸骸修复">

| Method | Recovery Effect | Notes |
| :--- | :--- | :--- |
| Feed `Celestial Jewels` (max 5) | While on the field, <StatRate stat="health">Health recovers by <strong>1</strong> every 5.0s</StatRate> per jewel (5 every 5s with 5 jewels; pauses while Ascended) | Refused from the 6th onward; not removed when right-clicking armor, and drops all stored jewels onto the ground upon Hibernate or death |
| Give `Salt Crystals` / `Brightshade Husk` | Restores **20%** max Health normally; **30%** after [尸体防腐核心] upgrade | `Brightshade Husk` can be warped via the token; `Salt Crystals` must be handed directly to the follower |
| Give `Brightshade Repair Kit` | Restores **100%** total durability: prioritizes the worn regular [月亮装备] head/body armor (excluding `Enlightened Crown`) with the lower durability percentage, then splits any remainder evenly | Can be warped via the token; cannot repair Smuggled or Godsend temporary armor |

</ComparisonTable>

### Skill Inheritance & Server Settings {#yue-pet-upgrades}

<span id="同源继承" class="dst-anchor"></span>

- **[灵魂实体专精] II**: standard ranged attacks and ranged hit counterfire lock onto up to **3** additional enemies within **12 units** for synchronized [鬼火] volleys (up to **4** targets per volley).
- **[彼世的光芒]**: Ghost Fires fired and marks applied by the follower emit light.
- **[本源协调]**: exempts her from [位面实体降格] resistance-strip and vulnerability penalties (retaining the debuff to build Rage and trigger [Planar Entity Ripple](#位面实体涟漪)); stops owned followers from fighting one another and spares ordinary allies from melee moves and Planar Entity Ripple (other [友善的芒伊月] can still relay Downgrade); while the owner enables permanent [虚影协同] through this skill, Lunar-aligned Friendly Mangelune also receives [虚影协同] (**0.9×** damage taken from Lunar sources, **1.1×** damage dealt to Shadow targets; she does not receive [暗影协同] due to faction incompatibility).
- **[死体精通]**: allows upgrading the follower with [尸体防腐核心] (`20% → 30%` single-item heal) and equipping `Enlightened Crown` to enter [引导信标] mode.

<span id="yue-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangelune: HP | `1000` | Maximum Health |
| Friendly Mangelune: CD | `1×` | Proportionally scales cooldowns across regular wheel commands and all **5** Guidance Beacon tactics (does not affect the fixed **3-second** Channel toggle cooldown or passive recovery intervals) |
| Friendly Mangelune: Melee | `480 s` | Glass Cutter timed melee duration (Brightshade Sword is **2×**) |
| Tactics: Growth Rate | `1×` | Proportionally scales effective crafted points for [Guidance Beacon](#装备制作三阶永久成长试算) (applies only to `1–80` tactic cooldown reduction and `> 80` laser direct-damage bonuses, with `0×` disabling growth; does not affect Soul costs, Godsend gear pools, or passive periodic recovery) |
| Orbital Laser: Damage | `100` | Base damage for Broadcast Coordinates, Zenith (point strike and sweep), and Fixed Star - Revelation Orbital Laser; see [Mangelune: Orbital Laser](/en/mechanics/yue#def-天基激光) for target multipliers |
| Lunar Laser: Base DPS | `50` | Base damage per second for Halo - Enlightened Lunar Laser; see [Mangelune: Lunar Laser](/en/mechanics/yue#def-月能激光) for target multipliers |

### Death & Drops {#死亡}

Drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Brilliance ×1`, and `Morsel ×1` on death, along with worn regular armor and stored `Celestial Jewels` (timed melee weapons and Smuggled temporary armor dissolve directly). Her bound [光辉意志] is destroyed as well, and **does not refund [被囚禁的虚影]**.

---

## [#引导信标]Guidance Beacon Mode (Enlightened Crown) {#guiding-beacon}

<div class="section-lead">

Guidance Beacon is an **optional parallel gameplay branch for [友善的芒伊月], not a pure upgrade over standard mode** — first-time users can stop at the first half of this page and stick with low-maintenance standard mode (automatic ranged mark stacking, plus fast melee whenever handed a weapon).

Guidance Beacon gives up armed melee and asks for active command, positioning, and flare management in exchange for zone support, wide-area suppression, and temporary gear drops; you can remove `Enlightened Crown` at any time to return to standard mode (only waiting for exclusive commands to recharge). Once the owner learns [死体精通], equipping `Enlightened Crown` on her unlocks the **8-slot** Guidance Beacon wheel, with tactical power growing permanently from unique equipment types crafted by the player.

</div>

### Standard Follower vs. Guidance Beacon Mode {#常态随从-vs-引导信标态切换边界}

<ComparisonTable label-id="常态随从-vs-引导信标态切换边界">

| Item | Standard Follower (Default / Armed Melee) | [引导信标] (Wearing `Enlightened Crown`) |
| :--- | :--- | :--- |
| **Unlock & Return** | Ready upon revival | Owner must learn [死体精通] (auto-unequips the crown without it); removing or re-equipping the crown resets each mode's exclusive commands to full cooldown |
| **Weapons & Melee** | Give `Glass Cutter` or `Brightshade Sword` for timed melee | **Immediately destroys any held weapon and refuses all weapons**, keeping distance from enemies |
| **Wheel Layout** | [光辉意志] standard **5-slot** command wheel | Automatically switches to the **8-slot Guidance Beacon wheel** (5 rechargeable tactics + Channel + Ascension + Hibernate) |
| **Ranged Hit Counter** | When hit from `> 4` units (5s cooldown), fires 3 Ghost Fires at 0.25s intervals (with [灵魂实体专精] II, also locks onto up to 3 extra enemies within 12 units) | When hit from `> 4` units (5s cooldown), predicts the attacker's movement to spawn 1 ally-safe [虚影侵蚀区] |

</ComparisonTable>

### Passive Effects, Crown Cooldown Resets & Celestial Jewels {#常态反哺与天体珠宝皇冠联动}

While on the field, Guidance Beacon raises her sanity aura to **1.5×** standard and periodically restores fixed Health or Soul to her owner within signal range (standing closer to her brings the next trigger sooner):

<div class="archive-rules">

- **Crown Swap Cooldowns** — Removing `Enlightened Crown` while she is alive to return to standard mode resets Broadcast Coordinates (**120 seconds**) and Orbital Reinforcement (**480 seconds**) on the standard wheel to **at least full duration** (multiplied by "Friendly Mangelune: CD"; longer remaining cooldowns are not shortened), leaving the shared Ascension / Advent cooldown untouched. Re-equipping the crown to enter Guidance Beacon mode likewise starts all **5** tactics from **0 charges and full cooldown**.
- **Periodic Owner Recovery** — While on the field with the owner inside her current **signal radius** (**14 units Mobile / 28 units Channeling**), she rolls **50%** each to restore a fixed **`1–20` Health** or **`1–40` Soul** to the owner (rolling Soul has no effect on characters without Soul; fixed amounts do not scale with crafted equipment count or Growth Rate).
- **Distance-Scaled Interval (60–180 Seconds)** — The first recovery triggers after **60 seconds**; each subsequent interval scales linearly with owner distance from Mangelune: **`60 + 120 × distance / signal radius` seconds** — as short as **60 seconds** right beside her, up to **180 seconds** at the **14 / 28-unit** edge (unaffected by Channeling, crafted growth, or CD multipliers; pauses during [蒙召], and triggers immediately upon returning in range if the owner was out of range or dead at expiry).

</div>

Socketing `Celestial Jewels` into the `Enlightened Crown` worn by the follower unlocks the following beacon bonuses by jewel count (see [Enlightened Crown & Celestial Jewel Interactions](/en/mechanics/equipment#启迪之冠与天体珠宝联动) for player-worn crown rules):

<div class="archive-stack-table">

| Requirement | Bonus | Effect |
| :--- | :--- | :--- |
| **From 1 jewel** | **Extended Downgrade** | Each **1** true-damage tick from [虚影侵蚀区] she creates (via Halo or ranged hit counterfire) extends existing [位面实体降格] on targets by **`+0.4 × jewels` seconds** based on her jewel count at cast time (remaining duration capped at **24 seconds**). |
| **All 5 jewels** | **Constant Enlightenment** | Keeps an Enlightenment zone open matching her current signal radius (**14 units Mobile / 28 units Channeling**) whenever on the field (refreshes every second; without a full crown, opens only while stationary Channeling under Enlightened or Revelation). |
| **All 5 jewels** | **Wild Gestalt Protection** | Protects the owner within her signal radius (**14 units Mobile / 28 units Channeling**) from proactive attacks or close approaches by vanilla surface and Cave wild Gestalts or Greater Gestalt guards, and blocks **15-unit** pack aggro (hostile mod [常规型敌意虚影-耀斑] still aggro the owner normally). |
| **All 5 jewels** | **Lunar Burn Immunity** | Any player or follower wearing a **5**-`Celestial Jewel` crown immediately dispels and stays immune to [月光灼烧] (does not grant immunity to [位面实体降格] or [月夷焦土]). |
| **All 5 jewels** | **Guaranteed Cave Meteors** | In the Caves, extra meteors from higher tiers of Heavenly Host (the guaranteed first Flare meteor is never blocked) and the **3** caustic-snare waves of Fixed Star - Enlightened / Revelation default to a **50%** ceiling block chance each; when the follower's crown holds all **5** jewels, penetration rises to **100%**. |

</div>

### Dual-Stance Signal Radius (14/28 Units), Channel Interrupts & Shadow Taunt {#beacon-command-chain}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/beacon-command-chain.webm"
  caption="Guidance Beacon stationary Channeling, range ring, and tactic casts"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Guidance Beacon operates in **Mobile** or **Stationary Channeling** stance: normally she follows along with a **14-unit** signal radius; activating stationary Channeling expands her signal radius to **28 units**, doubles recharge speed across all five tactics, and unlocks Fixed Star plus flare feeding, at the cost of standing in place and taking extra damage.

#### Unified Dual-Stance Signal Radius {#beacon-signal-radius}

- **Shared Operating Boundary** — Tactic command and target-spot range (spots must be on passable ground away from sinkholes), flare feeding, Enlightenment zone, **5**-jewel wild Gestalt protection, periodic owner recovery, and Shadow taunt all share the active signal radius (**14 units Mobile / 28 units Channeling**).
- **Opening Ring & Out-of-Range Break** — Starting Channeling requires the owner inside the **14-unit** Mobile ring first; aiming in Mobile stance shows a subtle **14-unit** preview ring only to the owner, while activating Channeling expands it over **0.3 seconds** into a public **28-unit** channel ring visible to all players. Stepping outside **28 units** interrupts Channeling automatically.

#### Damage Vulnerability & Channel Interrupts (Fixed 3-Second Cooldown) {#beacon-interrupts}

While stationary Channeling, attack damage taken by Mangelune becomes **`1.25`×**, multiplied by another `1.25`× from **Shadow-aligned** attacks (**`1.5625`×** total). Meeting any of the following conditions forcibly interrupts Channeling and immediately removes any active Fixed Star suppression zone:

1. Taking actual Health loss from a single hit whose pre-armor, pre-planar-defense **raw physical + planar damage sum is `> 40`**;
2. Losing **`> 100`** cumulative Health within any **5-second** window (including direct HP loss effects);
3. Becoming **frozen** (the follower is immune to sleep and resists electric stun during stationary Channeling, whereas freezing forcibly breaks Channeling).

Whether ended manually, broken by stepping outside **28 units**, or interrupted by hits or freeze, Channel enters a **fixed 3-second cooldown** (unaffected by CD multipliers or cooldown reduction; see [Flare Empowerment](#北冕弧-8-格战术轮盘与双阶信号弹强化) below for flare refund and retention).

#### Shadow Taunt & Tactic Aggro Attribution {#beacon-taunt}

Standing idle, toggling Channel, or failing a cast draws no aggro; the beacon actively pulls nearby enemies only when **casting tactics** or **detonating flares**:

- **Tactic Casts (Pull Unaggroed Shadows)** — Each successful tactic cast draws unaggroed tauntable **Shadow-aligned** enemies within the current signal radius (**14 / 28 units**).
- **Flare Detonation (Peel Shadows Off the Owner)** — When a flare detonates, it forcibly taunts all tauntable **Shadow-aligned** enemies and bosses inside the **28-unit** Channeling ring (excluding only players and taunt-immune units, **including enemies already attacking the owner** so it can peel them directly off you); detonating a `Hostile Flare` also draws unaggroed non-Lunar, non-Shadow hostile monsters and bosses within **28 units**.
- **Tactics Hitting Unaggroed Targets** — Outside Channeling, hitting an unaggroed enemy with a tactic directs aggro to the **owner**; while stationary Channeling, aggro goes to whichever of the owner or follower is **closer to that enemy** (defaulting to the follower on a tie or when ownerless).

</div>
</div>

### Crafted Equipment Growth & Tiered Soul Costs (Calculator) {#装备制作三阶永久成长试算}

Permanently records the number of unique wearable equipment types personally crafted by the player (hand, head, body, back, and neck slots, excluding temporary airdrop gear; **never cleared by skill resets, follower hibernation, or character swaps**). Resolves two permanent growth stages from `effective points = crafted types × Tactics: Growth Rate` (setting `0×` disables growth bonuses):

- **Points 1–80 (Tactic Cooldown Reduction)**: each **1** point cuts recharge cooldown across all five tactics by **0.5%**, reaching the **−40%** cap at **80 types** by default;
- **Above 80 Points (Laser Direct Damage Bonus, Uncapped)**: every **8** extra points adds **+1%** (**+0.125%** per point), applying **only to Orbital Laser and Lunar Laser direct damage** (Zenith point strikes and 7-column sweeps, Halo - Enlightened Lunar Laser, and Fixed Star - Revelation's tracking spiral; does not scale periodic burn, [增援型敌意虚影-耀斑], or Fixed Star Greater Gestalts).

**Soul costs do not scale with crafted growth**; instead, they apply a fixed discount based on the effective empowerment tier at cast (non-Channeling casts always use the Standard tier, preserving `.5` decimals):

<div class="archive-stack-table">

| Tactic | Base Cooldown | Max Charges | Base Soul Cost | Standard (`−20%`) | Enlightened (`−10%`) | Revelation (Zenith/Halo `−10%`, rest `0%`) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| **Zenith** (α) | 70 s | 3 | 15 | **12** | **13.5** | **13.5** |
| **Halo** (β) | 105 s | 3 | 15 | **12** | **13.5** | **13.5** |
| **Heavenly Host** | 480 s | 1 | 30 | **24** | **27** | **30** |
| **Godsend** | 480 s | 1 | 30 | **24** | **27** | **30** |
| **Fixed Star** (γ) | 960 s | 1 | 60 | **48** | **54** | **60** |

</div>

Adjust the slider and Stationary Channeling / server multiplier controls below to update live effective cooldowns and laser direct damage across both the **Guidance Beacon wheel** and the **three-tier comparison table of the five tactics**:

<BeaconGrowthCalc
  v-model="beaconCount"
  v-model:channeling="beaconChanneling"
  @stats-change="onBeaconStatsChange"
/>

### Guidance Beacon Wheel & Flare Empowerment {#北冕弧-8-格战术轮盘与双阶信号弹强化}

While stationary Channeling with the owner inside the **28-unit** signal radius, feed a flare to Friendly Mangelune in person (or warp it through [光辉意志]) to activate higher tactical tiers:

- **Refund During Fuse** — Flares have a ~**0.9-second** fuse after feeding; if Channeling ends manually, breaks from leaving **28 units**, or gets interrupted by hits or freeze before detonation, the unexploded flare is automatically refunded to the feeder.
- **Background Countdown & Resume** — Once a flare detonates, the owner's ink status bar (Stance section, purple stripe) displays a live countdown for **[启迪强化]** or **[天启强化]**. Ending Channeling manually, stepping outside **28 units**, getting interrupted, or changing owner **does not clear empowerment** — remaining duration keeps counting down in the background (granting no tactical bonus outside Channeling) and resumes immediately upon re-channeling.
- **Early Clearing Conditions** — Active empowerment clears early only when removing `Enlightened Crown`, using [蒙召], using wheel Hibernate, unloading off-screen, or dying.

| Empowerment | Fed Item | Duration | Detonation & Tactical Upgrade Effects |
| :--- | :--- | :--- | :--- |
| **[启迪强化]** (Enlightened) | `Flare` | **60 s** | Opens a **28-unit** Enlightenment zone and forcibly taunts Shadow enemies inside on detonation, upgrading all five tactics to Enlightened; **feeding during Revelation extends remaining Revelation duration by +60 s (capped at 180 s, without refilling charges)** |
| **[天启强化]** (Revelation) | `Hostile Flare` | **180 s** (no feeding cooldown) | Refreshes **180 s** of Revelation, **immediately refills all 3 charges of Zenith and Halo**, forcibly taunts Shadow enemies within **28 units**, and draws unaggroed hostile monsters and bosses; Heavenly Host, Godsend, and Fixed Star gain Revelation effects while Zenith and Halo keep Enlightened effects and `−10%` Soul cost |

<MediaCard position="center"
  src="/mechanics/beacon-wheel-8.webp"
  caption="Friendly Mangelune wearing a 5-Celestial-Jewel Enlightened Crown with the 8-slot Guidance Beacon wheel and detailed tooltip"
  width="680px" :intrinsic-width="960" :intrinsic-height="480" loading="lazy" />

<CommandWheel
  v-model="selectedBeaconCmd"
  :slots="beaconWheelSlots"
  icon-set="yue-tactics"
  title="Guidance Beacon · 8-Slot Wheel"
  subtitle="Select a slot for live effective parameters synced with the calculator above"
/>

### Three-Tier Comparison of the Five Tactics {#beacon-tactics-matrix}

<span id="def-增援型敌意虚影-耀斑" class="dst-anchor"></span>

<TierComparison
  :rows="beaconTierRows"
  :active-id="selectedBeaconCmd"
  :live-hint="`Live preview: ${beaconCount} equipment types${(beaconStats.growthMult ?? 1) !== 1 ? ` (Growth Rate ×${beaconStats.growthMult}, equiv. ${Number((beaconStats.effectiveCount ?? beaconCount).toFixed(2))} types)` : ''} · ${beaconChanneling ? 'Channeling ×2' : 'Standard ×1'}${(beaconStats.cdMult ?? 1) !== 1 ? ` · CD ×${beaconStats.cdMult}` : ''}`"
  left-column-label="Tactic & Live Stats"
  @select="id => { selectedBeaconCmd = id }"
/>

<div class="archive-media-pair">

<MediaCard position="inline" manual
  src="/videos/beacon-zenith-sweep.webm"
  caption="Zenith - Enlightened two-point chain: 7-row sweep of Orbital Lasers over 24 units (no Lunar Energy Tiles)"
  width="100%" :intrinsic-width="640" :intrinsic-height="360" />

<MediaCard position="inline" manual
  src="/videos/beacon-fixed-star.webm"
  caption="Fixed Star - Revelation: suppression zone and 8-beam converging spiral Orbital Laser"
  width="100%" :intrinsic-width="640" :intrinsic-height="360" />

</div>

<details class="archive-disclosure">
<summary id="支援型启迪陷阱-焦散"><span id="def-支援型启迪陷阱-焦散" class="dst-anchor"></span>Support Enlightening Snare - Caustic<span class="disclosure-description">Snares from Heavenly Host and Fixed Star spare your allies and Lunar creatures</span></summary>
<div class="archive-disclosure-body">

At the Enlightened and Revelation tiers, Heavenly Host can drop allied snares in its outer ring of meteors, and Fixed Star can drop them in successive waves. A direct hit triggers an immediate explosion. Otherwise, the meteor leaves a snare behind. See [Enlightening Snare - Caustic](/en/mechanics/yue#启迪陷阱-焦散) for damage and sleep effects. Even if an enemy laser detonates the snare, the [Support Greater Gestalt - Caustic](/en/mechanics/yue#caustic-snare-detonation) it releases fights for you.

- **Friendly fire** The owner, [友善的芒伊月], the owner's other followers, and Lunar creatures are immune to damage and sleep from these meteors and snares. They leave walls and structures intact. **Other players can still take damage even with PvP disabled.**
- **Fixed Star's three waves** At **2.0**, **7.2**, and **12.0 seconds** after the field opens, Fixed Star launches up to **5** meteors per wave. It targets the non-Lunar enemy closest to the center within **20 units**, aiming ahead based on the enemy's movement. The first meteors in each wave land at about **3**, **8**, and **13 seconds**, respectively. Interrupting Channeling cancels any meteors yet to launch. Meteors with visible landing warnings still fall.

</div>
</details>

<details class="archive-disclosure">
<summary id="支援型修复虚影"><span id="def-支援型修复虚影" class="dst-anchor"></span>Support Restorative Gestalt<span class="disclosure-description">Allied healing gestalts from higher-tier Heavenly Host (dispatch counts, replacements &amp; enemy knockback rules)</span></summary>
<div class="archive-disclosure-body">

Friendly healing gestalts dispatched across water from **25–30 units** around [友善的芒伊月] by Heavenly Host - Enlightened / Revelation (move speed **12**, immune to external slows, chasing up to **60 seconds**; flight and knockback cadence match [Mangelune: Restorative Gestalt](/en/mechanics/yue#修复型虚影)):

- **Initial Dispatch** — Heavenly Host - Enlightened sends **4** gestalts (**2** each for Mangelune and the owner), each healing **6% max Health** on arrival (arriving at full HP still counts as completion).
- **Revelation Replacements** — Heavenly Host - Revelation builds on the **4** initial gestalts: **for every 1 initial gestalt that completes arrival, 1 replacement gestalt is dispatched to the same target** (up to **8** dispatched per cast, at most **4** concurrently in flight; timed-out or early-departing slots are not replaced).
- **Enemy Knockback & Fallback** — Attacks from the owner's team do not affect them; only non-allied enemies can knock them back (**1 hit** within `≤ 3` units or **2 hits** beyond `> 3` units; stepping into it during its **0.5-second** fade-out still receives the heal, otherwise it retreats farther out and flies back in). If an owner-assigned gestalt loses its owner mid-flight, it **permanently switches to heal Mangelune** (along with any Revelation replacement).

</div>
</details>

<details class="archive-disclosure">
<summary id="godsend-pools"><span id="def-天赐固定池" class="dst-anchor"></span>Godsend Fixed Three-Tier Equipment Pools<span class="disclosure-description">Equal-odds pools of 36 Standard / 5 Enlightened / 2 Revelation items &amp; shared temporary-gear rules</span></summary>
<div class="archive-disclosure-body">

Godsend draws **1** item at equal odds from the fixed pool matching the effective empowerment tier at cast (independent of crafted equipment count, with no cross-tier fallback). All three tiers have **infinite durability, infinite uses, infinite fuel, and zero spoilage**, cannot be bundled, used in crafting, deconstructed, or stacked, and can be traded or stored in chests; timers begin when the pod is opened (unopened pods last **120 seconds**, pausing only while stored on an [蒙召] Friendly Mangelune):

- **Standard Pool (36 items, " - Notional" suffix, lasts 240 s, no extra combat stats)**:
  - **Tools (11)**: `Luxury Axe`, `Opulent Pickaxe`, `Regal Shovel`, `Snazzy Pitchfork`, `Splendid Garden Hoe`, `Ardent Axe`, `Pyretic Pickaxe`, `Searing Shovel`, `Hotheaded Hammer`, `Heated Garden Hoe`, `Moon Glass Axe`.
  - **Weapons (5)**: `Ham Bat`, `Morning Star`, `Tail o' Three Cats`, `Walking Cane`, `Glass Cutter`.
  - **Body (7)**: `Marble Suit`, `Scalemail`, `Breezy Vest`, `Puffy Vest`, `Floral Shirt`, `Dapper Vest`, `Hibearnation Vest`.
  - **Head (13)**: `Football Helmet`, `Cookie Cutter Cap`, `Beekeeper Hat`, `Miner Hat`, `Moggles`, `Gardeneer Hat`, `Rain Hat`, `Winter Hat`, `Cat Cap`, `Ice Cube`, `Feather Hat`, `Bush Hat`, `Eyebrella`.
- **Enlightened Pool (5 items, " - Enlightened" suffix with inventory star, lasts 240 s; `+5` planar defense on armor, `+5` planar damage on weapons/tools)**:
  - `Brightshade Sword`, `Brightshade Smasher`, `Brightshade Shoevel`, `Brightshade Armor`, `Brightshade Helm`.
- **Revelation Pool (2 items, keeps exclusive armor name, lasts 480 s)**:
  - [W.A.R.B.I.S.盔甲-加速], [亮茄盔甲-侵袭] (see details below).

</div>
</details>

<details class="archive-disclosure">
<summary id="天启专属护甲"><span id="def-天启专属护甲" class="dst-anchor"></span><span id="def-W.A.R.B.I.S.盔甲-加速" class="dst-anchor"></span><span id="def-亮茄盔甲-侵袭" class="dst-anchor"></span><span id="def-侵袭型虚影" class="dst-anchor"></span>Two Exclusive Temporary Armors from Godsend - Revelation<span class="disclosure-description">Details of the two 480s indestructible armors dropped by Godsend under Revelation at 50% odds each</span></summary>
<div class="archive-disclosure-body">

Casting Godsend during **Revelation** drops a supply pod that opens at **50% odds each** into either of the following two **480-second**, **indestructible** exclusive temporary armors (likewise unbundlable and unusable as crafting ingredients):

#### [W.A.R.B.I.S.盔甲-加速] {#warbis-acceleration}

Base stats: **80%** physical reduction, **5** planar defense, electric immunity, indestructible, lasts **480 seconds**.

- **Attack Stacking (Max 3 Stacks)** — Your first attack immediately grants **1 stack** (ranged weapons count on launch even if they miss); as long as you do not stop attacking for **12 seconds**, gain **+1 stack** every **12 seconds** up to **3 stacks**. Stopping attacks for **12 seconds** drops **1 stack**, then **1 stack** every **6 seconds**.
- **Attack Burst Speed** — Each attack grants **+50%** move speed in any direction for **1 second** (stays active even if the hit kills the target, making it easy to disengage).
- **Chase & Kite Speed** — While your most recently attacked target stays alive, moving toward it within the front-facing angle (default **180°**) grants **+12%** speed per stack, and moving away grants **+6%** per stack (up to **+86%** total when chasing at **3 stacks** during the **1-second** attack burst; target death does not clear stacks, and attacking a new target immediately restores this bonus).
- **No Collision at Max Stacks** — At **3 stacks**, ignores collision with trees, structures, creatures, and bosses (still blocked by ocean water and cave void).
- **Wearing Synergy with `W.A.R.B.I.S. Head Gear`** — Wearing an unbroken `W.A.R.B.I.S. Head Gear` automatically establishes a pairing synergy without interfering with the hat's own effects or timers:
  - **Sync Period (3 Seconds)**: stacks neither increase nor decay during this window; attacks still trigger the **1-second +50%** speed burst and reset the **12-second** idle stack-drop timer, emitting steam upon completion;
  - **Synergy Bonuses**: once synced, whenever the hat tracks any living target (stages **0–3**), automatic stack interval halves from **12 seconds to 6 seconds** (switching targets does not reset stacks), and the front-facing angle widens by tracking stage (**180°** at Stage **0**, **210° / 240° / 270°** at Stages **1 / 2 / 3**; angles outside still count as rear-facing).

#### [亮茄盔甲-侵袭] (Summons [侵袭型虚影]) {#brightshade-invasion}

Base stats: **85%** physical reduction, **15** planar defense (`10 + 5`), **0.85×** Lunar-aligned damage taken, keeps vanilla Brightshade thorns, indestructible, lasts **480 seconds**.

When taking an attack with pre-mitigation physical damage `> 20` that causes actual Health loss (**6-second** cooldown; excludes vanilla lunar Gestalts), summons an [侵袭型虚影] to counterattack with effects based on target type:

1. **Nightmare / terror shadow creatures**: deals **30** planar damage and applies [月光灼烧] and [位面实体降格];
2. **Lunar-mutated creatures, or targets that can mutate into lunar creatures** (non-bosses at `≤ 1000` current HP): **executes outright**, leaving no corpse that can mutate again;
3. **All other targets**: deals **50** physical + **15** planar damage and launches other enemies within **4 units** airborne.

</div>
</details>
