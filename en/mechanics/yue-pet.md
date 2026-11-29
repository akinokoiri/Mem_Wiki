---
pageClass: ink-archive archive-enemies
title: Friendly Mangelune & Guidance Beacon
description: "Friendly Mangelune's standard stats, 5-command Radiant Will wheel, timed melee, and Smuggled Supply Drop Pods, plus the Guidance Beacon mode and 8-slot wheel unlocked by Enlightened Crown."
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
    meta: '60s×mult CD after Advent',
    tag: 'Store & Summon',
    summary: 'Store Friendly Mangelune inside Radiant Will, or deploy her within 14 units (2.4s arrival).',
    metrics: [
      { label: 'Ascension Range', value: '30 units (adds no CD itself, but blocked for 60s×mult after Advent)' },
      { label: 'Advent Range', value: '14 units' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'Storing her in the token still occupies 1 shared follower slot, and never resets Standby/Alert stance.',
      'Ascending pauses timed melee plus expiry timers on Godsend temporary gear (worn or in inventory) and Smuggled temporary armor already worn at Ascension (240s; opening a previously landed pod afterward starts a running timer).',
    ],
  },
  {
    id: 'fight',
    angle: 198,
    name: 'Combat (Standby) / Combat (Alert)',
    meta: '14-unit target',
    tag: 'Stance & Focus',
    summary: 'Click an enemy whose body edge is within 3 units of the reticle center to focus fire (preserves lock up to 5s if a living in-range target becomes temporarily untargetable); aim ≤2 units at owner to prioritize a 4s cease-fire, or ≤2 units at follower when no eligible enemy is within 3 units or the follower\'s body edge is strictly closer; click empty ground to toggle Combat (Standby) and Combat (Alert).',
    metrics: [
      { label: 'Order Radius', value: '14 units' },
      { label: 'Target Reticle', value: '3 units' },
      { label: 'Stationed / Follow', value: 'Stationed 14u lose-lock (18u pull-back buffer); Follow 18u' },
    ],
    details: [
      'Combat (Standby): assists the owner\'s target and retaliates against enemies attacking the owner or allied followers while following an owner, and defends herself when stationed (dropping Radiant Will stations her); proactively clears Shadow Creatures only.',
      'Combat (Alert): assists the owner\'s target and retaliates against enemies attacking the owner or allied followers while following an owner, and defends herself with a 14-unit guard range when stationed (dropping Radiant Will stations her); proactively clears hostile mobs and Shadow Creatures without provoking neutrals.',
    ],
  },
  {
    id: 'beam',
    angle: -18,
    name: 'Broadcast Coordinates',
    meta: '20 Soul · 120s',
    tag: 'Fixed Orbital Laser',
    summary: 'Calls a fixed spiral Orbital Laser within 14 units; leaves no Lunar Energy Tiles (note: can destroy attackable structures such as walls, though workable-only environmental resources are never targeted).',
    metrics: [
      { label: 'Soul Cost', value: '20 Soul' },
      { label: 'Base Cooldown', value: '120s × mult' },
      { label: 'Base Damage', value: 'Default 100 Lunar (configurable; 0.5× vs specific targets, 0.5× again in Caves)' },
    ],
    details: [
      'Ignores armor and applies Planar Entity Downgrade (heals lunar Gestalt creatures for 100 HP instead without Downgrade; 0.2× friendly fire to own-side units); fixed spiral converges and lifts off with no 8-beam finale, and can destroy attackable structures such as walls (ignores ordinary workable resources).',
      'Never leaves Lunar Energy Tiles even with "Mangelune: Scorched Earth" enabled; 5% chance after 0.5s to add up to 10 hostile meteors (50% cave intercept per meteor, skips impassable tiles; the fixed laser still fires normally, unlike Orbital Reinforcement where meteors replace the pod).',
      'Removing Enlightened Crown from Guidance Beacon to return to standard mode resets cooldown to at least 120s × mult.',
    ],
  },
  {
    id: 'supply',
    angle: 54,
    name: 'Orbital Reinforcement',
    meta: '50 Soul · 480s',
    tag: 'Smuggled Supply Drop Pod',
    summary: 'Drops a Smuggled Supply Drop Pod within 14 units (any player can open); teleports and equips the designated follower with 240s indestructible temporary armor only if still alive (ignores lunar rifts).',
    metrics: [
      { label: 'Soul Cost', value: '50 Soul' },
      { label: 'Base Cooldown', value: '480s × mult' },
      { label: 'Armor Lifetime', value: '240s (pod lasts 120s)' },
    ],
    details: [
      'Separate from the boss Enlightened Supply Drop Pod, so wild Mangelune bosses never steal it; ignores lunar rifts and draws independently from Brambleshade Armor and W.A.R.B.I.S. Armor - Overcharge (plus Moonglass Mail - Shatter with Uncompromising Mode). If the designated follower is dead or invalid, opening consumes the pod with no armor granted.',
      'Temporary armor is indestructible, cannot be repaired by Brightshade Repair Kits, shatters immediately if unequipped or replaced, and expires cleanly after 240s (Ascending after wearing Smuggled armor pauses its timer; unopened pods on the ground do not pause); replaced regular armor goes to the opener. Calling the pod has a 5% chance to drop up to 10 hostile meteors instead of a pod (50% cave intercept per meteor, skips impassable tiles).',
      'Removing Enlightened Crown from Guidance Beacon to return to standard mode resets cooldown to at least 480s × mult.',
    ],
  },
  {
    id: 'hibernate',
    angle: 126,
    name: 'Hibernate',
    meta: 'Refunds Gestalt',
    tag: 'Refunds Imprisoned Gestalt',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding standard gear, Imprisoned Gestalt ×1, and all fed Celestial Jewels (hibernating during timed melee destroys her equipped Glass Cutter or Brightshade Sword before dropping the rest).',
    metrics: [
      { label: 'Preserved', value: 'Embalming/salt & 3 remaining CDs' },
      { label: 'Ghost Hibernate', value: 'Haunting token forces Hibernate' },
    ],
    details: [
      'Dying in combat does not refund Imprisoned Gestalt; use Ascension or Hibernate in danger.',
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
    meta: '1× while Ascended',
    tag: 'Center Slot',
    summary: 'Store or redeploy Friendly Mangelune; all 5 tactical charges continue recovering at 1× base speed while Ascended.',
    metrics: [
      { label: 'While Ascended', value: '1× continuous recharge' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'Ascension itself adds no cooldown, but cannot be used again within 60s × CD mult after Advent (this shared cooldown is unaffected by de-crowning); Ascending pauses expiry timers on Godsend temporary gear (worn or in inventory) and Smuggled temporary armor already worn at Ascension (opening a previously landed pod afterward starts a running timer).',
    ],
  },
  {
    id: 'gamma',
    angle: -90,
    name: 'Fixed Star',
    meta: `${effCost(80)} Soul · ${effCd(960)}s`,
    highlight: 'brass',
    tag: 'Channeling Required',
    summary: 'Deploys a 15s, 14-unit Greater Gestalt suppression zone; Celestial Jewels in her crown convert 0%–100% into planar damage.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(960)}s (max 1)` },
      { label: 'Effective Cost', value: `${effCost(80)} Soul` },
      { label: 'Shot Damage', value: `${effDmg(60)} / 0.4s` },
    ],
    details: [
      'Casting Fixed Star and maintaining Channeling both require the owner within ≤ 14 units of the follower; the target spot chosen when casting must be within ≤ 25 units of the follower on passable ground away from sinkholes. Ending or interrupting Channeling removes any active suppression zone immediately.',
      'Fixed Star - Enlightened drops 10 extra support meteors; Fixed Star - Revelation also summons a tracking spiral Orbital Laser with an 8-beam finale (locks once on cast using target body edge ≤ 3 units from reticle center, 7-unit center scan; tracks during the first three strike rounds, then up to 6s more).',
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
    summary: 'Strikes a 2.5-unit area after 0.8s and applies Planar Entity Downgrade; empowered paired cast within 3s triggers a 7-row sweep of Orbital Lasers.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(70)}s (max 3)` },
      { label: 'Effective Cost', value: `${effCost(20)} Soul` },
      { label: 'Point Burst', value: `${effDmg(100)} Lunar` },
    ],
    details: [
      'Starts at 0 charges when first equipping (or re-equipping) Enlightened Crown; a Hostile Flare burst immediately refills 3/3 charges.',
      'The paired sweep travels a fixed 24 units from point 1 toward point 2 and never leaves Lunar Energy Tiles; casting requires the owner within ≤ 14 units of the follower and passable ground away from sinkholes.',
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
    summary: 'Drops a temporary gear pod (open manually within 120s); Godsend - Revelation picks equally among available exclusive armors (50% each when both exist, 480s).',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Effective Cost', value: `${effCost(40)} Soul` },
      { label: 'Gear Lifetime', value: 'Std/Enl 240s · Rev 480s' },
    ],
    details: [
      'Standard (" - Notional") draws by weight from a 72-item vanilla pool across Low/Mid/High tiers (T1/T2/T3); Godsend - Enlightened (" - Enlightened") excludes Low tier (T1) and makes armor indestructible / weapons infinite.',
      'Temporary gear cannot be wrapped or used as crafting ingredients; timers pause only while stored on an Ascended Friendly Mangelune.',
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
    summary: '~1.2s warning opens a 3.5-unit, 3s Gestalt Erosion Zone; empowered paired cast within 3s adds a 6s Lunar Laser.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(105)}s (max 3)` },
      { label: 'Effective Cost', value: `${effCost(25)} Soul` },
      { label: 'Lunar Laser', value: 'Default 50/s (configurable; 0.5× vs specific targets, 0.5× again in Caves, 0.2× own-side)' },
    ],
    details: [
      'Points ≤6 units apart hold a stationary beam at their midpoint; >6 units moves smoothly from point 1 to point 2. When wearing a jewel-socketed Enlightened Crown, each 1 true-damage tick from the erosion zone also extends existing Downgrade by +0.4×jewels s (capped at 18s).',
      'A Hostile Flare burst also refills Halo to 3/3 charges immediately.',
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
    summary: 'Summons an allied 240s Reinforcement Inimical Gestalt - Flare; higher tiers add Enlightened Traps that make enemies drowsy and extra Flares.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Effective Cost', value: `${effCost(40)} Soul` },
      { label: 'Ally Scaling', value: `HP/Dmg ×${beaconStats.value.damageMult.toFixed(2)}` },
    ],
    details: [
      'Meteor impact deals 30 damage within 3 units (spares allies and Lunar-aligned mobs); Flares have a 0.4–1.0s prep window after landing (broken immediately if hit) and drop no loot.',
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
    summary: 'Requires the owner within ≤ 14 units to start and maintain (shows a 14-unit ring; leaving auto-breaks with a 3s CD): doubles charge speed for all 5 tactics and unlocks Fixed Star plus flare feeding.',
    metrics: [
      { label: 'Toggle / Break CD', value: 'Uniform 3s fixed CD' },
      { label: 'Recharge Rate', value: '×2 (Mobile/Ascended ×1)' },
      { label: 'Vulnerability / Taunt', value: 'Combat-resist damage ×1.25 (Shadow ×1.5625) · taunts shadow every 4s' },
    ],
    details: [
      'While Channeling, combat-resistance damage taken is ×1.25 (×1.5625 from Shadow-aligned); taking >0 actual HP loss from >40 pre-armor physical+planar damage in one hit, losing >100 HP within 5s (including direct HP loss), or suffering combat control states (freeze/sleep/stun) immediately breaks Channeling with the same uniform 3s fixed cooldown (persists across saves and ignores all CD scaling; loading an older save with a longer remaining cooldown finishes that remaining timer first).',
      'Every 4s taunts Shadow-aligned foes within 14 units (28 units while flare-empowered, plus an immediate taunt on flare burst) that are not targeting the owner or follower; ending manually, leaving the ring, getting broken by hits/control, or reloading removes any active Fixed Star zone immediately, and live manual endings or interrupts within the 0.9s fuse refund the pending flare (reloading a save made mid-fuse does not restore a pending flare); already-active flare empowerment is retained and keeps counting down (inactive outside Channeling, resuming immediately on re-channel; cleared only on de-crowning, Ascension, wheel Hibernate, out-of-range entity sleep, or death).',
    ],
  },
  {
    id: 'hibernate',
    angle: 135,
    name: 'Hibernate',
    meta: 'Refunds Gestalt & Crown',
    tag: 'Refunds Imprisoned Gestalt',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding Imprisoned Gestalt ×1, Enlightened Crown, and all Celestial Jewels.',
    metrics: [
      { label: 'Preserved', value: 'Embalming/salt & regular CDs' },
    ],
    details: [
      'Crafted equipment type count persists on the player save across hibernation, skill resets, and character swaps.',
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
    tier1: `0.8s lock-on dealing ${effDmg(100)} lunar burst in a 2.5-unit radius (scales with "Orbital Laser: Damage", 0.5× vs specific targets, 0.5× again in Caves; 0.2× friendly fire to own-side units) and applying Planar Entity Downgrade; heals lunar Gestalt creatures (including vanilla gestalts and allied Flares) for 100 HP instead without Downgrade.`,
    tier2: `Zenith - Enlightened: keeps the point strike; selecting a 2nd point within 3.0s (spending a 2nd charge and Soul) adds a 7-row sweep of Orbital Lasers from point 1 toward point 2 (2.8s warning, 3.0s fixed 24-unit sweep, ${effDmg(100)} base per beam scaling with "Orbital Laser: Damage", 0.5× vs players & specific targets, 0.5× again in Caves, heals lunar Gestalt creatures without Downgrade, no Lunar Energy Tiles).`,
    tier3: 'Revelation tier continues using the "Zenith - Enlightened" button and paired sweep (no "- Revelation" button label); Hostile Flare detonation immediately refills charges to 3/3.',
    notes: 'Casting requires the owner within ≤ 14 units of the follower, target spot within ≤ 25 units on passable ground away from sinkholes; Orbital Laser friendly fire scales to 0.2× only for own-side units (owner and their followers/duplicates; not immune).',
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
    tier1: '~1.2s warning opens a 3.5-unit, 3.0s Gestalt Erosion Zone (applies Lunar Burn + 1 true-damage interrupt every 1.5s; when wearing a jewel-socketed Enlightened Crown, also extends existing Downgrade by +0.4×jewels s, capped at 18s).',
    tier2: 'Halo - Enlightened: selecting a 2nd point within 3.0s adds a 6.0s, 3.0-unit-radius Lunar Laser (base DPS follows "Lunar Laser: Base DPS", default 50/s, 0.5× vs players & specific targets, 0.5× again in Caves; continuously heals lunar Gestalt creatures, applies Lunar Burn to other living combat units hit, and reduces both laser and burn damage to 0.2× for own-side units): holds midpoint if ≤6 units apart, or sweeps evenly from point 1 to point 2 if >6 units.',
    tier3: 'Revelation tier continues using the "Halo - Enlightened" button and paired beam (no "- Revelation" button label); Hostile Flare detonation immediately refills charges to 3/3.',
    notes: 'When hit from >4 units in Guidance Beacon mode (5.0s CD), automatically predicts 0.8s of target movement (up to 5.0 units) to place 1 ally-safe Gestalt Erosion Zone (note: while stationary Channeling, if that hit exceeds the heavy-hit or 5s cumulative HP-loss threshold, it still forcibly breaks Channeling and starts the 3s cooldown).',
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
    tier1: `Summons 1 allied Reinforcement Inimical Gestalt - Flare (base 600 HP and all-range damage scaled by ×${beaconStats.value.damageMult.toFixed(2)}, with a 0.4–1.0s prep window broken immediately if hit); meteor impact deals 30 damage within 3 units (spares allies and Lunar-aligned mobs).`,
    tier2: 'Heavenly Host - Enlightened: adds 5 support meteors at 3–6 units that become Enlightened Traps (pulses every 6s to slow/drowse enemies without affecting allies); in the Caves each support meteor has a 50% chance to be blocked by the cave ceiling by default, or 100% penetration with a 5-jewel Enlightened Crown.',
    tier3: 'Heavenly Host - Revelation: adds 10 more support meteors on top of Heavenly Host - Enlightened (subject to the same 50% cave block / 100% 5-jewel penetration rule): spawns 1–2 extra Flare allies, while the remaining 8–9 become Enlightened Traps.',
    notes: 'Allied Flares follow the owner (staying 1–8 units away), skip allies with triple ranged shots, and drop no loot.',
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
    tier1: 'Standard (temporary items receive the " - Notional" suffix): draws 1 temporary item (240s) from a 72-item vanilla pool weighted across Low tier (T1: basic tools and simple protection), Mid tier (T2: standard combat, gathering, and seasonal gear), and High tier (T3: high-efficiency combat and rare utility gear). As effective growth scales from 0 to 160, Low tier (T1) shifts 70%→10%, Mid tier (T2) 25%→35%, and High tier (T3) 5%→55% (check live odds above).',
    tier2: 'Godsend - Enlightened (items receive the " - Enlightened" suffix, 240s, excludes Low tier T1): armor is indestructible with +5 planar def & 0.9× Lunar-aligned damage taken; weapons have infinite uses/fuel/freshness, +5 planar dmg & 1.1× vs shadow. As effective growth scales from 0 to 160, Mid tier (T2) shifts 60%→20% and High tier (T3) 40%→80%.',
    tier3: 'Godsend - Revelation (480s): ignores growth weights and picks equally among available exclusive armors — W.A.R.B.I.S. Armor - Acceleration or Brightshade Armor - Invasion (50% each when both exist).',
    notes: 'Temporary gear cannot be wrapped or used as recipe ingredients; expiry pauses only while stored on an Ascended Friendly Mangelune.',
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
    tier1: `Deploys up to a 15.0s, 14-unit suppression zone firing Greater Gestalts every 0.4s for ${effDmg(60)} damage (each Celestial Jewel in her crown converts 20% to planar damage, reaching 100% at 5 jewels).`,
    tier2: 'Fixed Star - Enlightened: adds 10 support meteors alongside the zone (spawning 1–4 Reinforcement Inimical Gestalt - Flares, remainder Enlightened Traps; in the Caves each meteor has a 50% chance to be blocked by the cave ceiling by default, or 100% penetration with a 5-jewel Enlightened Crown).',
    tier3: 'Fixed Star - Revelation: adds a tracking spiral Orbital Laser on top of Fixed Star - Enlightened — locks once on cast onto the nearest enemy whose body edge is ≤ 3 units from reticle center (7-unit center scan for large bodies), tracks during the first three strike rounds and up to 6s after, and finishes with 8 beams converging simultaneously and resolving independently (0.2× friendly fire to own-side units; heals lunar Gestalt creatures without Downgrade).',
    notes: 'Requires the owner within ≤ 14 units and active Channeling (passable ground away from sinkholes); ending or breaking Channeling removes the active Fixed Star zone immediately.',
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

Give an off-cooldown [被囚禁的虚影] to a grounded [芒芒的尸体] (with a free shared [芒芒的坟墓] slot in the world) to revive [友善的芒伊月] and obtain her bound token [光辉意志]. See [Followers Overview](/en/mechanics/followers#follower-lifecycle) for shared population cap, hibernation refunds, and shared guard rules.

## Base Stats & Mode Switching {#yue-pet-attributes}

Values shown as **A → B** represent **Standard Ranged → Timed Melee**.

<CreatureDossier 
  title="Friendly Mangelune"
  image="/mem_yue_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable)', icon: '/icons/icon_health.webp' },
    { label: 'Physical / Planar Dmg', value: 'Standard 3-shot Ghost Fire, 0.5× base each (default 5) → Melee by held weapon' },
    { label: 'Defense', value: 'By equipped armor (wears any armor)' },
    { label: 'Move Speed', value: 'Constant 6.0 standard → 11.0 melee chase (weakened 0.4× = 4.4)' },
    { label: 'Attack Range', value: '12 → 2.5–3 (Triple Strike) / 10–12 (Leaping Cleave)' },
    { label: 'Timed Melee / Weakness', value: 'Glass Cutter lasts 480s (Brightshade Sword 2×); normally 8.0s weakness after Triple Strike (skippable with Rage)' },
    { label: 'Sanity Aura', value: 'Mangem owner +25/min · Other owner +6.25/min · Non-owner 0 (Guidance Beacon ×1.5)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar', icon: '/icons/icon_moonaligned.webp' },
  ]"
  :details="[
    { label: 'Melee Switch', value: 'Give Glass Cutter / Brightshade Sword for timed melee; shares Mangelune rage (3 stacks)' },
    { label: 'Beacon Switch', value: 'With Corpse Mastery, equip Enlightened Crown: dissolves/blocks weapons, switches to 8-slot Guidance Beacon wheel; de-crowning triggers dual cold-start' },
    { label: 'Core Traits', value: 'Immune to freeze/sleep/burn/electric stun; Origin Coordination grants full immunity to Downgrade penalties' },
  ]"
/>

### Standard Follower vs. Guidance Beacon Mode {#常态随从-vs-引导信标态切换边界}

<ComparisonTable label-id="yue-pet-attributes">

| Item | Standard Follower (Default / Armed Melee) | [引导信标] (Wearing `Enlightened Crown`) |
| :--- | :--- | :--- |
| **Unlock & Return** | Ready upon revival | Owner must have [死体精通] active (losing the skill or handing her to someone without it automatically unequips and returns the crown); normally removing the crown to return resets Broadcast Coordinates / Orbital Reinforcement cooldowns to **at least** full duration, and re-equipping starts all five tactics at 0 charges |
| **Weapons & Melee** | Give `Glass Cutter` or `Brightshade Sword` for timed melee | **Immediately dissolves held weapon and blocks weapon gifts** (unlike the old version, no longer allows armed leaping cleaves), avoiding melee and keeping distance |
| **Wheel Layout** | [光辉意志] standard **5-command** wheel | Auto-switches to **8-slot Guidance Beacon wheel** (5 rechargeable tactics + Channel + Ascension + Hibernate) |
| **Ranged Hit Counter** | Hit from `> 4` units (5s CD): fires 3 Ghost Fires (0.25s interval) | Hit from `> 4` units (5s CD): predicts 0.8s of the attacker's movement (up to 5 units) to spawn 1 Gestalt Erosion Zone (note: while stationary Channeling, if the hit exceeds the heavy-hit or cumulative HP-loss break threshold, Channeling is still forcibly broken with a 3-second cooldown) |

</ComparisonTable>

## [#光辉意志]Radiant Will: Standard Wheel {#光辉意志}

[光辉意志] binds [友善的芒伊月] — **right-click to open the radial wheel**, and **left-click inspect the follower or token directly** for live HP, Celestial Jewels, and Standby/Alert/Stationed status (unlike the old version, there is no longer a separate Status Info slot on the wheel). Give [月亮装备], `Brightshade Repair Kit`, `Brightshade Husk`, or `Celestial Jewels` directly to the token to "Warp" them to the follower (replaced non-temporary Lunar Equipment or Enlightened Crown returns to your inventory; `Salt Crystals` cannot be warped through the token and must be given directly to the follower).

<span id="轮盘菜单" class="dst-anchor"></span><span id="def-收回" class="dst-anchor"></span><span id="def-蒙召" class="dst-anchor"></span><span id="def-战斗" class="dst-anchor"></span><span id="yue-pet-orbital" class="dst-anchor"></span><span id="yue-pet-supply" class="dst-anchor"></span>

<CommandWheel
  v-model="selectedNormalCmd"
  :slots="normalWheelSlots"
  icon-set="yue-normal"
  title="Radiant Will · Standard Wheel"
  subtitle="Select a slot for cooldowns, costs, and usage conditions (cooldowns scale with Friendly Mangelune: CD)"
/>

### [#走私空投仓]Smuggled Supply Drop Pod {#走私空投仓}

Called by standard Orbital Reinforcement (**50 Soul**, cooldown **`480 s × Friendly Mangelune: CD`**) and separate from the boss's [启迪陷阱空投仓] (unlike the old version, it does not share a pod with the boss, so **wild [芒伊月] bosses never steal player follower drops**).

- **Independent armor pool (ignores lunar rifts)**: pods last **120 seconds** (**not restricted to the owner** — any player can interact to open them), teleporting the designated follower and equipping **240-second** temporary armor only if that **follower is still alive** (if dead or invalid, opening announces a missing recipient and consumes the pod with no armor granted). Unlike the boss requiring open lunar rifts for its upgraded pool, Smuggled Supply Drop Pods **always draw independently** from `Brambleshade Armor` or [W.A.R.B.I.S.盔甲-过载] (also adding [月光龙鳞甲-碎晶] when Uncompromising Mode is installed); see [Mangelune: Enlightened Upgrades](/en/mechanics/yue#启迪强化) for full Overcharge and Shatter mechanics.
- **Temporary armor rules**: Smuggled temporary armor is **indestructible** and **cannot be repaired with `Brightshade Repair Kit`**; unequipping or replacing it with a new drop immediately dissolves it in light, and it expires cleanly after 240 seconds (**executing Ascension while already wearing Smuggled temporary armor pauses the 240-second timer**; landed unopened pods are not paused by Ascension). Any regular armor she was previously wearing is returned to the **player who opened the pod**.
- **Mishap risk on call**: **calling the pod** carries a **5%** chance of a mishap that drops no Smuggled Supply Drop Pod and instead summons **up to 10** hostile meteors around the target spot within 14 units after 1 second (in the Caves each meteor has a 50% chance to be blocked by the ceiling; impassable tiles are skipped; watch out — normal 240-second armor expiry simply dissolves cleanly with no bombardment).

## Standard Combat: Ranged Ghost Fire & Timed Melee {#yue-pet-combat}

### Ranged Ghost Fire & Counterfire {#远程攻击模式-默认}

<span id="明哲保身·强化" class="dst-anchor"></span>

- **Standard attack (3-shot Ghost Fire)**: each ranged attack (**6.0-second** cycle) fires **3** non-bouncing (`0` bounces) homing Ghost Fires at **0.25-second** intervals, each dealing **0.5 × base Ghost Fire damage** (default 5) and applying **1 stack** of rose-red [魂魄刻印] (unlike the old version, Ghost Fire only stacks marks without detonating them); with owner's [灵魂实体专精] II, **stacks double (`1 → 2` stacks)**.
- **Ranged hit counterfire**: when hit from **`> 4` units** in standard non-melee mode (**5.0-second** CD), immediately returns **3** Ghost Fires (**0.25-second** interval).
- **During attack cooldown**: constant **6.0** move speed in standard mode, positioning around the owner and target during cooldowns.

### Timed Melee & Shared Rage {#月光注能-近战转换}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/myytp_web.webm" 
  caption="Friendly Mangelune fighting in timed melee mode" 
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

Give `Glass Cutter` (default **480 seconds**, adjustable in [Server Settings: Friendly Mangelune: Melee](/en/mechanics/settings#随从相关)) or `Brightshade Sword` (2× duration) to enter timed melee. The weapon cannot break from durability or drop, but shatters when timed melee expires (**Ascension freezes remaining melee duration, as well as expiry timers on Godsend temporary gear — worn or in inventory — and worn Smuggled temporary armor**):

- **Moveset & weakness**: runs at **11.0** speed; [跳劈] starts ready upon entering melee (or re-engaging after 8 seconds out of combat), after which she chooses between [三连击] (70%, 3rd hit has a 30% chance to apply [月光灼烧]) and [跳劈] (30%, **3.5-unit** outer damage, **2.5-unit** inner [月光灼烧], and a **2.0-second `×1.5` speed boost** on landing), keeping super armor while targeting outside weakness. Triple Strike normally ends in **8.0 seconds** of weakness (speed drops to `0.4×` (`4.4`); spending 1 stack of Rage skips weakness); **melee kills immediately reset Leaping Cleave to ready**.
- **Brightshade Sword sustain**: while wielding `Brightshade Sword`, auto-heals **+3 HP** every **5 seconds** (**+4.5 HP** after [尸体防腐核心] salt upgrade); each kill of a souled creature also restores a total of **20%** durability percentage across worn eligible non-temporary [月亮装备] head/body armor (excluding `Enlightened Crown`), prioritizing the piece with lower durability percentage first and dividing the remainder evenly once equalized.
- **[近战反击]**: taking a `< 4`-unit hit while weakened in timed melee mode has an **80%** chance to trigger a telegraphed sweep counterattack (independent **3.0-second** CD, 3.0-unit 180° + knockback + 5.0s 60% slow).
- **Shared Mangelune rage**: shares the boss's 3-stack rage mechanic (taking `≥ 4`-unit ranged hits while weakened adds 1 stack, subject to the shared gain cooldown, stack cap, and interruptible-state check; Downgrade has a 50% chance to add 1 stack; stacking cuts 2s of weakness, 25% spends 1 stack to force a Leaping Cleave or skip weakness; takes up to `1.3×` damage from normal targets, `1.69×` from Lunar-aligned sources); see [Mangelune Rage](/en/mechanics/yue#yue-rage).

</div>
</div>

### Planar Entity Ripple {#位面实体涟漪}

While carrying [位面实体降格], melee hits clear her own Downgrade and spread it within 8 units of the target. With owner's [本源协调], neither the Downgrade spread nor melee sweep counterattacks harm the owner, teammates, or non-PvP players and followers, and she is **completely exempt from Downgrade's vulnerability and resistance stripping** (keeping visuals and rage buildup).

## Gear, Care, Skills & Settings {#yue-pet-care}

<span id="人偶武装" class="dst-anchor"></span><span id="-2" class="dst-anchor"></span>

- **[#月亮装备]Equipment & auto-pickup**: wears any armor (right-click body to strip; in Guidance Beacon mode, if body armor is still equipped, right-clicking strips only the body armor without starting a confirmation timer — once `Enlightened Crown` is the sole remaining item, the first right-click opens a **5-second** confirmation window and a second right-click within **5 seconds** removes it); accepts only `Brightshade Sword` or `Glass Cutter` as weapons (weapon gifts blocked in Guidance Beacon mode). Eligible non-temporary [月亮装备] head/body armors repairable by `Brightshade Repair Kit` and `Brightshade Sword` kills are `Bramble Husk`, `Brightshade Armor`, `Brightshade Helm`, `Brambleshade Armor`, `W.A.R.B.I.S. Head Gear`, `W.A.R.B.I.S. Armor`, and `Moonglass Mail` (Uncompromising Mode; **excludes `Enlightened Crown`**). Auto-pickup never grabs `Celestial Jewels` off the ground.
- **Refused items**: refuses `Queen's Torch` and accepts up to **5** `Celestial Jewels` (a **6th** is refused).

### Healing & Repair {#尸骸修复}

<ComparisonTable label-id="尸骸修复">

| Method | Recovery Effect | Notes |
| :--- | :--- | :--- |
| Feed `Celestial Jewels` (up to 5) | Heals **`1 × jewels` HP** every **5.0 seconds** while alive and on the field (up to `+5 HP / 5s` at 5) | Drops all stored jewels on ground upon Hibernate or death |
| Give `Salt Crystals` / `Brightshade Husk` | Restores **20%** max HP normally; **30%** after [尸体防腐核心] embalming | Only `Brightshade Husk` can be warped via the token; `Salt Crystals` must be given directly to the follower |
| Give `Brightshade Repair Kit` | Restores 100% total durability percentage, prioritizing the worn eligible non-temporary [月亮装备] head/body piece (excluding `Enlightened Crown`) with the lower durability percentage first and dividing the remainder evenly once equalized | Can be delivered via token warp (cannot repair Smuggled / Godsend temporary armor) |

</ComparisonTable>

### Skill Inheritance & Server Settings {#yue-pet-upgrades}

<span id="同源继承" class="dst-anchor"></span>

- **[灵魂实体专精] II**: doubles [魂魄刻印] stacks applied by standard ranged Ghost Fire (`1 → 2` stacks; still only applies stacks without detonating, requiring the owner or another detonation source to settle).
- **[彼世的光芒]**: follower Ghost Fire and marks emit light.
- **[本源协调]**: completely immune to [位面实体降格] penalties, stops your Lunar and Shadow followers from attacking each other, spares allies from her own melee counter-sweeps / Leaping Cleave / 8-unit Downgrade ripples ([天基激光] and [月能激光] are excluded and reduce friendly fire to **0.2×** only for **own-side units** — the owner and their followers/duplicates; other players do not receive this reduction), and shares [暗影协同] / [虚影协同].
- **[死体精通]**: unlocks embalming upgrade (`20% → 30%` heal) and `Enlightened Crown` access to [引导信标].

<span id="yue-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangelune: HP | `1000` | Maximum Health |
| Friendly Mangelune: CD | `1×` | Scales cooldowns across regular orders and all 5 Guidance Beacon tactics (does not scale the 3-second Channel toggle/break cooldown) |
| Friendly Mangelune: Melee | `480 s` | Glass Cutter melee duration (Brightshade Sword is 2×) |
| Tactics: Growth Rate | `1×` | Scales Guidance Beacon's effective growth value from unique equipment crafted (affects calculations only; saved count stays intact) |
| Orbital Laser: Damage | `100` | Base damage for Broadcast Coordinates, Zenith (first point strike and Zenith - Enlightened sweep), and Fixed Star - Revelation Orbital Laser (0.5× vs specific targets, 0.5× again in Caves; 0.2× own-side friendly fire; heals lunar Gestalt creatures instead without Downgrade) |
| Lunar Laser: Base DPS | `50` | Base damage per second for Halo - Enlightened Lunar Laser (0.5× vs specific targets, 0.5× again in Caves; 0.2× own-side friendly fire; continuously heals lunar Gestalt creatures instead) |

### Death & Drops {#死亡}

Drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Brilliance ×1`, and `Morsel ×1` along with recoverable ordinary equipment/inventory and stored `Celestial Jewels` (timed melee weapons shatter and worn Smuggled temporary armor dissolves), destroys [光辉意志], and **does not refund [被囚禁的虚影]**.

---

## [#引导信标]Guidance Beacon Mode (Enlightened Crown) {#guiding-beacon}

<div class="section-lead">

When the owner has [死体精通], equipping vanilla `Enlightened Crown` on [友善的芒伊月] switches her to **Guidance Beacon mode**: her capabilities grow permanently across three intervals with unique crafted equipment types, can be empowered by feeding ordinary or Hostile Flares, and use the 8-slot Guidance Beacon wheel for precision strikes, zone suppression, gestalt reinforcements, and temporary gear drops.

</div>

### Passive Effects, De-Crown Cold Start & Celestial Jewels {#常态反哺与天体珠宝皇冠联动}

- **De-crown dual cold-start**: when removing `Enlightened Crown` normally while alive to return to standard mode, both Broadcast Coordinates (**120 seconds**) and Orbital Reinforcement (**480 seconds**) on the standard wheel reset to **at least full cooldown** (scaled by `Friendly Mangelune: CD`; any longer remaining cooldown is not shortened), while the shared Ascension / Advent cooldown is unaffected; re-equipping the crown to enter Guidance Beacon starts all 5 tactics from **0 charges and full cooldown** again.
- **Owner recovery & Sanity aura**: Sanity aura multiplies by **1.5×**; after first equipping the crown, waits a fixed **60 seconds** for the first recovery attempt, and after each **eligible completed roll** schedules the next interval linearly from the follower's distance to the owner at that moment (60 seconds up close, 180 seconds at the 14-unit edge; **remaining time pauses while Ascended**, and if the owner is beyond 14 units or the follower is off-field when ready, the roll is held and granted once conditions are met again) — each roll has a 50% chance to restore Health (1 up to effective growth ÷ 4, rounded down, minimum 1) and a 50% chance to roll Soul recovery (1 up to effective growth ÷ 2, rounded down, minimum 1; takes effect only if the owner has a Soul system, though an owner without one still reschedules the next interval based on distance).
- **With 5 Celestial Jewels socketed** (items one through four require all five jewels; item five applies from the **very first** socketed jewel):
  1. Treats the area within **14 units** as a constant Enlightenment zone while active (placing players into Enlightenment; even without 5 jewels, flare empowerment also creates an Enlightenment zone — **14 units** at Tier 1 (Enlightened), expanding to **28 units** at Tier 2 (Revelation), using the larger of the two);
  2. Grants **vanilla wild Gestalt protection** to the true owner within **14 units** — vanilla ordinary wild Gestalts on the surface and in the Caves will not proactively attack the owner, and vanilla Greater Gestalt guards will not proactively attack or observe the owner; when 15-unit pack aggro triggers, vanilla wild Gestalts and Greater Gestalt guards within 15 units refuse to join aggro (nearby hostile [常规型敌意虚影-耀斑] are not covered and can still aggro);
  3. Any player or follower wearing an Enlightened Crown with 5 Celestial Jewels **cleanses and blocks [月光灼烧]** live (note: does not block [位面实体降格] or Lunar Energy Tiles ([月夷焦土]));
  4. In the Caves, extra **support meteors** dropped by higher tiers of Heavenly Host or Fixed Star normally have a 50% chance each to be blocked by the cave ceiling; wearing a 5-Celestial-Jewel Enlightened Crown raises them to **100% penetration** (flare activation itself has no 50% failure rate in the Caves);
  5. **(Applies from the very first socketed jewel)** When the follower wears a jewel-socketed `Enlightened Crown`, [虚影侵蚀区] she creates herself (from Halo or ranged counterfire) also extend existing [位面实体降格] on targets by **`+0.4 × jewels` seconds (capped at 18 seconds)** on each 1 true-damage tick using the jewel count at cast time (see [Enlightened Crown & Celestial Jewel Interactions](/en/mechanics/equipment#启迪之冠与天体珠宝联动) for player-worn crown rules).

### 14-Unit Command Tether, Channeling Risk & Shadow Taunt {#beacon-command-chain}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/beacon-command-chain.webm"
  caption="Guidance Beacon 14-unit command tether ring, stationary Channeling, and tactic casts"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

<div class="archive-rules">

- **14-unit command tether** starting stationary Channeling and casting all 5 tactics require the **owner within `≤ 14` units of the follower** (tactic target spots remain `≤ 25` units from the follower on passable ground away from sinkholes). Stationary Channeling displays a **14-unit** range ring around the follower; stepping `> 14` units away immediately auto-breaks Channeling with the uniform **3-second** fixed toggle cooldown.
- **Glass-cannon vulnerability & Channel interrupts** stationary Channeling doubles recharge speed, but leaves the follower fragile — **combat-resistance damage taken is `×1.25`**, multiplied by another `×1.25` from **Shadow-aligned** sources (**`×1.5625`** total). Meeting any of the following conditions during Channeling immediately forcibly breaks Channeling (removing any active Fixed Star suppression zone; a live interrupt within the 0.9-second fuse refunds an unexploded flare; **active flare empowerment is retained** and keeps counting down while inactive outside Channeling, resuming immediately upon re-entering Channeling, and is cleared only on de-crowning, Ascension, wheel Hibernate, out-of-range entity sleep, or death) and puts Channel on the uniform **3-second fixed cooldown** (**persists across saves and ignores "Friendly Mangelune: CD" and all cooldown reductions**; loading an older save with more than 3 seconds remaining finishes that saved timer first, while new toggles and breaks use 3 seconds):
  1. A single hit causing **actual HP loss `> 0`** with pre-armor **raw physical + planar damage `> 40`**;
  2. Losing **`> 100`** cumulative HP within any **5-second** window (including direct HP loss);
  3. Suffering combat control states such as **freeze, combat sleep, or stun** (ending manually, leaving the ring, or breaking from the hits/control above all share the same **3-second** fixed cooldown and retain active flare empowerment countdowns; using wheel Hibernate reverts the follower into a corpse and clears flare empowerment).
- **Periodic Shadow-aligned taunt & aggro routing** while stationary Channeling, the follower automatically taunts **Shadow-aligned** enemies within **14 units** (expanding to **28 units** during flare empowerment, plus an **immediate taunt** upon flare detonation) every **4 seconds** if they are not already targeting the owner or follower. Additionally, when unaggroed enemies are hit by Guidance Beacon tactics, non-Channeling casts draw aggro toward the owner, while Channeling casts draw aggro toward whichever of the owner or follower is closer to the target (defaulting to the follower on a tie or if ownerless).

</div>

</div>
</div>

### Crafted Equipment Types & Growth (Calculator) {#装备制作三阶永久成长试算}

Counts unique wearable equipment types personally crafted by the player (hand/head/body/back/neck; excludes temporary airdrop gear; **persists across skill resets, hibernation, and character swaps**), multiplied by Server Settings: "Tactics: Growth Rate" to obtain **effective growth**, granting **0.5%** per point across three intervals:

1. **Effective `≤ 80`**: tactic cooldown reduction — **0.5%** per point, capping at **−40%** at 80;
2. **Effective `> 80–160`**: tactic Soul-cost reduction — **0.5%** per point past 80, capping at **−40%** at 160;
3. **Effective `> 160`**: uncapped power boost — **+0.5%** per point past 160 (scales Zenith strikes/sweeps, Fixed Star volleys and Fixed Star - Revelation's tracking Orbital Laser, and [增援型敌意虚影-耀斑] HP and all-range damage).

Adjust the slider and Stationary Channeling / server multiplier controls below to update live effective cooldowns, Soul costs, and default-baseline damage estimates across both the **Guidance Beacon wheel** and the **three-tier comparison table of the five tactics**:

<BeaconGrowthCalc
  v-model="beaconCount"
  v-model:channeling="beaconChanneling"
  @stats-change="onBeaconStatsChange"
/>

### Guidance Beacon Wheel & Flare Empowerment {#北冕弧-8-格战术轮盘与双阶信号弹强化}

Feed flares to Friendly Mangelune while Channeling to activate higher tactical tiers (if live Channeling ends or breaks for any reason before the ~**0.9-second** fuse detonates — including manual cancellation, leaving the 14-unit command tether, or hit/control interrupts — the unexploded flare is refunded intact; reloading a save made mid-fuse does not restore a pending flare, whereas already-active empowerment keeps counting down across manual end, leaving range, interrupts, or reloads — inactive while not Channeling and resuming immediately when re-channeling — and clears only on de-crowning, Ascension, wheel Hibernate, out-of-range entity sleep, or death):

| Tier | Fed Item | Duration & Enlightenment / Taunt Range | Cave Extra Support Meteor Penetration | Special Effect |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 · Enlightened** | `Flare` | **60 s** · **14-unit** Enlightenment zone (Shadow taunt expands to **28 units**) | 50% per extra support meteor by default (**100% with 5-jewel crown**; flare activation itself 100%) | Unlocks the " - Enlightened" upgraded version of all five tactics; triggers an immediate 28-unit Shadow taunt on detonation |
| **Tier 2 · Revelation** | `Hostile Flare` | **180 s** (with 180s cooldown) · **28-unit** Enlightenment zone (Shadow taunt **28 units**) | Same as above (50% default, 100% with 5-jewel crown for extra support meteors; flare activation itself 100%) | **Detonation instantly refills Zenith (3/3) and Halo (3/3)** and triggers an immediate 28-unit Shadow taunt; unlocks " - Revelation" final tier for Heavenly Host / Godsend / Fixed Star (Zenith / Halo keep their " - Enlightened" buttons); refuses ordinary Flares while active |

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
  :live-hint="`Live preview: ${beaconCount} unique equipment types crafted${(beaconStats.growthMult ?? 1) !== 1 ? ` (eff. ${Number((beaconStats.effectiveCount ?? beaconCount).toFixed(2))})` : ''} · ${beaconChanneling ? 'Channeling ×2' : 'Standard ×1'}${(beaconStats.cdMult ?? 1) !== 1 ? ` · CD ×${beaconStats.cdMult}` : ''}`"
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

Casting Godsend under Tier 2 (Revelation) drops a supply pod whose opening yields one of the following two **480-second**, **indestructible** exclusive temporary armors with equal odds (**50%** each when both are available; also unwrappable and unusable as recipe ingredients):

<ComparisonTable label-id="天启专属护甲">

| Exclusive Armor | Defense & Lifetime | Core Mechanics & Triggers |
| :--- | :--- | :--- |
| **[W.A.R.B.I.S.盔甲-加速]** | **80%** physical reduction · **5** planar def · electric immune · indestructible · **480 s** | • **Combat stacks**: launching an attack puts you in combat for 12s (ranged projectiles stack or refresh on launch even if they miss; 1 stack on first attack, +1 stack every 12s of sustained combat up to **3 stacks**; stopping attacks for 12s immediately drops 1 stack, then −1 stack every 6s).<br>• **Directional speed & surge**: facing toward the **last attacked target while it remains alive** (`≤ 90°`) grants **+12%** speed per stack, facing away (`> 90°`) **+6%** per stack (if that target dies or becomes invalid, directional stack speed is lost, though the 1.0s omnidirectional burst on attack is unaffected); each attack grants **+50%** omnidirectional speed for **1.0 s** (peak **+86%**).<br>• **No collision at 3 stacks**: ignores collision with normal obstacles and creatures (can pass through trees, structures, characters, and bosses, though not ocean water). |
| **[亮茄盔甲-侵袭]** (summons [侵袭型虚影]) | **85%** physical reduction · **15** planar def (10+5) · **0.85×** Lunar-aligned damage taken · keeps vanilla Brightshade thorns · indestructible · **480 s** | • **Counter trigger**: when hit by an eligible attacker (excluding ordinary lunar Gestalts; both **Brightshades** and melee hits from hostile [常规型敌意虚影-耀斑] can trigger it when damage and cooldown conditions are met), if pre-armor **physical damage > 20** and **actual HP loss > 0** (**6.0-second** internal CD), summons an [侵袭型虚影] that arcs toward and dashes at high speed through the attacker across three independent branches:<br>1. **Nightmare / terror shadow creatures**: **30 planar damage** + [月光灼烧] + [位面实体降格] (no spikes, no knockback);<br>2. **Lunar-mutatable / lunar-mutated non-boss creatures or lunar followers** (non-epic, without health-lock/invincibility, current HP `≤ 1000`): **attempts instant execution** (on lethal execution, blocks secondary lunar corpse mutation and causes no knockback; if the target survives via damage transfer, hit-damage caps, etc., it falls back to branch 3);<br>3. **All other targets (bosses, HP `> 1000`, non-mutatable creatures, or survivors falling back from execution)**: **50 physical + 15 planar damage**, and **only this branch** knocks back other enemies within **4 units** of the target. |

</ComparisonTable>
