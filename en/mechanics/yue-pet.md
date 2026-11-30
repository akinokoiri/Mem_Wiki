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
    summary: 'Store Friendly Mangelune inside Radiant Will, or select a spot within 14 units for her to return via Advent (~2.4s holy-light transition).',
    metrics: [
      { label: 'Ascension Range', value: '30 units (no CD of its own, but unavailable for 60s × mult after Advent)' },
      { label: 'Advent Range', value: '14 units' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'While stored in the token, she still occupies 1 shared follower slot and keeps her current Standby/Alert stance.',
      'Ascending pauses remaining duration on timed melee, Godsend temporary gear on her (worn or in inventory), and worn Smuggled temporary armor.',
    ],
  },
  {
    id: 'fight',
    angle: 198,
    name: 'Combat (Standby / Alert)',
    meta: '14-unit target',
    tag: 'Stance & Focus',
    summary: 'Place the 3-unit reticle on an enemy to focus fire (holds lock for 5s if the target briefly becomes untargetable); click at the owner\'s feet (≤ 2 units) to prioritize a 4s cease-fire, or at the follower\'s feet (≤ 2 units, when no eligible enemy is nearby or the reticle is closer to the follower) for the same 4s cease-fire; click empty ground to toggle between Combat (Standby) and Combat (Alert).',
    metrics: [
      { label: 'Order Radius', value: '14 units' },
      { label: 'Target Reticle', value: '3 units' },
      { label: 'Engagement Range', value: 'Stationed within 14 units of token (chases up to 18 units before returning); Follow within 18 units of owner' },
    ],
    details: [
      'Combat (Standby): assists the owner\'s target and retaliates against enemies attacking the owner or allied followers while following; defends herself only when Radiant Will is placed on the ground to station her, and proactively clears Shadow Creatures only.',
      'Combat (Alert): likewise assists and guards the owner while following; when stationed on the ground, deploys a 14-unit guard ring and proactively clears hostile mobs and Shadow Creatures inside without provoking neutral creatures.',
    ],
  },
  {
    id: 'beam',
    angle: -18,
    name: 'Broadcast Coordinates',
    meta: '20 Soul · 120s',
    tag: 'Fixed Orbital Laser',
    summary: 'Calls down a fixed spiral Orbital Laser strike within 14 units without leaving Lunar Energy Tiles (still hits attackable structures such as walls, but never destroys trees, boulders, or ordinary environmental resources).',
    metrics: [
      { label: 'Soul Cost', value: '20 Soul' },
      { label: 'Base Cooldown', value: '120s × mult' },
      { label: 'Base Damage', value: 'Default 100 Lunar (configurable; 0.5× vs specific targets, 0.5× again in Caves)' },
    ],
    details: [
      'Ignores armor and applies Planar Entity Downgrade (heals lunar Gestalt creatures for 100 HP instead without applying Downgrade; 0.2× friendly fire to the owner and their followers/clones). The spiral converges at the target spot and dissipates upward with no 8-beam finale.',
      'Never places Lunar Energy Tiles even with "Mangelune: Scorched Earth" enabled. Has a 5% chance after 0.5s to add up to 10 hostile meteors (50% ceiling block per meteor in the Caves, skips impassable tiles; the laser itself still fires normally, unlike Orbital Reinforcement where meteors replace the pod).',
      'Removing Enlightened Crown to return from Guidance Beacon to standard mode resets this cooldown to at least 120s × mult.',
    ],
  },
  {
    id: 'supply',
    angle: 54,
    name: 'Orbital Reinforcement',
    meta: '50 Soul · 480s',
    tag: 'Smuggled Supply Drop Pod',
    summary: 'Drops a Smuggled Supply Drop Pod within 14 units (any player can open it); if the bound follower is still alive when opened, teleports her in and equips 240s indestructible temporary armor.',
    metrics: [
      { label: 'Soul Cost', value: '50 Soul' },
      { label: 'Base Cooldown', value: '480s × mult' },
      { label: 'Armor Duration', value: '240s (pod lasts 120s)' },
    ],
    details: [
      'Separate from the wild Mangelune boss\'s Enlightened Supply Drop Pod, so wild bosses never steal it. Regardless of lunar rift status, always draws randomly from Brambleshade Armor and W.A.R.B.I.S. Armor - Overcharge (plus Moonglass Mail - Shatter with Uncompromising Mode); if the follower is dead or invalid when opened, the pod is consumed with no armor granted.',
      'Temporary armor is indestructible, cannot be repaired with Brightshade Repair Kits, dissolves immediately if unequipped or replaced, and disappears after 240s (Ascending while wearing it pauses the timer; unopened pods on the ground do not pause); any replaced regular armor is handed to the player who opened the pod. Calling has a 5% mishap chance to drop up to 10 hostile meteors instead of a pod (50% ceiling block per meteor in the Caves, skips impassable tiles).',
      'Removing Enlightened Crown to return from Guidance Beacon to standard mode resets this cooldown to at least 480s × mult.',
    ],
  },
  {
    id: 'hibernate',
    angle: 126,
    name: 'Hibernate',
    meta: 'Refunds Gestalt',
    tag: 'Refunds Imprisoned Gestalt',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding regular gear, Imprisoned Gestalt ×1, and all fed Celestial Jewels (hibernating during timed melee destroys her held weapon first).',
    metrics: [
      { label: 'Preserved', value: 'Embalming upgrade & 3 regular command CDs' },
      { label: 'Ghost Hibernate', value: 'Player ghosts can haunt the token to force Hibernate' },
    ],
    details: [
      'Dying in combat does not refund Imprisoned Gestalt; use Ascension or Hibernate promptly when in danger.',
    ],
  },
]

const effCd = (base) => {
  const s = beaconStats.value
  return Math.round((base * (s.cdMult ?? 1) * (1 - s.cdr) / (s.channeling ? 2 : 1)) * 10) / 10
}
const effCost = (base) => {
  const s = beaconStats.value
  return Math.max(1, Math.round((base * (1 - s.costRed)) * 10) / 10)
}
const effDmg = (base) => Math.round(base * beaconStats.value.damageMult * 10) / 10

const beaconWheelSlots = computed(() => [
  {
    id: 'recall',
    slotType: 'center',
    name: 'Ascension / Advent',
    meta: '1× Recharge Stored',
    tag: 'Center Slot',
    summary: 'Store into Radiant Will or return via Advent; all 5 tactics continue recharging at 1× base speed while Ascended.',
    metrics: [
      { label: 'Stored Recharge', value: '1× continuous recovery' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'Ascension itself adds no cooldown, but cannot be used again within 60s × mult after Advent (this shared cooldown is unaffected by removing the crown); while stored, Godsend temporary gear on her (worn or in inventory) and worn Smuggled temporary armor pause their timers.',
    ],
  },
  {
    id: 'gamma',
    angle: -90,
    name: 'Fixed Star',
    meta: `${effCost(80)} Soul · ${effCd(960)}s`,
    highlight: 'brass',
    tag: 'Requires Channeling',
    summary: 'Deploys a 15s, 14-unit Greater Gestalt suppression zone; Celestial Jewels in her Enlightened Crown convert 0%–100% of damage into planar damage.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(960)}s (max 1)` },
      { label: 'Soul Cost', value: `${effCost(80)} Soul` },
      { label: 'Shot Damage', value: `${effDmg(60)} / 0.4s` },
    ],
    details: [
      'Casting and maintaining Channeling both require the owner within ≤ 14 units of the follower, and the target spot must be on passable ground within 25 units away from sinkholes; ending or interrupting Channeling removes the active suppression zone immediately.',
      'Fixed Star - Enlightened drops 10 extra support meteors; Fixed Star - Revelation also summons a tracking spiral Orbital Laser with an 8-beam converging finale (locks onto the nearest enemy within 3 units of the reticle edge on cast, with a 7-unit center scan for large targets; tracks through the first three strike rounds and up to 6s in the final phase).',
    ],
    jumpTarget: 'tier-row-gamma',
    jumpLabel: 'Compare Fixed Star Tiers',
  },
  {
    id: 'alpha',
    angle: -45,
    name: 'Zenith',
    meta: `${effCost(20)} Soul · ${effCd(70)}s`,
    tag: '3 Charges',
    summary: 'Calls an orbital strike in a 2.5-unit radius after 0.8s and applies Planar Entity Downgrade; while flare-empowered, selecting a 2nd spot within 3s adds a 7-row Orbital Laser sweep.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(70)}s (max 3)` },
      { label: 'Soul Cost', value: `${effCost(20)} Soul` },
      { label: 'Point Burst', value: `${effDmg(100)} Lunar` },
    ],
    details: [
      'Starts at 0 charges when first equipping (or re-equipping) Enlightened Crown; a Hostile Flare detonation immediately refills 3/3 charges.',
      'The paired sweep travels a fixed 24 units from point 1 toward point 2 without leaving Lunar Energy Tiles; requires the owner within ≤ 14 units of the follower and passable ground within 25 units away from sinkholes.',
    ],
    jumpTarget: 'tier-row-alpha',
    jumpLabel: 'Compare Zenith Tiers',
  },
  {
    id: 'supply',
    angle: 0,
    name: 'Godsend',
    meta: `${effCost(40)} Soul · ${effCd(480)}s`,
    tag: '1 Charge',
    summary: 'Drops a temporary gear pod (must be opened manually within 120s); Godsend - Revelation picks equally among available exclusive armors (50% each when both are available, lasting 480s).',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Soul Cost', value: `${effCost(40)} Soul` },
      { label: 'Gear Duration', value: 'Std/Enl 240s · Rev 480s' },
    ],
    details: [
      'Standard (items carry the " - Notional" suffix) draws by weight from a 72-item vanilla pool across Low, Mid, and High tiers (T1/T2/T3); Godsend - Enlightened (" - Enlightened" suffix) excludes Low tier (T1) and makes armor indestructible and weapons infinite.',
      'Temporary gear cannot be bundled or used as crafting ingredients; timers pause only while stored on an Ascended Friendly Mangelune.',
    ],
    jumpTarget: 'tier-row-supply',
    jumpLabel: 'Compare Godsend Tiers',
  },
  {
    id: 'beta',
    angle: -135,
    name: 'Halo',
    meta: `${effCost(25)} Soul · ${effCd(105)}s`,
    tag: '3 Charges',
    summary: 'Opens a 3.5-unit, 3s Gestalt Erosion Zone after a ~1.2s warning; while flare-empowered, selecting a 2nd spot within 3s adds a 6s Lunar Laser.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(105)}s (max 3)` },
      { label: 'Soul Cost', value: `${effCost(25)} Soul` },
      { label: 'Lunar Laser', value: 'Default 50/s (configurable; 0.5× vs specific targets, 0.5× again in Caves, 0.2× own-side)' },
    ],
    details: [
      'Paired points ≤ 6 units apart hold a stationary beam at their midpoint, while > 6 units sweeps evenly from point 1 to point 2; when wearing a jewel-socketed Enlightened Crown, each 1 true-damage tick from the erosion zone also extends existing Downgrade on targets by 0.4 × jewels s (capped at 18s).',
      'A Hostile Flare detonation immediately refills 3/3 charges.',
    ],
    jumpTarget: 'tier-row-beta',
    jumpLabel: 'Compare Halo Tiers',
  },
  {
    id: 'reinforce',
    angle: 180,
    name: 'Heavenly Host',
    meta: `${effCost(40)} Soul · ${effCd(480)}s`,
    tag: '1 Charge',
    summary: 'Drops a meteor to summon an allied 240s Reinforcement Inimical Gestalt - Flare; higher tiers add drowsing Enlightened Traps and extra Flare allies.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Soul Cost', value: `${effCost(40)} Soul` },
      { label: 'Ally Scaling', value: `HP/Dmg ×${beaconStats.value.damageMult.toFixed(2)}` },
    ],
    details: [
      'Meteor impact deals 30 damage within 3 units (spares allies and Lunar-aligned mobs); Flares have a 0.4–1.0s startup readiness delay after landing (cleared immediately if hit) and drop no loot.',
    ],
    jumpTarget: 'tier-row-reinforce',
    jumpLabel: 'Compare Heavenly Host Tiers',
  },
  {
    id: 'channel',
    angle: 45,
    name: 'Channel / Stop Channeling',
    meta: '×2 Recharge · 3s Toggle CD',
    highlight: 'brass',
    tag: 'Toggle Channel',
    summary: 'Requires the owner within ≤ 14 units to start and maintain (displays a 14-unit ring at her feet; stepping outside auto-interrupts with a 3s CD): doubles recharge speed for all 5 tactics and unlocks Fixed Star plus flare feeding.',
    metrics: [
      { label: 'Toggle / Break CD', value: 'Fixed 3s (ignores CD multipliers)' },
      { label: 'Recharge Speed', value: '×2 (Mobile or Ascended ×1)' },
      { label: 'Damage Taken / Taunt', value: 'Attack damage ×1.25 (Shadow ×1.5625) · taunts Shadow every 4s' },
    ],
    details: [
      'While Channeling, attack damage taken becomes 1.25× (1.5625× from Shadow-aligned sources). Taking > 0 actual HP loss from > 40 pre-mitigation physical + planar damage in a single hit, losing > 100 cumulative HP within 5s, or suffering control states such as freeze, sleep, or stun forcibly interrupts Channeling and triggers the fixed 3s cooldown.',
      'Every 4s taunts Shadow-aligned enemies within 14 units (28 units while flare-empowered, plus an extra taunt on flare detonation) that are not targeting the owner or follower. Ending or interrupting Channeling removes any active Fixed Star zone immediately (and refunds a flare still within its 0.9s fuse); already-active flare empowerment keeps counting down in the background and resumes upon re-channeling.',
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
      { label: 'Preserved', value: 'Embalming upgrade & regular command CDs' },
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
      { label: 'Soul', value: `${effCost(20)}`, base: '20' },
      { label: 'Burst', value: `${effDmg(100)}` },
    ],
    tier1: `After a 0.8s warning, deals ${effDmg(100)} lunar burst damage in a 2.5-unit radius (scales with "Orbital Laser: Damage"; 0.5× vs specific targets, 0.5× again in Caves, 0.2× friendly fire to own-side units) and applies Planar Entity Downgrade; heals lunar Gestalt creatures (including vanilla gestalts and allied Flares) for 100 HP instead without applying Downgrade.`,
    tier2: `Zenith - Enlightened: keeps the single-point strike; selecting a 2nd spot within 3.0s (spending a 2nd charge and Soul) adds a 7-row Orbital Laser sweep from point 1 toward point 2 (2.8s warning, sweeps a fixed 24 units over 3.0s; ${effDmg(100)} base damage per beam, 0.5× vs players & specific targets, 0.5× again in Caves, heals lunar Gestalt creatures without Downgrade, leaves no Lunar Energy Tiles).`,
    tier3: 'Revelation tier keeps the "Zenith - Enlightened" button and paired sweep (no "- Revelation" suffix); the difference is that Hostile Flare detonation immediately refills 3/3 charges.',
    notes: 'Requires the owner within ≤ 14 units of the follower and a target spot on passable ground within 25 units away from sinkholes; Orbital Laser friendly fire scales to 0.2× only for own-side units (owner and their followers/clones) rather than granting full immunity.',
  },
  {
    id: 'beta',
    anchorId: 'tier-row-beta',
    name: 'Halo',
    badge: '3 Charges',
    kpis: [
      { label: 'Recharge', value: `${effCd(105)}s`, base: '105s' },
      { label: 'Soul', value: `${effCost(25)}`, base: '25' },
      { label: 'Zone', value: '3.5 u / 3s' },
    ],
    tier1: 'After a ~1.2s warning, opens a 3.5-unit, 3.0s Gestalt Erosion Zone that applies Lunar Burn and deals 1 true damage every 1.5s to interrupt actions; when her Enlightened Crown holds Celestial Jewels, each true-damage tick also extends existing Planar Entity Downgrade on targets by 0.4 × jewels s (capped at 18s).',
    tier2: 'Halo - Enlightened: selecting a 2nd spot within 3.0s adds a 6.0s, 3.0-unit-radius Lunar Laser (base DPS follows "Lunar Laser: Base DPS", default 50/s; 0.5× vs players & specific targets, 0.5× again in Caves; continuously heals lunar Gestalt creatures, applies Lunar Burn to other combat units hit, and reduces both laser and burn damage to 0.2× for own-side units). Holds at the midpoint if ≤ 6 units apart, or moves evenly from point 1 to point 2 if > 6 units.',
    tier3: 'Revelation tier keeps the "Halo - Enlightened" button and paired beam (no "- Revelation" suffix); the difference is that Hostile Flare detonation immediately refills 3/3 charges.',
    notes: 'When hit from > 4 units in Guidance Beacon mode (5.0s CD), automatically predicts the attacker\'s position 0.8s ahead (up to a 5.0-unit offset) to place 1 ally-safe Gestalt Erosion Zone; if stationary Channeling and the hit reaches a break threshold, Channeling is still interrupted with a 3s cooldown.',
  },
  {
    id: 'reinforce',
    anchorId: 'tier-row-reinforce',
    name: 'Heavenly Host',
    badge: '1 Charge',
    kpis: [
      { label: 'Recharge', value: `${effCd(480)}s`, base: '480s' },
      { label: 'Soul', value: `${effCost(40)}`, base: '40' },
      { label: 'Duration', value: '240s' },
    ],
    tier1: `Summons 1 allied Reinforcement Inimical Gestalt - Flare (base 600 HP and all-range damage multiplied by ×${beaconStats.value.damageMult.toFixed(2)}, with a 0.4–1.0s startup readiness delay cleared immediately if hit); meteor impact deals 30 damage within 3 units (spares allies and Lunar-aligned mobs).`,
    tier2: 'Heavenly Host - Enlightened: drops 5 extra support meteors within 3–6 units that become Enlightened Traps (pulsing every 6s to drowse and slow enemies without affecting allies); in the Caves each support meteor has a 50% default chance to be blocked by the ceiling, or 100% penetration with a 5-jewel Enlightened Crown.',
    tier3: 'Heavenly Host - Revelation: drops 10 more support meteors on top of Heavenly Host - Enlightened (with the same Cave block and 5-jewel penetration rule), spawning 1–2 extra Flare allies while the remaining 8–9 become Enlightened Traps.',
    notes: 'Allied Flares follow the owner (keeping 1–8 units away), skip allies with ranged triple shots, and drop no loot.',
  },
  {
    id: 'supply',
    anchorId: 'tier-row-supply',
    name: 'Godsend',
    badge: '1 Charge',
    kpis: [
      { label: 'Recharge', value: `${effCd(480)}s`, base: '480s' },
      { label: 'Soul', value: `${effCost(40)}`, base: '40' },
      { label: 'Pod Window', value: '120s' },
    ],
    tier1: 'Standard (temporary items carry the " - Notional" suffix): draws 1 temporary item (lasting 240s) from a 72-item vanilla pool weighted across Low tier (T1: basic tools and simple armor), Mid tier (T2: standard combat, gathering, and seasonal gear), and High tier (T3: strong combat and rare utility gear). As effective growth rises from 0 to 160, Low tier (T1) shifts from 70% to 10%, Mid tier (T2) from 25% to 35%, and High tier (T3) from 5% to 55% (check live odds in the calculator above).',
    tier2: 'Godsend - Enlightened (items carry the " - Enlightened" suffix, lasting 240s, excludes Low tier T1): armor is indestructible with +5 planar def & 0.9× Lunar-aligned damage taken; weapons have infinite uses/fuel/freshness with +5 planar dmg & 1.1× damage vs Shadow. As effective growth rises from 0 to 160, Mid tier (T2) shifts from 60% to 20% and High tier (T3) from 40% to 80%.',
    tier3: 'Godsend - Revelation (lasting 480s): ignores growth weights and instead delivers W.A.R.B.I.S. Armor - Acceleration or Brightshade Armor - Invasion with equal odds among available armors (50% each when both exist).',
    notes: 'Temporary gear cannot be bundled or used as crafting ingredients; timers pause only while stored on an Ascended Friendly Mangelune.',
  },
  {
    id: 'gamma',
    anchorId: 'tier-row-gamma',
    name: 'Fixed Star',
    badge: 'Channel Only · 1 Charge',
    kpis: [
      { label: 'Recharge', value: `${effCd(960)}s`, base: '960s' },
      { label: 'Soul', value: `${effCost(80)}`, base: '80' },
      { label: 'Volley', value: `${effDmg(60)}` },
    ],
    tier1: `Deploys up to a 15.0s, 14-unit suppression zone firing a Greater Gestalt every 0.4s for ${effDmg(60)} damage (each Celestial Jewel socketed in her Enlightened Crown converts 20% of damage to planar, reaching full planar damage at 5 jewels).`,
    tier2: 'Fixed Star - Enlightened: drops 10 extra support meteors alongside the zone (spawning 1–4 Reinforcement Inimical Gestalt - Flares, with the rest becoming Enlightened Traps; in the Caves each has a 50% default chance to be blocked by the ceiling, or 100% penetration with a 5-jewel Enlightened Crown).',
    tier3: 'Fixed Star - Revelation: also summons a tracking spiral Orbital Laser on top of Fixed Star - Enlightened — locks onto the nearest enemy within 3 units of the reticle edge on cast (7-unit center scan for large targets), tracks through the first three strike rounds and up to 6s in the final phase, then converges 8 beams at once that resolve independently (0.2× friendly fire to own-side units; heals lunar Gestalt creatures without applying Downgrade).',
    notes: 'Requires the owner within ≤ 14 units and active Channeling (target spot on passable ground away from sinkholes); ending or interrupting Channeling removes the active Fixed Star zone immediately.',
  },
])
</script>

# [#友善的芒伊月]<DSTIcon icon="mem_yue_pet" />Friendly Mangelune & Guidance Beacon {#友善的芒伊月}

<SectionRail :items="[
  { id: 'yue-pet-attributes', label: 'Stats & Mode Switch' },
  { id: 'def-光辉意志', label: 'Radiant Will Wheel' },
  { id: 'yue-pet-combat', label: 'Ranged & Timed Melee' },
  { id: 'yue-pet-care', label: 'Care, Skills & Settings' },
  { id: 'guiding-beacon', label: 'Guidance Beacon Mode' },
  { id: 'def-天启专属护甲', label: 'Revelation Armors' }
]" />

While the world has a free shared [芒芒的坟墓] follower slot, give an off-cooldown [被囚禁的虚影] to a grounded [芒芒的尸体] to revive her as [友善的芒伊月] and obtain her bound token [光辉意志]. See [Followers Overview](/en/mechanics/followers#follower-lifecycle) for the shared follower cap, hibernation refunds, and shared guard rules.

## Base Stats & Mode Switching {#yue-pet-attributes}

Values shown as **A → B** represent **Standard Ranged → Timed Melee**.

<CreatureDossier 
  title="Friendly Mangelune"
  image="/mem_yue_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable in Server Settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical / Planar Dmg', value: 'Standard 3-shot Ghost Fire, 0.5× base each (default 5) → Melee by held weapon' },
    { label: 'Defense', value: 'Determined by worn armor (wears any head/body armor)' },
    { label: 'Move Speed', value: 'Fixed 6.0 standard → 11.0 melee run (weakened 0.4×, i.e. 4.4)' },
    { label: 'Attack Range', value: '12 → 2.5–3 (Triple Strike) / 10–12 (Leaping Cleave)' },
    { label: 'Timed Melee / Weakness', value: 'Glass Cutter lasts 480s (Brightshade Sword 2×); 8.0s weakness after Triple Strike (skippable by spending Rage)' },
    { label: 'Sanity Aura', value: 'Mangem owner +25/min · Other owner +6.25/min · Non-owner 0 (Guidance Beacon ×1.5)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar', icon: '/icons/icon_moonaligned.webp' },
  ]"
  :details="[
    { label: 'Melee Switch', value: 'Give Glass Cutter / Brightshade Sword for timed melee; shares Mangelune rage (3 stacks)' },
    { label: 'Beacon Switch', value: 'With Corpse Mastery, equip Enlightened Crown: destroys held weapon and blocks weapon gifts, switching to the 8-slot Guidance Beacon wheel; removing or re-equipping the crown puts each mode\'s exclusive commands on cooldown' },
    { label: 'Core Traits', value: 'Immune to freeze, sleep, burn, and electric stun; owner\'s Origin Coordination grants immunity to Planar Entity Downgrade penalties' },
  ]"
/>

### Standard Follower vs. Guidance Beacon Mode {#常态随从-vs-引导信标态切换边界}

<ComparisonTable label-id="yue-pet-attributes">

| Item | Standard Follower (Default / Armed Melee) | [引导信标] (Wearing `Enlightened Crown`) |
| :--- | :--- | :--- |
| **Unlock & Return** | Ready upon revival | Owner must learn [死体精通] (losing the skill or handing her to a player without it automatically unequips and returns the crown); removing the crown to return resets Broadcast Coordinates and Orbital Reinforcement to at least full cooldown, while re-equipping starts all 5 tactics from 0 charges |
| **Weapons & Melee** | Give `Glass Cutter` or `Brightshade Sword` for timed melee | **Immediately destroys any held weapon and refuses all weapons** (unlike the old version, armed leaping cleaves are no longer allowed), keeping distance from enemies |
| **Wheel Layout** | [光辉意志] standard **5-slot** command wheel | Automatically switches to the **8-slot Guidance Beacon wheel** (5 rechargeable tactics + Channel + Ascension + Hibernate) |
| **Ranged Hit Counter** | When hit from `> 4` units (5s cooldown), fires 3 Ghost Fires at 0.25s intervals | When hit from `> 4` units (5s cooldown), predicts the attacker's position 0.8s ahead (up to a 5-unit offset) to spawn 1 [虚影侵蚀区] (if stationary Channeling and the hit reaches a break threshold, Channeling is still interrupted with a 3s cooldown) |

</ComparisonTable>

## [#光辉意志]Radiant Will: Standard Wheel {#光辉意志}

[光辉意志] is bound to [友善的芒伊月]: **right-click to open the wheel** and issue commands, or **left-click inspect the follower or token** to view current Health, fed Celestial Jewels, and Standby/Alert/Stationed status (unlike the old version, there is no separate Status Info button on the wheel). You can also give [月亮装备], `Brightshade Repair Kit`, `Brightshade Husk`, or `Celestial Jewels` directly to the token to warp them remotely to the follower (any replaced regular Lunar Equipment or `Enlightened Crown` returns directly to your inventory; `Salt Crystals` cannot be warped through the token and must be handed directly to the follower).

<span id="轮盘菜单" class="dst-anchor"></span><span id="def-收回" class="dst-anchor"></span><span id="def-蒙召" class="dst-anchor"></span><span id="def-战斗" class="dst-anchor"></span><span id="yue-pet-orbital" class="dst-anchor"></span><span id="yue-pet-supply" class="dst-anchor"></span>

<CommandWheel
  v-model="selectedNormalCmd"
  :slots="normalWheelSlots"
  icon-set="yue-normal"
  title="Radiant Will · Standard Wheel"
  subtitle="Select a slot for cooldowns, costs, and usage conditions (cooldowns scale with Server Setting 'Friendly Mangelune: CD')"
/>

### [#走私空投仓]Smuggled Supply Drop Pod {#走私空投仓}

Summoned by standard Orbital Reinforcement (costs **50 Soul**, cooldown **`480 s × Friendly Mangelune: CD`**) and separate from the wild boss's [启迪陷阱空投仓] (unlike the old version, **wild [芒伊月] bosses never steal follower supply drops**).

- **Independent armor pool (no lunar rift required)**: the pod remains on the ground for **120 seconds**, and **any player can open it**. If the bound follower is still alive when opened, it teleports her over and equips **240-second** temporary armor (if she is dead or invalid, opening simply consumes the pod with no armor granted). Unlike the wild boss requiring open lunar rifts for its upgraded pool, Smuggled Supply Drop Pods **always draw randomly** from `Brambleshade Armor` and [W.A.R.B.I.S.盔甲-过载] (adding [月光龙鳞甲-碎晶] when Uncompromising Mode is installed); see [Mangelune: Enlightened Upgrades](/en/mechanics/yue#启迪强化) for full Overcharge and Shatter mechanics.
- **Temporary armor rules**: Smuggled temporary armor is **indestructible** and **cannot be repaired with `Brightshade Repair Kit`**; unequipping or replacing it with a new drop dissolves it immediately in light, and it disappears automatically after **240 seconds** (Ascending while wearing it pauses the remaining timer; unopened pods on the ground do not pause). Any regular armor she was wearing is handed automatically to the **player who opened the pod**.
- **Mishap risk on call**: **casting Orbital Reinforcement** has a **5%** chance of a mishap that drops no pod and instead rains **up to 10** hostile meteors within **14 units** around the target spot after **1 second** (in the Caves each meteor has a **50%** chance to be blocked by the ceiling, and impassable tiles are skipped; normal **240-second** armor expiry simply dissolves cleanly without triggering meteors).

## Standard Combat: Ranged Ghost Fire & Timed Melee {#yue-pet-combat}

### Ranged Ghost Fire & Counterfire {#远程攻击模式-默认}

<span id="明哲保身·强化" class="dst-anchor"></span>

- **Standard attack (3-shot Ghost Fire)**: attacks on a **6.0-second** cycle, firing **3** non-bouncing homing Ghost Fires at **0.25-second** intervals; each deals **0.5 × base Ghost Fire damage** (default **5**) and applies **1 stack** of rose-red [魂魄刻印] (unlike the old version, follower Ghost Fire only stacks marks without detonating them). Once the owner learns [灵魂实体专精] II, marks applied per hit double (`1 → 2` stacks).
- **Ranged hit counterfire**: when hit from **`> 4` units** away in standard ranged mode (**5.0-second** cooldown), she immediately fires **3** Ghost Fires back at **0.25-second** intervals.
- **Positioning & speed**: standard move speed is fixed at **6.0**, keeping safe distance from targets and positioning around the owner during attack cooldowns.

### Timed Melee & Shared Rage {#月光注能-近战转换}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/myytp_web.webm" 
  caption="Friendly Mangelune fighting in timed melee mode" 
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Give `Glass Cutter` (lasts **480 seconds** by default, adjustable in [Server Settings: Friendly Mangelune: Melee](/en/mechanics/settings#随从相关)) or `Brightshade Sword` (**2×** duration) to enter timed melee. During melee the weapon loses no durability and cannot be disarmed, but is destroyed automatically when timed melee ends or if she hibernates early (**Ascending pauses remaining melee duration**):

- **Moveset & weakness**: run speed rises to **11.0**, with super armor while targeting outside weakness. Entering melee (or re-engaging after **8 seconds** out of combat) always readies [跳劈] first, and **melee kills immediately refresh [跳劈]**; otherwise she rolls **70%** for [三连击] (**3**rd hit has a **30%** chance to apply [月光灼烧]) and **30%** for [跳劈] (damages within **3.5 units**, applies [月光灼烧] within **2.5 units**, and grants a **2.0-second `×1.5`** speed boost on landing). Triple Strike puts her into an **8.0-second** weakness state (speed drops to `0.4×`, i.e. `4.4`; spending **1 stack** of Rage skips this weakness).
- **Brightshade Sword sustain**: while wielding `Brightshade Sword`, auto-heals **+3** HP every **5 seconds** (**+4.5** HP after [尸体防腐核心] upgrade); each kill of a souled creature also restores **20%** total durability across worn regular [月亮装备] head/body armor (excluding temporary armor and `Enlightened Crown`), prioritizing the piece with the lower durability percentage before splitting any remainder evenly.
- **[近战反击]**: when hit within `< 4` units during melee weakness, has an **80%** chance to perform a sweeping counterattack (independent **3.0-second** cooldown; hits a **180°**, **3.0-unit** front arc with knockback and a **5.0-second 60%** slow).
- **Shared Mangelune rage**: during timed melee, shares the wild boss's **3-stack** rage mechanic (taking `≥ 4`-unit ranged hits while weakened or receiving Downgrade builds Rage, shortening weakness and giving a chance to spend Rage to force a Leaping Cleave or skip weakness, while raising damage taken up to `×1.3` from ordinary sources and `×1.69` from Lunar-aligned sources); see [Mangelune Rage](/en/mechanics/yue#yue-rage) for trigger odds and cooldown details.

</div>
</div>

### Planar Entity Ripple {#位面实体涟漪}

While carrying [位面实体降格], melee hits clear her own Downgrade and spread it within **8 units** around the target (**Planar Entity Ripple**). Once the owner learns [本源协调], neither Planar Entity Ripple nor [近战反击] affects the owner, teammates, or non-PvP players and followers, and the follower herself becomes **completely immune to Downgrade's vulnerability and planar entity resistance loss** (retaining visuals, rage buildup, and melee spreading).

## Gear, Care, Skills & Settings {#yue-pet-care}

<span id="人偶武装" class="dst-anchor"></span><span id="-2" class="dst-anchor"></span>

- **[#月亮装备]Equipping & retrieving gear**: wears any head/body armor, and accepts only `Brightshade Sword` or `Glass Cutter` as weapons (refuses all weapons in Guidance Beacon mode). Right-clicking the follower retrieves her worn armor (without removing fed `Celestial Jewels`); in Guidance Beacon mode, if body armor is also worn, right-clicking removes only the body armor first — once `Enlightened Crown` is the sole remaining piece, right-clicking twice within **5 seconds** removes the crown. Regular [月亮装备] armors that can be warped through the token and repaired by `Brightshade Repair Kit` or `Brightshade Sword` kills are: `Bramble Husk`, `Brightshade Armor`, `Brightshade Helm`, `Brambleshade Armor`, `W.A.R.B.I.S. Head Gear`, `W.A.R.B.I.S. Armor`, and Uncompromising Mode's `Moonglass Mail` (**excludes temporary armors and `Enlightened Crown`**).
- **Refused items**: refuses `Queen's Torch`; her body accepts up to **5** fed `Celestial Jewels` and refuses from the **6**th onward.

### Healing & Repair {#尸骸修复}

<ComparisonTable label-id="尸骸修复">

| Method | Recovery Effect | Notes |
| :--- | :--- | :--- |
| Feed `Celestial Jewels` (up to 5) | Heals **`1 × jewels`** HP every **5.0 seconds** while on the field (`+5` HP / 5s at 5 jewels; pauses while Ascended) | Not removed when right-clicking to retrieve armor; drops all stored jewels onto the ground upon Hibernate or death |
| Give `Salt Crystals` / `Brightshade Husk` | Restores **20%** max Health normally; **30%** after [尸体防腐核心] upgrade | `Brightshade Husk` can be warped via the token; `Salt Crystals` must be handed directly to the follower |
| Give `Brightshade Repair Kit` | Restores **100%** total durability: prioritizes the worn regular [月亮装备] head/body armor (excluding `Enlightened Crown`) with the lower durability percentage, then splits any remainder evenly | Can be warped via the token; cannot repair Smuggled or Godsend temporary armor |

</ComparisonTable>

### Skill Inheritance & Server Settings {#yue-pet-upgrades}

<span id="同源继承" class="dst-anchor"></span>

- **[灵魂实体专精] II**: doubles [魂魄刻印] stacks applied by standard ranged Ghost Fire (`1 → 2` stacks; still only stacks marks without detonating them, requiring the owner or another detonation source to trigger).
- **[彼世的光芒]**: Ghost Fires fired and marks applied by the follower emit light.
- **[本源协调]**: completely immune to [位面实体降格] penalties, stops attacking your other Lunar/Shadow followers, spares allies from her [近战反击], [跳劈], and **8-unit** Planar Entity Ripple, and shares the owner's [暗影协同] / [虚影协同] (note: [天基激光] and [月能激光] do not grant full immunity, scaling friendly fire to **0.2×** only for the owner and their followers/clones, with no reduction for other players).
- **[死体精通]**: allows upgrading the follower with [尸体防腐核心] (`20% → 30%` single-item heal) and equipping `Enlightened Crown` to enter [引导信标] mode.

<span id="yue-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangelune: HP | `1000` | Maximum Health |
| Friendly Mangelune: CD | `1×` | Proportionally scales cooldowns across regular wheel commands and all **5** Guidance Beacon tactics (does not affect the fixed **3-second** Channel toggle cooldown) |
| Friendly Mangelune: Melee | `480 s` | Glass Cutter timed melee duration (Brightshade Sword is **2×**) |
| Tactics: Growth Rate | `1×` | Proportionally scales Guidance Beacon's effective growth converted from crafted equipment types (affects bonus calculations only, without altering saved counts) |
| Orbital Laser: Damage | `100` | Base damage for Broadcast Coordinates, Zenith (first point strike and Zenith - Enlightened sweep), and Fixed Star - Revelation Orbital Laser (`0.5×` vs specific targets, `0.5×` again in Caves; `0.2×` own-side friendly fire; heals lunar Gestalt creatures without applying Downgrade) |
| Lunar Laser: Base DPS | `50` | Base damage per second for Halo - Enlightened Lunar Laser (`0.5×` vs specific targets, `0.5×` again in Caves; `0.2×` own-side friendly fire; continuously heals lunar Gestalt creatures instead) |

### Death & Drops {#死亡}

Drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Brilliance ×1`, and `Morsel ×1` on death along with worn regular armor and stored `Celestial Jewels` (timed melee weapons and Smuggled temporary armor dissolve directly), destroys her bound [光辉意志], and **does not refund [被囚禁的虚影]**.

---

## [#引导信标]Guidance Beacon Mode (Enlightened Crown) {#guiding-beacon}

<div class="section-lead">

Once the owner has learned [死体精通], equipping vanilla `Enlightened Crown` on [友善的芒伊月] switches her into **Guidance Beacon mode**: her capabilities grow permanently across three stages with unique equipment types crafted by the player, can be empowered by feeding ordinary or Hostile Flares, and use the **8-slot** Guidance Beacon wheel for precision strikes, zone suppression, gestalt reinforcements, and temporary gear drops.

</div>

### Passive Effects, Crown Cooldown Resets & Celestial Jewels {#常态反哺与天体珠宝皇冠联动}

- **Cooldown resets on removing or re-equipping the crown**: removing `Enlightened Crown` while she is alive to return to standard mode resets both Broadcast Coordinates (**120 seconds**) and Orbital Reinforcement (**480 seconds**) on the standard wheel to **at least full duration** (multiplied by "Friendly Mangelune: CD"; any longer remaining cooldown is not shortened), leaving the shared Ascension / Advent cooldown untouched. Re-equipping the crown to enter Guidance Beacon mode likewise starts all **5** tactics from **0 charges and full cooldown**.
- **Sanity aura & periodic owner recovery**: Sanity aura becomes **1.5×** standard. Exactly **60 seconds** after first equipping the crown, she triggers her first owner recovery (requires her on the field with the owner within `≤ 14` units; pauses while Ascended, and if beyond **14 units** or off-field when ready, holds the roll and grants it once conditions are met again). Each trigger has an equal **50%** chance either to restore **1** to `effective growth ÷ 4` (rounded down, minimum **1**) Health, or to restore **1** to `effective growth ÷ 2` (rounded down, minimum **1**) Soul (if the owner has no Soul mechanic, a Soul roll yields no benefit); after resolving, the next interval scales linearly with the owner's distance at that moment, from **60 seconds** up close to **180 seconds** at the **14-unit** edge.
- **Socketed Celestial Jewel bonuses** (items **1–4** require all **5** `Celestial Jewels` in the crown; item **5** applies from the **1**st socketed jewel):
  1. **Constant Enlightenment zone**: while on the field, treats the surrounding **14 units** as an Enlightenment zone that places players inside into Enlightenment (even without **5** jewels, flare empowerment also creates an Enlightenment zone — **14 units** at Tier **1** (Enlightened), expanding to **28 units** at Tier **2** (Revelation), using the larger radius when both apply);
  2. **Vanilla wild Gestalt protection**: protects the owner within **14 units** — vanilla ordinary wild Gestalts on the surface and in the Caves will not proactively attack the owner, and vanilla Greater Gestalt guards will not proactively attack or approach to observe the owner; when **15-unit** pack aggro triggers, vanilla wild Gestalts and Greater Gestalt guards within **15 units** will not join aggro either (hostile [常规型敌意虚影-耀斑] are unaffected and still aggro normally);
  3. **Lunar Burn immunity**: any player or follower wearing an `Enlightened Crown` socketed with **5** `Celestial Jewels` immediately dispels and stays immune to [月光灼烧] (does not grant immunity to [位面实体降格] or Lunar Energy Tiles [月夷焦土]);
  4. **Guaranteed Cave support meteors**: in the Caves, extra **support meteors** dropped by higher tiers of Heavenly Host and Fixed Star have a **50%** default chance each to be blocked by the ceiling; wearing a **5**-`Celestial Jewel` `Enlightened Crown` raises them to **100%** penetration (flare detonation itself is unaffected by the **50%** Cave block);
  5. **Extended Downgrade duration (from 1 jewel)**: when the follower wears a jewel-socketed `Enlightened Crown`, each **1** true-damage tick from [虚影侵蚀区] she creates herself (via Halo or ranged hit counterfire) extends existing [位面实体降格] on targets by **`+0.4 × jewels` seconds** based on her jewel count at cast time (capped at **18 seconds**; see [Enlightened Crown & Celestial Jewel Interactions](/en/mechanics/equipment#启迪之冠与天体珠宝联动) for player-worn crown rules).

### 14-Unit Command Range, Channel Interrupts & Shadow Taunt {#beacon-command-chain}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/beacon-command-chain.webm"
  caption="Guidance Beacon 14-unit command range ring, stationary Channeling, and tactic casts"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

<div class="archive-rules">

- **14-unit command range** Starting stationary Channeling and casting all **5** tactics both require the **owner within `≤ 14` units of the follower** (tactic target spots must be on passable ground within `≤ 25` units of the follower and away from sinkholes). Stationary Channeling displays a **14-unit** ring at her feet; stepping `> 14` units away interrupts Channeling immediately.
- **Damage vulnerability & Channel interrupts** Stationary Channeling doubles recharge speed, but **attack damage taken by the follower becomes `1.25`×**, multiplied by another `1.25`× from **Shadow-aligned** attacks (**`1.5625`×** total). Meeting any of the following conditions during Channeling immediately interrupts Channeling and removes any active Fixed Star suppression zone (see [Flare Empowerment](#北冕弧-8-格战术轮盘与双阶信号弹强化) below for flare refund and retention rules):
  1. A single hit dealing **`> 0` actual HP loss** whose pre-armor, pre-planar-defense **raw physical + planar damage sum is `> 40`**;
  2. Losing **`> 100`** cumulative Health within any **5-second** window (including direct HP loss effects);
  3. Being forced by external effects into control states such as **freeze, sleep, or stun** (the follower is normally immune to regular freeze and sleep).
  Whether ended manually, broken by stepping outside **14 units**, or interrupted by the hits/control above, Channel enters a **fixed 3-second cooldown** (preserved across reloads and unaffected by "Friendly Mangelune: CD" or any cooldown reduction; loading an older save with more than **3 seconds** of legacy cooldown finishes the remaining time first).
- **Shadow taunt & aggro routing** While stationary Channeling, the follower automatically taunts **Shadow-aligned** enemies within **14 units** every **4 seconds** (expanding to **28 units** during flare empowerment, plus an immediate extra taunt upon flare detonation) if they are not already targeting the owner or follower. In addition, when unaggroed enemies are hit by Guidance Beacon tactics: non-Channeling casts draw aggro toward the owner, whereas Channeling casts draw aggro toward whichever of the owner or follower is closer to that enemy (defaulting to the follower on a tie or when ownerless).

</div>

</div>
</div>

### Crafted Equipment Types & Growth (Calculator) {#装备制作三阶永久成长试算}

Tracks the number of unique wearable equipment types personally crafted by the player (hand, head, body, back, and neck slots, excluding temporary airdrop gear; **never cleared by skill resets, follower hibernation, or character swaps**), multiplied by Server Setting "Tactics: Growth Rate" to obtain **effective growth**, granting **0.5%** per point across three sequential stages:

1. **Effective growth `≤ 80`**: shortens tactic recharge cooldowns by **0.5%** per point, capping at **−40%** at **80**;
2. **Effective growth `> 80–160`**: reduces tactic Soul costs by **0.5%** per point past **80**, capping at **−40%** at **160**;
3. **Effective growth `> 160`**: boosts damage and reinforcement stats (uncapped) by **+0.5%** per point past **160** (proportionally scaling Zenith strikes and sweeps, Fixed Star volleys and Fixed Star - Revelation's tracking laser, and [增援型敌意虚影-耀斑] Health and all-range damage).

Adjust the slider and Stationary Channeling / server multiplier controls below to update live effective cooldowns, Soul costs, and damage values across both the **Guidance Beacon wheel** and the **three-tier comparison table of the five tactics**:

<BeaconGrowthCalc
  v-model="beaconCount"
  v-model:channeling="beaconChanneling"
  @stats-change="onBeaconStatsChange"
/>

### Guidance Beacon Wheel & Flare Empowerment {#北冕弧-8-格战术轮盘与双阶信号弹强化}

While stationary Channeling, feed a flare to Friendly Mangelune (or warp it through [光辉意志]) to activate higher tactical tiers:

- **Refund during fuse**: flares have a ~**0.9-second** fuse after feeding; if Channeling ends or is interrupted before detonation — whether ended manually, broken by leaving the **14-unit** range, or interrupted by hits/control — the unexploded flare is automatically refunded to the feeder (if saving and reloading mid-fuse, a burning pending flare is not restored).
- **Retention & clearing after interrupts**: once a flare detonates, ending Channeling manually, stepping out of range, getting interrupted, or reloading **does not clear empowerment** — its remaining duration continues counting down in the background (providing no bonus outside Channeling, and resuming immediately upon re-channeling); it clears early only when removing `Enlightened Crown`, Ascending, using wheel Hibernate, entering off-screen entity sleep, or dying.

| Tier | Fed Item | Duration & Range | Cave Support Meteor Penetration | Special Effect |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 · Enlightened** | `Flare` | **60 s** · **14-unit** Enlightenment zone (Shadow taunt expands to **28 units**) | **50%** default per extra support meteor (**100% with 5-jewel crown**; flare detonation itself **100%** reliable) | Unlocks the " - Enlightened" upgraded version of all **5** tactics; triggers an immediate **28-unit** Shadow taunt on detonation |
| **Tier 2 · Revelation** | `Hostile Flare` | **180 s** (with **180 s** feeding cooldown) · **28-unit** Enlightenment zone (**28-unit** Shadow taunt) | Same as above (**50%** default, **100%** with **5** jewels; flare detonation **100%** reliable) | **Detonation immediately refills Zenith (3/3) and Halo (3/3) charges** and triggers an immediate **28-unit** Shadow taunt; unlocks " - Revelation" forms for Heavenly Host, Godsend, and Fixed Star (Zenith and Halo keep their " - Enlightened" buttons); refuses ordinary `Flares` while active |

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
  :live-hint="`Live preview: ${beaconCount} equipment types${(beaconStats.growthMult ?? 1) !== 1 ? ` (eff. ${Number((beaconStats.effectiveCount ?? beaconCount).toFixed(2))})` : ''} · ${beaconChanneling ? 'Channeling ×2' : 'Standard ×1'}${(beaconStats.cdMult ?? 1) !== 1 ? ` · CD ×${beaconStats.cdMult}` : ''}`"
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
  caption="Fixed Star - Revelation: 14-unit Greater Gestalt suppression zone, support meteors, and 8-beam converging spiral Orbital Laser"
  width="100%" :intrinsic-width="640" :intrinsic-height="360" />

</div>

### [#天启专属护甲]Two Exclusive Temporary Armors from Godsend - Revelation {#天启专属护甲}

<span id="def-W.A.R.B.I.S.盔甲-加速" class="dst-anchor"></span><span id="def-亮茄盔甲-侵袭" class="dst-anchor"></span><span id="def-侵袭型虚影" class="dst-anchor"></span>

Casting Godsend under Tier **2** (Revelation) drops a supply pod that opens with equal odds (**50%** each when both are available) into one of the following two **480-second**, **indestructible** exclusive temporary armors (likewise unbundlable and unusable as crafting ingredients):

<ComparisonTable label-id="天启专属护甲">

| Exclusive Armor | Defense & Lifetime | Core Mechanics & Triggers |
| :--- | :--- | :--- |
| **[W.A.R.B.I.S.盔甲-加速]** | **80%** physical reduction · **5** planar def · electric immune · indestructible · **480 s** | • **Combat stacks**: launching an attack puts you in combat for **12 seconds** (ranged attacks count on launch even if they miss). Grants **1 stack** on the first attack and **+1 stack** every **12 seconds** of sustained combat up to **3 stacks**; stopping attacks for **12 seconds** immediately drops **1 stack**, then **−1 stack** every **6 seconds**.<br>• **Directional speed & attack burst**: moving toward the **most recently attacked target while it stays alive** (`≤ 90°`) grants **+12%** speed per stack, and moving away (`> 90°`) grants **+6%** per stack (if that target dies or disappears, this stack speed stops applying); each attack also grants **+50%** omnidirectional burst speed for **1.0 second** (unaffected by target death, reaching up to **+86%** at max stacks while facing the target).<br>• **No collision at max stacks**: at **3 stacks**, ignores collision with regular obstacles and creature bodies (passes through trees, structures, characters, and bosses, though still cannot walk onto ocean water). |
| **[亮茄盔甲-侵袭]** (summons [侵袭型虚影]) | **85%** physical reduction · **15** planar def (`10 + 5`) · **0.85×** Lunar-aligned damage taken · keeps vanilla Brightshade thorns · indestructible · **480 s** | • **Counter trigger**: when hit by an enemy (excluding ordinary lunar Gestalts; melee hits from **Brightshades** and hostile [常规型敌意虚影-耀斑] can trigger it when conditions are met), if pre-armor **raw physical damage `> 20`** and **actual HP loss `> 0`** (**6.0-second** internal cooldown), summons an [侵袭型虚影] that arcs in and dashes at high speed through the attacker across three cases:<br>1. **Nightmare / terror shadow creatures**: deals **30** planar damage and applies [月光灼烧] and [位面实体降格] (no spikes, no knockback);<br>2. **Lunar-mutatable or lunar-mutated non-boss creatures / lunar followers** (non-epic, without health-lock or invincibility, and current HP `≤ 1000`): **attempts instant execution** (lethal execution leaves no secondary-mutatable corpse and causes no knockback; if the target survives via damage transfer or per-hit damage caps, it resolves under case **3** instead);<br>3. **All other targets** (bosses, current HP `> 1000`, non-mutatable creatures, or targets surviving execution): deals **50** physical + **15** planar damage and knocks back other enemies within **4 units** of the target (only this branch causes area knockback). |

</ComparisonTable>
