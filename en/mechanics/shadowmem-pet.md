---
pageClass: ink-archive archive-enemies
title: Friendly Mangmire & Soul Chessmaster
description: "Friendly Mangmire's standard form, Shadow Level inheritance (8% per level), Pioneer Will wheel and shadow/body dossiers, plus the Soul Chessmaster form."
outline: [2, 3]
prev:
  text: Friendly Mangelune & Beacon
  link: /en/mechanics/yue-pet
next:
  text: Symbiotic Brightshade & Understudy Mask
  link: /en/mechanics/symbionts
---

<script setup>
import { ref } from 'vue'

const selectedNormalCmd = ref('summon')
const selectedSageCmd = ref('gamma')

const pioneerWheelSlots = [
  {
    id: 'summon',
    slotType: 'center',
    name: 'Summon / Dismiss All',
    meta: '25 × mult Soul each',
    tag: 'Center Slot',
    summary: 'Summons 1 Friendly Erimgnam beside Mangmire (cap 2 normally, 4 while Headed Out); at cap, switches to Dismiss All and refunds Soul by remaining HP.',
    metrics: [
      { label: 'Unit Cost', value: '25 × mult Soul' },
      { label: 'Shadow Cap', value: '2 (4 while Headed Out)' },
      { label: 'Damage Transfer', value: 'Shadow damage does not affect Mangmire' },
    ],
    details: [
      'Dismissing a shadow refunds Soul proportional to remaining HP (full HP refunds 25 × mult).',
    ],
  },
  {
    id: 'split',
    angle: -30,
    name: 'Head Out / Regroup',
    meta: '50 × mult Soul',
    highlight: 'brass',
    tag: 'Inner Ring',
    summary: 'Detaches or recalls Friendly Mangmire\'s Body (requires a usable Shadow-Level weapon, frozen with no durability cost); raises shadow cap to 4 and lets the head fire Ghost Fire automatically.',
    metrics: [
      { label: 'Cost / Refund', value: '50 × mult Soul (refunded on Regroup)' },
      { label: 'Head Ghost Fire', value: '6.0s cycle · 16-unit search' },
    ],
    details: [
      'Giving helmets or body armor while Headed Out does not unfreeze the weapon or recall the body; only giving a hand item returns the frozen weapon and recalls the body.',
    ],
  },
  {
    id: 'dismiss',
    angle: 90,
    name: 'Dismiss',
    meta: '3-unit circle · 14 units',
    tag: 'Inner Ring',
    summary: 'Click continuously within 14 units to dismiss living shadows inside a 3-unit reticle, refunding Soul by remaining HP.',
    metrics: [
      { label: 'Order Radius', value: '14 units / 3-unit reticle' },
    ],
  },
  {
    id: 'fight',
    angle: 150,
    name: 'Fight',
    meta: 'Standby / Alert / Focus',
    tag: 'Outer Combat',
    summary: 'Click an enemy within 3 units to focus fire (5s disengagement buffer), aim ≤2 units at owner/follower to stop for 4s, or click empty ground to toggle Standby/Alert (drop token for 14-unit guard ring).',
    metrics: [
      { label: 'Alert Aggro', value: 'Hostile & lunar mobs (ignores neutrals)' },
      { label: 'Standby', value: 'Peaceful, guards owner only' },
    ],
  },
  {
    id: 'work_gather',
    angle: 30,
    name: '7 Work Commands',
    meta: '14-unit station',
    tag: 'Outer Labor (7 Slots)',
    summary: 'Seven separate slots — Chop, Mine, Dig, Hammer, Collect, Pick, Till — executed by body and shadows within 14 units.',
    metrics: [
      { label: 'Work Scope', value: '14-unit radius · 9-slot inventory' },
      { label: 'Low-HP Halt', value: 'Auto-stops at ≤25% main HP' },
      { label: 'Fully Corrupted King\'s Staff', value: '1.5× speed & output on 4 jobs' },
    ],
    details: [
      'Pick safely harvests Bee Boxes and Sea Weed without pulling planted flowers; Collect skips gear, table decor, live critters, and bundles.',
      'Idle shadows cause zero Shadow Overload; active work drains 0.5 HP/s per unit and stops safely at ≤25% HP.',
    ],
  },
  {
    id: 'hibernate',
    angle: 210,
    name: 'Hibernate',
    meta: 'Refunds Herald',
    tag: 'Inner Ring',
    summary: 'Reverts into a matching-freshness Mangem\'s Corpse and refunds Hostless Herald ×1 plus all equipped gear; haunting as a ghost also forces Hibernate.',
    metrics: [
      { label: 'Refunded', value: 'Hostless Herald ×1' },
    ],
  },
]

const sageWheelSlots = [
  {
    id: 'summon',
    slotType: 'center',
    wheelLabel: 'Summon / Dismiss',
    name: 'Summon / Dismiss',
    meta: '40s CD',
    tag: 'Center Slot',
    summary: 'Summons 4 permanently invincible, untargetable shadows in a 14-unit diamond around the target; dismissing refunds 25 × mult Soul per shadow and starts a 40s cooldown.',
    metrics: [
      { label: 'Summon Cost', value: '100 × mult Soul' },
      { label: 'Resummon CD', value: '40s after all leave' },
      { label: 'Formation', value: '14-unit diamond (45°/135°/225°/315°)' },
    ],
    details: [
      'Clicking Dismiss All ends Long Think immediately, clears deployed wisps (no HP refund), and starts the 40-second cooldown.',
    ],
  },
  {
    id: 'fight',
    angle: -90,
    wheelLabel: 'Target',
    name: 'Target',
    meta: '35 units',
    tag: 'Slot 1',
    summary: 'Select a combat target within 35 units to deploy the chessboard with a 5s disengagement buffer, or click empty ground to clear the target and recall wisps for an HP refund.',
    metrics: [
      { label: 'Order Radius', value: '35 units' },
      { label: 'Recall Refund', value: '100% clean / remaining ratio if marked' },
    ],
  },
  {
    id: 'gamma',
    angle: -50,
    wheelLabel: 'Initiative γ',
    name: 'Initiative (γ)',
    meta: '15s base',
    highlight: 'brass',
    tag: 'Slot 2 · Burst Refill',
    summary: 'Spends HP based on current Health to immediately refill wisps up to normal reserve cap + 1 and fire a salvo (never lethal).',
    metrics: [
      { label: 'Base Cooldown', value: '15s (min 9.0s at max growth)' },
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
    meta: '10s · 35u',
    tag: 'Slot 3 · Focused Surge',
    summary: 'Locks current clean/mark mode on all deployed and queued wisps and charges a spot within 35 units at 1.5× speed (10.5).',
    metrics: [
      { label: 'Cooldown', value: 'Fixed 10.0s' },
      { label: 'Surge Speed', value: 'Airborne 10.5 / Charging 7.0' },
    ],
    details: [
      'Upon reaching the target spot, wisps fan back to the nearest shadow at normal patrol speed; keeps target and excludes stored or new wisps.',
    ],
  },
  {
    id: 'mark',
    angle: 30,
    wheelLabel: 'Promote: Mark',
    name: 'Promote: Mark / Takeback',
    meta: '3s toggle',
    tag: 'Slot 4 · Piercing Marks',
    summary: 'Turns wisps rose-red and piercing: passing through enemies spends 5 bounces to apply 1 Soul Mark and deal 0.5× damage without detonating.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s' },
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
    meta: '30s · 29s',
    highlight: 'brass',
    tag: 'Slot 5 · Extend Detonation Delay',
    summary: 'Activates with any living combat target (no pre-existing marks needed): freezes mark decay, extends mark detonation delay from 3.0s to 6.0s, and adds +10 dmg per participating wisp.',
    metrics: [
      { label: 'CD / Root', value: '30s (starts on cast, up to 29s root)' },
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
    wheelLabel: 'Sacrifice β',
    name: 'Sacrifice (β)',
    meta: '3s toggle',
    tag: 'Slot 7 · Wisp Guard',
    summary: 'Consumes deployed airborne wisps before armor to block physical + planar damage: 20 per wisp normally, doubled to 40 at ≤25% HP.',
    metrics: [
      { label: 'Toggle CD', value: '3.0s' },
      { label: 'Block / Wisp', value: '20 (40 at ≤25% HP)' },
    ],
    details: [
      'Spends wisps with the fewest remaining bounces first (rounded up); full blocks cost zero mask or armor durability; stored wisps cannot block.',
    ],
  },
  {
    id: 'alpha',
    angle: 190,
    wheelLabel: 'Fall Back α',
    name: 'Fall Back (α)',
    meta: '10s base',
    tag: 'Slot 8 · Recall Sweep',
    summary: 'Redirects all patrolling wisps (excluding Check and returning wisps) back toward Mangmire to sweep enemies on the way before returning to formation.',
    metrics: [
      { label: 'Base Cooldown', value: '10s (min 6.0s at max growth)' },
      { label: 'Bounce Cost', value: '−1 bounce per redirected wisp' },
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
    summary: 'Teleport to ground within 14 units of Mangmire, or swap places with a friendly shadow within 35 units of the owner — usable mid hit-stun.',
    metrics: [
      { label: 'Base Cooldown', value: '10s (min 6.0s at max growth)' },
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
    { label: 'Head Ghost Fire', value: 'Active when Headed Out + Alert: 6.0s cycle, 16-unit search, 5 bounces (10 with Mastery II), plus extra above Shadow Level 12' },
    { label: 'Ranged Counterattack', value: 'Hit from >4 units (1.0s CD): fires speed-24.5 high-speed Ghost Fire (30-unit range)' },
    { label: 'Shadow Overload', value: 'Idle/out of combat 0 drain; active combat/work 0.5 HP/s per unit' },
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
| **Masks & Aggro** | Only `Halfwit's Masque` / `Toady's Masque` heal every 5s; no longer grants the old Sage's Masque disguise aggro immunity or play-mask healing | **No play-mask healing**; once the Revenant Compendium effective count reaches **20**, Soul Marks and bonus damage become planar damage |

</ComparisonTable>

## [#先驱意志]Pioneer Will Wheel {#先驱意志}

<!-- TODO: 先驱/光辉意志动画待补 -->

[先驱意志] binds [友善的荒尹沐] — **right-click to open the Pioneer Will wheel (12 commands)** (left-click inspect the follower or token directly for live Health, Shadow Level, inheritance rate, and stance; the old separate Status Info slot has been removed). Give gear with [暗影等级] (including play/Sage masks) or `Dreadstone` directly to the token to "Warp" them to the follower (replaced gear returns to your inventory; the token does not accept `Salt Crystals` or `Queen's Torch`).

<span id="轮盘菜单-1" class="dst-anchor"></span><span id="def-解散" class="dst-anchor"></span><span id="def-工作命令" class="dst-anchor"></span><span id="def-战斗(友善的荒尹沐)" class="dst-anchor"></span>

<CommandWheel
  v-model="selectedNormalCmd"
  :slots="pioneerWheelSlots"
  icon-set="shadow-pioneer"
  title="Pioneer Will Wheel · 12 Commands"
  subtitle="Center summon/dismiss, 3 inner management slots, Fight, and 7 outer labor commands"
/>

## Shadow Overload, Summoning & Gear Inheritance {#shadow-pet-costs}

### Summoning, Head Out & Safe Gear Swaps {#shadow-pet-summon}

- **Summon Shadow**: costs `25 × summon cost multiplier` Soul per shadow (default 25); cap **2** normally, **4** while Headed Out; dismissing a shadow refunds Soul proportional to remaining HP (full refund at full HP).
- **Head Out / Regroup**: costs `50 × multiplier` Soul (fully refunded on Regroup), requiring a usable [暗影等级] weapon in hand (frozen with zero durability use). **Giving helmets or body armor while Headed Out does not recall the body**; only giving a hand item returns the frozen weapon and recalls the body.

### [#暗影负载]Shadow Overload & Damage Transfer {#shadow-pet-feedback}

- **Shadow Overload (zero drain while idle)**: unlike the old version that drained continuously whenever summoned, **idle and out-of-combat states now drain zero HP**; only during **active combat** or **active work**, each active derivative continuously drains **`0.5 HP/s`** (pauses when leaving player loading range and entering sleep).
- **Safe low-HP work halt**: if work drain drops Mangmire to **`≤ 25%`** max HP, she **automatically stops working** and refuses new work anchors while `≤ 25%` HP; combat drain has no HP floor and can be fatal.
- **Damage transfer**: [友善的沐尹荒] (250 HP) takes damage on its own and **no longer transfers damage to Mangmire** (previously transferred 100%); only [身体(友善的荒尹沐)] (1000 HP) stays immune to direct HP loss while **transferring 50% of damage taken to Mangmire** (further scaled by Mangmire's current HP ratio, minimum **25%**, capped at **250** per hit).

### Shadow Level Inheritance {#人偶武装·收集}

<span id="def-注能消耗" class="dst-anchor"></span>

Standard mode calculates live inheritance from total [暗影等级] across Mangmire's undamaged gear — **8%** per level, reaching **100%** at level **13**:

- **Special item Shadow Levels**: alongside innate gear Shadow Levels (including the weapon frozen by Head Out), `Halfwit's Masque` / `Toady's Masque` count **+2**, `Sage's Masque` counts **+3**, and vanilla **`King's Staff` adds +3 over its base 4 for 7 total, or +6 when fully corrupted for 10 total**.
- **Inherited stat rules** (hits on derivatives cost zero durability on Mangmire's armor and do not copy lifesteal/set bonuses):
  - **Physical Damage**: Main Weapon Phys × Inheritance (minimum **20**)
  - **Planar Damage**: Main Weapon Planar × Inheritance ([身体(友善的荒尹沐)] also gains triple-slash hits 1/2/3 escalating `+0 / +12 / +24` planar damage)
  - **Physical Mitigation**: higher of Head or Body armor × Inheritance
  - **Planar Defense**: (Head Planar Def + Body Planar Def) × Inheritance + Server Config Base Planar Def

## Labor, Combat, Care & Skills {#随从工作模式}

### Labor & King's Staff Speedup {#_7-项-14-码劳作与国王魔杖加速}

After setting a work spot, body and shadows perform the chosen job within **14 units** of Mangmire (keeping 3s work blinks, safe Bee Box / Sea Weed harvesting, leaving planted flowers intact, and skipping gear/table decor/live critters/bundles when collecting), storing loot in Mangmire's **9-slot inventory** (right-clicking Mangmire retrieves collected loot first, or un-equips gear when empty). Shadows and body do not pick up random ground weapons and keep only 1 carry slot.

- **King's Staff bonuses**: holding a usable `King's Staff` gives **Mangmire, body, and shadows 1.3× move speed**; holding a **fully corrupted `King's Staff`** boosts **4 labor jobs (Chop, Mine, Dig, and Hammer) to 1.5× efficiency and action speed**.

### Combat, Head Ghost Fire & Ranged Counterattack {#shadow-pet-combat}

<span id="灵魂掌握" class="dst-anchor"></span><span id="shadow-pet-empower" class="dst-anchor"></span>

- **Melee marks & blinks**: body uses Sweep, Dash, and Triple Slash (6s combat blink); shadows periodically blink-ambush on command, each melee hit applying 1 stack of [魂魄刻印] (carries planar damage when the attack deals planar damage).
- **Head Ghost Fire**: while Headed Out and Alert/fighting, the head fires a homing Ghost Fire every **6.0 seconds** (5s CD + 1s charge) within **16 units**: **5** base bounces, **10** with [灵魂实体专精] II, plus **+2 overflow bounces per 1 Shadow Level above 12**.
- **Ranged counterattack**: when Mangmire is hit by an enemy from **> 4 units** away (independent **1.0-second** CD), she fires a high-speed straight Ghost Fire at the attacker (speed **24.5**, range 30 units, standard base damage follows [Server Settings: Ghost Fire Damage](/en/mechanics/settings#灵魂与刻印), default **10**).

### Healing, Skill Inheritance & Server Settings {#shadow-pet-care}

<span id="尸骸修复-1" class="dst-anchor"></span><span id="面具生物" class="dst-anchor"></span><span id="-3" class="dst-anchor"></span><span id="shadow-pet-upgrades" class="dst-anchor"></span><span id="同源继承-1" class="dst-anchor"></span>

- **Feeding to heal**: giving `Salt Crystals` or `Dreadstone` restores **20%** max HP normally, or **30%** after [尸体防腐核心] embalming.
- **Play-mask regen (excludes Sage's Masque)**: wearing `Halfwit's Masque` or `Toady's Masque` below full HP spends 5 mask durability every **5.0 seconds** to heal **2 HP** (**3 HP** after embalming; unlike the old version, `Sage's Masque` no longer grants this healing or disguise aggro immunity).
- **Token-holder skill inheritance**:
  - [灵魂实体专精] II: standard head Ghost Fire bounces `5 → 10`; Sage Wisp initial bounces `10 → 20`; detonating marks grants [闪萤].
  - [彼世的光芒]: Ghost Fire and marks emit light (protects against Charlie in Soul Chessmaster mode too).
  - [本源协调]: Ghost Fire can bounce between allies, prevents follower infighting, and shares [暗影协同] / [虚影协同].
  - [死体精通]: unlocks embalming (`20% → 30%`) and Soul Chessmaster mode via `Sage's Masque`.

<span id="shadow-pet-settings" class="dst-anchor"></span>

| Server Setting | Default | Scope |
| :--- | :--- | :--- |
| Friendly Mangmire: Max Health | `1000` | Main body and detached body max Health |
| Friendly Erimgnam: Max Health | `250` | Standard shadow max Health |
| Friendly Mangmire: Summon Cost | `1×` | Soul cost & refund multiplier for summon / Head Out / Soul Chessmaster shadow summons |
| Friendly Mangmire: Planar Defense | None | Optional +10 planar def, Planar Entity Resistance, or both (applies to both main body and derivatives) |

### Death & Drops {#死亡-1}

Drops `Nightmare Fuel ×1`, `Bone Shards ×1`, `Pure Horror ×1`, and `Morsel ×1`, destroys [先驱意志], and **does not refund [无主的先驱]**.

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
    { label: 'Sanity Aura', value: '-6.25/min to non-token-holders (same for body)', icon: '/icons/icon_sanity.webp' },
  ]"
  :details="[
    { label: 'Combat Cadence', value: 'Skirts at range and blink-ambushes on interval (faster with more shadows or lower main HP); applies 1 Soul Mark' },
    { label: 'Labor & Carry', value: '1 carry slot only, never grabs ground weapons; passes loot to main or drops on dismiss/death' },
  ]"
/>

### [#身体(友善的荒尹沐)]<DSTIcon icon="shadowmem_pet_body" />Friendly Mangmire's Body {#身体-友善的荒尹沐}

<span id="shadow-pet-body-behavior" class="dst-anchor"></span>

<CreatureDossier 
  title="Friendly Mangmire's Body"
  image="/shadowmem_pet_body.webp"
  :stats="[
    { label: 'Health', value: '1000 (immune itself, transfers 50% dmg to main)', icon: '/icons/icon_health.webp' },
    { label: 'Melee Moveset', value: 'Sweep / Dash / Triple Slash (+0/+12/+24 planar bonus)' },
    { label: 'Move Speed', value: '3.0 / 4.0 (1.3× if main holds King\'s Staff)' },
    { label: 'Combat / Work Blink', value: 'Work blink 3s CD · Combat blink 6s CD' },
  ]"
  :details="[
    { label: 'Transfer Formula', value: 'Transfers 50% of damage to main, scaled by main HP ratio (min 25%), capped at 250 per hit' },
  ]"
/>

---

## Soul Chessmaster Form (Wearing Sage's Masque) {#sage-tactics}

<span id="sage-mode" class="dst-anchor"></span>

<div class="section-lead">

When the owner has [死体精通], equipping vanilla `Sage's Masque` on [友善的荒尹沐] switches her to **Soul Chessmaster** form: Mangmire stays on the field and spends her own Health to create patrolling wisps, using 10 wheel commands around 4 permanently invincible shadows to accumulate and settle burst damage during delayed mark detonation.

</div>

### Revenant Compendium Count & Wisp Creation (Calculator) {#复生生物图鉴有效计数与生命整备试算}

Tracks unique **lunar-mutated creatures** and **masked / Understudy creatures** (base species) slain by the player and owned units (persists permanently across hibernation and skill resets):

- **Effective count**: base species count + **+3** while holding a fully corrupted King's Staff.
- **Wisp reserve cap**: **1** base wisp, plus 1 for every **4** effective count (**9** visual slots max).
- **Chessboard cooldown reduction**: **−2%** per effective count, capping at **−40%** at **20** (applies to Initiative, Fall Back, Transpose).
- **Planar damage at 20 effective count**: Promote: Mark applies planar Soul Marks, and both the per-wisp damage bonus and Long Think finisher bonus become planar damage.
- **Bonus damage past 20 count**: for every **1** point past **20** effective count, Sage Wisps and ranged counterattacks gain **+16%** direct-hit damage (holding a fully corrupted King's Staff at **20**+ immediately yields **+48%** direct damage).
- **King's Staff bonus**: holding a usable `King's Staff` gives Mangmire and all **4** shadows **1.3×** move speed and adds **+5** initial bounces to newly fired Sage Wisps (`10 → 15`, Mastery II `20 → 25`).
- **Faster wisp creation at low HP**: creating one wisp takes **3.0 s × current HP ratio** (fastest **0.75 s** at `≤ 25%` HP) and costs **10.0 HP × current HP ratio** (lowest **2.5 HP** at `≤ 25%` HP; waits if HP is insufficient and never suicides). On out-of-combat recall, wisps that never entered Mark mode refund **100%** HP, while wisps that entered Mark mode refund proportionally by remaining bounces.

<SageGrowthCalc />

### Soul Chessmaster Wheel {#sage-wheel}

4 permanently invincible, untargetable shadows form a **14-unit** diamond around the target; after a **1s** charge, Sage Wisps fire into the formation in turn and patrol around the four shadows at speed **7.0** (hit radius `target radius + 1.5`). When hit by a ranged attack from `> 4` units (1.0s CD), Mangmire also fires a speed-**24.5** straight counterattack (outside Mark mode, it benefits from the Revenant Compendium direct-hit damage multiplier, and hits can trigger and register into chain detonation; in Mark mode, it deals 0.5× damage + 1 Soul Mark).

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

When a clean-mode Sage Wisp hits a non-immune target carrying [魂魄刻印], the marks do not detonate immediately; instead they enter **delayed detonation** (Sage chain detonation)—settling after **3.0 seconds** by default, or **6.0 seconds** if Long Think is active when triggered. Subsequent wisp hits during the delay keep accumulating damage and participating wisps into the same settlement:

1. **Early detonation does not interrupt settlement**: once triggered, even if Dreadsaw or player Ghost Fires detonate and clear the target's marks early, the recorded chain settlement stays intact and triggers in full when the countdown ends.
2. **Three-part burst formula (separate Physical / Planar pools)**:
   - **Mark damage (half value)**: each wisp hit adds `0.5 × [tier flat bonus (10 stacks: 15 / 5–9 stacks: 5 / 1–4 stacks: 0) + main missing HP × 0.02 × current stacks]`, routed by whether that mark carried a planar tag;
   - **Bonus damage by wisp count** (locked into physical or planar damage based on whether the effective count had reached 20 when each wisp first registered): wisps **1–5 add `+5`/each**, **6–10 add `+10`/each**, and **11+ add `+15`/each**;
   - **Long Think finisher bonus**: if still in Long Think when the countdown ends, adds **`+10`/wisp** into each wisp's locked pool.
3. **Settlement healing & Glimmerflies**:
   - If settlement kills the target directly, Mangmire heals `max recorded stacks × max HP × 2% × recovery multiplier`; simultaneously grants [闪萤] per hit (in Soul Chessmaster form, [闪萤] expiry/overflow healing scales by **0.25×**).

</div>
</div>
