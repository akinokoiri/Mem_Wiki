---
pageClass: ink-archive archive-enemies
title: Friendly Mangelune & Beacon
description: "Friendly Mangelune's standard stats, 5-command Radiant Will wheel, timed melee, and Smuggled Supply Drop Pods, plus the Guiding Beacon mode and 8-slot wheel unlocked by Enlightened Crown."
outline: [2, 3]
prev:
  text: Followers Overview
  link: /en/mechanics/followers
next:
  text: Friendly Mangmire & Soul Chessmaster
  link: /en/mechanics/shadowmem-pet
---

<script setup>
import { computed, ref } from 'vue'

const beaconCount = ref(80)
const beaconChanneling = ref(true)
const beaconStats = ref({
  count: 80,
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
    meta: 'No recall CD',
    tag: 'Store & Summon',
    summary: 'Store Friendly Mangelune inside Radiant Will, or deploy her within 14 units (2.4s arrival).',
    metrics: [
      { label: 'Ascension Range', value: '30 units (no CD)' },
      { label: 'Advent Range', value: '14 units' },
      { label: 'Advent Cooldown', value: '60s × mult' },
    ],
    details: [
      'Storing her in the token still occupies 1 shared follower slot, and never resets Standby/Alert stance.',
      'Ascending during melee mode freezes remaining melee duration and weapon/temporary armor lifetime.',
    ],
  },
  {
    id: 'fight',
    angle: 198,
    name: 'Fight',
    meta: '14-unit target',
    tag: 'Stance & Focus',
    summary: 'Click an enemy within 3 units to focus fire (5s disengage buffer), aim within 2 units of a player or follower to hold fire for 4s, or click empty ground to toggle Standby/Alert.',
    metrics: [
      { label: 'Order Radius', value: '14 units' },
      { label: 'Target Reticle', value: '3 units' },
      { label: 'Guard Range', value: '14 units (18 leash)' },
    ],
    details: [
      'Standby: assists the owner\'s target and retaliates against enemies attacking the owner or allied followers; auto-engages Shadow Creatures only.',
      'Alert: assists the owner\'s target and retaliates against enemies attacking the owner or allied followers; auto-engages hostile creatures and Shadow Creatures without provoking neutrals; dropping the token deploys a 14-unit guard range.',
    ],
  },
  {
    id: 'beam',
    angle: -18,
    name: 'Broadcast Coordinates',
    meta: '20 Soul · 120s',
    tag: 'Fixed Orbital Laser',
    summary: 'Calls a fixed spiral Orbital Laser within 14 units; does not destroy structures or plants and leaves no Lunar Energy Tiles.',
    metrics: [
      { label: 'Soul Cost', value: '20 Soul' },
      { label: 'Base Cooldown', value: '120s × mult' },
      { label: 'Base Damage', value: '100 Lunar (0.5× vs players & certain targets)' },
    ],
    details: [
      'Ignores armor and applies Planar Entity Downgrade; converges and lifts off with no 8-beam finale.',
      'Never creates Lunar Energy Tiles even with Lunar Scorched Earth on; 5% chance of a mishap that brings danger from above (watch out).',
    ],
  },
  {
    id: 'supply',
    angle: 54,
    name: 'Orbital Reinforcement',
    meta: '40 Soul · 240s',
    tag: 'Smuggled Drop Pod',
    summary: 'Drops a player-exclusive Smuggled Supply Drop Pod within 14 units; opening equips Friendly Mangelune with 240s temporary armor.',
    metrics: [
      { label: 'Soul Cost', value: '40 Soul' },
      { label: 'Base Cooldown', value: '240s × mult' },
      { label: 'Armor Lifetime', value: '240s (pod lasts 120s)' },
    ],
    details: [
      'Separate from the boss Enlightened Supply Drop Pod, so wild Mangelune bosses cannot steal player pods.',
      'If she was wearing player-supplied armor, swapping returns the old armor to the owner; 5% chance of a mishap that drops danger from above instead of armor (watch out).',
    ],
  },
  {
    id: 'hibernate',
    angle: 126,
    name: 'Hibernate',
    meta: 'Refunds Gestalt',
    tag: 'Refunds Imprisoned Gestalt',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding standard gear, Imprisoned Gestalt ×1, and all fed Celestial Jewels.',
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
  return Math.round((base * (1 - s.cdr) / (s.channeling ? 2 : 1)) * 10) / 10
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
      'Temporary airdrop gear stored on Friendly Mangelune also pauses its expiry timer while Ascended.',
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
      'Requires stationary Channeling to cast; ending Channeling removes any active suppression zone immediately.',
      'Enlightened drops 10 support meteors; Revelation also summons a tracking spiral Orbital Laser with an 8-beam finale.',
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
    summary: 'Strikes a 2.5-unit area after 0.8s and applies Planar Entity Downgrade; empowered paired cast within 3s triggers a 7-row Orbital Laser sweep.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(70)}s (max 3)` },
      { label: 'Effective Cost', value: `${effCost(20)} Soul` },
      { label: 'Point Burst', value: `${effDmg(100)} Lunar` },
    ],
    details: [
      'Starts at 0 charges when first equipping Enlightened Crown; a Hostile Flare burst immediately refills 3/3 charges.',
      'The paired sweep travels a fixed 24 units from point 1 toward point 2 and never leaves Lunar Energy Tiles.',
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
    summary: 'Drops a temporary gear pod (open manually within 120s); Revelation guarantees a 50%/50% drop of two 480s exclusive armors.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Effective Cost', value: `${effCost(40)} Soul` },
      { label: 'Gear Lifetime', value: 'Std/Enl 240s · Rev 480s' },
    ],
    details: [
      'Standard draws by weight from a 72-item vanilla pool across Low/Mid/High tiers (T1/T2/T3); Tier 1 · Enlightened excludes Low tier (T1) and makes armor indestructible / weapons infinite.',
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
      { label: 'Lunar Beam', value: '50/s (25/s vs players & certain targets)' },
    ],
    details: [
      'Points ≤6 units apart hold a stationary beam at their midpoint; >6 units moves smoothly from point 1 to point 2.',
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
    summary: 'Summons an allied 240s Reinforcement Inimical Gestalt: Flare; higher tiers add drowsy Enlightened Traps and extra Flares.',
    metrics: [
      { label: 'Effective CD', value: `${effCd(480)}s (max 1)` },
      { label: 'Effective Cost', value: `${effCost(40)} Soul` },
      { label: 'Ally Scaling', value: `HP/Dmg ×${beaconStats.value.damageMult.toFixed(2)}` },
    ],
    details: [
      'Meteor impact deals 30 damage within 3 units (spares allies and Lunar-aligned mobs); allied Flares drop no loot.',
    ],
    jumpTarget: 'tier-row-reinforce',
    jumpLabel: 'Compare Heavenly Host Tiers',
  },
  {
    id: 'channel',
    angle: 45,
    name: 'Channel / Stop',
    meta: '2× Recharge · 3s CD',
    highlight: 'brass',
    tag: 'Toggle Channel',
    summary: 'Root in place to enter Channeling: doubles charge recovery across all 5 tactics and unlocks Fixed Star plus flare feeding.',
    metrics: [
      { label: 'Toggle CD', value: '3s' },
      { label: 'Recharge Rate', value: '×2 (Mobile/Ascended ×1)' },
      { label: 'Interrupt Refund', value: 'Refunds flare if interrupted within 0.9s' },
    ],
    details: [
      'Stopping Channeling immediately ends active flare empowerment and removes any active Fixed Star zone.',
      'Refuses ordinary Flares while Revelation is active so an ordinary Flare cannot overwrite a Hostile Flare.',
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
    tier1: `0.8s lock-on dealing ${effDmg(100)} lunar burst in a 2.5-unit radius and applying Planar Entity Downgrade.`,
    tier2: `Keeps the point strike; selecting a 2nd point within 3.0s (spending a 2nd charge and Soul) adds a 7-row Orbital Laser sweep from point 1 toward point 2 (2.8s warning, 3.0s fixed 24-unit sweep, ${effDmg(100)} base per beam, 0.5× vs players & certain targets, no Lunar Energy Tiles).`,
    tier3: 'Same paired sweep as Tier 1 Enlightened; additionally, Hostile Flare detonation immediately refills charges to 3/3.',
    notes: 'Cast radius is 25 units around Friendly Mangelune; friendly fire against owner and teammates is reduced to 0.2×.',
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
    tier1: '~1.2s warning opens a 3.5-unit, 3.0s Gestalt Erosion Zone (applies Lunar Burn + 1 true-damage interrupt every 1.5s).',
    tier2: 'Selecting a 2nd point within 3.0s adds a 6.0s, 3.0-unit Lunar Laser (50/s, 25/s vs players & certain targets, refreshes Lunar Burn): holds midpoint if ≤6 units apart, or sweeps evenly from point 1 to point 2 if >6 units.',
    tier3: 'Same paired beam as Tier 1 Enlightened; Hostile Flare detonation immediately refills charges to 3/3.',
    notes: 'When hit from >4 units in Guiding Beacon mode (5.0s CD), automatically predicts 0.8s of target movement (up to 5.0 units) to place 1 ally-safe Gestalt Erosion Zone without breaking Channeling.',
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
    tier1: `Summons 1 allied Reinforcement Inimical Gestalt: Flare (base 600 HP and all-range damage scaled by ×${beaconStats.value.damageMult.toFixed(2)}); meteor impact deals 30 damage within 3 units (spares allies and Lunar-aligned mobs).`,
    tier2: 'Adds 5 Enlightened Traps at 3–6 units (pulses every 6s to slow/drowse enemies without affecting allies).',
    tier3: 'Adds 10 outer meteors on top of Tier 1: spawns 1–2 extra Flare allies, while the remaining 8–9 become Enlightened Traps.',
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
    tier1: 'Standard (temporary items receive the ": Notional" suffix): draws 1 temporary item (240s) from a 72-item vanilla pool weighted across Low tier (T1: basic tools and simple protection), Mid tier (T2: standard combat, gathering, and seasonal gear), and High tier (T3: high-efficiency combat and rare utility gear). As crafted types grow from 0 to 160, Low tier (T1) shifts 70%→10%, Mid tier (T2) 25%→35%, and High tier (T3) 5%→55% (check live odds above).',
    tier2: 'Tier 1 · Enlightened (items receive the ": Enlightened" suffix, 240s, excludes Low tier T1): armor is indestructible with +5 planar def & 0.9× Lunar-aligned damage taken; weapons have infinite uses/fuel/freshness, +5 planar dmg & 1.1× vs shadow. From 0 to 160 crafted types, Mid tier (T2) shifts 60%→20% and High tier (T3) 40%→80%.',
    tier3: 'Tier 2 · Revelation (480s): guaranteed 50% / 50% drop of W.A.R.B.I.S. Armor: Acceleration or Brightshade Armor: Invasion.',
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
    tier2: 'Adds 10 support meteors alongside the zone (spawning 1–4 Reinforcement Inimical Gestalt: Flares, remainder Enlightened Traps).',
    tier3: 'Adds a tracking spiral Orbital Laser on top of Tier 1: locks the nearest enemy inside the 1.5-unit reticle, tracks up to 6s after 3 strike rounds, and finishes with 8 independently resolved beams.',
    notes: 'Requires Channeling; ending Channeling early dismisses the active Fixed Star zone immediately.',
  },
])
</script>

# [#友善的芒伊月]<DSTIcon icon="mem_yue_pet" />Friendly Mangelune & Guiding Beacon {#友善的芒伊月}

<SectionRail :items="[
  { id: 'yue-pet-attributes', label: 'Stats & Mode Switch' },
  { id: 'def-光辉意志', label: 'Radiant Will Wheel' },
  { id: 'yue-pet-combat', label: 'Ranged & Timed Melee' },
  { id: 'yue-pet-care', label: 'Care, Skills & Settings' },
  { id: 'guiding-beacon', label: 'Guiding Beacon Mode' },
  { id: 'def-天启专属护甲', label: 'Revelation Armors' }
]" />

Give a non-cooling [被囚禁的虚影] to a grounded [芒芒的尸体] (with a free shared [芒芒的坟墓] slot in the world) to revive [友善的芒伊月] and obtain her bound token [光辉意志]. See [Followers Overview](/en/mechanics/followers#follower-lifecycle) for shared population cap, hibernation refunds, and shared guard rules.

## Base Stats & Mode Switching {#yue-pet-attributes}

Values shown as **A → B** represent **Standard Ranged → Timed Melee**.

<CreatureDossier 
  title="Friendly Mangelune"
  image="/mem_yue_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable)', icon: '/icons/icon_health.webp' },
    { label: 'Physical / Planar Dmg', value: 'Ranged Ghost Fire 0.5× base (default 5) → Melee by held weapon' },
    { label: 'Defense', value: 'By equipped armor (wears any armor)' },
    { label: 'Move Speed', value: 'Constant 6.0 standard → 11.0 melee chase (weakened 0.4× = 4.4)' },
    { label: 'Attack Range', value: '12 → 2.5–3 (Triple Strike) / 10–12 (Leaping Cleave)' },
    { label: 'Timed Melee / Weakness', value: 'Glass Cutter lasts 480s (Brightshade Sword 2×); 8.0s weakness after Triple Strike' },
    { label: 'Sanity Aura', value: 'Mangem owner +25/min · Other owner +6.25/min · Non-owner 0 (Guiding Beacon ×1.5)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar', icon: '/icons/icon_moonaligned.webp' },
  ]"
  :details="[
    { label: 'Melee Switch', value: 'Give Glass Cutter / Brightshade Sword for timed melee; shares Mangelune rage (3 stacks)' },
    { label: 'Beacon Switch', value: 'With Corpse Mastery, equip Enlightened Crown: dissolves/blocks weapons, switches to 8-slot Guiding Beacon wheel' },
    { label: 'Core Traits', value: 'Immune to freeze/sleep/burn/electric stun; Origin Coordination grants full immunity to Downgrade penalties' },
  ]"
/>

### Standard Follower vs. Guiding Beacon Mode {#常态随从-vs-引导信标态切换边界}

<ComparisonTable label-id="yue-pet-attributes">

| Item | Standard Follower (Default / Armed Melee) | [引导信标] (Wearing `Enlightened Crown`) |
| :--- | :--- | :--- |
| **Unlock Requirement** | Ready upon revival | Owner must have [死体精通] active (losing the skill or handing her to someone without it automatically unequips and returns the crown) |
| **Weapons & Melee** | Give `Glass Cutter` or `Brightshade Sword` for timed melee | **Immediately dissolves held weapon and blocks weapon gifts** (unlike the old version where Enlightened Crown allowed armed leaping cleaves), avoiding melee and keeping distance |
| **Wheel Layout** | [光辉意志] standard **5-command** wheel | Auto-switches to **8-slot Guiding Beacon wheel** (5 rechargeable tactics + Channel + Ascension + Hibernate) |
| **Ranged Hit Counter** | Hit from `> 4` units (5s CD): fires 3 Ghost Fires (0.25s interval) | Hit from `> 4` units (5s CD): keeps Channeling and leads 0.8s movement to spawn 1 Gestalt Erosion Zone |

</ComparisonTable>

## [#光辉意志]Radiant Will: Standard Wheel {#光辉意志}

<!-- TODO: 先驱/光辉意志动画待补 -->

[光辉意志] binds [友善的芒伊月] — **right-click to open the radial wheel**. The old separate Status Info slot is removed; **left-click inspect the follower or token directly** for live HP, Celestial Jewels, and Standby/Alert/Stationed status. Give [月亮装备], `Brightshade Repair Kit`, `Salt Crystals`, or `Brightshade Husk` directly to the token to "Warp" them to the follower (replaced gear returns to your inventory).

<span id="轮盘菜单" class="dst-anchor"></span><span id="def-收回" class="dst-anchor"></span><span id="def-蒙召" class="dst-anchor"></span><span id="def-战斗" class="dst-anchor"></span><span id="yue-pet-orbital" class="dst-anchor"></span><span id="yue-pet-supply" class="dst-anchor"></span>

<CommandWheel
  v-model="selectedNormalCmd"
  :slots="normalWheelSlots"
  icon-set="yue-normal"
  title="Radiant Will · Standard Wheel"
  subtitle="Select a slot for cooldowns, costs, and usage conditions (cooldowns scale with Recharge Time setting)"
/>

### [#走私空投仓]Smuggled Supply Drop Pod {#走私空投仓}

Called by standard Orbital Reinforcement and separate from the boss's [启迪陷阱空投仓] (unlike the old version that shared the same pod, **wild [芒伊月] bosses will no longer steal player follower drops**). Pods last **120 seconds**; opening equips Friendly Mangelune with random temporary armor for **240 seconds**, returning any previously player-given armor to the owner (5% chance of a mishap that drops danger from above instead of armor — watch out).

## Standard Combat: Ranged Ghost Fire & Timed Melee {#yue-pet-combat}

### Ranged Ghost Fire & Counterfire {#远程攻击模式-默认}

<span id="明哲保身·强化" class="dst-anchor"></span>

- **Standard attack**: fires non-bouncing (`0` bounces) homing Ghost Fire dealing **`0.5 × base Ghost Fire damage` (default 5)** and applying **1 stack** of rose-red [魂魄刻印] (unlike the old version where Ghost Fire could detonate marks, it now only stacks them without detonating); with owner's [灵魂实体专精] II, **stacks double (`1 → 2` stacks)**.
- **Ranged hit counterfire**: when hit from **`> 4` units** in standard non-melee mode (**5.0-second** CD), immediately returns **3** Ghost Fires (**0.25-second** interval).
- **During attack cooldown**: constant **6.0** move speed in standard mode, positioning around the owner and target during cooldowns.

### Timed Melee & Shared Rage {#月光注能-近战转换}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/myytp_web.webm" 
  caption="Friendly Mangelune fighting in timed melee mode" 
  width="320px" :intrinsic-width="569" :intrinsic-height="320" />

<div class="archive-copy">

Give `Glass Cutter` (default **480 seconds**, adjustable in [Server Settings: Combat Duration](/en/mechanics/settings#随从相关)) or `Brightshade Sword` (2× duration) to enter timed melee. The weapon cannot break from durability or drop, but shatters when timed melee expires (**Ascension pauses both remaining duration and weapon lifetime**):

- **Moveset & weakness**: runs at **11.0** speed using [三连击] (70%) and [跳劈] (30%) with super armor outside weakness. Triple Strike ends in a fixed **8.0-second** weakness (speed ×`0.4×` to `4.4`).
- **[近战反击]**: taking a `< 4`-unit hit while weakened in timed melee mode has an **80%** chance to trigger a telegraphed sweep counterattack (independent **3.0-second** CD, 3.0-unit 180° + knockback + 5.0s 60% slow).
- **Shared Mangelune rage**: shares the boss's 3-stack rage mechanic (taking `≥ 4`-unit ranged hits while weakened always adds 1 stack; Downgrade has a 50% chance to add 1 stack; stacking cuts 2s of weakness, 25% spends 1 stack to force a Leaping Cleave or skip weakness; takes up to `1.3×` damage from normal targets, `1.69×` from Lunar-aligned sources); see [Mangelune Rage](/en/mechanics/yue#yue-rage).

</div>
</div>

### Planar Entity Ripple {#位面实体涟漪}

While carrying [位面实体降格], melee hits clear her own Downgrade and spread it within 8 units of the target. With owner's [本源协调], neither the Downgrade spread nor melee sweep counterattacks harm the owner, teammates, or non-PvP players and followers, and she is **completely exempt from Downgrade's vulnerability and resistance stripping** (keeping visuals and rage buildup).

## Gear, Care, Skills & Settings {#yue-pet-care}

<span id="人偶武装" class="dst-anchor"></span><span id="-2" class="dst-anchor"></span>

- **[#月亮装备]Equipment & auto-pickup**: wears any armor (right-click body to strip); accepts only `Brightshade Sword` or `Glass Cutter` as weapons (weapon gifts blocked in Guiding Beacon mode). Lunar Equipment covers `Bramble Husk`, `Brightshade Armor`, `Brightshade Helm`, `Brambleshade Armor`, `W.A.R.B.I.S. Head Gear`, `W.A.R.B.I.S. Armor`, Moonglass Mail (Uncompromising Mode), `Enlightened Crown`, etc. Auto-pickup never grabs `Celestial Jewels` off the ground.
- **Refused items**: refuses `Queen's Torch` and accepts up to **5** `Celestial Jewels` (a **6th** is refused).

### Healing & Repair {#尸骸修复}

<ComparisonTable label-id="尸骸修复">

| Method | Recovery Effect | Notes |
| :--- | :--- | :--- |
| Feed `Celestial Jewels` (up to 5) | Heals **`1 × jewels` HP** every **5.0 seconds** while active (up to `+5 HP / 5s` at 5) | Drops all stored jewels on ground upon Hibernate or death |
| Give `Salt Crystals` / `Brightshade Husk` | Restores **20%** max HP normally; **30%** after [尸体防腐核心] embalming | Can be delivered via token warp |
| Give `Brightshade Repair Kit` | Restores 100% total durability split evenly across worn [月亮装备] | Can be delivered via token warp |

</ComparisonTable>

### Skill Inheritance & Server Settings {#yue-pet-upgrades}

<span id="同源继承" class="dst-anchor"></span>

- **[灵魂实体专精] II**: doubles [魂魄刻印] stacks applied by standard ranged Ghost Fire (`1 → 2` stacks); detonating grants [闪萤].
- **[彼世的光芒]**: follower Ghost Fire and marks emit light.
- **[本源协调]**: completely immune to [位面实体降格] penalties, will not attack other Lunar/Shadow followers, spares allies from self-AOE, and shares [暗影协同] / [虚影协同].
- **[死体精通]**: unlocks embalming upgrade (`20% → 30%` heal) and `Enlightened Crown` access to [引导信标].

<span id="yue-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangelune: Max Health | `1000` | Maximum Health |
| Friendly Mangelune: Recharge Time | `1×` | Scales cooldowns across regular orders and all 5 Guiding Beacon tactics |
| Friendly Mangelune: Combat Duration | `480 s` | Glass Cutter melee duration (Brightshade Sword is 2×) |

### Death & Drops {#死亡}

Drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Brilliance ×1`, and `Morsel ×1`, ejects stored `Celestial Jewels`, destroys [光辉意志], and **does not refund [被囚禁的虚影]**.

---

## [#引导信标]Guiding Beacon Mode (Enlightened Crown) {#guiding-beacon}

<div class="section-lead">

When the owner has [死体精通], equipping vanilla `Enlightened Crown` on [友善的芒伊月] switches her to **Guiding Beacon mode**: her capabilities grow permanently across three stages with unique crafted equipment types, can be empowered by feeding ordinary or Hostile Flares, and use the 8-slot Guiding Beacon wheel for precision strikes, zone suppression, gestalt reinforcements, and temporary gear drops.

</div>

### Passive Effects & Celestial Jewels {#常态反哺与天体珠宝皇冠联动}

- **Owner recovery & Sanity aura**: Sanity aura multiplies by **1.5×**; while active within **14 units** of the owner, restores the owner every **60–180 seconds** (scaling linearly from 60s up close to 180s at 14 units) — 50% chance to restore Health (1 up to crafted types ÷ 4, rounded down, minimum 1), 50% chance to restore Soul (1 up to crafted types ÷ 2, rounded down, minimum 1).
- **With 5 Celestial Jewels socketed**:
  1. Treats the area within **14 units** as a constant Lunacy zone while active (placing players into Lunacy; expands to 40 / 25 units during flare empowerment);
  2. Grants **Gestalt pack-aggro protection** to the true owner within **14 units** — when wild surface or Cave Inimical Gestalts are attacked and call allies within 15 units (pack aggro), it never splashes onto the owner;
  3. Any player or follower wearing an Enlightened Crown with 5 Celestial Jewels **cleanses and blocks [月光灼烧]** live (note: does not block [位面实体降格] or Lunar Energy Tiles ([月夷焦土]));
  4. Raises Cave ordinary-flare empowerment success from the default 50% to **100%**.
(Player-worn `Enlightened Crown` rules for extending [位面实体降格] with Celestial Jewels do not apply to the follower; see [Enlightened Crown & Celestial Jewel Interactions](/en/mechanics/equipment#启迪之冠与天体珠宝联动).)

### Crafted Equipment Types & Growth (Calculator) {#装备制作三阶永久成长试算}

Counts unique wearable equipment types personally crafted by the player (hand/head/body/back/neck; excludes temporary airdrop gear; **persists across skill resets, hibernation, and character swaps**) at **0.5%** each across three stages:

1. **1–80 types**: tactic cooldown reduction — **0.5%** per 1 type crafted, capping at **−40%** at 80 types;
2. **81–160 types**: tactic Soul-cost reduction — **0.5%** per 1 type past 80, capping at **−40%** at 160 types;
3. **161+ types**: uncapped power boost — **+0.5%** per 1 type past 160 (scales Zenith strikes/sweeps, Fixed Star volleys, and [增援型敌意虚影·耀斑] HP and all-range damage).

Adjust the slider and Stationary Channeling toggle below to update live effective cooldowns, Soul costs, and damage across both the **Guiding Beacon wheel** and the **five-tactic three-tier table**:

<BeaconGrowthCalc
  v-model="beaconCount"
  v-model:channeling="beaconChanneling"
  @stats-change="onBeaconStatsChange"
/>

### Guiding Beacon Wheel & Flare Empowerment {#北冕弧-8-格战术轮盘与双阶信号弹强化}

Feed flares to Friendly Mangelune while Channeling to activate higher tactical tiers (stopping Channeling or getting interrupted within the ~**0.9-second** fuse refunds the flare intact):

| Tier | Fed Item | Duration & Zone | Surface / Cave Odds | Special Effect |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1 · Enlightened** | `Flare` | **60 s** · 40-unit Lunacy zone | Surface 100% / Cave 50% (**100% with 5-jewel crown**) | Unlocks Enlightened tier across all five tactics |
| **Tier 2 · Revelation** | `Hostile Flare` | **180 s** (with 180s cooldown) · 25-unit Lunacy zone | **100% Surface & Caves** | **Detonation instantly refills Zenith (3/3) and Halo (3/3)**; unlocks Revelation tier for Heavenly Host / Godsend / Fixed Star; refuses ordinary Flares while active so they cannot overwrite it |

<MediaCard position="center"
  src="/mechanics/beacon-wheel-8.webp"
  caption="Friendly Mangelune wearing a 5-Celestial-Jewel Enlightened Crown with the 8-slot Guiding Beacon wheel and detailed tooltip"
  width="680px" :intrinsic-width="960" :intrinsic-height="480" loading="lazy" />

<CommandWheel
  v-model="selectedBeaconCmd"
  :slots="beaconWheelSlots"
  icon-set="yue-tactics"
  title="Guiding Beacon · 8-Slot Wheel"
  subtitle="Select a slot for live effective parameters synced with the calculator above"
/>

### Three-Tier Comparison of the Five Tactics {#beacon-tactics-matrix}

<span id="def-增援型敌意虚影·耀斑" class="dst-anchor"></span>

<TierComparison
  :rows="beaconTierRows"
  :active-id="selectedBeaconCmd"
  :live-hint="`Live preview: ${beaconCount} crafted · ${beaconChanneling ? 'Channeling ×2' : 'Standard ×1'}`"
  left-column-label="Tactic & Live Stats"
  @select="id => { selectedBeaconCmd = id }"
/>

<div class="archive-media-pair">

<MediaCard position="inline" manual
  src="/videos/beacon-zenith-sweep.webm"
  caption="Enlightened Zenith two-point chain: 7-column Orbital Laser sweep over 24 units (no Lunar Energy Tiles)"
  width="100%" :intrinsic-width="640" :intrinsic-height="360" />

<MediaCard position="inline" manual
  src="/videos/beacon-fixed-star.webm"
  caption="Fixed Star of Revelation: 14-unit Greater Gestalt suppression zone, support meteors, and 8-beam converging spiral Orbital Laser"
  width="100%" :intrinsic-width="640" :intrinsic-height="360" />

</div>

### [#天启专属护甲]Two Exclusive Armors from Godsend of Revelation {#天启专属护甲}

<span id="def-W.A.R.B.I.S.盔甲·加速" class="dst-anchor"></span><span id="def-亮茄盔甲·侵袭" class="dst-anchor"></span><span id="def-侵袭型虚影" class="dst-anchor"></span>

Casting Godsend under Tier 2 (Revelation) guarantees a **50% / 50%** drop of one of two **480-second**, **indestructible** exclusive temporary armors (also unwrappable and unusable as recipe ingredients):

<ComparisonTable label-id="天启专属护甲">

| Exclusive Armor | Defense & Lifetime | Core Mechanics & Triggers |
| :--- | :--- | :--- |
| **[W.A.R.B.I.S.盔甲·加速]** | **80%** physical reduction · **5** planar def · electric immune · indestructible · **480 s** | • **Combat stacks**: landing a hit puts you in combat for 12s (1 stack on first hit, +1 stack every 12s in combat up to **3 stacks**; decays −1 stack every 6s after 12s out of combat).<br>• **Directional speed & surge**: moving toward nearest combat target (`≤ 90°`) grants **+12%** speed per stack, moving away (`> 90°`) **+6%** per stack; each hit grants **+50%** omnidirectional speed for **1.0 s** (peak **+86%**).<br>• **No collision at 3 stacks**: ignores collision with normal obstacles and creatures (can pass through trees, structures, players, and bosses, though not ocean water). |
| **[亮茄盔甲·侵袭]** (summons [侵袭型虚影]) | **85%** physical reduction · **15** planar def (10+5) · **0.85×** Lunar-aligned damage taken · keeps vanilla Brightshade thorns · indestructible · **480 s** | • **Counter trigger**: taking **pre-armor physical damage > 20** from a non-Brightshade / non-lunar-gestalt source while actually taking damage (**6.0s** internal CD) summons an [侵袭型虚影] that blinks repeatedly and dashes through the attacker:<br>1. **Shadow Creatures**: **30 planar damage** + [月光灼烧] + [位面实体降格];<br>2. **Lunar-mutatable ordinary mobs / lunar followers / mutated corpses** (non-boss, current HP `≤ 1000`): **instant execution** (and blocks secondary lunar corpse mutation);<br>3. **Bosses (epic), HP `> 1000`, or non-mutatable mobs**: **50 physical + 15 planar damage**, knocking back other enemies within **4 units**. |

</ComparisonTable>
