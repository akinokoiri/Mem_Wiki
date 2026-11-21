---
pageClass: ink-archive archive-enemies
title: Friendly Followers
description: "Reviving Mangelune and Mangmire as followers: slots and hibernation, token commands, combat and work modes, equipment care, and inherited skills."
outline: [2, 3]
prev:
  text: Mangmire
  link: /en/mechanics/shadowmem
next:
  text: Status Effects
  link: /en/mechanics/statuses
---

<div class="archive-eyebrow">Creature Archive <span>Followers</span></div>

# [#友善随从]Friendly Followers {#随从-友善随从}


Both followers are revived from [芒芒的尸体] and controlled through their respective tokens. **Friendly Mangelune focuses on direct combat, switching from ranged attacks to timed melee. Friendly Mangmire organizes shadows and a body for work and combat, and only follows by default.**

## Obtaining Followers, Slots, and Hibernation {#follower-lifecycle}

<div class="section-lead">

Each follower occupies one [芒芒的坟墓] and is resurrected by giving the matching Gestalt to [芒芒的尸体]; to put a follower away, use hibernation, which returns the Gestalt, while death does not.

</div>

<ComparisonTable label-id="follower-lifecycle" class="follower-choice-table">

| Follower | Item Given to Corpse | Command Token | Main Role |
| :--- | :--- | :--- | :--- |
| [友善的芒伊月] | [被囚禁的虚影] | [光辉意志] | Ranged support, timed melee, orbital support |
| [友善的荒尹沐] | [被侵蚀的虚影] | [先驱意志] | Directing shadows and body to work and fight together |

</ComparisonTable>

Revival health depends on the **corpse's current freshness**. Each [芒芒的坟墓] supports one follower. If there are too few graves, a newly revived follower immediately begins hibernating and returns the revival item.

**Hibernation returns the key summoning material; death does not**: Selecting hibernation through the token turns the follower back into [芒芒的尸体], returns the appropriate [被囚禁的虚影] or [被侵蚀的虚影], and preserves [尸体防腐核心] and [易燃易爆] upgrades. A ghost haunting the token can also induce hibernation. Death only produces the drops listed in each entry, returns neither Gestalt, and destroys the bound token. [友善的芒伊月] also has a temporary [收回] command, which is different from hibernation.

<section class="pet-guide">

## [#友善的芒伊月]<DSTIcon icon="mem_yue_pet" />Friendly Mangelune {#友善的芒伊月}

<div class="section-lead">

Uses ranged Ghost Fire attacks by default. Given a suitable weapon, it can enter timed melee; **the weapon is destroyed when melee time expires**. Healing, armor repairs, and recharging are the main ways to keep it fighting.

</div>

<nav class="phase-links" aria-label="Friendly Mangelune quick reference">

[Stats](#yue-pet-attributes) · [Commands and Token](#def-光辉意志) · [Attack Modes](#yue-pet-combat) · [Equipment and Care](#yue-pet-care) · [Skills and Settings](#yue-pet-upgrades)

</nav>

### Base Stats and Traits {#yue-pet-attributes}

In the stats, **A → B** means **ranged → melee**.

<CreatureDossier
  title="Friendly Mangelune"
  image="/mem_yue_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: 'Depends on weapon'},
    { label: 'Physical Defense', value: 'Depends on armor' },
    { label: 'Planar Damage', value: 'Depends on weapon' },
    { label: 'Planar Defense', value: 'Depends on armor' },
    { label: 'Movement Speed', value: '6 → 11' },
    { label: 'Attack Range', value: '12 → 3 (Triple Strike) / 12 (Leaping Cleave)' },
    { label: 'Attack Interval', value: '6 → 8 (Triple Strike) / 0 (Leaping Cleave)' },
    { label: 'Sanity Aura', value: '+25/60 to owner\n+12.5/60 to others', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Lunar', icon: '/icons/icon_moonaligned.webp' },
  ]"
  :details="[
    { label: 'Active Targets', value: 'Shadow faction' },
    { label: 'Traits', value: 'Immune to freezing/sleep/burning/electric stun\nGroup aggro when players or other friendly followers are attacked' },
  ]"
/>

### [#光辉意志]Radiant Will: Commands and Support {#光辉意志}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy"
  src="/box_7.webp"
  caption="Radiant Will's radial command menu"
  width="320px"
/>

<div class="archive-copy">

[光辉意志] is a token bound to the follower, similar to the Eye Bone. **Right-click to open the radial menu** and issue commands. Inspecting the token gives a brief summary; the "Status Info" command provides detailed reports of its target, health, and other status information.

Give [月亮装备], `Brightshade Repair Kits`, or `Brightshade Husks` to the token as if giving them directly to the follower. When replacing equipment through the token, old lunar equipment warps back into the player's inventory; other equipment drops near the follower.

</div>
</div>

#### Basic Commands {#轮盘菜单}

<ComparisonTable label-id="轮盘菜单" class="command-table">

| Command | Purpose | Cost / Cooldown |
| :--- | :--- | :--- |
| Recall Servant / Summon Servant | [#收回]Temporarily puts the follower away, immediately ending melee. Use again to summon it at a chosen location | 60-second cooldown after summoning |
| Fight | [#战斗]Sets a guard location and actively targets most creatures. Immediately gains aggro on targets within 1.5 units of the center and displays the guard area | — |
| Broadcast Coordinates | Summons Orbital Laser; flares change its position or direction. See [Strike Rules](#yue-pet-orbital) | 30 Soul / 60 seconds |
| Orbital Reinforcement | Summons a supply pod that teleports the follower and provides temporary equipment. See [Reinforcement Rules](#yue-pet-supply) | 40 Soul / 240 seconds |
| Status Info | Reports detailed status for the bound follower | — |
| Hibernate | Reverts to [芒芒的尸体] and returns [被囚禁的虚影]. See [Shared Rules](#follower-lifecycle) | — |

</ComparisonTable>

Click ongoing commands again to cancel them. Most commands are unavailable without a binding or while recalled. Dropping or handing over the token no longer resets the Fight command. Reconnecting or reloading the same world also preserves the saved mode and guard location. Commands with a targeting circle have a visual radius close to their actual effective range.

<span class="heimu" title="Behind the scenes">While recalled, the follower is actually frozen in place and does not interact with any entities.</span>

#### Broadcast Coordinates: Orbital Laser and Flares {#yue-pet-orbital}

Costs **30 Soul** to summon [天基激光], with a **60-second** cooldown. These lasers cannot destroy entities.

Each pattern has an equal chance: **spiral, single-pass seven-column sweep, or two-pass five-column sweep, each 1/3**. In a two-pass sweep, the second pass begins **4.3 seconds after** the first starts.

<ComparisonTable label-id="yue-pet-orbital">

| Item Carried | Strike Position and Direction | Additional Effect |
| :--- | :--- | :--- |
| No flare | Sweep advances from the aimed point toward the player; spiral centers on the player | No extra item consumed |
| `Flare` | Sweep advances from the player toward the aimed point; spiral centers on the aimed point | Consumes 1 |
| `Hostile Flare` | Same as an ordinary Flare | Consumes 1 and adds 10 airstrike arrays within 14 units of the target |

</ComparisonTable>

If carrying both flare types, Hostile Flares are consumed first. For strikes positioned using an aimed point, if that point almost overlaps the player, it is moved **5 units** in front of them. A spiral without a flare still centers on the player. These lasers do not create burning tiles under "Moonscorched Earth", but that setting still disables their warning arrows.

#### Orbital Reinforcement: Temporary Equipment and Airstrike Risk {#yue-pet-supply}

Costs **40 Soul** to summon [启迪陷阱空投仓], with a 240-second cooldown. The pod can be activated within 120 seconds, teleporting the follower to it and randomly equipping `Brambleshade Armor`, [W.A.R.B.I.S.盔甲·启迪], or [月光龙鳞甲·启迪]. The equipment lasts 240 seconds.

There is a **5%** chance that signal disguise fails, triggering [启迪陷阱空袭] instead.

### Attack Modes: Ranged and Timed Melee {#yue-pet-combat}

#### Ranged: Ghost Fire and Retreating {#远程攻击模式-默认}

Each attack repeats its firing animation three times, launching **1 special homing [鬼火]** each time, without bounces. Each deals **2 times the base Ghost Fire damage, or 20 damage by default**, changing with the base Ghost Fire Damage setting.

<span id="明哲保身·强化" class="dst-anchor"></span>**Cooldown behavior (Enhanced Self-Preservation)**: Tries to move away from the target while its attack is on cooldown, adjusting direction according to its distance from the owner and circling them. This usually does not break aggro.

#### Melee: Charging, Moves, and End Conditions {#月光注能-近战转换}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/myytp_web.webm"
  caption="Friendly Mangelune wearing Brambleshade Armor against a pack of Hounds"
  width="320px" :intrinsic-width="569" :intrinsic-height="320" />

<div class="archive-copy">

After receiving a `Glass Cutter` or `Brightshade Sword`, the follower is first struck by [月能激光], then enters melee when the strike ends.

- **Charge duration**: A Glass Cutter lasts 480 seconds (1 day); a Brightshade Sword lasts 960 seconds (2 days). The weapon is not lost when durability reaches zero or knocked out of its hands by roars. The weapon is destroyed when the charge expires.
- **Regular moves**: Uses [三连击] (70%) or [跳劈] (30%), with the same attack patterns as Mangelune. Has super armor outside the weakened state, preventing hit stun.
- **Cooldown behavior**: Weakened for 8 seconds after Triple Strike, with 80% lower movement speed. Does not pant and continually retreats. After Leaping Cleave, gains 50% movement speed for 2 seconds (Chained Pursuit).

**Target switching and kill follow-ups**: If at least 8 seconds have passed since the last target switch, the first attack after another switch is always Leaping Cleave. A kill also sets the next attack to Leaping Cleave: a kill during Triple Strike waits until the next attack cycle; a direct Leaping Cleave kill immediately chains another Leaping Cleave. Kills from [月光灼烧] do not count as follower kills and do not refresh Leaping Cleave.

</div>
</div>

#### Enlightened Crown: Changes to Both Attack Modes {#-2}

The player currently being followed must have learned [死体精通]. When [友善的芒伊月] equips an `Enlightened Crown`:

- **Ranged**: Each attack instead summons three overlapping [虚影侵蚀区].
- **Melee transition**: Avoids the Lunar Laser strike during charging.
- **Melee moves and cooldown**: Only uses Leaping Cleave. If it does not kill the target, immediately becomes weakened, but the weakness slowdown decreases from 80% to 40%.

#### Status Spread: Planar Entity Ripple {#位面实体涟漪}

When affected by [位面实体降格], hitting another target removes the status from the follower and spreads it to non-player creatures over a large area centered on that target. It can also spread to another [友善的芒伊月].

### Equipment, Healing, and Repairs {#yue-pet-care}

#### Equipping and Unequipping {#人偶武装}

Can wear **any armor type**, but only accepts `Brightshade Swords` or `Glass Cutters` as weapons. Right-click the follower to remove its equipment.

[#月亮装备]**Lunar equipment** includes `Bramble Husk`, `Brightshade Armor`, `Brightshade Helm`, `Brambleshade Armor`, `W.A.R.B.I.S. Head Gear`, `W.A.R.B.I.S. Armor`, `Glassmail`, `Enlightened Crown`, and their Enlightened versions.

#### Healing and Durability Restoration {#尸骸修复}

<ComparisonTable label-id="尸骸修复">

| Method | Restoration | Conditions or Restrictions |
| :--- | :--- | :--- |
| `Salt Crystals` / `Brightshade Husks` (Corpse Repair) | Heals 20% of maximum health; 40% with the [尸体防腐核心] upgrade | Give to the follower |
| `Brightshade Repair Kit` | Restores a total of 100% equipment durability, divided evenly among all [月亮装备] | Must be wearing lunar equipment with durability |
| Holding a `Brightshade Sword` (Brilliance Empowerment) | Heals 3 health every 5 seconds; 4.5 with the [尸体防腐核心] upgrade | While charged with a Brightshade Sword |
| Brightshade Sword kill (Brilliance Empowerment) | Restores a total of 20% lunar equipment durability | Kill a unit with health ≥ 150 and a soul; see [无灵魂生物] |

</ComparisonTable>

### Skill Inheritance and Settings {#yue-pet-upgrades}

#### Skills of the Token Holder {#同源继承}

The following upgrades depend on skills learned by the **player currently holding the bound Radiant Will**, and apply to the follower:

- Learning level two of [灵魂实体专精] grants **+67% damage** to each [鬼火].
  - When the follower's fired [鬼火] detonates [魂魄刻印], the follower gains the [闪耀刻印] buff.
- Learning [彼世的光芒] grants [鬼火] the **lighting upgrade**, making it emit light.
- Learning [本源协调] reduces **melee mode's** weakened duration from 8 seconds to 6 seconds.

#### Optional Settings {#yue-pet-settings}

The values above are defaults. World settings can change these parameters:

<ComparisonTable label-id="yue-pet-settings">

| Setting | Default | Effect |
| :--- | :--- | :--- |
| Luna Ally: Max Health | 1000 | Maximum health |
| Luna Ally: Cooldown Scale | 1× | Cooldown multiplier for radial-menu abilities |
| Luna Ally: Melee Duration | 480 seconds | Glass Cutter melee duration; Brightshade Sword lasts 2 times as long |

</ComparisonTable>

Follower and token names can also be customized globally. Boss enhancements such as Orbital Deployment and Total War should not be directly applied to follower behavior.

### Death and Drops {#死亡}

Drops **1 each** of `Nightmare Fuel`, `Bone Shards`, `Pure Brilliance`, and `Morsel`; the bound [光辉意志] disappears. To recover the Gestalt, use [Hibernation](#follower-lifecycle).

</section>

<section class="pet-guide">

## [#友善的荒尹沐]<DSTIcon icon="shadowmem_pet" />Friendly Mangmire {#友善的荒尹沐}

<div class="section-lead">

By default, only follows [先驱意志], without actively working, attacking, counterattacking, or fleeing. **Issue a work or combat command first, then have shadows and the body perform the task.** The main unit bears summoning costs, stores collected items, and fires Ghost Fire during split-form combat.

</div>

<nav class="phase-links" aria-label="Friendly Mangmire quick reference">

[Stats](#shadow-pet-attributes) · [Unit Roles](#shadow-pet-roles) · [Commands and Token](#def-先驱意志) · [Summoning Costs](#shadow-pet-costs) · [Work](#随从工作模式) · [Combat](#shadow-pet-combat) · [Equipment and Care](#shadow-pet-care) · [Skills and Settings](#shadow-pet-upgrades)

</nav>

### Base Stats and Traits {#shadow-pet-attributes}

<CreatureDossier
  title="Friendly Mangmire"
  image="/shadowmem_pet.webp"
  :stats="[
    { label: 'Health', value: '1000 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: 'Depends on weapon'},
    { label: 'Physical Defense', value: 'Depends on armor' },
    { label: 'Planar Damage', value: 'Depends on weapon' },
    { label: 'Planar Defense', value: 'Depends on armor + (depends on mod settings)' },
    { label: 'Movement Speed', value: '4' },
    { label: 'Attack Range', value: '99 (no practical effect)' },
    { label: 'Attack Interval', value: '∞ ‌(no practical effect)' },
    { label: 'Sanity Aura', value: '+12.5/60 to owner\n-25/60 to others', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Active Targets', value: 'Lunar faction (combat mode only)' },
    { label: 'Traits', value: 'Planar Entity resistance (depends on mod settings)\nImmune to freezing/sleep/burning/electric stun\nGroup aggro when players or other friendly followers are attacked (combat mode only)' },
  ]"
/>

### Roles of the Main Unit, Shadows, and Body {#shadow-pet-roles}

<span id="摸鱼-默认状态" class="dst-anchor"></span>

<ComparisonTable label-id="shadow-pet-roles" class="shadow-role-table">

| Unit | At Work | In Combat |
| :--- | :--- | :--- |
| Main unit / separated head | Moves to the chosen location as the coordination center; receives collected items in a 9-slot inventory | The intact main unit does not fight directly in melee; after Head Out, the head prepares and fires Ghost Fire |
| [友善的沐尹荒] (shadows) | Carry out work commands around the main unit | Usually keep away from the target, then teleport in to attack on command; melee hits apply Soul Mark |
| [身体(友善的荒尹沐)] | Carries out work commands around the main unit | Independently fights in melee with Sweep, Dash, and Slash; melee hits apply Soul Mark |

</ComparisonTable>

Shadows and the body follow commands from the main unit and token. They are Mangmire's followers, not direct player followers. **Summoning more units causes ongoing health loss, and damage to associated units feeds back to the main unit.** See [Summoning Costs](#shadow-pet-costs).

### [#先驱意志]Pioneer Will: Commands and Modes {#先驱意志}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy"
  src="/box_8.webp"
  caption="Pioneer Will's radial command menu"
  width="320px"
/>

<div class="archive-copy">

[先驱意志] is a token bound to the follower, similar to the Eye Bone. **Right-click to open the radial menu** to change modes, summon units, or dismiss them. Inspecting the token gives a brief summary; "Status Info" reports health, Shadow Level, equipment inheritance rate, and derivative-unit stats.

Give equipment with **[暗影等级]** (including masks), or `Dreadstone` used to heal the follower, to the token as if giving them directly to the follower. The token does not accept `Salt Crystals`. Replaced equipment warps back into the player's inventory. See [Healing and Mask Recovery](#尸骸修复-1) for healing effects.

</div>
</div>

#### Basic Commands {#轮盘菜单-1}

<ComparisonTable label-id="轮盘菜单-1" class="command-table">

| Command | Purpose | Base Cost |
| :--- | :--- | :--- |
| Summon / Dismiss | Spawns one shadow beside the main unit. At the cap, instead dismisses all shadows, refunding spent Soul according to the number dismissed | 25 Soul each |
| Head Out / Regroup | Separates or recalls the body; see [Summoning Rules](#shadow-pet-summon) | 50 Soul; requires a usable shadow hand item, without durability cost |
| Dismiss | Removes living shadows within 3 units of the selected point and refunds Soul | — |
| Work Commands | Chooses a location and switches to [Work Mode](#随从工作模式) | — |
| Fight | Chooses a location and switches to [Combat Mode](#shadow-pet-combat) | — |
| Status Info | Reports detailed status for the bound follower | — |
| Hibernate | Reverts to [芒芒的尸体] and returns [被侵蚀的虚影]; see [Shared Rules](#follower-lifecycle) | — |

</ComparisonTable>

Click ongoing commands again to cancel them. Most commands are unavailable without a binding. The targeting circle's visual radius is close to the actual effective range.

**Dropping or handing over the token preserves the team**: Work and combat commands and their designated locations no longer reset when the holder changes, and the body and shadows are not dismissed. Reconnecting or reloading the same world restores saved commands, the body and shadows, while inherited stats are recalculated from the main unit’s current equipment. Old empowerment, work-efficiency, and damage snapshots are discarded.

### Summon Limits, Costs, and Damage Feedback {#shadow-pet-costs}

#### Summoning and Head Out {#shadow-pet-summon}

Summoning one shadow costs **25 Soul**, with a default cap of **2**. [#解散]Manual dismissal refunds Soul only for living shadows. Shadows killed by attacks normally give no refund; the [Sage's Masque](#-3) changes this.

**Head Out** costs 50 Soul, requires a usable shadow hand item without consuming its durability, and separates the main unit into a head and body. The head gains terrain-ignoring movement; while the body exists, the shadow cap increases by 2, to a maximum of 4. Use [汇合行动(解散)] to remove the body and refund Soul, also removing shadows above the new cap and refunding Soul for survivors.

The hand item must remain usable: any positive durability is enough, and qualifying items without a durability component also work. Failed validation or body creation does not consume Soul. If the item breaks after deployment, inherited stats decrease without automatically recalling the body.

#### Ongoing Burden and Damage Feedback {#shadow-pet-feedback}

[#暗影负载]**Shadow Overload**: For each following shadow or body, the main unit loses 1 Health every 3 seconds. Wearing a Sage's Masque removes this summoning burden.

**Damage feedback (One Heart, One Body)**: Shadows pass on 100% of damage taken; the body passes on 50% and loses no health itself. The main unit then multiplies this by its current health percentage (minimum 25%), capped at 250 damage per instance. Multiple feedback events in the same frame only use the highest value. For example, at half health, 100 damage to a shadow feeds back 50 damage, while the same hit on the body feeds back 25. See [Shadows](#def-友善的沐尹荒) and [Body](#def-身体(友善的荒尹沐)) for their separate stats.

#### Equipment Inheritance and Shadow Level {#人偶武装·收集}

<span id="def-注能消耗" class="dst-anchor"></span>
The ordinary mode no longer has a Shadow Enhancement toggle. The body and shadows automatically inherit the main unit’s current equipment stats. **Inheritance rate = total Shadow Level × 5%, capped at 100%.**

| Stat | Inheritance rule |
| :--- | :--- |
| Physical damage | Weapon physical damage × inheritance rate, with a minimum of 20 |
| Planar damage | Weapon base planar damage × inheritance rate |
| Physical damage reduction | Highest armor absorption among the main unit’s usable equipment × inheritance rate; helmet and body armor percentages are not added |
| Planar defense | Total planar defense from usable equipment × inheritance rate, plus the base defense granted by world settings |

The separate reduction of 5% per Shadow Level, capped at 50%, is removed. Inherited armor has no additional 50% cap. At Shadow Level 12, the rate is 60%: 80% armor supplies 48% physical reduction, and equipment totaling 20 planar defense supplies 12 inherited planar defense.

- **Follows equipment changes**: Replacing, removing, or breaking equipment and changes to its stats affect existing units. The hand item sealed during Head Out still counts, exactly once.
- **Stats only**: Life steal, special attacks, set triggers, and other equipment abilities are not copied. Without a usable weapon, damage is 20 physical and 0 planar; without usable armor, no inherited protection is granted.
- **No command durability cost**: Summoning shadows, splitting, and inheriting equipment do not consume hand-item durability. Work and attacks do not deduct durability from the main unit’s weapon either. Natural fuel use and spoilage retain their existing rules.
- **Protection before feedback**: Derivative armor and planar defense apply before the existing damage-feedback rules. This does not wear down the main unit’s armor; direct hits on the main unit still do.

### Work Mode: Location, Execution, and Collection {#随从工作模式}

[#工作命令]After selecting a work location through the token, the main unit moves to the center. The body and shadows perform the same work **within 14 units** of it. Wearing a Sage's Masque removes the body and shadows' ability to work.

<ComparisonTable label-id="随从工作模式" class="">

| Mode | Description |
|------|------|
| Dig | Digs all nearby diggable objects, including transplanted plants, then collects drops |
| Hammer | Hammers all nearby hammerable structures, then collects drops |
| Collect | Actively picks up eligible nearby ground items and teleports them to [友善的荒尹沐]; Backpacks, WOBOT, and other excluded items are skipped; see below |
| Chop | Chops all nearby trees that an axe can cut, then collects drops |
| Mine | Mines all nearby mineable objects, including `Rift Crystals`, then collects drops |
| Pick | Gathers ready plants (without picking planted Flowers), finished Drying Racks, cooked Crock Pots, and harvestable Bee Boxes, Mushroom Planters, Sea Weeds, and similar targets |
| Till | Tills a 3×3 grid of holes in nearby moist, tillable ground |

</ComparisonTable>

**Active collection and incidental pickup**: Incidental pickup during other work skips equippable items, furniture decorations, vase decorations, small animals, and birds. The Collect command can still actively pick up eligible items in these categories. Both exclude Backpacks, WOBOT, heavy objects, bundled items, traps, and other blacklisted items, as well as targets that cannot be picked up. The current code does not exclude all non-stackable items as a category.

**Harvest protection**: Ordinary bodies and shadows do not trigger the Bee Box or Sea Weed harvest aggro during that harvest. This is not ongoing immunity to those creatures. Protection is always available; work amount and gathering animations use normal efficiency, without the former 1.5× work amount or faster gathering.

Collected items enter the main unit's **9-slot inventory**. Even with no empty slots, items can still be collected into matching incomplete stacks. Multiple items from one harvest are transferred individually, subject to actual capacity; items that cannot be accepted remain on or drop to the ground. Right-click it to retrieve everything. If no collected items are stored, right-click instead removes equipment.

### Combat Mode: Marks, Ghost Fire, and Teleporting {#shadow-pet-combat}

[#战斗(友善的荒尹沐)]After a combat location is selected through the token, the main unit enters combat mode, actively targeting Lunar-aligned creatures and targets attacked by the player. Body and shadow aggro synchronize; issuing the command immediately gains aggro on targets in the aiming circle.

#### Melee Units and Ghost Fire Coordination {#灵魂掌握}

Melee hits from shadows and the body apply **1 stack of [魂魄刻印]**. If their own planar damage is not 0, the mark receives the planar upgrade.

During [分头行动(友善的荒尹沐)], the head prepares a [鬼火] every **6 seconds** while in combat, firing 1 second after it is ready, with 5 bounces by default. See [魂魄刻印] and [闪耀刻印] for shared Ghost Fire and mark rules, and [Skill Inheritance](#同源继承-1) for follower-specific skill changes.

Shadows make intermittent assaults on the main unit's command, while the body can fight independently. Their specific moves, assault intervals, and damage feedback are retained in their individual entries below.

#### Work Convenience and Teleporting {#shadow-pet-empower}

The body and shadows always have **work teleporting**, with a 3-second cooldown. The body also has combat teleporting on a 6-second cooldown. Distance and other conditions still apply; busy units do not teleport, and combat teleporting resets attack cooldown. Shadows retain their existing commanded teleport strikes.

Work no longer requires an enhancement toggle, and no longer gains extra work amount or faster gathering. Combat stats come from [equipment inheritance](#人偶武装·收集), without additional payment or resummoning.

**Body landing protection**: Teleports check the destination and look for a nearby passable point if the target's position is impassable. If none is suitable, they try to return near the main unit on passable ground, or stay in place if that is unavailable. If the body is already on impassable ocean or void terrain and is not on a boat, entering idle also attempts to return it to the main unit; this fallback requires the main unit itself to be on passable ground.

### Equipment, Healing, and Repairs {#shadow-pet-care}

Can wear or equip items with a **Shadow Level**, except [暗项圈], and additionally accepts the `Halfwit's Masque` and `Toady's Masque`. The main unit wears equipment but does not directly perform actions with tools or weapons. Shadow Level determines the inheritance rate; weapon and armor stats determine derivative damage and protection.

#### Healing and Mask Recovery {#尸骸修复-1}

Giving `Salt Crystals` or `Dreadstone` heals **20% of maximum health**, or **40%** with the [尸体防腐核心] upgrade.

<span id="面具生物" class="dst-anchor"></span>While wearing a `Halfwit's Masque` or `Toady's Masque` below full health, consumes **5 mask durability** every 5 seconds to heal 2 health, or 3 with the Corpse Embalming Core upgrade. Each mask counts as Shadow Level 2.

#### Sage's Masque: From Work Crew to Combat Team {#-3}

<div class="media-float-section">

<MediaCard position="right" manual
  src="/videos/ysdmyh_web.webm"
  caption="Three Friendly Erimgnam summoned while wearing a Sage's Masque attack a Treeguard"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

The player currently being followed must have learned [死体精通]. When [友善的荒尹沐] wears a `Sage's Masque`:

- **Team changes**: Shadow cap +2. The body and shadows lose their ability to work, but no longer add Shadow Overload.
- **Soul refund**: Shadows killed by attacks can also refund Soul, costing a base 25 mask durability, with Shadow Level durability discounts applied.
- **Disguise**: Without aggro, the main unit and its associated units count as masked creatures and are not attacked by them (Herald of Tenebrau Disguise).
- **Care and level**: Provides the health regeneration of the Halfwit's Masque and Toady's Masque, and counts as Shadow Level 3.
- **When removed**: Dismisses shadows above the summon cap.

</div>

### Skill Inheritance and Settings {#shadow-pet-upgrades}

#### Skills of the Token Holder {#同源继承-1}

The following upgrades depend on skills learned by the **player currently holding the bound Pioneer Will**:

- Learning level two of [灵魂实体专精] grants **+5 bounces** to each [鬼火], increasing from 5 to 10 (excluding the initial hit).
  - When the follower's fired [鬼火] detonates [魂魄刻印], the follower gains the [闪耀刻印] buff.
- Learning [彼世的光芒] grants fired [鬼火] the **lighting upgrade**, making it emit light.
  - The **Ghost Fire visual effect** shown when [鬼火] is ready to fire is also upgraded to emit light.
  - [魂魄刻印] applied by [友善的沐尹荒]/[身体(友善的荒尹沐)] following this [友善的荒尹沐] are also upgraded to emit light.
- Learning [本源协调] allows fired [鬼火] to use players and eligible allies as **bounce points**, including other players' followers or companions; they need not belong to the token holder. Allied hits deal no damage and do not detonate [魂魄刻印]. See [Allied Bounce Targets](/en/mechanics/skilltree#mem_skill_body_medicine--友军跳板) for the full scope.

#### Optional Settings {#shadow-pet-settings}

The values above are defaults. World settings can change these parameters:

<ComparisonTable label-id="shadow-pet-settings">

| Setting | Default | Effect |
| :--- | :--- | :--- |
| Shadow Ally: Max Health | 1000 | Main unit's maximum health |
| Shadow Minion: Max Health | 250 | Shadow's maximum health |
| Shadow Ally: Summon Cost | 1× | Multiplier for summoning Soul costs and refunds; hand-item durability is no longer charged |
| Shadow Ally: Planar Resist | No Bonus | Choose +10 planar defense, Planar Entity resistance, or both; applies to the main unit and associated units |

</ComparisonTable>

Follower and token names can be customized globally. Mangmire's custom name splits when it separates.

### Death and Drops {#死亡-1}

Drops **1 each** of `Nightmare Fuel`, `Bone Shards`, `Pure Horror`, and `Morsel`; the bound [先驱意志] disappears. To recover the Gestalt, use [Hibernation](#follower-lifecycle).

</section>

<section class="pet-guide creature-entry">

## [#友善的沐尹荒]<DSTIcon icon="shadowmem_minion_pet" />Friendly Erimgnam {#友善的沐尹荒}

A shadow summoned through Pioneer Will and commanded by Friendly Mangmire. See [Team Management](#shadow-pet-costs) for summon caps, Soul refunds, and Shadow Overload.

<CreatureDossier
  title="Friendly Erimgnam (Shadow)"
  image="/shadowmem_minion_pet.webp"
  :stats="[
    { label: 'Health', value: '250 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: 'At least 20; weapon stats × inheritance rate'},
    { label: 'Physical Defense', value: 'Highest main-unit armor absorption × inheritance rate' },
    { label: 'Planar Damage', value: 'Weapon base planar damage × inheritance rate' },
    { label: 'Planar Defense', value: 'Equipment planar defense × inheritance rate + setting bonus' },
    { label: 'Movement Speed', value: '4' },
    { label: 'Attack Range', value: '3' },
    { label: 'Attack Interval', value: '4' },
    { label: 'Sanity Aura', value: 'To everyone except the Pioneer Will holder\n -12.5/60', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Active Targets', value: 'Lunar faction (combat mode only)' },
    { label: 'Traits', value: 'Planar Entity resistance (depends on mod settings)\nImmune to freezing/sleep/burning/electric stun\nGroup aggro when players or other friendly followers are attacked (combat mode only)\nIgnores terrain and entity collision' },
  ]"
/>

### Combat Behavior and Damage Feedback {#shadow-pet-minion-behavior}

**Assault rhythm (1000% Synchronization)**: Continually keeps away from its target during combat, then is ordered to teleport beside it every 8 seconds to use [横扫] or [冲刺]. More shadows shorten the command interval, multiplying it by 50% per shadow. If the main unit is below 50% health, it shortens a further 25%; below 25% health, that extra reduction becomes 50%.

**Attacks and protection**: Melee hits apply 1 stack of [魂魄刻印], gaining the planar upgrade if the shadow's own planar damage is not 0 (Soul Control: Suppression). Protection is inherited from the main unit’s current equipment; Shadow Level no longer grants separate direct damage reduction.

**Damage feedback (One Heart, One Body)**: Passes incoming damage to the main unit, multiplied by its current health percentage (minimum 25%), capped at 250 per instance. Multiple feedback events in the same frame only use the highest value. See [Damage Feedback](#shadow-pet-feedback) for examples.

Shadows act only on commands from the main unit and token (Puppet), and belong to Mangmire. See [Work Mode](#随从工作模式) and [Equipment Inheritance](#人偶武装·收集).

</section>

<section class="pet-guide creature-entry">

## Friendly Mangmire's Body<DSTIcon icon="shadowmem_pet_body" />[#身体(友善的荒尹沐)] {#身体-友善的荒尹沐}

A body created through Head Out, capable of independent melee and following work commands. While it exists, the shadow cap increases from 2 to 4; see [Head Out and Regroup](#shadow-pet-summon) for recalling it.

<CreatureDossier
  title="Friendly Mangmire's Body"
  image="/shadowmem_pet_body.webp"
  :stats="[
    { label: 'Health', value: '1000 (depends on mod settings)', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: 'At least 20; weapon stats × inheritance rate'},
    { label: 'Physical Defense', value: 'Highest main-unit armor absorption × inheritance rate' },
    { label: 'Planar Damage', value: 'Weapon base planar damage × inheritance rate' },
    { label: 'Planar Defense', value: 'Equipment planar defense × inheritance rate + setting bonus' },
    { label: 'Movement Speed', value: '4' },
    { label: 'Attack Range', value: '3' },
    { label: 'Attack Interval', value: '3' },
    { label: 'Sanity Aura', value: 'To everyone except the Pioneer Will holder\n -12.5/60', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Active Targets', value: 'Lunar faction (combat mode only)' },
    { label: 'Traits', value: 'Planar Entity resistance (depends on mod settings)\nImmune to freezing/sleep/burning/electric stun\nGroup aggro when players or other friendly followers are attacked (combat mode only)' },
  ]"
/>

### Work, Combat, and Damage Transfer {#shadow-pet-body-behavior}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/gd_web.webm"
  caption="The body and Friendly Erimgnam carrying out the Till command (older footage)"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

**Independent combat**: Uses [横扫], [冲刺], and [劈砍] with the same mechanics as [荒尹沐]. At work, follows the main unit and token’s commands with work teleporting and harvest protection, at normal work efficiency.

**Damage transfer (One Heart, One Body: Transfer)**: Takes no actual damage and does not suffer hit stun. Feeds 50% of incoming damage back to the main unit; all remaining feedback rules match the shadows'.

The body also shares the shadows' **Puppet, Soul Control: Suppression, and Equipment Inheritance** traits: melee attacks stack marks, while current equipment and Shadow Level determine inherited damage and protection. See the [Shadow Entry](#shadow-pet-minion-behavior).

</div>
</div>

</section>
