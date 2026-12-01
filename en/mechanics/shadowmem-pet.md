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
      'Dismissing a shadow refunds 25 × remaining HP ratio (rounded down) × summon cost mult Soul (full HP refunds 25 × mult).',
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
      'Recalling the body automatically dismisses shadows above the normal cap of 2, refunding Soul by remaining HP ratio. Swapping helmets or body armor while Headed Out does not recall the body; swapping hand gear returns the stored weapon and stores the new one while the body stays on the field (only equipping Sage\'s Masque or using Regroup recalls the body).',
    ],
  },
  {
    id: 'dismiss',
    angle: 90,
    name: 'Dismiss',
    meta: 'Within 14u · 3u circle',
    tag: 'Inner Ring',
    summary: 'Click within 14 units using a 3-unit circle to dismiss shadows inside (can dismiss multiple at once), refunding Soul by remaining HP ratio (full HP refunds 25 × mult).',
    metrics: [
      { label: 'Order Radius', value: '14 units / 3-unit circle' },
    ],
  },
  {
    id: 'fight',
    angle: 150,
    name: 'Combat (Standby) / Combat (Alert)',
    meta: '14u · Standby / Alert / Focus',
    tag: 'Outer Combat',
    summary: 'Within 14 units (3-unit circle): click an enemy to focus fire, click yourself or Mangmire to clear aggro and hold fire for 4s, or click empty ground to toggle Combat (Standby) and Combat (Alert).',
    metrics: [
      { label: 'Alert Stance', value: '16-unit follow / 14-unit stationed; defends self & guards owner, clears hostile monsters & lunar creatures (ignores neutrals)' },
      { label: 'Standby Stance', value: 'No auto-guard, no initiation, no chase when hit (attacks manually selected targets only); still fires 1 counter Ghost Fire when hit from >4 units (1s CD)' },
    ],
    details: [
      'Focus-fire lock holds up to 5s if the target turns temporarily untargetable from blinking or invincibility; if the reticle is near both Mangmire and an enemy, whichever is closer takes priority (clicking within ≤2 units of your own feet always prioritizes cease-fire); dropping the token stations her in place under her current stance (Alert displays a 14-unit ring).',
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
      { label: 'Fully Corrupted King\'s Staff', value: '1.5× work per swing on Chop/Mine/Dig/Hammer; Pick/Harvest skip long channeling, 1.5× speed on Pick/Harvest/pickup' },
    ],
    details: [
      '"Pick" gathers plants, collects finished Drying Rack and Crock Pot items, and harvests Bee Boxes and Sea Weed without aggro or pulling player-planted flowers; the wheel\'s "Collect" command picks up standard ground gear (skipping irreplaceables, heavies, bundles, traps, backpacks, etc.), whereas incidental pickup during other jobs skips gear, table decor, and critters.',
      'Idle waiting or having no available tasks triggers zero Shadow Overload; while working, Mangmire’s Health drops by 0.45 per second for each unit actively working. Work stops automatically at ≤25% Health.',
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
    wheelLabel: 'Summon / Dismiss',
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
    meta: '35u · 3u circle',
    tag: 'Slot 1',
    summary: 'Click an enemy within 35 units (3-unit circle) to lock onto it and deploy the diamond chessboard; click empty ground to clear the target and recall on-field wisps to refund Health.',
    metrics: [
      { label: 'Order Radius', value: '35 units / 3-unit circle' },
      { label: 'Recall HP Refund', value: '100% if never applied a mark / remaining bounce ratio if marked' },
    ],
    details: [
      'Preserves lock up to 5s if the target turns temporarily untargetable from blinking, etc.; cannot switch to another enemy during Long Think. On recall, patrolling wisps finish their current leg (rerouting to the nearest Mangmire or shadow if the node becomes invalid), while "Check" charging wisps reach their target spot first before returning nearby.',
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
    summary: 'Orders airborne wisps on the field (and unlaunched wisps in the current salvo) to lock their current clean or Mark state and charge together toward a chosen spot within 35 units, boosting airborne wisp flight speed to 1.5×.',
    metrics: [
      { label: 'Cooldown', value: '10.0s × CD mult (unaffected by growth CDR)' },
      { label: 'Surge Speed', value: 'Airborne 10.5 / salvo awaiting launch 7.0' },
    ],
    details: [
      'Already-airborne wisps accelerate to 10.5, while unlaunched wisps in the salvo queue still fly at 7.0 once fired. During combat, wisps dissipate upon reaching the charge spot; if combat ends along the way (target dies/vanishes or you click empty ground to clear the target), wisps finish flying to the charge spot first and then head to the nearest Mangmire or shadow to refund Health. Keeps the current combat target; wisps in reserve or created afterward do not join.',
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
      'Once Resurrected Types reaches 20, applied Soul Marks carry planar damage; click "Promote: Takeback" again to switch back to cyan detonation mode.',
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
      { label: 'Progress Saved', value: 'Slain Resurrected Types are permanently kept after hibernation & skill resets' },
    ],
  },
  {
    id: 'beta',
    angle: 150,
    wheelLabel: 'Sacrifice',
    name: 'Sacrifice',
    meta: '3s × mult toggle',
    tag: 'Slot 7 · Wisp Guard',
    summary: 'While guarding, incoming hits consume airborne wisps on the field before armor to block physical and planar damage: 20 per wisp normally, doubling to 40 when pre-hit Health is ≤25%.',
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
    { label: 'Head Ghost Fire', value: 'While Headed Out in combat: every 6s (~7s first shot), 5 base bounces (boosted by Mastery II & high Shadow Level)' },
    { label: 'Ranged Counterattack', value: 'Hit from >4 units (1.0s CD): fires speed-24.5 high-speed Ghost Fire (30-unit range)' },
    { label: 'Shadow Overload', value: 'Idle or out of combat: 0 drain; fighting or working: loses 0.45 Health per second per active unit', icon: '/icons/icon_health.webp' },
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
| **Wheel & Units** | [先驱意志] wheel (**12 commands**); can deploy body + 2–4 damageable shadows and perform 7 jobs | Automatically recalls body, dismisses normal shadows with Soul refund, and switches to the **Soul Chessmaster wheel (10 commands)**; summons 4 **permanently invincible, untargetable** shadows into formation, **locks onto enemies only via manual Target**, unable to do labor |
| **Head Out & Drain** | Supports Head Out. In combat or at work, <StatRate stat="health">Health drops by <strong>0.45</strong> per second</StatRate> per active unit due to Shadow Overload | **No Head Out, no Shadow Overload**, and no weapon stat inheritance; **Mangmire stays on-field and takes damage in person** (mitigated via wisp guard or Transpose), spending own Health to create patrolling wisps |
| **Mask Healing & Damage Type** | Wearing `Halfwit's Masque` or `Toady's Masque` heals every 5s (unlike the old version, `Sage's Masque` no longer grants disguise aggro immunity or mask healing) | **No play-mask healing**; once `Resurrected Types` reaches **20**, marks and bonus damage turn into planar damage |

</ComparisonTable>

## [#先驱意志]Pioneer Will Wheel {#先驱意志}

[先驱意志] is bound to [友善的荒尹沐] — **right-click to open the Pioneer Will wheel (12 commands)**; left-click inspect the follower or token directly for current Health, Shadow Level, inheritance rate, and stance (unlike the old version, the wheel no longer has a separate "Status Info" slot). Give gear with [暗影等级] (including play masks and `Sage's Masque`), `Dreadstone`, or [尸体防腐核心] directly to the token to remotely "Warp" them to Mangmire, returning replaced gear to your inventory (the token refuses `Salt Crystals` and `Queen's Torch`; feed `Salt Crystals` to Mangmire in person).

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

- **Summon Shadow**: costs `25 × summon cost multiplier` Soul per shadow (default 25); cap **2** normally, **4** while Headed Out; dismissing refunds `25 × remaining HP ratio (rounded down) × summon cost multiplier` Soul (full refund at full HP; the 3-unit circle can dismiss multiple shadows inside at once).
- **Head Out & Regroup**: "Head Out" costs `50 × multiplier` Soul and requires Mangmire to hold an unbroken [暗影等级] weapon (stored with zero durability loss while detached); "Regroup" recalls the body and refunds `50 × multiplier` Soul in full regardless of weapon state (if more than **2** shadows are on the field, excess shadows are dismissed automatically with Soul refunded by remaining HP ratio). **Swapping gear while Headed Out does not recall the body**: giving helmets or body armor does not release the stored weapon, and giving a new hand item returns the previously stored weapon and stores the new one while the body remains on the field (only equipping `Sage's Masque` or using "Regroup" recalls the body).

### [#暗影负载]Shadow Overload & Damage Transfer {#shadow-pet-feedback}

- **Shadow Overload (no drain while idle)**: idle waiting, out-of-combat states, and having no available tasks drain zero HP (unlike the old version, no longer draining continuously whenever summons exist). Only while **fighting** (counting all living on-field shadows and body) or **working** (counting only units actively performing a job), Mangmire’s <StatRate stat="health">Health drops by <strong>0.45</strong> per second</StatRate> for each active unit. The drain pauses outside player loading range.
- **Automatic low-HP work halt**: if work drain drops Mangmire to **`≤ 25%`** of max HP, she **automatically stops working**, and new labor commands cannot be issued while at `≤ 25%` HP; combat Shadow Overload has no HP floor and can be fatal.
- **Damage transfer**: [友善的沐尹荒] (default 250 HP) takes damage independently and **never transfers damage to Mangmire** (unlike the old version, no longer transferring 100%). [身体(友善的荒尹沐)] loses no HP itself (still benefiting from inherited armor and planar defense) and transfers `post-mitigation damage × 50% × Mangmire's current HP ratio` to Mangmire — **50%** when Mangmire is at full HP, using a **25%** HP ratio floor once she is at `≤ 25%` HP for a minimum **12.5%** transfer (capped at **250** HP lost per hit; only the largest single hit applies on the same tick).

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
- **King's Staff bonuses**: while Mangmire holds an unbroken `King's Staff`, **Mangmire, her body, and her shadows all gain 1.3× move speed**; if the held `King's Staff` is **fully corrupted**, **work output per swing across the 4 destructive jobs (Chop, Mine, Dig, and Hammer) rises to 1.5×** (swing speed unchanged), while **Pick and Harvest skip long channeling (using a quick grab) and all Pick, Harvest, and pickup animations speed up to 1.5×**.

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
- **Play-mask regen (excludes Sage's Masque)**: wearing `Halfwit's Masque` or `Toady's Masque` while below full HP means <StatRate stat="health">Health recovers by <strong>2</strong> every 5.0 seconds</StatRate> at a cost of **5** mask durability per tick (**3** Health after a Corpse Embalming Core upgrade; unlike the old version, `Sage's Masque` no longer grants this healing or disguise aggro immunity).
- **Token-holder skill inheritance**:
  - [灵魂实体专精] II / III: tier II raises standard head Ghost Fire bounces from `5 → 10` and Sage Wisp initial bounces from `10 → 20` (detonating marks to gain [闪萤] is a base mechanic requiring no skill); tier III lets [闪萤] restore Health to Mangmire upon natural expiry or overflow (scaled by **0.25×** in Soul Chessmaster form as noted below).
  - [彼世的光芒]: Ghost Fire and marks emit light (preventing Charlie's night attacks in Soul Chessmaster form too).
  - [本源协调]: Ghost Fire can bounce via allies, prevents infighting among your followers, and shares [暗影协同] and [虚影协同] bonuses.
  - [死体精通]: unlocks Corpse Embalming Core upgrading (feeding heal `20% → 30%`) and enables equipping `Sage's Masque` to enter Soul Chessmaster form.

<span id="shadow-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangmire: HP | `1000` | Max Health of Mangmire herself and her detached body |
| Friendly Erimgnam: HP | `250` | Max Health of standard shadows |
| Friendly Mangmire: Cost | `1×` | Soul cost & refund multiplier for summoning normal shadows, Head Out, and Soul Chessmaster shadow summons |
| Friendly Mangmire: CD | `1×` | Scales all 7 Soul Chessmaster board commands and the 40-second shadow re-summon cooldown (does not affect single-wisp crafting time or "Long Think"'s fixed 29-second duration) |
| Friendly Mangmire: Planar | No Bonus | Optional +10 Planar Defense, Planar Entity Resistance, or both (applies simultaneously to Mangmire, body, and shadows) |
| Tactics: Growth Rate | `1×` | Scales base slain Resurrected Types count (multiplied first, before adding +3 from a fully corrupted King's Staff) |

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
    { label: 'Range / Period', value: '2.5 – 3.0 · 4.0 s' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owner players (owner unaffected; same for body)', icon: '/icons/icon_sanity.webp' },
  ]"
  :details="[
    { label: 'Combat Cadence', value: 'Kites at range and takes turns blink-ambushing on an interval (more frequent with more shadows or lower Mangmire HP); melee hits apply 1 Soul Mark' },
    { label: 'Labor & Carry', value: '1 temporary carry slot; incidental pickup skips gear (picks up standard gear under the Collect order); returns loot to Mangmire or drops it on dismiss/death' },
  ]"
/>

### [#身体(友善的荒尹沐)]<DSTIcon icon="shadowmem_pet_body" />Friendly Mangmire's Body {#身体-友善的荒尹沐}

<span id="shadow-pet-body-behavior" class="dst-anchor"></span>

Displayed in-game as "Friendly Mangmire's Body"; detaches during Head Out to handle melee and labor while transferring a portion of damage taken to Mangmire (its sanity drain aura does not affect the owner).

<CreatureDossier 
  title="Friendly Mangmire's Body"
  image="/shadowmem_pet_body.webp"
  :stats="[
    { label: 'Health', value: 'Loses no HP itself (benefits from inherited armor & planar defense; transfers damage proportionally to Mangmire)', icon: '/icons/icon_health.webp' },
    { label: 'Melee Moveset', value: 'Sweep / Dash / Triple Slash (+0/+12/+24 bonus planar damage)' },
    { label: 'Move Speed', value: 'Walk 3.0 / Run 4.0 (1.3× while Mangmire holds King\'s Staff)' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owner players (owner unaffected)', icon: '/icons/icon_sanity.webp' },
    { label: 'Combat / Work Blink', value: 'Work blink 3s CD · Combat blink 6s CD' },
  ]"
  :details="[
    { label: 'Damage Transfer', value: 'Post-mitigation damage × 50% × Mangmire\'s HP ratio (50% at full HP, down to 12.5% at ≤25% HP, max 250 HP per hit; largest hit per tick)' },
  ]"
/>

---

## [#魂魄棋手]Soul Chessmaster (Wearing Sage's Masque) {#sage-tactics}

<span id="sage-mode" class="dst-anchor"></span>

<div class="section-lead">

After the owner learns [死体精通], equipping vanilla `Sage's Masque` on [友善的荒尹沐] switches her into **Soul Chessmaster** form: Mangmire stays on the field in person, spends her own Health to create patrolling wisps, and commands **4** permanently invincible shadows across **10** wheel commands to stack damage during delayed mark detonation for a concentrated burst.

</div>

### Resurrected Types Growth & Wisp Crafting (Calculator) {#复生生物图鉴有效计数与生命整备试算}

Permanently tracks unique slain **Resurrected Types** across the player and owned followers (shown directly as `Resurrected Types` when left-click inspecting Soul Chessmaster; never cleared by hibernation or skill resets), covering **lunar-mutated creatures** (including [芒伊月] and [共生亮茄]), **masked creatures**, **understudy creatures**, and [友善随从] (including [友善的沐尹荒]; a species' lunar-mutated form and masked/understudy form count separately, while a single kill satisfying both counts at most **+1**):

- **Wisp reserve cap**: starts at **1**, gaining **1** wisp for every **4** `Resurrected Types` (up to **9** displayed UI slots).
- **Command cooldown reduction**: every **1** `Resurrected Type` shortens "Initiative", "Fall Back", and "Transpose" cooldowns by **2%** (**40%** cap at **20 `Resurrected Types`**).
- **Planar damage at 20**: once `Resurrected Types` reaches **20** (max cooldown reduction), [魂魄刻印] applied by "Promote: Mark", bonus damage by participating wisp count, and "Long Think" bonus damage **all turn into planar damage**.
- **8× overflow CDR into direct-hit damage**: **overflow cooldown reduction** past the **40%** cap converts at **8×** into **direct-hit damage bonus** for Sage Wisps and ranged counter-wisps (past **20** `Resurrected Types`, every extra **1** grants **+16%** direct-hit damage with no cap).
- **King's Staff & Growth Rate**: while Mangmire holds **any unbroken** `King's Staff` (including ordinary state), she and all **4** shadows gain **1.3×** move speed, and newly fired Sage Wisps gain a flat **+5** initial bounces (`10 → 15`, or `20 → 25` with Mastery II); holding a **fully corrupted** `King's Staff` adds **+3** to `Resurrected Types`. *If Server Settings: "Tactics: Growth Rate" is adjusted, base slain types are multiplied by that rate first before adding the fully corrupted staff's `+3` (for example, holding a fully corrupted staff at **20**+ adds `+3` for **+48%** direct-hit damage).*
- **Faster, cheaper wisps at low HP**: crafting a single wisp takes **3.0 s × current HP ratio** (fastest **0.75 s** at `≤ 25%` HP; unaffected by the skill CD multiplier) and also scales its Health cost by her current HP ratio. The base <StatRate stat="health">Health cost is <strong>10.0</strong> per wisp</StatRate> (minimum **2.5** Health at `≤ 25%` HP; pauses and waits when remaining HP cannot cover the cost, never killing herself).
- **Automatic recall & HP refund out of combat**: once the target dies/vanishes or you click empty ground to clear the target, on-field wisps automatically return and refund Health to Mangmire — wisps patrolling the formation finish their current leg (rerouting to the nearest Mangmire or shadow if the destination becomes invalid), while wisps executing a "Check" charge finish flying to the charge spot first and then head to the nearest Mangmire or shadow. Wisps that never **successfully applied a mark** refund **100%** of paid Health; wisps that successfully applied a mark refund proportionally by remaining bounces (merely toggling Mark mode without landing a mark still refunds in full).

<SageGrowthCalc />

### Soul Chessmaster Wheel {#sage-wheel}

Whenever `Sage's Masque` is equipped (including re-equipping after removal), all **7** board commands and the **40-second** shadow re-summon cooldown enter their full cooldown first. Once shadows are summoned and a target is set, **4** permanently invincible, untargetable shadows form a **14-unit** radius diamond chessboard around the target:

- **Formation patrol & two projectile states**: stored Sage Wisps charge for **1 second** before firing into the chessboard one by one, looping across the 4 shadows at speed **7.0** (grazing within **1.5 units** of an enemy's edge registers a hit; each turn at a shadow spends **1** bounce, dissipating when bounces run out or a single leg exceeds **15 seconds**):
  - **Cyan standard state**: deals `base Ghost Fire damage × direct-hit multiplier` on hit, registers the target's marks into **delayed detonation** below, and **dissipates immediately**;
  - **Magenta Mark state** ("Promote: Mark" active): **pierces enemies to keep patrolling**, dealing **0.5×** direct-hit damage and spending **5** bounces to apply **1** stack of [魂魄刻印] (without detonating; spends **2** bounces to pass through harmlessly when fewer than 5 remain; hits the same target at most 1 time per leg, able to hit again after reaching the next shadow or redirecting via "Fall Back").
- **Ranged counterattack**: when Mangmire is hit by an enemy from **`> 4` units** away (**1.0-second** CD), she fires a straight speed-**24.5** counter-wisp that likewise follows the current standard or Mark state for direct damage, mark stacking, or delayed detonation registration.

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

When a standard-state Sage Wisp (or ranged counter-wisp) first hits a target carrying [魂魄刻印], it does not detonate the marks immediately; instead it opens a fixed **3.0-second** **delayed detonation window** (extended to **6.0 seconds** if Mangmire is in "Long Think" on that target when opened; **subsequent hits do not refresh the timer**). Throughout the window, as long as marks remain on the target, each subsequent standard wisp hit adds its damage and participating wisp count into the same burst:

1. **Early detonation does not clear recorded damage**: once the delayed detonation window opens, even if Dreadsaw or player bouncing Ghost Fires detonate and clear the target's marks early, damage already recorded inside the window is preserved, settles normally when the timer ends, and clears any new marks stacked during the window.
2. **Three-part burst damage (accumulated separately in Physical & Planar, settled together when the timer ends)**:
   - **50% standard mark damage (added per hit)**: based on mark stacks at hit time and Mangmire's own missing Health, adds **50%** of standard [魂魄刻印] detonation damage (applying the same [high-HP scaling rule](/en/mechanics/shadowmem#特殊机制-灵魂驾驭) when Mangmire's max HP is `> 1000`), counted as planar or physical depending on whether that mark is planar;
   - **Tiered bonus damage by participating wisp count (each wisp counted at most 1 time)**: wisps **1–5** add **`+5`** each, wisps **6–10** add **`+10`** each, and wisp **11**+ adds **`+15`** each (counted as planar or physical based on whether `Resurrected Types` has reached **20** when registered);
   - **Long Think bonus damage**: if still holding "Long Think" on that target the moment the timer ends, each participating wisp adds another **`+10`** damage (matching the damage type locked when that wisp registered).
3. **Settlement Glimmerflies & kill healing**:
   - As long as Mangmire is alive when the timer settles, each participating wisp grants [闪萤] equal to the stacks recorded on its first hit (granted even if the target survives; once the owner learns Mastery III, [闪萤] expiry or overflow healing in Soul Chessmaster form scales by **0.25×**);
   - If this settlement kills the target directly, Mangmire additionally heals `peak recorded stacks in window × max HP × 2%` Health (fixed at **1×**, unaffected by the "Mangmire: Healing" multiplier).

</div>
</div>
