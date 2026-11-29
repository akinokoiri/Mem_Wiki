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
    summary: 'Summons 1 Friendly Erimgnam beside Mangmire (cap 2 normally, 4 while Headed Out); at cap, switches to Dismiss (All Shadows) and refunds Soul by remaining HP.',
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
    summary: 'Detaches Friendly Mangmire\'s Body (Head Out requires a usable Shadow-Level weapon, frozen with no durability cost) or recalls it (Regroup always works regardless of weapon state); raises shadow cap to 4 and enables head Ghost Fire while Alert or holding a combat target.',
    metrics: [
      { label: 'Cost / Refund', value: '50 × mult Soul (refunded on Regroup)' },
      { label: 'Head Ghost Fire', value: '~7s first shot from zero charge, then 6s · follows current target' },
    ],
    details: [
      'Giving helmets or body armor while Headed Out does not unfreeze the weapon or recall the body; swapping hand gear returns the old frozen weapon and freezes the new one while the body stays on the field (only equipping Sage\'s Masque or using Regroup recalls the body).',
    ],
  },
  {
    id: 'dismiss',
    angle: 90,
    name: 'Dismiss',
    meta: '3-unit circle · 14 units',
    tag: 'Inner Ring',
    summary: 'Target within 14 units using a 3-unit reticle to dismiss living shadows inside the circle (can dismiss multiple shadows at once), refunding floor(25 × remaining HP ratio) × summon cost mult Soul each.',
    metrics: [
      { label: 'Order Radius', value: '14 units / 3-unit reticle' },
    ],
  },
  {
    id: 'fight',
    angle: 150,
    name: 'Combat (Standby) / Combat (Alert)',
    meta: 'Standby / Alert / Focus',
    tag: 'Outer Combat',
    summary: 'Requires an active normal shadow or detached body (click within fourteen units of the owner). Click an enemy whose body edge is within 3 units of the reticle center to focus fire (preserves lock up to 5s if a living in-range target becomes temporarily untargetable); aim ≤2 units at owner to prioritize a 4s cease-fire, or ≤2 units at follower when no eligible enemy is within 3 units or the follower\'s body edge is strictly closer; click empty ground to toggle Combat (Standby) / Combat (Alert) (drop token for a 14-unit Alert ring).',
    metrics: [
      { label: 'Alert Stance', value: '16-unit follow / 14-unit stationed; defends self & guards owner, clears hostile & lunar mobs (ignores neutrals)' },
      { label: 'Standby Stance', value: 'No auto-guard, no initiation, no chase when hit (explicit focus only); still fires 1 Ghost Fire when hit from >4 units (1s CD)' },
    ],
  },
  {
    id: 'work_gather',
    angle: 30,
    name: '7 Work Commands',
    meta: '14-unit station',
    tag: 'Outer Labor (7 Slots)',
    summary: 'Seven separate slots — Chop, Mine, Dig, Hammer, Collect, Pick, Till — Mangmire stations at the selected spot, and the body and shadows work within 14 units of her (requires an active normal shadow or detached body).',
    metrics: [
      { label: 'Work Scope', value: '14-unit radius · 9-slot inventory' },
      { label: 'Low-HP Halt', value: 'Auto-stops at ≤25% main HP' },
      { label: 'Fully Corrupted King\'s Staff', value: '1.5× work per action on 4 destructive jobs; short pick/harvest animation, 1.5× speed on pick/harvest/collect' },
    ],
    details: [
      'Besides regular gathering, Pick also automatically harvests finished Drying Racks, Crock Pots, Bee Boxes, and Sea Weed without aggro or pulling player-planted flowers; explicit Collect picks up eligible ground gear (skipping irreplaceables, heavies, bundles, traps, backpacks, etc.), unlike incidental pickup during other jobs (which skips gear, table decor, and critters).',
      'Idle shadows cause zero Shadow Overload; active work drains 0.5 HP/s per unit and stops safely at ≤25% HP.',
    ],
  },
  {
    id: 'hibernate',
    angle: 210,
    name: 'Hibernate',
    meta: 'Refunds Herald',
    tag: 'Inner Ring',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse and refunds Hostless Herald ×1 plus all equipped gear; haunting the token as a ghost also forces Hibernate.',
    metrics: [
      { label: 'Refunded', value: 'Hostless Herald ×1' },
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
    summary: 'Summons 4 permanently invincible, untargetable shadows beside Mangmire (arranging into a 14-unit diamond around the enemy once Target is set); dismissing refunds 25 × mult Soul per shadow and starts the re-summon cooldown.',
    metrics: [
      { label: 'Summon Cost', value: '100 × mult Soul' },
      { label: 'Resummon CD', value: '40s × CD mult after all leave' },
      { label: 'Formation', value: '14-unit diamond around target once set (45°/135°/225°/315°)' },
    ],
    details: [
      'Clicking Dismiss (All Shadows) ends Long Think immediately, clears deployed wisps (no HP refund), and starts the 40s × CD mult re-summon cooldown.',
      'On first equipping Sage\'s Masque (or re-equipping after removal), all 7 board commands and the 40s shadow re-summon cooldown cold-start from full cooldown.',
    ],
  },
  {
    id: 'fight',
    angle: -90,
    wheelLabel: 'Target',
    name: 'Target',
    meta: '35 units',
    tag: 'Slot 1',
    summary: 'Requires active tactical shadows. Select a castable point within 35 units of the owner to lock the nearest eligible enemy whose center is within three units of the click (failing if that nearest enemy is beyond 35 units from Mangmire) and deploy the chessboard (with a 5s buffer if the locked enemy turns temporarily untargetable), or click empty ground to clear the target immediately and trigger out-of-combat recall (patrolling wisps finish flying to their current valid node and reroute to the nearest node only if invalid; Check wisps reach their charge spot first then return to the nearest node, all refunding Health to Mangmire).',
    metrics: [
      { label: 'Order Radius', value: '35 units' },
      { label: 'Recall Refund', value: '100% if never applied a mark / remaining ratio if marked' },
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
    summary: 'Spends HP based on current Health to immediately refill wisps up to normal reserve cap + 1 (fires a salvo if a living combat target exists, or refills reserve only if none; never lethal).',
    metrics: [
      { label: 'Base Cooldown', value: '15s × CD mult (−40% at max growth)' },
      { label: 'Refill Cap', value: 'Wisp reserve cap + 1' },
    ],
    details: [
      'Allows partial refills when HP is tight; enters cooldown only if at least one wisp is replenished.',
    ],
  },
  {
    id: 'strike',
    angle: -10,
    wheelLabel: 'Check',
    name: 'Check',
    meta: '10s × mult · 35u',
    tag: 'Slot 3 · Focused Surge',
    summary: 'Requires active tactical shadows and at least one deployed or queued wisp. Locks current clean/mark mode on newly ordered deployed and queued wisps (wisps already charging from an earlier Check redirect while keeping their original locked mode) to charge a passable, castable ground spot within 35 units of the owner (airborne wisps accelerate to 1.5× = 10.5; queued wisps still fire at 7.0).',
    metrics: [
      { label: 'Cooldown', value: '10.0s × CD mult (ignores growth CDR)' },
      { label: 'Surge Speed', value: 'Already airborne 10.5 / queued at cast 7.0' },
    ],
    details: [
      'In combat, dissipates directly upon reaching the charge spot (does not return to shadows); when out-of-combat auto-recall triggers (target lost or cleared by clicking empty ground), wisps reach the charge spot first and then fly to the nearest main body or shadow to refund Health to Mangmire. Keeps the current target; stored and newly crafted wisps do not join.',
    ],
  },
  {
    id: 'mark',
    angle: 30,
    wheelLabel: 'Promote: Mark',
    name: 'Promote: Mark / Promote: Takeback',
    meta: '3s × mult toggle',
    tag: 'Slot 4 · Piercing Marks',
    summary: 'Turns wisps rose-red and piercing: passing through enemies spends 5 bounces to apply 1 Soul Mark and deal 0.5× damage without detonating.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s × CD mult' },
      { label: 'Mark Cost', value: '5 bounces/stack (<5 spends 2, 0 dmg)' },
    ],
    details: [
      'Applies planar Soul Marks at effective count ≥20; click Promote: Takeback to return to cyan detonation mode.',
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
    summary: 'Requires active tactical shadows and Mangmire\'s current living combat target (no pre-existing marks needed): freezes mark decay on that target, extends new mark detonation windows opened during Long Think from 3.0s to 6.0s, and adds +10 dmg per participating wisp if Long Think is active on that target at settlement.',
    metrics: [
      { label: 'CD / Root', value: '30s × CD mult (starts on cast, fixed 29s max root)' },
      { label: 'Detonation Delay', value: '3.0s → 6.0s (+10/wisp)' },
    ],
    details: [
      'Cannot switch to another enemy while rooted, though Transpose stays usable and you can end early anytime.',
    ],
  },
  {
    id: 'hibernate',
    angle: 110,
    wheelLabel: 'Hibernate',
    name: 'Hibernate',
    meta: 'Refunds Herald',
    tag: 'Slot 6',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse, refunding Hostless Herald ×1, Sage\'s Masque, and all equipped gear.',
    metrics: [
      { label: 'Growth Saved', value: 'Revenant Compendium count persists across hibernation & skill resets' },
    ],
  },
  {
    id: 'beta',
    angle: 150,
    wheelLabel: 'Sacrifice',
    name: 'Sacrifice',
    meta: '3s × mult toggle',
    tag: 'Slot 7 · Wisp Guard',
    summary: 'Consumes deployed airborne wisps (including patrolling, Check charging, and returning) before armor to block physical + planar damage: 20 per wisp normally, doubled to 40 at ≤25% pre-hit HP.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s × CD mult' },
      { label: 'Block / Wisp', value: '20 (40 at ≤25% HP)' },
    ],
    details: [
      'Spends airborne wisps with the fewest remaining bounces first (including Check and returning wisps, rounded up); full blocks cost zero mask or armor durability; stored wisps cannot block.',
    ],
  },
  {
    id: 'alpha',
    angle: 190,
    wheelLabel: 'Fall Back',
    name: 'Fall Back',
    meta: '10s base',
    tag: 'Slot 8 · Recall Sweep',
    summary: 'Requires active tactical shadows. Redirects all non-Check, non-returning patrolling wisps (both clean and Mark mode) back toward Mangmire to sweep enemies on the way before returning to formation.',
    metrics: [
      { label: 'Base Cooldown', value: '10s × CD mult (−40% at max growth)' },
      { label: 'Bounce Cost', value: '−1 bounce per redirected patrolling wisp (dissipates if final bounce spent)' },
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
    summary: 'Requires active tactical shadows (even when teleporting to empty ground). Teleport to ground within 14 units of Mangmire, or swap places with a friendly shadow within 35 units of the owner — usable mid hit-stun.',
    metrics: [
      { label: 'Base Cooldown', value: '10s × CD mult (−40% at max growth)' },
      { label: 'Range', value: '14 units ground / 35 units shadow swap' },
      { label: 'Invincibility', value: 'Invincible during teleport (~0.9s)' },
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

Give [无主的先驱] (compatible with legacy [被侵蚀的虚影]) to a grounded [芒芒的尸体] using 1 free shared [芒芒的坟墓] slot to awaken [友善的荒尹沐] and receive her bound token [先驱意志]. See [Followers Overview](/en/mechanics/followers#follower-lifecycle) for shared cap, hibernation refunds, and shared guard rules.

## Base Stats & Mode Switching {#shadow-pet-attributes}

<CreatureDossier 
  title="Friendly Mangmire"
  image="/shadowmem_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (configurable in server settings)', icon: '/icons/icon_health.webp' },
    { label: 'Standard Speed', value: 'Walk 2.4 / Run 4.0 (1.3× for all units with usable King\'s Staff)' },
    { label: 'Gear Inheritance', value: '8% per Shadow Level, reaching 100% at level 13' },
    { label: 'Head Ghost Fire', value: 'When Headed Out + Alert/targeting, follows current target: ~7s first shot from zero charge, then 6s, 5 bounces (10 with Mastery II), plus extra at Shadow Level >12' },
    { label: 'Ranged Counterattack', value: 'Hit from >4 units (1.0s CD): fires speed-24.5 high-speed Ghost Fire (30-unit range)' },
    { label: 'Shadow Overload', value: 'Idle (not fighting or working) 0 drain; active combat/work 0.5 HP/s per unit' },
    { label: 'Sanity Aura', value: 'Mangem owner +6.25/min · Other owner 0 · Non-owner -25/min', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Standard Role', value: 'Coordinates 2–4 Friendly Erimgnams and detached body across 7 jobs within 14 units, or fights together' },
    { label: 'Soul Chessmaster Switch', value: 'With Corpse Mastery, equip Sage\'s Masque: dismisses normal shadows/body, switches to Soul Chessmaster wheel (10 commands)' },
    { label: 'Core Traits', value: 'Immune to freeze/sleep/burn/electric stun; refuses Queen\'s Torch' },
  ]"
/>

### Standard Form vs. Soul Chessmaster Form {#shadow-pet-roles}

<span id="摸鱼-默认状态" class="dst-anchor"></span>

<ComparisonTable label-id="shadow-pet-roles" class="shadow-role-table">

| Aspect | Standard Form (Default) | Soul Chessmaster Form (Wearing `Sage's Masque`) |
| :--- | :--- | :--- |
| **Unlock Gate** | Ready upon revival | Owner must have [死体精通] active (auto-returns mask if skill is lost) |
| **Wheel & Units** | [先驱意志] wheel (**12 commands**); body + 2–4 damageable shadows able to perform 7 jobs | Auto-dismisses normal shadows and body with Soul refund, switching to the **Soul Chessmaster wheel (10 commands)** with 4 **permanently invincible, untargetable** shadows (no labor) |
| **Head Out & Overload** | Supports Head Out; active combat/work triggers 0.5 HP/s Shadow Overload | **No Head Out, no Shadow Overload**, no weapon damage inheritance; instead spends main Health to create patrolling wisps |
| **Masks & Aggro** | Only `Halfwit's Masque` / `Toady's Masque` heal every 5s (unlike the old version, `Sage's Masque` no longer grants disguise aggro immunity or play-mask healing) | **No play-mask healing**; once the Revenant Compendium effective count reaches **20**, Soul Marks and bonus damage become planar damage |

</ComparisonTable>

## [#先驱意志]Pioneer Will Wheel {#先驱意志}

[先驱意志] binds [友善的荒尹沐] — **right-click to open the Pioneer Will wheel (12 commands)** (left-click inspect the follower or token directly for live Health, Shadow Level, inheritance rate, and stance; unlike the old version, the wheel no longer has a separate Status Info slot). Give gear with [暗影等级] (including play/Sage masks) or `Dreadstone` directly to the token to "Warp" them to the follower (replaced gear returns to your inventory; the token does not accept `Salt Crystals` or `Queen's Torch`).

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

- **Summon Shadow**: costs `25 × summon cost multiplier` Soul per shadow (default 25); cap **2** normally, **4** while Headed Out; dismissing a shadow refunds `floor(25 × remaining HP ratio) × summon cost multiplier` Soul (full refund at full HP; the 3-unit reticle can dismiss multiple shadows inside the circle at once).
- **Head Out / Regroup**: **Head Out** costs `50 × multiplier` Soul and requires a usable [暗影等级] weapon in hand (frozen with zero durability use); **Regroup** always recalls an existing body and refunds the Soul cost in full regardless of weapon state. **Swapping gear while Headed Out does not recall the body**: giving helmets or body armor does not unfreeze the weapon, and giving a new hand item returns the old frozen weapon and freezes the new one while the body stays on the field (only equipping `Sage's Masque` or using Regroup recalls the body).

### [#暗影负载]Shadow Overload & Damage Transfer {#shadow-pet-feedback}

- **Shadow Overload (zero drain while idle)**: **idle states (not actively fighting or working) drain zero HP** (unlike the old version, no longer draining continuously whenever summoned); only during **active combat** or **active work**, each active derivative continuously drains **`0.5 HP/s`** (pauses when leaving player loading range and entering sleep).
- **Safe low-HP work halt**: if work drain drops Mangmire to **`≤ 25%`** max HP, she **automatically stops working** and refuses new work anchors while `≤ 25%` HP; combat drain has no HP floor and can be fatal.
- **Damage transfer**: [友善的沐尹荒] (250 HP) takes damage on its own and **does not transfer damage to Mangmire** (unlike the old version, no longer transferring 100%); only [身体(友善的荒尹沐)] (1000 HP) stays immune to direct HP loss while **transferring 50% of damage taken to Mangmire** (further scaled by Mangmire's current HP ratio, minimum **25%**, capped at **250** per hit; simultaneous transfer hits in the same game tick apply only the single largest resulting transfer toward Mangmire's HP loss).

### Shadow Level Inheritance {#人偶武装·收集}

<span id="def-注能消耗" class="dst-anchor"></span>

Standard mode calculates live inheritance from total [暗影等级] across Mangmire's non-broken (usable) gear — **8%** per level, reaching **100%** at level **13**:

- **Special item Shadow Levels**: alongside innate gear Shadow Levels (including the weapon frozen by Head Out), `Halfwit's Masque` / `Toady's Masque` count **+2**, `Sage's Masque` counts **+3**, and vanilla **`King's Staff` adds +3 over its base 4 for 7 total, or +6 when fully corrupted for 10 total**.
- **Inherited stat rules** (hits on derivatives cost zero durability on Mangmire's armor and do not copy lifesteal/set bonuses):
  - **Physical Damage**: Main Weapon Phys × Inheritance (minimum **20**)
  - **Planar Damage**: Main Weapon Planar × Inheritance ([身体(友善的荒尹沐)] also gains triple-slash hits 1/2/3 escalating `+0 / +12 / +24` planar damage)
  - **Physical Mitigation**: higher of Head or Body armor × Inheritance
  - **Planar Defense**: (Head Planar Def + Body Planar Def) × Inheritance + Server Config Base Planar Def

## Labor, Combat, Care & Skills {#随从工作模式}

### Labor & King's Staff Speedup {#_7-项-14-码劳作与国王魔杖加速}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/shadowmem-pet-work.webm"
  caption="Friendly Mangmire coordinating her body and shadows on labor within the 14-unit ring"
  width="320px" :intrinsic-width="640" :intrinsic-height="360"
/>

<div class="archive-copy">

After setting a work spot, body and shadows perform the chosen job within **14 units** of Mangmire (keeping 3s work blinks; besides regular gathering, Pick also harvests finished Drying Racks and Crock Pots as well as safe Bee Box / Sea Weed harvesting while leaving player-planted flowers intact; incidental pickup within **6 units** during other jobs skips gear, table decor, live critters, and bundles, whereas the explicit Collect command picks up eligible ground gear while skipping irreplaceables, heavies, bundles, traps, backpacks, etc.), storing loot in Mangmire's **9-slot inventory** (right-clicking Mangmire retrieves collected loot first, or un-equips gear when empty; while wearing `Sage's Masque` in Soul Chessmaster form, right-clicking strips other gear first while keeping `Sage's Masque` without arming confirmation; once only `Sage's Masque` remains, the first right-click arms confirmation, and another right-click within **5 seconds** removes it). Shadows and body keep only 1 carry slot and do not pick up random ground weapons outside explicit Collect.

- **King's Staff bonuses**: holding a usable `King's Staff` gives **Mangmire, body, and shadows 1.3× move speed**; holding a **fully corrupted `King's Staff`** raises **work output per action on the 4 destructive jobs (Chop, Mine, Dig, and Hammer) to 1.5×** (action speed unchanged), while switching **Pick and Harvest to a fast short animation and speeding Pick, Harvest, and Collect / incidental pickup animations to 1.5×**.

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

- **Standby vs. Alert roles**: in Combat (Standby), Mangmire stays peaceful — she does not auto-guard, initiate, or chase attackers when hit, responding only to targets explicitly focused via the wheel; being hit by an enemy from **`> 4` units** away still fires 1 straight high-speed Ghost Fire at the attacker (independent **1.0-second** cooldown, **active even during the 4-second cease-fire**). In Combat (Alert), she acquires targets within **16 units** while following (**14 units** while stationed by dropping the token; targets leaving the 14-unit ring lose lock), defends herself, follow-guards her owner, and proactively clears hostile mobs and Lunar-aligned creatures (ignoring neutrals).
- **Melee marks & blinks**: body uses Sweep, Dash, and Triple Slash (6s combat blink); shadows periodically blink-ambush on command, each melee hit applying 1 stack of [魂魄刻印] (carries planar damage when the attack deals planar damage).
- **Head Ghost Fire**: Head Out by itself does not independently search for targets or start Ghost Fire; while Headed Out and Alert or holding a combat target, the head uses Mangmire's current combat target to fire homing Ghost Fire — about **7.0 seconds** for the first shot from zero charge (6s CD + 1s charge), then every **6.0 seconds** (5s CD + 1s charge): **5** base bounces, **10** with [灵魂实体专精] II, plus **+2 overflow bounces per 1 Shadow Level above 12**.
- **Ranged counterattack**: when Mangmire is hit by an enemy from **`> 4` units** away (independent **1.0-second** CD, active in Standby and during the 4-second cease-fire), she fires a high-speed straight Ghost Fire at the attacker (speed **24.5**, range 30 units; standard base damage follows [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印), default **10**).

</div>
</div>

### Healing, Skill Inheritance & Server Settings {#shadow-pet-care}

<span id="尸骸修复-1" class="dst-anchor"></span><span id="面具生物" class="dst-anchor"></span><span id="-3" class="dst-anchor"></span><span id="shadow-pet-upgrades" class="dst-anchor"></span><span id="同源继承-1" class="dst-anchor"></span>

- **Feeding to heal**: giving `Salt Crystals` or `Dreadstone` restores **20%** max HP normally, or **30%** after [尸体防腐核心] embalming.
- **Play-mask regen (excludes Sage's Masque)**: wearing `Halfwit's Masque` or `Toady's Masque` below full HP spends 5 mask durability every **5.0 seconds** to heal **2 HP** (**3 HP** after embalming; unlike the old version, `Sage's Masque` no longer grants this healing or disguise aggro immunity).
- **Token-holder skill inheritance**:
  - [灵魂实体专精] II: standard head Ghost Fire bounces `5 → 10`; Sage Wisp initial bounces `10 → 20` (detonating marks grants [闪萤] as a base mechanic regardless of this skill, while inherited [灵魂实体专精] III enables expiry/overflow healing, scaled down in Soul Chessmaster form as noted below).
  - [彼世的光芒]: Ghost Fire and marks emit light (protects against Charlie in Soul Chessmaster mode too).
  - [本源协调]: Ghost Fire can bounce between allies, prevents follower infighting, and shares [暗影协同] / [虚影协同].
  - [死体精通]: unlocks embalming (`20% → 30%`) and Soul Chessmaster mode via `Sage's Masque`.

<span id="shadow-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangmire: HP | `1000` | Main body and detached body max Health |
| Friendly Erimgnam: HP | `250` | Standard shadow max Health |
| Friendly Mangmire: Cost | `1×` | Soul cost & refund multiplier for summon / Head Out / Soul Chessmaster shadow summons |
| Friendly Mangmire: CD | `1×` | Scales all 7 Soul Chessmaster board commands and the 40s shadow re-summon cooldown (does not scale per-wisp prep time or Long Think's 29s duration) |
| Friendly Mangmire: Planar | No Bonus | Optional +10 Planar Def, Planar Entity (planar entity resistance), or Both Bonuses (applies to both main body and derivatives) |
| Tactics: Growth Rate | `1×` | Scales base unique species slain in the Revenant Compendium (multiplied first, before adding +3 from a fully corrupted King's Staff) |

### Death & Drops {#死亡-1}

Drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Horror ×1`, and `Morsel ×1` along with recoverable ordinary equipment/inventory (and releases her frozen Head Out weapon, if any), destroys [先驱意志], and **does not refund [无主的先驱]**.

## Derivative Unit Dossiers: Shadows & Body {#shadow-pet-units}

### [#友善的沐尹荒]<DSTIcon icon="shadowmem_minion_pet" />Friendly Erimgnam {#友善的沐尹荒}

<span id="shadow-pet-minion-behavior" class="dst-anchor"></span>

<CreatureDossier 
  title="Friendly Erimgnam (Standard Shadow)"
  image="/shadowmem_minion_pet.webp"
  :stats="[
    { label: 'Health', value: '250 (tanks own HP, no transfer to main)', icon: '/icons/icon_health.webp' },
    { label: 'Physical / Planar Dmg', value: 'Weapon Phys × Inheritance (min 20) / Weapon Planar × Inheritance' },
    { label: 'Physical / Planar Def', value: 'Highest Armor × Inheritance / Sum Planar × Inheritance + Config' },
    { label: 'Move Speed', value: '3.0 / 4.0 (1.3× if main holds King\'s Staff)' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owners (exempts true player owner; same for body)', icon: '/icons/icon_sanity.webp' },
  ]"
  :details="[
    { label: 'Combat Cadence', value: 'Skirts at range and blink-ambushes on interval (faster with more shadows or lower main HP); applies 1 Soul Mark' },
    { label: 'Labor & Carry', value: '1 carry slot only; incidental pickup skips gear (explicit Collect grabs eligible gear); passes loot to main or drops on dismiss/death' },
  ]"
/>

### [#身体(友善的荒尹沐)]<DSTIcon icon="shadowmem_pet_body" />Friendly Mangmire's Body {#身体-友善的荒尹沐}

<span id="shadow-pet-body-behavior" class="dst-anchor"></span>

(In-game name: `Friendly Mangmire's Body`; detached into battle by [友善的荒尹沐] during Head Out, immune to direct HP loss itself while transferring damage to Mangmire by formula, and its sanity drain aura also exempts the true player owner.)

<CreatureDossier 
  title="Friendly Mangmire's Body"
  image="/shadowmem_pet_body.webp"
  :stats="[
    { label: 'Health', value: '1000 (immune itself, transfers 50% dmg to main)', icon: '/icons/icon_health.webp' },
    { label: 'Melee Moveset', value: 'Sweep / Dash / Triple Slash (+0/+12/+24 planar bonus)' },
    { label: 'Move Speed', value: '3.0 / 4.0 (1.3× if main holds King\'s Staff)' },
    { label: 'Sanity Aura', value: '-6.25/min to non-owners (exempts true player owner)', icon: '/icons/icon_sanity.webp' },
    { label: 'Combat / Work Blink', value: 'Work blink 3s CD · Combat blink 6s CD' },
  ]"
  :details="[
    { label: 'Transfer Formula', value: 'Transfers 50% of damage to main, scaled by main HP ratio (min 25%), capped at 250 per hit (simultaneous hits in the same tick apply only the single largest resulting transfer)' },
  ]"
/>

---

## [#魂魄棋手]Soul Chessmaster Form (Wearing Sage's Masque) {#sage-tactics}

<span id="sage-mode" class="dst-anchor"></span>

<div class="section-lead">

When the owner has [死体精通], equipping vanilla `Sage's Masque` on [友善的荒尹沐] switches her to **Soul Chessmaster** form: Mangmire stays on the field and spends her own Health to create patrolling wisps, using 10 wheel commands around 4 permanently invincible shadows to accumulate and settle burst damage during delayed mark detonation. On first equipping (or re-equipping after removal), all 7 board commands and the 40-second shadow re-summon cooldown cold-start from full cooldown.

</div>

### Revenant Compendium Count & Wisp Creation (Calculator) {#复生生物图鉴有效计数与生命整备试算}

Tracks unique **lunar-mutated creatures**, **shadow-parasite / masked creatures**, and eligible **mod followers** (base species) slain by the player and eligible owned followers (a creature's lunar-mutated and parasitized forms are recorded separately, though a single death satisfying both counts at most **+1**; persists permanently across hibernation and skill resets):

- **Effective count**: `base species count × Tactics: Growth Rate` + **+3** while holding a **fully corrupted** `King's Staff` (multiplied by Growth Rate first, then +3 from the fully corrupted staff).
- **Wisp reserve cap**: **1** base wisp, plus 1 for every **4** effective count (**9** visual slots max).
- **Chessboard cooldown reduction & CD scale**: **−2%** cooldown per effective count, capping at **−40%** at **20** (applies to Initiative, Fall Back, and Transpose); Server Settings: "Friendly Mangmire: CD" scales all **7** board commands and the **40-second** shadow re-summon cooldown (does not scale per-wisp prep time or Long Think's 29-second duration).
- **Planar damage at 20 effective count**: Promote: Mark applies planar Soul Marks, and both the per-wisp damage bonus and Long Think finisher bonus become planar damage.
- **Bonus damage past 20 count**: for every **1** point past **20** effective count, Sage Wisps and ranged counterattacks gain **+16%** direct-hit damage (holding a fully corrupted King's Staff at **20**+ immediately yields **+48%** direct damage).
- **King's Staff bonus**: holding **any usable `King's Staff`** (including ordinary) gives Mangmire and all **4** shadows **1.3×** move speed and adds **+5** initial bounces to newly fired Sage Wisps (`10 → 15`, Mastery II `20 → 25`); only the **fully corrupted** state additionally grants **+3** Revenant Compendium effective count.
- **Faster wisp creation at low HP**: creating one wisp takes **3.0 s × current HP ratio** (fastest **0.75 s** at `≤ 25%` HP; ignores the skill CD multiplier) and costs **10.0 HP × current HP ratio** (lowest **2.5 HP** at `≤ 25%` HP; waits if HP is insufficient and never suicides). Out-of-combat recall settles along two paths and always refunds Health to Mangmire: normal / Mark patrolling wisps keep flying to their current valid node and settle on arrival (rerouting to the nearest main body or shadow only if the original node becomes invalid), while Check wisps reach their charge spot first and then fly to the nearest main body or shadow to settle — wisps that never **successfully applied a mark** refund **100%** HP, whereas wisps that successfully applied a mark refund proportionally by remaining bounces (merely toggling Mark mode without applying a mark incurs no discount).

<SageGrowthCalc />

### Soul Chessmaster Wheel {#sage-wheel}

4 permanently invincible, untargetable shadows form a **14-unit** diamond around the target; on first equipping `Sage's Masque` (or re-equipping after removal), all 7 board commands and the 40-second shadow re-summon cooldown cold-start from full cooldown (except when restoring existing state on load). After a **1-second** charge, Sage Wisps fire into the formation in turn and patrol around the four shadows at speed **7.0** (hit radius `target radius + 1.5`). When hit by an attacker from `> 4` units away (1.0s CD), Mangmire also fires a speed-**24.5** straight counterattack (outside Mark mode, it deals `base damage × growth multiplier` and hits trigger and register into chain detonation; in Mark mode, it deals `base damage × growth multiplier × 0.5` + 1 Soul Mark stack).

<MediaCard position="center"
  src="/mechanics/sage-wheel-10.webp"
  caption="Friendly Mangmire wearing Sage's Masque in Soul Chessmaster form, summoning 4 shadows and opening the Soul Chessmaster wheel"
  width="680px" :intrinsic-width="960" :intrinsic-height="480" loading="lazy" />

<CommandWheel
  v-model="selectedSageCmd"
  :slots="sageWheelSlots"
  icon-set="shadow-sage"
  title="Soul Chessmaster Wheel · 10 Commands"
  subtitle="Select a slot to view cooldowns, conditions, and chain rules"
/>

### Delayed Mark Detonation & Damage Settlement {#sage-detonation}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/sage-chessboard.webm"
  caption="Soul Chessmaster combat: Initiative wisp refill, Promote: Mark, Long Think extended detonation delay, and concentrated settlement"
  width="420px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

When a clean-mode Sage Wisp hits a non-immune target carrying [魂魄刻印], the marks do not detonate immediately; instead they enter **delayed detonation** (Sage chain detonation) — settling after **3.0 seconds** by default, or **6.0 seconds** if Long Think is active on that target when triggered. Subsequent qualifying wisp hits while marks remain keep accumulating half mark damage into the same settlement (each distinct wisp registers once for participation bonuses):

1. **Early detonation does not interrupt settlement**: once triggered, even if Dreadsaw or player Ghost Fires detonate and clear the target's marks early, the recorded chain settlement stays intact and triggers in full when the countdown ends.
2. **Three-part burst formula (separate Physical / Planar pools)**:
   - **Mark damage (half value)**: each wisp hit adds `0.5 × [tier flat bonus (10 stacks: 15 / 5–9 stacks: 5 / 1–4 stacks: 0) + scaled missing HP × 0.02 (default, adjustable in Server Settings: "Soul Mark: HP Factor") × current stacks]`, routed by whether that mark carried a planar tag; when Mangmire's effective max HP (after penalties) **`> 1000`**, missing HP scales by the hyperbolic soft cap **`missing HP × 2000 ÷ (effective max HP + 1000)`** (unchanged when effective max HP ≤ 1000);
   - **Bonus damage by wisp count** (locked into physical or planar damage based on whether the effective count had reached 20 when each wisp first registered): wisps **1–5 add `+5`/each**, **6–10 add `+10`/each**, and **11+ add `+15`/each**;
   - **Long Think finisher bonus**: if still in Long Think on that target when the countdown ends, adds **`+10`/wisp** into each wisp's locked pool.
3. **Settlement healing & Glimmerflies**:
   - On any qualifying settlement while Mangmire survives, each distinct registered wisp grants [闪萤] equal to the mark stacks recorded on its first qualifying hit (even if the target survives; with inherited Mastery III, [闪萤] expiry/overflow healing scales by **0.25×** in Soul Chessmaster form); if settlement kills the target directly, Mangmire also heals `max recorded stacks × base max HP × 2%` Health (**always ×1, not scaled by "Mangmire: Healing"**).

</div>
</div>
