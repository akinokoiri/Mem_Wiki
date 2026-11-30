---
pageClass: ink-archive archive-enemies
title: Friendly Mangmire & Soul Chessmaster
description: "Friendly Mangmire's standard form, Shadow Level inheritance (8% per level), Pioneer Will wheel and shadow/body dossiers, plus the Soul Chessmaster form."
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
    meta: '25 × mult Soul each',
    tag: 'Center Slot',
    summary: 'Summons 1 Friendly Erimgnam beside Mangmire (cap 2 normally, 4 while Headed Out); once full, switches to Dismiss (All Shadows) and refunds Soul by each shadow\'s remaining HP ratio.',
    metrics: [
      { label: 'Unit Cost', value: '25 × mult Soul' },
      { label: 'Shadow Cap', value: '2 (4 while Headed Out)' },
      { label: 'Damage Transfer', value: 'Shadow damage does not affect Mangmire' },
    ],
    details: [
      'Dismissing a shadow refunds floor(25 × remaining HP ratio) × summon cost mult Soul (full HP refunds 25 × mult).',
    ],
  },
  {
    id: 'split',
    angle: -30,
    name: 'Head Out / Regroup',
    meta: '50 × mult Soul',
    highlight: 'brass',
    tag: 'Inner Ring',
    summary: 'Detaches or recalls Friendly Mangmire\'s Body (Head Out requires an unbroken Shadow-Level weapon, stored with no durability cost while detached); raises shadow cap to 4 and fires head Ghost Fire while Alert or holding an attack target.',
    metrics: [
      { label: 'Cost / Refund', value: '50 × mult Soul (refunded in full on Regroup)' },
      { label: 'Head Ghost Fire', value: '~7s first shot, then every 6s · locks onto current target' },
    ],
    details: [
      'Swapping helmets or body armor while Headed Out does not recall the body; swapping hand gear returns the stored weapon and stores the new one while the body stays on the field (only equipping Sage\'s Masque or using Regroup recalls the body).',
    ],
  },
  {
    id: 'dismiss',
    angle: 90,
    name: 'Dismiss',
    meta: 'Within 14u · 3u circle',
    tag: 'Inner Ring',
    summary: 'Click within 14 units using a 3-unit circle to dismiss shadows inside (can dismiss multiple at once), refunding floor(25 × remaining HP ratio) × summon cost mult Soul each.',
    metrics: [
      { label: 'Order Radius', value: '14 units / 3-unit circle' },
    ],
  },
  {
    id: 'fight',
    angle: 150,
    name: 'Combat (Standby) / Combat (Alert)',
    meta: 'Standby / Alert / Focus',
    tag: 'Outer Combat',
    summary: 'Click an enemy inside the 3-unit circle to focus fire (keeps lock up to 5s if the target turns temporarily untargetable from blinking or invincibility); click at your own feet (≤2 units) to prioritize a 4s cease-fire, or on the follower (≤2 units) when no enemy is in the circle or the reticle is closer to the follower; click empty ground to switch between Combat (Standby) and Combat (Alert) (dropping the token deploys a 14-unit Alert ring).',
    metrics: [
      { label: 'Alert Stance', value: '16-unit follow / 14-unit stationed; defends self & guards owner, clears hostile monsters & lunar creatures (ignores neutrals)' },
      { label: 'Standby Stance', value: 'No auto-guard, no initiation, no chase when hit (attacks manually selected targets only); still fires 1 counter Ghost Fire when hit from >4 units (1s CD)' },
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
      { label: 'Low-HP Halt', value: 'Auto-stops at ≤25% HP' },
      { label: 'Fully Corrupted King\'s Staff', value: '1.5× work per swing on Chop/Mine/Dig/Hammer; short pick/harvest animation, 1.5× speed on pick/harvest/pickup' },
    ],
    details: [
      '"Pick" gathers plants, collects finished Drying Rack and Crock Pot items, and harvests Bee Boxes and Sea Weed without aggro or pulling player-planted flowers; the wheel\'s "Collect" command picks up standard ground gear (skipping irreplaceables, heavies, bundles, traps, backpacks, etc.), whereas incidental pickup during other jobs skips gear, table decor, and critters.',
      'Idle waiting triggers zero Shadow Overload; working drains 0.5 HP/s per active unit from Mangmire and automatically stops at ≤25% HP.',
    ],
  },
  {
    id: 'hibernate',
    angle: 210,
    name: 'Hibernate',
    meta: 'Refunds Hostless Herald',
    tag: 'Inner Ring',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse and refunds Hostless Herald ×1 plus all carried gear and items; haunting the token as a ghost also forces Hibernate.',
    metrics: [
      { label: 'Refunded Item', value: 'Hostless Herald ×1' },
    ],
  },
]

const sageWheelSlots = [
  {
    id: 'summon',
    slotType: 'center',
    wheelLabel: 'Summon / Dismiss (All Shadows)',
    name: 'Summon / Dismiss (All Shadows)',
    meta: '40s × CD mult',
    tag: 'Center Slot',
    summary: 'Summons 4 permanently invincible, untargetable tactical shadows that form a 14-unit diamond around the enemy once a target is set; dismissing refunds 25 × mult Soul per shadow and starts the re-summon cooldown.',
    metrics: [
      { label: 'Summon Cost', value: '100 × mult Soul' },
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
    meta: '35 units',
    tag: 'Slot 1',
    summary: 'Click an enemy within 35 units to lock onto it and deploy the chessboard (preserving lock up to 5s if the target turns temporarily untargetable); click empty ground to clear the target and recall on-field wisps (patrolling wisps finish their current leg, rerouting to the nearest Mangmire or shadow if the destination becomes invalid; "Check" charging wisps reach their target spot first before returning nearby, all refunding Health to Mangmire upon arrival).',
    metrics: [
      { label: 'Order Radius', value: '35 units' },
      { label: 'Recall HP Refund', value: '100% if never applied a mark / remaining bounce ratio if marked' },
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
    meta: '10s × mult · 35u',
    tag: 'Slot 3 · Focused Surge',
    summary: 'Orders all airborne wisps and any wisps in the current salvo not yet launched to lock their current state (clean or Mark) and charge together toward a chosen spot within 35 units (airborne wisps accelerate to 1.5× = speed 10.5; unlaunched salvo wisps still fly at speed 7.0 once fired).',
    metrics: [
      { label: 'Cooldown', value: '10.0s × CD mult (unaffected by growth CDR)' },
      { label: 'Surge Speed', value: 'Airborne 10.5 / salvo awaiting launch 7.0' },
    ],
    details: [
      'During combat, wisps dissipate upon reaching the charge spot; if combat ends along the way (target dies/vanishes or you click empty ground to clear the target), wisps finish flying to the charge spot first and then return to the nearest Mangmire or shadow to refund Health. Keeps the current combat target; wisps in reserve or created afterward do not join.',
    ],
  },
  {
    id: 'mark',
    angle: 30,
    wheelLabel: 'Promote: Mark',
    name: 'Promote: Mark / Promote: Takeback',
    meta: '3s × mult toggle',
    tag: 'Slot 4 · Piercing Marks',
    summary: 'Turns wisps rose-red and piercing: passing through enemies spends 5 bounces to apply 1 Soul Mark and deal 0.5× damage without detonating marks.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s × CD mult' },
      { label: 'Mark Cost', value: '5 bounces per stack (<5 spends 2 bounces to pass through harmlessly)' },
    ],
    details: [
      'At Revenant Compendium effective count ≥20, applied Soul Marks carry planar damage; click "Promote: Takeback" again to switch back to cyan detonation mode.',
    ],
  },
  {
    id: 'longthink',
    angle: 70,
    wheelLabel: 'Long Think',
    name: 'Long Think / End Long Think',
    meta: '30s × mult · 29s',
    highlight: 'brass',
    tag: 'Slot 5 · Extend Detonation Delay',
    summary: 'Usable whenever the locked combat target is alive (no existing marks required): Mangmire and her shadows hold position, pausing decay on all marks on that target, extending delayed mark detonation triggered during this time from 3.0s to 6.0s, and adding +10 damage per participating wisp if still in Long Think at settlement.',
    metrics: [
      { label: 'CD / Root', value: '30s × CD mult (starts on cast, fixed 29s max root)' },
      { label: 'Detonation Delay', value: '3.0s → 6.0s (+10/wisp)' },
    ],
    details: [
      'Cannot switch to another enemy while rooted, though "Transpose" remains usable and you can click again anytime to end early.',
    ],
  },
  {
    id: 'hibernate',
    angle: 110,
    wheelLabel: 'Hibernate',
    name: 'Hibernate',
    meta: 'Refunds Herald',
    tag: 'Slot 6',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding Hostless Herald ×1, Sage\'s Masque, and all carried gear and items.',
    metrics: [
      { label: 'Compendium Saved', value: 'Revenant Compendium count is permanently kept after hibernation & skill resets' },
    ],
  },
  {
    id: 'beta',
    angle: 150,
    wheelLabel: 'Sacrifice',
    name: 'Sacrifice',
    meta: '3s × mult toggle',
    tag: 'Slot 7 · Wisp Guard',
    summary: 'While guarding, incoming hits consume airborne wisps on the field (including patrolling, Check charging, and returning wisps) before armor to block physical and planar damage: 20 per wisp normally, doubled to 40 per wisp when pre-hit Health is ≤25%.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s × CD mult' },
      { label: 'Block / Wisp', value: '20 (40 at ≤25% HP)' },
    ],
    details: [
      'Spends on-field wisps with the fewest remaining bounces first (including Check charging and returning wisps, rounded up); fully blocked hits cost zero mask or armor durability; unlaunched reserve wisps cannot block.',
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
    summary: 'Click ground within 14 units around Mangmire to blink alone, or click a friendly shadow within 35 units around the owner to swap positions; usable even during hit-stun to break free.',
    metrics: [
      { label: 'Base Cooldown', value: '10s × CD mult (−40% at max growth)' },
      { label: 'Range', value: '14 units ground / 35 units shadow swap' },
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
    { label: 'Gear Inheritance', value: '8% per Shadow Level, reaching the 100% cap at level 13' },
    { label: 'Head Ghost Fire', value: 'When Headed Out + Alert or holding a target, fires at current target: ~7s first shot, then every 6s, 5 bounces (10 with Mastery II), plus extra at Shadow Level >12' },
    { label: 'Ranged Counterattack', value: 'Hit from >4 units (1.0s CD): fires speed-24.5 high-speed Ghost Fire (30-unit range)' },
    { label: 'Shadow Overload', value: 'Idle or out of combat: 0 drain; fighting or working: 0.5 HP/s per active unit' },
    { label: 'Sanity Aura', value: 'Mangem owner +6.25/min · Other owner 0 · Non-owner -25/min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Standard Role', value: 'Leads 2–4 Friendly Erimgnams and detached body across 7 jobs within 14 units, or fights together' },
    { label: 'Soul Chessmaster Switch', value: 'After the owner learns Corpse Mastery, equip Sage\'s Masque: dismisses normal shadows & body, switches to Soul Chessmaster wheel (10 commands)' },
    { label: 'Core Traits', value: 'Immune to freeze/sleep/burn/electric stun; refuses Queen\'s Torch' },
  ]"
/>

### Standard Form vs. Soul Chessmaster {#shadow-pet-roles}

<span id="摸鱼-默认状态" class="dst-anchor"></span>

<ComparisonTable label-id="shadow-pet-roles" class="shadow-role-table">

| Aspect | Standard Form (Default) | Soul Chessmaster (Wearing `Sage's Masque`) |
| :--- | :--- | :--- |
| **Unlock Requirement** | Ready upon revival | Owner must learn [死体精通] (mask un-equips automatically if the skill is lost on reset) |
| **Wheel & Units** | [先驱意志] wheel (**12 commands**); can deploy body + 2–4 damageable shadows and perform 7 jobs | Automatically recalls body, dismisses normal shadows with Soul refund, and switches to the **Soul Chessmaster wheel (10 commands)**; summons 4 **permanently invincible, untargetable** shadows, unable to do labor |
| **Head Out & Drain** | Supports Head Out; fighting or working triggers 0.5 HP/s Shadow Overload per active unit | **No Head Out, no Shadow Overload**, and no weapon stat inheritance; instead spends own Health to create patrolling wisps |
| **Mask Healing & Damage Type** | Wearing `Halfwit's Masque` or `Toady's Masque` heals every 5s (unlike the old version, `Sage's Masque` no longer grants disguise aggro immunity or mask healing) | **No play-mask healing**; once Revenant Compendium effective count reaches **20**, marks and bonus damage turn into planar damage |

</ComparisonTable>

## [#先驱意志]Pioneer Will Wheel {#先驱意志}

[先驱意志] is bound to [友善的荒尹沐] — **right-click to open the Pioneer Will wheel (12 commands)**; left-click inspect the follower or token directly for current Health, Shadow Level, inheritance rate, and stance (unlike the old version, the wheel no longer has a separate "Status Info" slot). Give gear with [暗影等级] (including play masks and `Sage's Masque`) or `Dreadstone` directly to the token to remotely "Warp" them to Mangmire, returning replaced gear to your inventory (the token refuses `Salt Crystals` and `Queen's Torch`; feed `Salt Crystals` to Mangmire in person).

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

- **Summon Shadow**: costs `25 × summon cost multiplier` Soul per shadow (default 25); cap **2** normally, **4** while Headed Out; dismissing refunds `floor(25 × remaining HP ratio) × summon cost multiplier` Soul (full refund at full HP; the 3-unit circle can dismiss multiple shadows inside at once).
- **Head Out & Regroup**: "Head Out" costs `50 × multiplier` Soul and requires Mangmire to hold an unbroken [暗影等级] weapon (stored with zero durability loss while detached); "Regroup" recalls the body and refunds the Soul cost in full regardless of weapon state. **Swapping gear while Headed Out does not recall the body**: giving helmets or body armor does not release the stored weapon, and giving a new hand item returns the previously stored weapon and stores the new one while the body remains on the field (only equipping `Sage's Masque` or using "Regroup" recalls the body).

### [#暗影负载]Shadow Overload & Damage Transfer {#shadow-pet-feedback}

- **Shadow Overload (no drain while idle)**: **idle waiting and non-combat states drain zero HP** (unlike the old version, no longer draining continuously whenever summons exist); only while **fighting** or **working**, each fighting or working derivative drains **`0.5`** HP per second from Mangmire (pauses when leaving player loading range and sleeping).
- **Automatic low-HP work halt**: if work drain drops Mangmire to **`≤ 25%`** of max HP, she **automatically stops working**, and new labor commands cannot be issued while at `≤ 25%` HP; combat Shadow Overload has no HP floor and can be fatal.
- **Damage transfer**: [友善的沐尹荒] (250 HP) takes damage independently and **never transfers damage to Mangmire** (unlike the old version, no longer transferring 100%); only [身体(友善的荒尹沐)] (1000 HP) loses no HP itself and transfers **50%** of damage taken to Mangmire (multiplied by Mangmire's current HP ratio, minimum **25%**, capped at **250** HP lost per hit; if multiple transfer hits land on the same game tick, only the single largest hit applies).

### Shadow Level Inheritance {#人偶武装·收集}

<span id="def-注能消耗" class="dst-anchor"></span>

In standard form, inheritance scales live with total [暗影等级] across Mangmire's unbroken gear — **8%** per level, reaching the **100%** cap at level **13**:

- **Special item Shadow Levels**: alongside innate gear Shadow Levels (including the hand weapon stored during Head Out), `Halfwit's Masque` and `Toady's Masque` each count **+2**, `Sage's Masque` counts **+3**, and vanilla `King's Staff` **adds +3 over its innate 4 in ordinary state (7 total), or +6 when fully corrupted (10 total)**.
- **Stat inheritance formulas** (hits on the body and shadows cost zero durability on Mangmire's armor and do not copy lifesteal or set bonuses):
  - **Physical Damage**: held weapon physical damage × Inheritance (minimum **20**)
  - **Planar Damage**: held weapon planar damage × Inheritance ([身体(友善的荒尹沐)] also gains `+0 / +12 / +24` bonus planar damage on Triple Slash hits 1/2/3)
  - **Physical Mitigation**: higher mitigation of head or body armor × Inheritance
  - **Planar Defense**: (head planar defense + body planar defense) × Inheritance + base planar defense from server settings

## Labor, Combat, Care & Skills {#随从工作模式}

### Labor & King's Staff Speedup {#_7-项-14-码劳作与国王魔杖加速}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-pet-work.webm"
  caption="Friendly Mangmire leading her body and shadows in shared labor within a 14-unit ring"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

After you select a work spot, Mangmire stations there while her body and shadows divide up work within **14 units** around her (blinking toward targets every **3 seconds**), storing gathered items in Mangmire's **9-slot inventory**. Shadows and the body each keep only **1** temporary carry slot.

- **Gathering & collection rules**: besides picking plants, "Pick" automatically collects finished Drying Rack and Crock Pot items and safely harvests Bee Boxes and Sea Weed (without drawing aggro or pulling player-planted flowers). Incidental pickup of drops within **6 units** during other jobs skips gear, table decor, live critters, and bundles so they never grab random ground weapons; issuing the dedicated wheel "Collect" command picks up standard ground gear as well (still skipping irreplaceables, heavies, bundles, traps, backpacks, etc.).
- **Right-click retrieval & un-equip confirmation**: right-clicking Mangmire retrieves stored loot first, and un-equips worn gear only once her inventory is empty. While wearing `Sage's Masque` in Soul Chessmaster form, right-clicking an empty-inventory Mangmire removes other gear before `Sage's Masque`; once only `Sage's Masque` remains, the first right-click prompts a confirmation line, and right-clicking again within **5 seconds** removes the masque.
- **King's Staff bonuses**: while Mangmire holds an unbroken `King's Staff`, **Mangmire, her body, and her shadows all gain 1.3× move speed**; if the held `King's Staff` is **fully corrupted**, **work output per swing across the 4 destructive jobs (Chop, Mine, Dig, and Hammer) rises to 1.5×** (swing speed unchanged), while **Pick and Harvest switch to a short fast animation and Pick, Harvest, Collect, and incidental pickup animations speed up to 1.5×**.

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

- **Standby vs. Alert roles**: in "Combat (Standby)", Mangmire stays peaceful — she does not auto-guard, initiate, or chase attackers when hit, attacking only targets you manually select via the wheel (ranged hits still trigger the counter-wisp below). In "Combat (Alert)", her follow search radius is **16 units** (**14 units** when stationed by dropping the token, stopping pursuit once enemies leave the **14-unit** ring), automatically defending herself, follow-guarding her owner, and clearing nearby hostile monsters and Lunar-aligned creatures (ignoring neutrals).
- **Melee marks & ambushes**: the body alternates Sweep, Dash, and Triple Slash (combat blink every **6 seconds**); shadows kite at range and take turns blink-ambushing on an interval (attacking more often with more shadows on the field or lower Mangmire HP), applying **1** stack of [魂魄刻印] per melee hit (carrying planar damage whenever the hit deals planar damage).
- **Head Ghost Fire**: detaching via Head Out does not search for targets or fire on its own; while Headed Out in Alert stance or holding an attack target, the head fires homing Ghost Fire at the current target — about **7.0 seconds** for the first shot (**6-second** CD + **1-second** charge), then every **6.0 seconds** (**5-second** CD + **1-second** charge): **5** base bounces, rising to **10** after learning [灵魂实体专精] II, plus **+2 extra bounces for every 1 total gear Shadow Level above 12**.
- **Ranged counterattack**: whenever Mangmire is hit by an enemy from **`> 4` units** away, she immediately fires **1** straight high-speed Ghost Fire at the attacker (independent **1.0-second** cooldown, active even in Standby stance and during the **4-second** cease-fire disengage; speed **24.5**, range **30 units**, with standard-form base damage following [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印), default **10**).

</div>
</div>

### Healing, Skill Inheritance & Server Settings {#shadow-pet-care}

<span id="尸骸修复-1" class="dst-anchor"></span><span id="面具生物" class="dst-anchor"></span><span id="-3" class="dst-anchor"></span><span id="shadow-pet-upgrades" class="dst-anchor"></span><span id="同源继承-1" class="dst-anchor"></span>

- **Feeding to heal**: giving `Salt Crystals` in person, or giving/warping `Dreadstone`, restores **20%** max HP normally, rising to **30%** after [尸体防腐核心] upgrading.
- **Play-mask regen (excludes Sage's Masque)**: wearing `Halfwit's Masque` or `Toady's Masque` while below full HP spends **5** mask durability every **5.0 seconds** to restore **2** HP (**3** HP after Corpse Preservative Core upgrading; unlike the old version, `Sage's Masque` no longer grants this healing or disguise aggro immunity).
- **Token-holder skill inheritance**:
  - [灵魂实体专精] II / III: tier II raises standard head Ghost Fire bounces from `5 → 10` and Sage Wisp initial bounces from `10 → 20` (detonating marks to gain [闪萤] is a base mechanic requiring no skill); tier III lets [闪萤] restore Health to Mangmire upon natural expiry or overflow (scaled by **0.25×** in Soul Chessmaster form as noted below).
  - [彼世的光芒]: Ghost Fire and marks emit light (preventing Charlie's night attacks in Soul Chessmaster form too).
  - [本源协调]: Ghost Fire can bounce via allies, prevents infighting among your followers, and shares [暗影协同] and [虚影协同] bonuses.
  - [死体精通]: unlocks Corpse Preservative Core upgrading (feeding heal `20% → 30%`) and enables equipping `Sage's Masque` to enter Soul Chessmaster form.

<span id="shadow-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangmire: HP | `1000` | Max Health of Mangmire herself and her detached body |
| Friendly Erimgnam: HP | `250` | Max Health of standard shadows |
| Friendly Mangmire: Cost | `1×` | Soul cost & refund multiplier for summoning normal shadows, Head Out, and Soul Chessmaster shadow summons |
| Friendly Mangmire: CD | `1×` | Scales all 7 Soul Chessmaster board commands and the 40-second shadow re-summon cooldown (does not affect single-wisp crafting time or "Long Think"'s fixed 29-second duration) |
| Friendly Mangmire: Planar | No Bonus | Optional +10 Planar Defense, Planar Entity Resistance, or both (applies simultaneously to Mangmire, body, and shadows) |
| Tactics: Growth Rate | `1×` | Scales base unique species slain in the Revenant Compendium (multiplied first, before adding +3 from a fully corrupted King's Staff) |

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
    { label: 'Sanity Aura', value: '-6.25/min to non-owner players (owner unaffected; same for body)', icon: '/icons/icon_sanity.webp' },
  ]"
  :details="[
    { label: 'Combat Cadence', value: 'Kites at range and takes turns blink-ambushing on an interval (more frequent with more shadows or lower Mangmire HP); melee hits apply 1 Soul Mark' },
    { label: 'Labor & Carry', value: '1 temporary carry slot; incidental pickup skips gear (picks up standard gear under the Collect order); returns loot to Mangmire or drops it on dismiss/death' },
  ]"
/>

### [#身体(友善的荒尹沐)]<DSTIcon icon="shadowmem_pet_body" />Friendly Mangmire's Body {#身体-友善的荒尹沐}

<span id="shadow-pet-body-behavior" class="dst-anchor"></span>

(In-game name: `Friendly Mangmire's Body`; detached into battle by [友善的荒尹沐] during Head Out, loses no HP itself while transferring damage proportionally to Mangmire, and its sanity drain aura likewise leaves the owner unaffected.)

<CreatureDossier 
  title="Friendly Mangmire's Body"
  image="/shadowmem_pet_body.webp"
  :stats="[
    { label: 'Health', value: '1000 (loses no HP itself, transfers 50% damage to Mangmire)', icon: '/icons/icon_health.webp' },
    { label: 'Melee Moveset', value: 'Sweep / Dash / Triple Slash (+0/+12/+24 bonus planar damage)' },
    { label: 'Move Speed', value: 'Walk 3.0 / Run 4.0 (1.3× while Mangmire holds King\'s Staff)' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owner players (owner unaffected)', icon: '/icons/icon_sanity.webp' },
    { label: 'Combat / Work Blink', value: 'Work blink 3s CD · Combat blink 6s CD' },
  ]"
  :details="[
    { label: 'Transfer Formula', value: 'Transfers 50% of damage taken to Mangmire, multiplied by Mangmire\'s current HP ratio (min 25%), up to 250 HP lost per hit (highest single hit applies per tick)' },
  ]"
/>

---

## [#魂魄棋手]Soul Chessmaster (Wearing Sage's Masque) {#sage-tactics}

<span id="sage-mode" class="dst-anchor"></span>

<div class="section-lead">

After the owner learns [死体精通], equipping vanilla `Sage's Masque` on [友善的荒尹沐] switches her into **Soul Chessmaster** form: Mangmire stays on the field in person, spends her own Health to create patrolling wisps, and commands **4** permanently invincible shadows across **10** wheel commands to stack damage during delayed mark detonation for a concentrated burst.

</div>

### Revenant Compendium Count & Wisp Creation (Calculator) {#复生生物图鉴有效计数与生命整备试算}

Records unique **lunar-mutated creatures**, **shadow-parasite (masked) creatures**, and **mod boss followers** slain by the player and owned followers (a creature's lunar-mutated and parasitized forms are recorded separately, though a single kill satisfying both counts at most **+1**; permanently kept after hibernation and skill resets):

- **Effective count**: `recorded base species × Tactics: Growth Rate`, plus an extra **+3** while Mangmire holds a **fully corrupted** `King's Staff` (multiplied by Growth Rate first, then adding the fully corrupted staff's **+3**).
- **Wisp reserve cap**: starts at **1**, gaining **1** wisp for every **4** effective count (up to **9** displayed UI slots).
- **Board cooldown reduction & scale**: every **1** point of effective count shortens "Initiative", "Fall Back", and "Transpose" cooldowns by **2%**, capping at **−40%** at **20** points; Server Settings: "Friendly Mangmire: CD" scales all **7** board commands and the **40-second** shadow re-summon cooldown (without affecting single-wisp crafting time or "Long Think"'s fixed **29-second** duration).
- **Planar damage at 20 points**: once effective count reaches **20**, Soul Marks applied by "Promote: Mark", bonus damage by wisp count, and the "Long Think" finisher bonus all turn into planar damage.
- **Direct-hit bonus past 20 points**: past **20** effective count, every extra **1** point grants **+16%** direct-hit damage to Sage Wisps and ranged counterattacks (for example, holding a fully corrupted `King's Staff` at **20**+ immediately grants **+48%** direct-hit damage).
- **King's Staff bonuses**: holding **any unbroken `King's Staff`** (including uncorrupted) grants Mangmire and all **4** shadows **1.3×** move speed and adds a flat **+5** initial bounces to newly fired Sage Wisps (`10 → 15`, or `20 → 25` with Mastery II); only the **fully corrupted** state additionally grants **+3** Revenant Compendium effective count.
- **Faster, cheaper wisps at low HP**: crafting a single wisp takes **3.0 s × current HP ratio** (fastest **0.75 s** at `≤ 25%` HP; unaffected by the skill CD multiplier) and costs **10.0 HP × current HP ratio** (lowest **2.5 HP** at `≤ 25%` HP; pauses and waits when remaining HP cannot cover the cost, never killing herself).
- **Automatic recall & HP refund out of combat**: once the target dies/vanishes or you click empty ground to clear the target, on-field wisps automatically return and refund Health to Mangmire — wisps patrolling the formation finish their current leg (rerouting to the nearest Mangmire or shadow if the destination becomes invalid), while wisps executing a "Check" charge finish flying to the charge spot first and then head to the nearest Mangmire or shadow. Wisps that never **successfully applied a mark** refund **100%** of paid Health; wisps that successfully applied a mark refund proportionally by remaining bounces (merely toggling Mark mode without landing a mark still refunds in full).

<SageGrowthCalc />

### Soul Chessmaster Wheel {#sage-wheel}

Once a target is set, **4** permanently invincible, untargetable shadows form a **14-unit** radius diamond chessboard around the enemy; whenever `Sage's Masque` is newly equipped (including re-equipping after removal), all **7** board commands and the **40-second** shadow re-summon cooldown enter their full cooldown first. Stored Sage Wisps charge for **1 second** before firing into the formation one by one, patrolling in a loop across the **4** shadows at speed **7.0** (hit radius `target physics radius + 1.5`). When Mangmire is hit by an enemy from `> 4` units away (**1.0-second** CD), she likewise fires a straight speed-**24.5** counter-wisp: in clean state it deals `base damage × growth multiplier` and triggers/registers into delayed detonation below; in Mark state it deals `base damage × growth multiplier × 0.5` and applies **1** stack of Soul Mark.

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

When a clean-state Sage Wisp hits a non-immune target carrying [魂魄刻印], the marks do not detonate immediately; instead they enter **delayed detonation** — settling together after **3.0 seconds** by default, or **6.0 seconds** if Mangmire is in "Long Think" on that target when triggered. During the countdown, as long as marks remain on the target, subsequent wisp hits keep adding half mark damage and participating wisp count into the same settlement:

1. **Early detonation does not interrupt settlement**: once delayed detonation begins, even if Dreadsaw or player bouncing Ghost Fires detonate and clear the target's marks early, recorded settlement damage stays intact and explodes in full when the countdown finishes.
2. **Three-part burst damage (accumulated separately into Physical & Planar pools)**:
   - **Half mark damage**: each hit adds `0.5 × [tier base damage (10 stacks: 15 / 5–9 stacks: 5 / 1–4 stacks: 0) + scaled missing HP × 0.02 (default, adjustable in Server Settings: "Soul Mark: HP Factor") × current stacks]`, routed into the physical or planar pool depending on whether that mark carried planar damage; when Mangmire's effective max HP **`> 1000`**, missing HP in the formula uses the scaled cap **`missing HP × 2000 ÷ (effective max HP + 1000)`** (using actual missing HP directly when effective max HP `≤ 1000`);
   - **Bonus damage by participating wisp count** (counted once on each wisp's first hit, locked as physical or planar depending on whether effective count had reached **20** at that moment): wisps **1–5 add `+5`/wisp**, wisps **6–10 add `+10`/wisp**, and wisp **11+ adds `+15`/wisp**;
   - **Long Think settlement bonus**: if still in "Long Think" on that target when the countdown settles, each participating wisp adds another **`+10`/wisp** into its locked damage pool.
3. **Settlement healing & Glimmerflies**:
   - Whenever Mangmire is alive at settlement, each participating wisp grants [闪萤] equal to the mark stacks recorded on its first hit (granted even if the target survives; with inherited Mastery III, [闪萤] expiry or overflow healing in Soul Chessmaster form scales by **0.25×**); if the settlement kills the target directly, Mangmire also heals `max recorded stacks × base max HP × 2%` Health (**fixed at 1×, unaffected by the "Mangmire: Healing" multiplier**).

</div>
</div>
