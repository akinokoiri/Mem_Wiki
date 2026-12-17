---
pageClass: ink-archive archive-enemies
title: Friendly Mangmire & Soul Chessmaster
description: "Friendly Mangmire's standard form, four-tier Shadow Level scaling (planar marks at Lv.9, 100% inheritance at Lv.10, Soul discount at Lv.15, uncapped wisp damage past Lv.15), Pioneer Will wheel and shadow/body dossiers, plus the Soul Chessmaster form."
outline: [2, 3]
prev:
  text: Friendly Mangelune & Guidance Beacon
  link: /en/mechanics/yue-pet
next:
  text: Symbiotic Brightshade & Understudy's Masque
  link: /en/mechanics/symbionts
---

<script setup>
import CommandWheel from '../../.vitepress/theme/components/CommandWheel.vue'
import SageGrowthCalc from '../../.vitepress/theme/components/SageGrowthCalc.vue'
import { ref } from 'vue'

const selectedNormalCmd = ref('summon')
const selectedSageCmd = ref('gamma')

const pioneerWheelSlots = [
  {
    id: 'summon',
    slotType: 'center',
    name: 'Summon / Dismiss (All Shadows)',
    meta: 'Base 25 × cost mult (−40% at Shadow Lv.15)',
    tag: 'Center Slot',
    summary: 'Summons 1 Friendly Erimgnam beside Mangmire (cap 2 normally, 4 while Headed Out); once full, switches to Dismiss (All Shadows) and refunds Soul based on each shadow\'s actual paid Soul and remaining HP ratio.',
    metrics: [
      { label: 'Unit Cost', value: 'Base 25 × cost mult Soul (−8%/lv at Shadow Lv.11–15, down to 15 × cost mult at Lv.15)' },
      { label: 'Shadow Cap', value: '2 (4 while Headed Out)' },
      { label: 'Damage Transfer', value: 'Shadow damage does not affect Mangmire' },
    ],
    details: [
      'Dismissing a shadow refunds based on the actual Soul paid when summoned and its remaining HP ratio (full HP refunds the full paid Soul; when injured, floors "paid Soul at 1× cost × remaining HP ratio" first, then multiplies by the summon cost mult).',
    ],
  },
  {
    id: 'split',
    angle: -30,
    name: 'Head Out / Regroup',
    meta: 'Base 50 × cost mult (−40% at Shadow Lv.15)',
    highlight: 'brass',
    tag: 'Inner Ring',
    summary: 'Detaches or recalls Friendly Mangmire\'s Body (Head Out requires an unbroken Shadow-Level weapon, stored with no durability cost while detached); raises shadow cap to 4 and fires head Ghost Fire while Alert or holding an attack target.',
    metrics: [
      { label: 'Cost / Refund', value: 'Base 50 × cost mult Soul (down to 30 × cost mult at Shadow Lv.15; full paid Soul refunded on Regroup)' },
      { label: 'Damage Transfer', value: 'Body loses no HP itself; transfers a flat 50% of post-mitigation damage taken (incl. fire) directly to Mangmire' },
      { label: 'Head Ghost Fire', value: '~7s first shot, then every 6s · locks onto current target' },
    ],
    details: [
      'Recalling the body automatically dismisses shadows above the normal cap of 2, refunding based on each shadow\'s actual paid Soul and remaining HP ratio.',
      'Swapping helmets or body armor while Headed Out does not recall the body; giving a new hand item returns the stored weapon and stores the new one while the body stays on the field (only equipping Sage\'s Masque or using Regroup recalls the body).',
    ],
  },
  {
    id: 'dismiss',
    angle: 90,
    name: 'Dismiss',
    meta: '14u around owner · 3u circle',
    tag: 'Inner Ring',
    summary: 'Click within 14 units around the owner using a 3-unit circle to dismiss shadows inside (can dismiss multiple at once), refunding based on each shadow\'s actual paid Soul and remaining HP ratio (full HP refunds full paid Soul).',
    metrics: [
      { label: 'Order Radius', value: '14 units around owner / 3-unit circle' },
    ],
  },
  {
    id: 'fight',
    angle: 150,
    name: 'Combat (Standby) / Combat (Alert)',
    meta: '14u · Standby / Alert / Focus',
    tag: 'Outer Combat',
    summary: 'Within 14 units around the owner (3-unit circle): click an enemy to focus fire, click yourself or Mangmire to clear aggro and hold fire for 4s, or click empty ground to toggle Combat (Standby) and Combat (Alert).',
    metrics: [
      { label: 'Alert Stance', value: '16-unit follow / 14-unit stationed; defends self & guards owner, clears hostile monsters & lunar creatures (ignores neutrals)' },
      { label: 'Standby Stance', value: 'No auto-guard, no initiation, no chase when hit (attacks manually selected targets only); Mangmire\'s main body alone still fires 1 counter Ghost Fire when hit from >4 units (1s CD)' },
    ],
    details: [
      'Focus-fire lock holds up to 5s if the target turns temporarily untargetable; clicking within ≤2 units of your own feet always prioritizes cease-fire, while clicking near both Mangmire and an enemy resolves to whichever is closer.',
      'Dropping the token stations her in place under her current stance (Alert deploys a 14-unit guard ring).',
      'Freezing Mangmire\'s main body grays out and locks all commands on both wheels.',
    ],
  },
  {
    id: 'work_gather',
    angle: 30,
    name: '7 Labor Commands',
    meta: '14-unit radius',
    tag: 'Outer Labor (7 Slots)',
    summary: 'Seven separate wheel slots — Chop, Mine, Dig, Hammer, Collect, Pick, Till — Mangmire stations at the chosen spot while her body and shadows work within 14 units around her.',
    metrics: [
      { label: 'Work Scope', value: '14-unit radius · 9-slot inventory' },
      { label: 'Low-HP Halt', value: 'Auto-stops when Mangmire\'s main body reaches ≤25% HP' },
      { label: 'Fully Corrupted King\'s Staff', value: '1.5× work per swing on Chop/Mine/Dig/Hammer; Pick/Harvest skip long channeling, 1.5× speed on Pick/Harvest/pickup' },
    ],
    details: [
      '"Pick" leaves player-planted flowers alone, collects finished Drying Rack and Crock Pot items, and harvests Bee Boxes and Sea Weed without aggro; "Collect" picks up regular ground gear (skipping irreplaceables, heavies, bundles, traps, backpacks, etc.).',
      'Incidental pickup within 6 units during other jobs skips gear, table decor, live creatures, and bundles; all jobs skip burning/smoldering targets, and Till also avoids within 1.5 units of them.',
      'Idle waiting or having no available tasks triggers zero Shadow Overload; while working, Mangmire’s Health drops by 0.45 per second for each unit actively working. Work stops automatically at ≤25% Health.',
    ],
  },
  {
    id: 'hibernate',
    angle: 210,
    name: 'Hibernate',
    meta: 'Destroys token · Refunds Herald',
    tag: 'Inner Ring',
    summary: 'Destroys the bound token and reverts into a matching-freshness Mangem\'s Corpse; shadows and the body dissipate, dropping Hostless Herald ×1 plus all carried gear and items; haunting the token as a ghost also forces Hibernate.',
    metrics: [
      { label: 'Refunded Items', value: 'Hostless Herald ×1 & all carried items' },
    ],
  },
]

const sageWheelSlots = [
  {
    id: 'summon',
    slotType: 'center',
    wheelLabel: 'Summon / Dismiss',
    name: 'Summon / Dismiss (All Shadows)',
    meta: '40s × CD mult',
    tag: 'Center Slot',
    summary: 'Summons 4 permanently invincible, untargetable tactical shadows that run into a 14-unit diamond around the enemy once a target is set; dismissing refunds 25 × cost mult Soul per shadow and starts the re-summon cooldown.',
    metrics: [
      { label: 'Summon Cost', value: '100 × cost mult Soul' },
      { label: 'Resummon CD', value: '40s × CD mult after all leave' },
      { label: 'Formation', value: '14-unit diamond (45°/135°/225°/315°)' },
    ],
    details: [
      'Clicking "Dismiss (All Shadows)" ends Long Think immediately, clears on-field wisps (without refunding Health), and starts the 40s × CD mult re-summon cooldown.',
      'Whenever Sage\'s Masque is equipped (including re-equipping after removal), all 7 board commands and the 40-second shadow re-summon cooldown enter their full cooldown first.',
    ],
  },
  {
    id: 'fight',
    angle: -90,
    wheelLabel: 'Target',
    name: 'Target',
    meta: '35u · 3u circle',
    tag: 'Slot 1',
    summary: 'Click an enemy within 35 units around the owner using a 3-unit circle (the target must also be within 35 units of Mangmire\'s main body) to lock onto it and deploy the diamond chessboard; click empty ground to clear the target and recall on-field wisps to refund Health.',
    metrics: [
      { label: 'Order Radius', value: '≤35 units from both owner & Mangmire / 3-unit circle' },
      { label: 'Recall HP Refund', value: '100% of the Health paid for each wisp' },
    ],
    details: [
      'Preserves lock up to 5s if the target turns temporarily untargetable from blinking, etc.; cannot switch to another enemy during Long Think.',
      'On recall, patrolling wisps finish their current leg (rerouting to the nearest Mangmire or shadow if the node becomes invalid), while "Check" charging wisps reach their target spot first before returning nearby; both standard and Mark-state wisps refund 100% of actual Health paid.',
    ],
  },
  {
    id: 'gamma',
    angle: -50,
    wheelLabel: 'Initiative',
    name: 'Initiative',
    meta: '15s base',
    highlight: 'brass',
    tag: 'Slot 2 · Burst Refill',
    summary: 'Spends Mangmire\'s current Health to immediately refill wisp stock up to "normal cap + 1" (fires a salvo afterward if a combat target is active, or stores them in reserve if none; never fatal).',
    metrics: [
      { label: 'Base Cooldown', value: '15s × CD mult (−40% at max growth)' },
      { label: 'Refill Cap', value: 'Up to wisp reserve cap + 1' },
    ],
    details: [
      'Pays for as many wisps as current Health allows when short of full; does not enter cooldown if not even 1 wisp can be replenished.',
    ],
  },
  {
    id: 'strike',
    angle: -10,
    wheelLabel: 'Check',
    name: 'Check',
    meta: '10s × CD mult · 35u',
    tag: 'Slot 3 · Focused Surge',
    summary: 'Orders airborne wisps on the field (and unlaunched wisps in the current salvo) to lock their current clean or Mark state and charge together toward a chosen spot within 35 units around the owner, boosting airborne wisp flight speed to 1.5×.',
    metrics: [
      { label: 'Cooldown', value: '10.0s × CD mult (unaffected by growth CDR)' },
      { label: 'Surge Speed', value: 'Airborne 10.5 / salvo awaiting launch 7.0' },
    ],
    details: [
      'Already-airborne wisps accelerate to 10.5, while unlaunched wisps in the salvo queue still fly at 7.0 once fired; keeps the current combat target, and wisps in reserve or created afterward do not join.',
      'During combat, wisps dissipate upon reaching the charge spot; if combat ends along the way (target dies/vanishes or you click empty ground to clear the target), wisps reach the spot first and then return to the nearest Mangmire or shadow to refund Health.',
    ],
  },
  {
    id: 'mark',
    angle: 30,
    wheelLabel: 'Promote: Mark',
    name: 'Promote: Mark / Promote: Takeback',
    meta: '3s × CD mult toggle',
    tag: 'Slot 4 · Piercing Marks',
    summary: 'Turns wisps rose-red and piercing: passing through enemies spends 5 bounces to apply 1 Soul Mark and deal 0.5× standard wisp direct damage without detonating marks.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s × CD mult' },
      { label: 'Mark Cost', value: '5 bounces per stack (<5 spends 2 bounces to pass through harmlessly)' },
    ],
    details: [
      'Once Resurrected Types reaches 12, applied Soul Marks upgrade to planar marks; click "Promote: Takeback" again to switch back to cyan detonation mode.',
    ],
  },
  {
    id: 'longthink',
    angle: 70,
    wheelLabel: 'Long Think',
    name: 'Long Think / End Long Think',
    meta: '40s × CD mult + 3s on end',
    highlight: 'brass',
    tag: 'Slot 5 · Extend Detonation Delay',
    summary: 'Usable whenever the locked target is alive (no existing marks required): Mangmire and her shadows hold position indefinitely, pausing mark decay on that target and extending delayed detonation from 3.0s to 6.0s (adds +10 burst damage per participating standard wisp if still holding Long Think on that target when the window settles).',
    metrics: [
      { label: 'CD / Root', value: '40s × CD mult starts on cast + fixed 3s on end (no max duration)' },
      { label: 'Detonation Delay', value: '3.0s → 6.0s (+10 burst dmg per participating wisp)' },
    ],
    details: [
      'While active, the wheel slot shows a purple active highlight, hovering displays live exit cooldown ("cooldown on end: X.Xs"), protected marks show ∞ on the status bar, and multiple chessmasters hold independent mark preservation.',
      'Cannot switch to another enemy while rooted, though "Transpose" remains usable (freezing Mangmire does not interrupt Long Think).',
      'Click again to end manually; also ends automatically (applying the +3s exit cooldown) if the target dies/vanishes, shadows are dismissed, or the masque is removed.',
    ],
  },
  {
    id: 'hibernate',
    angle: 110,
    wheelLabel: 'Hibernate',
    name: 'Hibernate',
    meta: 'Destroys token · Refunds Herald',
    tag: 'Slot 6',
    summary: 'Destroys the bound token and reverts into a matching-freshness Mangem\'s Corpse; shadows and on-field wisps dissipate, dropping Hostless Herald ×1, Sage\'s Masque, and all carried gear and items.',
    metrics: [
      { label: 'Progress Saved', value: 'Slain Resurrected Types are permanently kept after hibernation & skill resets' },
    ],
  },
  {
    id: 'beta',
    angle: 150,
    wheelLabel: 'Sacrifice',
    name: 'Sacrifice',
    meta: '3s × CD mult toggle',
    tag: 'Slot 7 · Wisp Guard',
    summary: 'While guarding, hits on Mangmire\'s main body consume airborne wisps on the field before armor to block physical and planar damage: 20 per wisp normally, doubling to 40 when pre-hit Health is ≤25%.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s × CD mult' },
      { label: 'Block / Wisp', value: '20 (40 at ≤25% HP)' },
    ],
    details: [
      'Patrolling, "Check" charging, and auto-returning wisps can all block, spending the wisp with the fewest remaining bounces first (rounded up; unlaunched reserve wisps do not participate); fully blocked hits cost zero mask or armor durability.',
    ],
  },
  {
    id: 'alpha',
    angle: 190,
    wheelLabel: 'Fall Back',
    name: 'Fall Back',
    meta: '10s base',
    tag: 'Slot 8 · Recall Sweep',
    summary: 'Redirects all normally patrolling wisps on the field (excluding "Check" charging and auto-returning wisps; applies to both clean and Mark states) straight back toward Mangmire, hitting enemies along the way before re-entering formation.',
    metrics: [
      { label: 'Base Cooldown', value: '10s × CD mult (−40% at max growth)' },
      { label: 'Bounce Cost', value: '−1 bounce per redirected patrolling wisp (dissipates in place if its last bounce is spent)' },
    ],
  },
  {
    id: 'swap',
    angle: 230,
    wheelLabel: 'Transpose',
    name: 'Transpose',
    meta: '10s · ~0.9s invincibility',
    highlight: 'brass',
    tag: 'Slot 9 · Blink / Swap',
    summary: 'Click ground within 14 units around Mangmire to blink alone, or click a friendly shadow within 35 units around the owner to swap positions; usable even during hit-stun to break free, indiscriminately extinguishing fires within 4.8 units at both takeoff and landing (incl. Campfire and Fire Pit).',
    metrics: [
      { label: 'Base Cooldown', value: '10s × CD mult (−40% at max growth)' },
      { label: 'Range', value: '14u around Mangmire (ground) / 35u around owner (shadow swap)' },
      { label: 'Invincibility', value: 'Invincible throughout teleport (~0.9s)' },
    ],
  },
]
</script>

# [#友善的荒尹沐]<DSTIcon icon="shadowmem_pet" />Friendly Mangmire & Soul Chessmaster {#友善的荒尹沐}

<SectionRail :items="[
  { id: 'shadow-pet-attributes', label: 'Stats & Mode Switch' },
  { id: 'def-先驱意志', label: 'Pioneer Will Wheel' },
  { id: 'shadow-pet-costs', label: 'Overload & Gear Inheritance' },
  { id: '随从工作模式', label: 'Work, Combat & Care' },
  { id: 'def-友善的沐尹荒', label: 'Shadow & Body Files' },
  { id: 'sage-tactics', label: 'Soul Chessmaster' }
]" />

When a free [芒芒的坟墓] follower slot is available in the current world (occupying 1 shared slot), give [无主的先驱] (compatible with legacy [被侵蚀的虚影]) to a grounded [芒芒的尸体] to awaken [友善的荒尹沐] and receive her bound token [先驱意志]. See [Followers Overview](/en/mechanics/followers#follower-lifecycle) for follower slots, hibernation refunds, and shared guard rules.

## Base Stats & Mode Switching {#shadow-pet-attributes}

<CreatureDossier 
  title="Friendly Mangmire"
  image="/shadowmem_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable in server settings)', icon: '/icons/icon_health.webp' },
    { label: 'Standard Speed', value: 'Walk 2.4 / Run 4.0 (1.3× for all units while holding an unbroken King\'s Staff)' },
    { label: 'Shadow Level Scaling', value: 'Lv.1–10: body & shadows inherit Mangmire\'s gear stats at +10%/lv (planar marks at Lv.9, 100% cap at Lv.10); Lv.11–15: −8%/lv summon/Head Out cost (up to −40%); >Lv.15: +10%/lv direct wisp dmg (uncapped)' },
    { label: 'Head Ghost Fire', value: 'While Headed Out in combat: 1 shot every 6s (~7s first shot), 5 base bounces (10 with Soul Entity Mastery II; Shadow Level >15 grants +10%/lv direct damage)' },
    { label: 'Ranged Counterattack', value: 'Hit from >4 units (1.0s CD): fires speed-24.5 high-speed Ghost Fire (30-unit range; benefits from >Lv.15 +10%/lv direct wisp damage in standard form)' },
    { label: 'Shadow Overload', value: 'Idle or out of combat: 0 drain; fighting or working: loses 0.45 Health per second per active unit', icon: '/icons/icon_health.webp' },
    { label: 'Sanity Aura', value: 'Mangem owner +6.25/min · Other owner 0 · Non-owner -25/min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Standard Role', value: 'Leads 2–4 Friendly Erimgnams and detached body across 7 jobs within 14 units, or fights together' },
    { label: 'Soul Chessmaster Switch', value: 'Optional gameplay branch, not a strict upgrade: after the owner learns Corpse Mastery, equipping Sage\'s Masque dismisses normal shadows & body and switches to the Soul Chessmaster wheel (10 commands); see the Soul Chessmaster section at the end' },
    { label: 'Traits', value: 'Explosion resistance, freeze resistance, immune to sleep\nFreezing locks all commands on both wheels\nRefuses Queen\'s Torch' },
  ]"
/>

## [#先驱意志]Pioneer Will Wheel {#先驱意志}

[先驱意志] is bound to [友善的荒尹沐], combining wheel commands, status inspection, and remote gear warping:

<div class="archive-rules">

- **Wheel & freeze lock** — **Right-click** the token to open the **12-command** wheel. While Mangmire's main body is frozen, all commands on both the standard and [魂魄棋手] wheels gray out and lock, automatically canceling any active targeting reticle.
- **Tile indicators & Info Overlay** — By default the inventory tile shows her live Health percentage at the bottom, and switching [Companion Bond Info](/en/mechanics/interface#bond-tile-info) to `Detailed (health + status)` adds live shadow or on-field wisp counts at the top (no armor durability bars are shown). When the owner **left-click** inspects the follower (including her detached body) or token, the screen [Info Overlay](/en/mechanics/interface#info-overlay) pops up live Health, four-tier Shadow Level scaling, Shadow Overload, and stance details.
- **Remote gear warp** — Give gear with [暗影等级] (including play masks and `Sage's Masque`), `Dreadstone`, or [尸体防腐核心] to the token to send them to Mangmire remotely, returning replaced gear directly to your inventory. Feed `Salt Crystals` to her in person; `Queen's Torch` is always refused.

</div>

<span id="轮盘菜单-1" class="dst-anchor"></span><span id="def-解散" class="dst-anchor"></span><span id="def-工作命令" class="dst-anchor"></span><span id="def-战斗(友善的荒尹沐)" class="dst-anchor"></span>

<CommandWheel
  v-model="selectedNormalCmd"
  :slots="pioneerWheelSlots"
  icon-set="shadow-pioneer"
  title="Pioneer Will Wheel · 12 Commands"
  subtitle="Center summon/dismiss, 3 inner management slots, Combat, and 7 outer labor commands"
/>

## Shadow Overload, Summoning & Gear Inheritance {#shadow-pet-costs}

### Summoning, Head Out & Safe Gear Swaps {#shadow-pet-summon}

Both summoning shadows and activating "Head Out" cost [灵魂值] (Shadow Levels **11–15** reduce cost by **−8%** per level, reaching **−40%** at level **15**); dismissing or regrouping always refunds based on the **actual Soul paid** when that unit was summoned:

<div class="archive-rules">

- **Summon & dismiss shadows** — Costs `25 × summon cost multiplier` Soul per shadow (default **25**, down to `15 × summon cost multiplier` at Shadow Level **15**), capped at **2** normally and **4** while Headed Out. Dismissing refunds Soul based on each shadow's paid Soul when summoned and its remaining HP ratio (full refund of paid Soul at full HP; when injured, floors "**1×**-cost paid Soul × remaining HP ratio" first, then multiplies by the summon cost multiplier), and the wheel's "Dismiss" can clear multiple shadows inside a **3-unit** circle within **14 units** around the owner.
- **Head Out** — Base cost `50 × summon cost multiplier` Soul (down to `30 × summon cost multiplier` at Shadow Level **15**); requires Mangmire to hold an unbroken [暗影等级] weapon. While detached, the weapon is stored with zero durability loss and the shadow cap rises to **4**.
- **Regroup** — Recalls the body at any time regardless of weapon state, **refunding the full actual Soul paid** for Head Out; if more than **2** shadows are on the field, excess shadows are dismissed automatically with Soul refunded by each shadow's paid Soul and remaining HP ratio.
- **Safe gear swaps while Headed Out** — Swapping helmets or body armor neither recalls the body nor releases the stored weapon; giving a new hand item returns the previously stored weapon and stores the new one while the body stays on the field. Only equipping `Sage's Masque` or using "Regroup" recalls the body.

</div>

### [#暗影负载]Shadow Overload & Damage Transfer {#shadow-pet-feedback}

- **Shadow Overload (no drain while idle)**: idle waiting, out-of-combat states, and having no available tasks drain zero HP. Only while **fighting** (counting all living on-field shadows and body) or **working** (counting only units actively performing a job), Mangmire’s <StatRate stat="health">Health drops by <strong>0.45</strong> per second</StatRate> for each active unit. The drain pauses outside player loading range.
- **Automatic low-HP work halt**: if work drain drops Mangmire to **`≤ 25%`** of max HP, she **automatically stops working**, and new labor commands cannot be issued while at `≤ 25%` HP; combat Shadow Overload has no HP floor and can be fatal.
- **Damage transfer**: [友善的沐尹荒] (default 250 HP) takes damage independently and **never transfers damage to Mangmire**. [身体(友善的荒尹沐)] loses no HP itself (still benefiting from inherited armor and planar defense) and directly transfers a flat **50%** of its post-mitigation damage (including burning and fire damage) to Mangmire's main body on every hit (without applying secondary armor mitigation on the main body).

### Shadow Level Inheritance & Four-Tier Scaling {#人偶武装·收集}

<span id="def-注能消耗" class="dst-anchor"></span>

In standard form, total [暗影等级] across Mangmire's unbroken gear drives four live scaling tiers (updating immediately on gear swaps):

<div class="archive-stack-table">

| Shadow Level | Scaling Stage | Values & Boundaries |
| :--- | :--- | :--- |
| **Lv.1–10** | Gear Stat Inheritance | Detached [身体(友善的荒尹沐)] and standard shadows ([友善的沐尹荒]) inherit weapon and armor stats from Mangmire's worn gear at **+10%** per level, reaching the **100%** full inheritance cap at level **10** (minimum physical damage **20**; Mangmire's own worn armor always applies in full) |
| **≥ Lv.9** | Body & Shadow Planar Marks | Melee attacks by summoned shadows ([友善的沐尹荒]) and detached [身体(友善的荒尹沐)] automatically apply **planar [魂魄刻印]** (without requiring the held weapon itself to deal planar damage) |
| **Lv.11–15** | Summon & Head Out Discount | Past level **10**, reduces Summon Shadow and Head Out Soul costs by **−8%** per level, capped at **−40%** at level **15** (base `15 / 30 × summon cost mult`; dismissing and Regroup refund based on actual paid Soul) |
| **> Lv.15** | Uncapped Direct Wisp Damage | Past level **15**, boosts direct-hit damage of standard-form head bouncing Ghost Fires and ranged counter-wisps by **+10%** per level with **no level cap** (stacks additively on base Ghost Fire direct damage, e.g. **1.5×** at level **20**) |

</div>

<div class="archive-rules">

- **Special masks & counted gear** — Alongside innate gear Shadow Levels (including the hand weapon stored during Head Out; for example, a maxed [电锯惊魂] grants up to **5** levels), `Halfwit's Masque` and `Toady's Masque` each count **+2**, and `Sage's Masque` counts **+3**.
- **King's Staff bonuses & Red Gem fire safety** — Vanilla `King's Staff` grants its innate **4** Shadow Levels plus **1.3×** team move speed when uncorrupted, and adds **+6** more when **fully corrupted** (**10** total — enough on its own for **100%** inheritance and Lv.**9** planar marks — while boosting [labor efficiency](#shadow-pet-staff)). When holding a `King's Staff` socketed with a `Red Gem`, Friendly Mangmire automatically suppresses its fire-projectile attacks, keeping the move speed, Shadow Level, and labor bonuses without igniting nearby structures or supplies.
- **Inheritance formulas** Hits on the body and shadows cost zero durability on Mangmire's armor and do not copy lifesteal or set bonuses:
  - **Physical Damage**: held weapon physical damage × Inheritance (minimum **20**)
  - **Planar Damage**: held weapon planar damage × Inheritance ([身体(友善的荒尹沐)] also gains `+0 / +12 / +24` bonus planar damage on Triple Slash hits 1/2/3)
  - **Physical Mitigation**: higher mitigation of head or body armor × Inheritance
  - **Planar Defense**: (head planar defense + body planar defense) × Inheritance + base planar defense from server settings

</div>

## Labor, Combat, Care & Skills {#随从工作模式}

### Labor & King's Staff Speedup {#_7-项-14-码劳作与国王魔杖加速}

The outer ring of the [Pioneer Will wheel](#先驱意志) provides **7** separate labor commands: **Chop, Mine, Dig, Hammer, Till, Pick, and Collect**. After you select a target location, Mangmire stands guard on site while her body and shadows share the work within **14 units**; active labor drains her Health and [stops automatically at 25%](#shadow-pet-feedback).

<div class="archive-illustrated work-guide">

<MediaCard position="inline" manual
  src="/videos/shadowmem-pet-work.webm"
  caption="Friendly Mangmire leading her body and shadows in shared labor within a 14-unit ring"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

<div class="archive-rules">

- **Pick** Pick plants and collect finished goods from Drying Racks and Crock Pots. Harvest Bee Boxes and Sea Weed without drawing aggro. Leave player-planted flowers alone.
- **Collect** Pick up drops, **including regular gear**. Skip irreplaceable items, heavy objects, bundles, traps, and backpacks.
- **Other jobs** Pick up drops within **6 units** but **skip gear**, table decorations, live creatures, and bundles.
- **Fire** All jobs skip burning or smoldering targets. Till also avoids ground within **1.5 units** of them.

</div>
</div>
</div>

<div class="archive-columns">
<div>

#### Retrieving items and removing gear {#shadow-pet-retrieve}

**Right-click Mangmire** to retrieve stored items. A further right-click removes gear only after her inventory is empty.

- Gathered items go into Mangmire’s **9 inventory slots**. Her [body and shadows](#shadow-pet-units) each have 1 temporary slot for carrying items.
- `Sage's Masque` comes off last. Once only the masque remains, right-click for a prompt, then **right-click again within 5 seconds** to remove it.

</div>
<div>

#### Fully Corrupted King's Staff Labor Bonuses {#shadow-pet-staff}

Beyond granting **1.3×** squad movement speed while unbroken, a **fully corrupted** `King's Staff` adds two labor speedups:

- **Chopping, mining, digging, and hammering** do **1.5×** as much work per swing while swing speed stays the same.
- **Picking, harvesting, and picking up items** run **1.5×** as fast, and picking and harvesting skip the long animation.

</div>
</div>

### Combat, Head Ghost Fire & Ranged Counterattack {#shadow-pet-combat}

<span id="灵魂掌握" class="dst-anchor"></span><span id="shadow-pet-empower" class="dst-anchor"></span>

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-pet-combat.webm"
  caption="Friendly Mangmire Head Out combat: body and shadows stacking marks while the head fires homing Ghost Fire"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

In standard form, **every melee hit from shadows and the detached body applies 1 stack of [魂魄刻印]** (upgrading to planar [魂魄刻印] at **`≥ 9`** total Shadow Levels); during Head Out, **while in Alert stance or holding a locked attack target**, the remaining head fires homing Ghost Fire to detonate marks (staying silent in Standby with no selected target):

- **Combat (Standby)**: stays peaceful and does not chase when hit, **attacking only targets manually selected via the wheel**.
- **Combat (Alert)**: automatically guards you and clears hostile monsters and Lunar creatures within **16 units** (**14 units** when stationed by dropping the token), leaving neutrals alone (see [Followers Overview](/en/mechanics/followers#common-command) for targeting details).
- **Ranged Counterattack**: in any stance, when **Mangmire's main body** is hit from **`> 4` units** away, she immediately fires back **1** high-speed Ghost Fire (her detached body and standard shadows have no ranged counterattack; **1-second** cooldown, base damage from [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印), default **10**, gaining **+10%** direct-hit damage per Shadow Level past **15**).

</div>
</div>

<div class="archive-cards" style="clear: both">
<div>

[友善的沐尹荒]: Outer Orbit Ambush

In combat, orbits **14 units** around the **enemy** at a safe outer distance (pulling back within **10 units** of **Mangmire's main body** first if separated by more than **16 units**) and takes turns blinking in to ambush the target on her schedule. Strikes more frequently as active shadow count rises or Mangmire's HP drops.

</div>
<div>

[身体(友善的荒尹沐)]: Close Melee Pursuit

During Head Out, stays in close range using Sweep, Dash, and a Triple Slash with bonus planar damage, blinking to chase every **6 seconds** whenever past **4 units** from its target (see [dossiers below](#shadow-pet-units) for hitboxes). Routine blinks during work, pursuit, or shadow ambushes leave campfires lit — only the Chessmaster's Transpose puts out fires.

</div>
<div>

Remaining Head: Homing Ghost Fire

During Head Out, **while in Alert stance or holding a target**, the remaining head fires **1** homing Ghost Fire every **6 seconds** (first shot around **7 seconds**; silent in Standby with no target). Starts at **5** bounces, rises to **10** with [灵魂实体专精] II, and gains **+10%** direct-hit damage per Shadow Level past **15** (uncapped).

</div>
</div>

### Healing, Status Protection, Skill Inheritance & Server Settings {#shadow-pet-care}

<span id="尸骸修复-1" class="dst-anchor"></span><span id="面具生物" class="dst-anchor"></span><span id="-3" class="dst-anchor"></span>

<ComparisonTable label-id="尸骸修复-1">

| Method | Recovery Effect | Notes |
| :--- | :--- | :--- |
| **Feeding `Salt Crystals` / `Dreadstone`** | Restores **20%** max HP; rises to **30%** after [尸体防腐核心] upgrading | `Dreadstone` can be given in person or warped via the token; give `Salt Crystals` in person |
| **Wearing `Halfwit's Masque` / `Toady's Masque`** | While below full HP, <StatRate stat="health">Health recovers by <strong>2</strong> every 5.0 seconds</StatRate> (**3** Health after Corpse Embalming Core upgrading) at **5** mask durability per tick | Applies only to these two play masks; `Sage's Masque` switches into [魂魄棋手] and grants neither healing nor disguise aggro immunity |

</ComparisonTable>

<span id="shadow-pet-elemental" class="dst-anchor"></span>

<div class="archive-rules">

- **Ice & fire resistance** — Mangmire's main body and detached body have explosion resistance and freeze resistance, and can be ignited, shocked, and teleported externally (with no built-in fire damage reduction, and may ignite nearby combustibles while burning); standard and chessmaster shadows are immune to freezing, burning, sleep, and electric stun (see [Status Effects](/en/mechanics/statuses#ice-fire-rules) for shared rules).
- **Automatic recall after external teleport** — While Mangmire's main body is following in Standby or Alert stance (the owner is alive and carrying [先驱意志], not stationed on the ground or in a container, not performing stationary labor, and not in a hibernation/revival transition), if external teleportation leaves her more than **40 units** from the owner and she has not returned within **40 units** after **5 seconds**, she sinks into a shadow pool and automatically returns near the owner (normal running away still uses vanilla following). If her detached [身体(友善的荒尹沐)], standard shadows ([友善的沐尹荒]), or [魂魄棋手] tactical shadows end up more than **40 units** from the main body due to external teleportation (including separation caused after the main body returns) and have not returned within **40 units** after **5 seconds**, the body sinks into a shadow pool to emerge while shadows shadow-teleport directly back near the main body. All such returns preserve Health, equipment, statuses, and cooldowns, and do not grant Transpose's invincibility or fire-extinguishing effects.
- **While the main body is frozen** — Commands on both wheels are temporarily locked: in standard form, her detached body and active shadows immediately stop and stand by; in [魂魄棋手] form, she preserves her locked target, "Long Think" state, and crafted wisps to resume upon thawing.

</div>

<span id="shadow-pet-upgrades" class="dst-anchor"></span><span id="同源继承-1" class="dst-anchor"></span>

#### Token-Holder Skill Inheritance {#shadow-pet-skill-inheritance}

- **[灵魂实体专精] II**: raises standard head Ghost Fire bounces from `5 → 10` and Sage Wisp initial bounces from `10 → 20` (detonating marks to gain [闪萤] is a base mechanic requiring no skill).
- **[灵魂实体专精] III**: lets [闪萤] restore Health to Mangmire upon natural expiry or overflow (scaled to **0.25×** of standard-form healing in Soul Chessmaster form).
- **[彼世的光芒]**: Ghost Fire and marks emit light, preventing Charlie's night attacks in Soul Chessmaster form as well.
- **[本源协调]**: Ghost Fire can bounce harmlessly off allies, prevents infighting among your followers, and shares [暗影协同] and [虚影协同] bonuses.
- **[死体精通]**: unlocks Corpse Embalming Core upgrading (feeding heal `20% → 30%`) and enables equipping `Sage's Masque` to enter Soul Chessmaster form.

<span id="shadow-pet-settings" class="dst-anchor"></span>

<ComparisonTable label-id="shadow-pet-settings">

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangmire: HP | `1000` | Max Health of Mangmire's main body (her detached body mirrors this max HP on its panel, though it always stays full and loses no HP itself) |
| Friendly Erimgnam: HP | `250` | Max Health of standard shadows |
| Friendly Mangmire: Cost | `1×` | Soul cost & refund multiplier for summoning normal shadows, Head Out, and Soul Chessmaster shadow summons |
| Friendly Mangmire: CD | `1×` | Scales all 7 Soul Chessmaster board commands (including "Long Think"'s 40-second base cooldown) and the 40-second shadow re-summon cooldown (does not affect single-wisp crafting time or "Long Think"'s fixed 3-second exit cooldown) |
| Friendly Mangmire: Planar | No Bonus | Optional +10 Planar Defense, Planar Entity Resistance, or both (applies simultaneously to Mangmire, body, and shadows) |
| Tactics: Growth Rate | `1×` | Scales base slain Resurrected Types count (multiplied first, before adding +3 from a fully corrupted King's Staff; setting `0×` disables tactics growth bonuses while preserving recorded kill counts) |

</ComparisonTable>

### Death & Drops {#死亡-1}

Dying in combat drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Horror ×1`, and `Morsel ×1` along with carried standard gear and items (including any weapon stored during Head Out), her bound [先驱意志] vanishes, and **[无主的先驱] is not refunded**.

## Body & Shadow Dossiers {#shadow-pet-units}

### [#友善的沐尹荒]<DSTIcon icon="shadowmem_minion_pet" />Friendly Erimgnam {#友善的沐尹荒}

<span id="shadow-pet-minion-behavior" class="dst-anchor"></span>

<CreatureDossier 
  title="Friendly Erimgnam (Standard Shadow)"
  image="/shadowmem_minion_pet.webp"
  :stats="[
    { label: 'Health', value: '250 (takes damage independently, never transferred to Mangmire)', icon: '/icons/icon_health.webp' },
    { label: 'Physical / Planar Dmg', value: 'Weapon Phys × Inheritance (min 20) / Weapon Planar × Inheritance' },
    { label: 'Physical / Planar Def', value: 'Highest Armor × Inheritance / Sum Planar × Inheritance + Server Setting' },
    { label: 'Move Speed', value: 'Walk 3.0 / Run 4.0 (1.3× while Mangmire holds King\'s Staff)' },
    { label: 'Range / Period', value: '2.5 – 3.0 units · 4.0 s (Sweep 3u radius / Lunge 6u past target, 3u wide)' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owner players (owner unaffected; same for body)', icon: '/icons/icon_sanity.webp' },
  ]"
  :details="[
    { label: 'Combat & Labor', value: 'Orbits 14 units around the enemy in a safe ring during combat while Mangmire schedules blink-ambushes within 2.5 units of the target, applying 1 Soul Mark in melee (planar at Shadow Level ≥9); 1 temporary carry slot, blinking every 3s when past 4 units from a work target' },
    { label: 'Traits', value: 'Immune to freezing, burning, sleep, and electric stun\nLabor skips burning and smoldering targets (Till avoids 1.5u around fire)' },
  ]"
/>

### [#身体(友善的荒尹沐)]<DSTIcon icon="shadowmem_pet_body" />Friendly Mangmire (Body) {#身体-友善的荒尹沐}

<span id="shadow-pet-body-behavior" class="dst-anchor"></span>

Displayed in-game as "Friendly Mangmire's Body" (shortened to "Friendly Mangmire (Body)" or "Body"); detaches during Head Out to handle melee and labor while transferring a flat **50%** of its post-mitigation damage taken directly to Mangmire's main body (its sanity drain aura does not affect the owner).

<CreatureDossier 
  title="Friendly Mangmire (Body)"
  image="/shadowmem_pet_body.webp"
  :stats="[
    { label: 'Health', value: 'Stays at full HP and loses none itself (benefits from inherited armor & planar defense; transfers a flat 50% of post-mitigation damage to Mangmire)', icon: '/icons/icon_health.webp' },
    { label: 'Melee Moveset', value: 'Reach 2.5 – 3.0 units · 3.0 s period; Sweep (180°, 3u radius) / Dash (5u past target, 3u wide) / 1–3 Slash Combo (+0/+12/+24 bonus planar damage)' },
    { label: 'Move Speed', value: 'Walk 3.0 / Run 4.0 (1.3× while Mangmire holds King\'s Staff)' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owner players (owner unaffected)', icon: '/icons/icon_sanity.webp' },
    { label: 'Combat / Work Blink', value: 'Past 4 units from target: work blink 3s CD · combat blink 6s CD' },
  ]"
  :details="[
    { label: 'Damage Transfer & Marks', value: 'Loses no HP itself, transferring a flat 50% of post-mitigation damage (incl. fire) directly to Mangmire\'s main body; melee hits apply 1 Soul Mark (planar at Shadow Level ≥9)' },
    { label: 'Traits', value: 'Explosion resistance, freeze resistance, immune to sleep\nHalts moving and attacking while Mangmire\'s main body is frozen' },
  ]"
/>

---

## [#魂魄棋手]Soul Chessmaster (Wearing Sage's Masque) {#sage-tactics}

<span id="sage-mode" class="dst-anchor"></span>

<div class="section-lead">

**Soul Chessmaster** is an **optional parallel gameplay branch** for [友善的荒尹沐], **not an upgrade over standard form**; first-time users can focus on the first half of the page and stay in standard form. It gives up **7** labor jobs, Head Out, and [暗影等级] inheritance in exchange for an invincible formation and higher single-target burst ceilings via tighter wheel micro and Health pacing — remove `Sage's Masque` at any time to return to standard form.

After the owner learns [死体精通], equipping vanilla `Sage's Masque` switches her into this form: Mangmire stays on the field in person, spends her own Health to create patrolling wisps, and commands **4** permanently invincible shadows across **10** wheel commands to unleash concentrated burst inside the delayed mark detonation window.

</div>

### Standard Form vs. Soul Chessmaster {#shadow-pet-roles}

<span id="摸鱼-默认状态" class="dst-anchor"></span>

<ComparisonTable label-id="shadow-pet-roles" class="shadow-role-table">

| Aspect | Standard Form (Default) | Soul Chessmaster (Wearing `Sage's Masque`) |
| :--- | :--- | :--- |
| **Unlock Requirement** | Ready upon revival | Owner must learn [死体精通] (mask un-equips automatically if the skill is lost on reset) |
| **Wheel & Units** | [先驱意志] wheel (**12 commands**); can deploy body + 2–4 damageable shadows and perform 7 jobs | Automatically recalls body, dismisses normal shadows with Soul refund, and switches to the **Soul Chessmaster wheel (10 commands)**; summons 4 **permanently invincible, untargetable** shadows into formation, **locks onto enemies only via manual Target**, unable to do labor |
| **Head Out & Drain** | Supports Head Out. In combat or at work, <StatRate stat="health">Health drops by <strong>0.45</strong> per second</StatRate> per active unit due to Shadow Overload | **No Head Out, no Shadow Overload**, and no weapon stat inheritance; **Mangmire stays on-field and takes damage in person** (mitigated via wisp guard or Transpose), spending own Health to create patrolling wisps |
| **Mask Healing & Damage Type** | Wearing `Halfwit's Masque` or `Toady's Masque` heals every 5s (`Sage's Masque` grants neither disguise aggro immunity nor mask healing) | **No play-mask healing**; once `Resurrected Types` reaches **12**, marks and bonus damage unlock planar upgrades (planar portions in the delayed detonation window split **50% physical + 50% planar**) |

</ComparisonTable>

### Resurrected Types Growth & Wisp Crafting (Calculator) {#复生生物图鉴有效计数与生命整备试算}

Permanently tracks unique slain **Resurrected Types** across the player and owned followers (shown as `Resurrected Types` when left-click inspecting, never cleared by hibernation or skill resets, and sharing the same eligibility list as [死体精通]). A species' designated resurrected form and true shadow-parasite masked form count separately, while a single death satisfying both counts at most **+1**.

<details class="archive-disclosure">
<summary>Resurrected Types Tracking Channels &amp; Exclusions<span class="disclosure-description">13 vanilla resurrected forms, 2 friendly follower main bodies, true shadow-parasite masked creatures &amp; exclusions · Expand for reference</span></summary>
<div class="archive-disclosure-body">

<div class="archive-stack-table">

| Tracking Channel | Eligible Targets & Exclusions |
| :--- | :--- |
| **13 Vanilla Resurrected Forms** | `Horror Hound`, `Moonblind Crow`, `Misshapen Bird`, `Bright-Beaked Bird`, `Mutated Merm`, `Mutated Merm Guard`, `Permafrost Pengull`, `Shattered Spider`, `Crystal-Crested Buzzard`, `Armored Bearger`, `Possessed Varg`, `Crystal Deerclops`, and WX-78's `Possessed Chassis` (**excluding** `Deadly Brightshade`, [共生亮茄], `Bright-Eyed Frog`, [芒伊月], and [荒尹沐]) |
| **2 [友善随从] Main Bodies** | [友善的芒伊月] and [友善的荒尹沐] main bodies (**excluding** shadows and detached body) |
| **True Shadow-Parasite Masked Creatures** | Masked creatures truly revived after death by a vanilla `Herald of Tenebrau` / `Void Masque` (including `Inthralled Corpse`, the parasitized player corpse). [Understudy creatures](/en/mechanics/symbionts#understudy-squad) taken over alive by [替身面具] never underwent death and resurrection and **never count** during that life; only if their corpse is later revived by a vanilla `Herald of Tenebrau` / `Void Masque` does killing that reborn life count toward shadow resurrection |

</div>

</div>
</details>

<div class="archive-rules">

- **Reserve & cooldowns** — Stores **1** wisp initially plus **1** more per **4** panel `Resurrected Types` (for example, **10** wisps at **36** types; up to **9** orbiting wisps are shown visually, with actual reserve on the wheel). Every **1** `Resurrected Type` shortens "Initiative", "Fall Back", and "Transpose" cooldowns by **2%**, reaching the **40%** cap at **20**.
- **Planar upgrade at 12** — Once panel `Resurrected Types` reaches **12**, [魂魄刻印] applied by "Promote: Mark", participating-wisp tiered bonus damage, and "Long Think" bonus damage all upgrade to planar (inside the chessmaster's delayed detonation window, all planar portions split **50% physical damage + 50% planar damage**).
- **Overflow direct damage past 20** — Overflow cooldown reduction past the **40%** cap converts at **8×** into **direct-hit damage bonus** for Sage Wisps and ranged counter-wisps: past **20** `Resurrected Types`, every extra **1** grants **+16%** direct-hit damage (uncapped).
- **King's Staff bonuses** — Holding any unbroken `King's Staff` grants **1.3×** move speed to Mangmire and all **4** shadows plus a flat **+5** initial bounces to newly fired Sage Wisps (`10 → 15`, or `20 → 25` with [灵魂实体专精] II); holding a **fully corrupted** `King's Staff` adds **+3** to panel `Resurrected Types`.
- **Growth Rate setting** — If Server Settings: "Tactics: Growth Rate" is adjusted, base slain types multiply by that rate first before adding the fully corrupted staff's `+3` (for example, holding a fully corrupted staff at **20**+ adds `+3` for **+48%** direct-hit damage).
- **Vanilla collection benchmark** — At the default **1×** growth rate, collecting all **13** vanilla resurrected forms + **17** creatures eligible for post-death `Herald of Tenebrau` parasitism + **1** `Inthralled Corpse` yields **31** points (reserve **8** wisps); holding a fully corrupted `King's Staff` (**+3**) reaches **34** points (reserve **9** wisps, refilled up to **10** via "Initiative"), and the **2** friendly follower main bodies can still add on top (**31 / 34** are vanilla benchmarks, not hard caps).
- **Low-HP accelerated wisp crafting** — Crafting a single wisp takes **3.0 s × current HP ratio** (fastest **0.75 s** at `≤ 25%` HP; unaffected by the skill CD multiplier), with a base cost of **10.0** Health scaled by her current HP ratio (minimum **2.5** Health at `≤ 25%` HP; pauses and waits when remaining HP cannot cover the cost, never fatal).
- **Full HP refund on disengage** — When the target dies or vanishes, or you click empty ground to clear it, patrolling wisps finish their current leg (rerouting to the nearest Mangmire or shadow if their destination becomes invalid), while "Check" charging wisps reach their target spot first before returning nearby. Upon arrival with no combat target, both standard and rose-red Mark wisps refund **100%** of the actual Health spent to craft them.

</div>

<SageGrowthCalc />

### Soul Chessmaster Wheel {#sage-wheel}

Whenever `Sage's Masque` is equipped (including re-equipping after removal), all **7** board commands and the **40-second** shadow re-summon cooldown enter their full cooldown first. Once shadows are summoned and a target is set, **4** permanently invincible, untargetable shadows **run** into position to form a **14-unit** radius diamond chessboard around the target:

<div class="archive-rules">

- **Chessboard patrol** — Stored Sage Wisps charge for **1 second** before firing into the chessboard one by one, looping across the **4** shadows at speed **7.0** (grazing within **1.5 units** of an enemy's edge registers a hit). Each wisp starts with **10** bounces by default (**20** with [灵魂实体专精] II, plus **+5** while holding an unbroken `King's Staff`); each turn at a shadow spends **1** bounce, dissipating when bounces run out or a single leg exceeds **15 seconds**.
- **Cyan standard state** — Deals `base Ghost Fire damage × direct-hit multiplier` on hit, registers the target's marks into [delayed detonation](#sage-detonation), and **dissipates immediately**.
- **Magenta Mark state ("Promote: Mark" active)** — **Pierces enemies to keep patrolling**, dealing **0.5×** direct-hit damage and spending **5** bounces to apply **1** stack of [魂魄刻印] without detonating (spends **2** bounces to pass through harmlessly when fewer than **5** remain; hits the same target at most **1** time per leg, able to hit again after reaching the next shadow or redirecting via "Fall Back").
- **Ranged counterattack** — When Mangmire is hit by an enemy from **`> 4` units** away (**1.0-second** CD), she fires a straight speed-**24.5** counter-wisp that likewise follows the current standard or Mark state for direct damage, mark stacking, or delayed detonation.

</div>

<MediaCard position="center"
  src="/mechanics/sage-wheel-10.webp"
  caption="Friendly Mangmire wearing Sage's Masque in Soul Chessmaster form, summoning 4 shadows and opening the Soul Chessmaster wheel"
  width="680px" :intrinsic-width="960" :intrinsic-height="480" loading="lazy" />

<CommandWheel
  v-model="selectedSageCmd"
  :slots="sageWheelSlots"
  icon-set="shadow-sage"
  title="Soul Chessmaster Wheel · 10 Commands"
  subtitle="Select a slot to view cooldowns, cast conditions, and combo rules"
/>

### Delayed Mark Detonation & Damage Settlement {#sage-detonation}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/sage-chessboard.webm"
  caption="Soul Chessmaster combat: Initiative wisp refill, Promote: Mark, Long Think extended detonation delay, and concentrated settlement"
  width="420px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

When a cyan standard Sage Wisp (or ranged counter-wisp) first hits a target carrying [魂魄刻印], it does not detonate the marks immediately; instead it opens a fixed **3.0-second** **delayed detonation window** (extended to **6.0 seconds** if Mangmire is holding "Long Think" on that target when opened; **subsequent hits do not refresh the timer**). Throughout the window, as long as marks remain on the target, each subsequent standard wisp hit adds its damage and participating wisp count into the same burst:

1. **Long Think preservation & early-detonation protection**: during "Long Think", protected marks on the target pause decay (showing `∞` on the status bar, with multiple chessmasters holding independent preservation until the last one exits). Once the delayed window opens, even if Dreadsaw or player Ghost Fires detonate and clear the target's marks early, damage already recorded inside the window is preserved and settles normally, clearing any new marks stacked during the window at the end.
2. **Three-part burst damage (settled together when the timer ends)**: inside the chessmaster's delayed detonation window, all planar portions below split **50% physical damage + 50% planar damage** (without affecting instant single-hit detonations by players or standard followers) —
   - **50% standard mark damage (added per hit)**: based on mark stacks at hit time and Mangmire's own missing Health, adds **50%** of standard [魂魄刻印] detonation damage (applying the same [high-HP scaling rule](/en/mechanics/shadowmem#特殊机制-灵魂驾驭) when Mangmire's max HP is `> 1000`); ordinary marks are pure physical, while **planar marks** (regardless of who applied them) split evenly;
   - **Tiered bonus damage by participating wisp count (each wisp counted at most 1 time)**: wisps **1–5** add **`+5`** each, wisps **6–10** add **`+10`** each, and wisp **11**+ adds **`+15`** each; pure physical if panel `Resurrected Types` is below **12** when registered, or split evenly once `Resurrected Types` reaches **12**;
   - **Long Think bonus damage**: if still holding "Long Think" on that target the moment the timer ends, each participating wisp adds another **`+10`** damage (pure physical if registered below **12** `Resurrected Types`, or split evenly if registered at **12**+).
3. **Settlement Glimmerflies & kill healing**:
   - As long as Mangmire is alive when the timer settles, each participating wisp grants [闪萤] equal to the stacks recorded on its first hit (granted even if the target survives; once the owner learns [灵魂实体专精] III, [闪萤] expiry or overflow healing in Soul Chessmaster form scales to **0.25×** of standard-form healing);
   - If this settlement kills the target directly, Mangmire additionally heals `peak recorded stacks in window × max HP × 2%` Health (fixed at **1×**, unaffected by the "Mangmire: Healing" multiplier).

</div>
</div>
