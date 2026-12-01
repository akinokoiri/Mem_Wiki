---
pageClass: ink-archive
title: Quick Start
description: "Modular quick reference for Mangem Reborn: Gospel & Masque — core mechanics, Beast Form survival, detachment and Murder House gear, boss drop paths, and advanced playstyles."
outline: [2, 3]
prev: false
next:
  text: What's New
  link: /en/mechanics/whats-new
---

# Quick Start {#极速上手}

<SectionRail :items="[
  { id: 'playstyle', label: 'Core Differences' },
  { id: 'starting-out', label: 'Survival & Beast' },
  { id: 'settling-in', label: 'Detach, House & Gear' },
  { id: 'bosses-and-followers', label: 'Bosses & Drops' },
  { id: 'more-to-try', label: 'More Playstyles' }
]" />

This guide is for players who already know vanilla Don't Starve Together and are trying Mangem for the first time. If you played an older version and only want to review rework changes, jump straight to [What's New](/en/mechanics/whats-new).

## How Does She Differ from Vanilla Characters? {#playstyle}

**[兽化] excels at high mobility and barehanded combat.** Shifting grants faster movement, innate damage reduction, terrain leaps, raw-meat eating, and rapid barehanded combos, while learning [野兽体质] adds barehanded chopping and mining; the trade-offs are faster Hunger drain, no held tools or torches, no armor damage reduction from worn gear, and Hunger/Sanity costs when shifting in or out.

**[灵魂出窍] lets you scout as a ghost and teleport across the map.** Voluntarily detaching turns you into a fast ghost without dropping gear (and cancels the vanilla "everyone dead world reset" timer while active), letting you right-click your [芒芒的尸体] or [狐狸的凶宅] on the map to teleport; the catch is a temporary max-Soul cut, and a corpse left in the wild can mutate into a boss if touched by lunar or shadow forces.

**Exclusive structures, Dreadsaw dishes, and versatile boss drops.** Haunting an ordinary Tent as a ghost converts it into [狐狸的凶宅], unlocking [电锯惊魂] (chopping, splitting large meat into morsels, and butchering corpses for **5** signature dishes) and upgraded collars; neither exclusive boss has planar entity resistance before world rifts open, so you can fight them without late-game gear, and their core drops revive [友善随从], grow [共生亮茄], craft [替身面具], or permanently upgrade the Dreadsaw.

**Built-in Second Person guidance, a persistent keybar, and an ink status bar.** The bar above the top-left of your inventory updates skill keybinds for your current form, the ink status bar tracks buffs and cooldowns, and key mechanics trigger short pop-up hints (echoed to chat for review); customize keys, wheel tooltips, and audiovisuals anytime under `ESC → Options → Mangem Mod Settings` (see [Interface, Keys & Guide](/en/mechanics/interface)).

::: tip Recommended settings for your first run
When creating a world, consider the **Normal** preset: it enables the snappier Modern Beast combat cadence by default, disables low-Sanity [嘲讽], lowers form-shift costs and death penalties, and keeps [技能局内觉醒] and [潜伏恐惧]. For a relaxed learning run, **Casual** also turns off awakening and Lurking Terror while boosting character and follower sustain.

"Normal" and "Default" are separate presets; see [Server Settings: Difficulty Presets](/en/mechanics/settings#难度预设) for the full comparison.
:::

## Core Survival & Beast Form {#starting-out}

<div class="section-lead">

Mangem has a dedicated Collar slot so wearing a [封印项圈] never conflicts with helmets; during [兽化], held tools and torches are disabled and Hunger drains faster.

</div>

Default base caps are **75 Health, 150 Hunger, 200 Sanity, and 150 Soul** (**100 Health and 300 Soul** on Normal), paired with a **14-slot** inventory (vanilla characters have 15) and a dedicated [封印项圈] slot starting with a Lv.I collar. Wearing a collar suppresses [怨灵]; removing it deducts part of your current Health and enters [怨灵] (where lower Sanity raises both damage dealt and damage taken), so keeping the collar on lets you get comfortable switching between human form and [兽化] first.

### Beast Form Controls & Limits {#先试一次兽化}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/combat-attack-rhythm.webm" caption="Comparing Beast Form attack cadences" width="280px" :manual="true" :intrinsic-width="660" :intrinsic-height="450" />

<div class="archive-copy">

Press <kbd>V</kbd> to toggle [兽化], then press <kbd>R</kbd> to [跳跃] across terrain or reposition. Under default "On (Adaptive)" controls, **standing still and pressing <kbd>R</kbd> leaps toward the cursor while automatically preventing accidental leaps into ocean or void, whereas pressing <kbd>R</kbd> while moving leaps straight forward in your facing direction with no landing check**—be mindful near coastlines or abyss edges (you can switch jump controls or bind a dedicated cursor-jump key in mod settings).

Human form has a **0.5** attack multiplier, whereas [兽化] has a **1.0** multiplier and barehanded combos. The Normal preset defaults to the faster "Modern" Beast combat mode; Default uses "Classic" mode, which the host can switch in [Server Settings](/en/mechanics/settings#stats-and-beast).

[兽化] **cannot use hand equipment, and allowed headgear or clothing provides no armor damage reduction** (lighting and special effects still work). Even with **65%** innate damage reduction (higher on Normal), a low Health pool cannot tank repeated heavy hits.

Entering [兽化] costs Hunger and leaving costs Sanity. Grouping scouting, gathering, or fighting into one [兽化] stretch reduces back-and-forth switching costs.

</div>
</div>

### Food: Raw Meat, Prowling & Stashing {#食物-让打猎接上补给}

Natural Hunger drain in [兽化] is **2×** normal (**1.5×** on Normal). [兽化] can eat raw meat directly; pressing <kbd>X</kbd> toggles [捕猎姿态], letting you catch Rabbits and pounce birds barehanded with zero skill prerequisites (learning [隐藏本能] raises catch odds, avoids spooking critters, and at tier two auto-attempts catches when landing safely from a Prowl leap).

Eating ordinary food in [兽化] skips direct Health or Sanity losses, though eating negative-stat foods or mushrooms can still trigger brief [食物中毒] (stat drain, slowing, and a tinted screen).

Hold spare food on the cursor and **right-click the ground** to [藏食物] in a [坑洞] with Salt Box-grade preservation (other Mangems can retrieve it directly; other characters must dig it up with a Shovel at a **25%** chance to ruin the food inside). Holes last **1 day** by default, or **2 days** with [野兽体质], then pop the food back onto the ground; shifting back to human form around camp or when food is scarce restores normal Hunger drain.

### Light: Dedicated Collar Slot & Night Protection {#照明-夜晚扎营和试胆大会}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" src="/videos/soul-light-night-dodge.webm" caption="Light of the Otherworld blocking Charlie's night attack" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="384" />

<div class="archive-copy">

**[兽化] cannot hold a Torch or Lantern.** On the first few nights, prep campfires to cook meat, craft tools, and prototype recipes for Sanity; once you craft a **Miner Hat or Moggles, equip it directly in the head slot alongside your collar** for night or Cave [兽化] lighting (headgear still follows the [Beast headgear whitelist](/en/mechanics/core#beast-equipment)).

In the skill tree, [融魂术] → [彼世的光芒] adds dark protection: once active, it **blocks 1 Charlie attack every 40 seconds** and makes your [鬼火] and [魂魄刻印] emit light (pair with [四象离魂] <kbd>G</kbd> later for orbiting mobile light). By default it requires escaping Charlie's night warnings to complete [技能局内觉醒]; see [Skill Tree](/en/mechanics/skilltree).

</div>
</div>

### Sanity & Recovery: Soul-to-Health Conversion {#理智和受伤-规划好每一步}

Alongside picking flowers, prototyping recipes, and sleeping, killing shadow creatures restores Sanity ([幽灵体质] increases Sanity gained from terror-type shadows). Low Sanity can spawn the **850-Health** exclusive shadow [潜伏恐惧], which will still attack if approached even before you cross into insanity. The **Default** preset also periodically triggers [嘲讽] below **50%** Sanity to draw nearby aggro (**Normal** disables Taunt), and Pigs treat [兽化] as a monster until you learn [隐藏本能].

Health recovery centers on [灵魂值]: [顷刻炼化] restores Soul on barehanded hits against souled foes, and [融魂术] restores Soul when killing souled targets above **150** max Health; out of combat and free of [灵魂震荡], Soul converts automatically into Health. Eating healing food at full Health stores a share of overflow in the [灵魂池], repairing death-induced [灵魂裂痕] **1:1** first before converting the remainder into Soul.

### Common Starter Skill Directions {#基础加点-先考虑这几个方向}

<div class="archive-stack-table">

| Skill | What It Does | Watch Out For |
| :--- | :--- | :--- |
| [顷刻炼化] | Restores Soul on barehanded hits against souled foes, sustaining [兽化] combat | No effect on soulless targets such as Clockworks |
| [休养死息] | Raises two-way conversion efficiency between Health and Soul | Speeds up both out-of-combat healing and overflow Soul gain |
| [逐渐麻木] | Softens continuous Sanity changes from monster auras, dusk, and night | Also weakens positive Sanity auras (instant food Sanity is unaffected); raises both damage dealt and damage taken in [怨灵] |
| [精准度“优化”] | Speeds up [兽化] harvesting, raises barehanded damage, and unlocks [野兽体质] | Slows crafting speed; tier three saves a swing per ordinary Spider on default stats |
| [野兽体质] | Unlocks barehanded chopping/mining in [兽化], shorter [跳跃] hang-time, and two-day stash holes | Barehanded chopping/mining runs at **40%** base efficiency—slower than tools, but hand-slot free |

</div>

None of these nodes require awakening challenges. After converting [狐狸的凶宅], learning [落叶归根] turns Murder House sleep into normal Sanity recovery and upgrades corpse and grave revivals; see [Skill Tree](/en/mechanics/skilltree) for all nodes and awakening conditions.

## Detachment, Murder House & Core Gear {#settling-in}

<div class="section-lead">

[灵魂出窍] paired with map right-click teleportation supports cross-map scouting and returning home; [狐狸的凶宅] acts as a permanent teleport anchor and crafting station for [电锯惊魂], [芒芒的墓碑], and upgraded collars.

</div>

### Out of Body Scouting & Map Teleport {#用一次出窍摸清路线}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/ghost-map-teleport.webm" caption="Right-clicking the map to teleport after detaching and reviving at a grave (Returning to Roots preserves the grave)" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

When scouting Lunar Island, swamps, or Cave Ruins branches, you can detach as a ghost:

1. In a **safe, out-of-combat spot**, press <kbd>C</kbd> twice to confirm [灵魂出窍]: your items stay equipped, ghost speed doubles (**2×**), and you reveal map fog directly.
2. When done, open the map and **right-click your [芒芒的尸体] (or an established [狐狸的凶宅] or [芒芒的坟墓]) on the map and confirm to teleport straight there**.
3. **Haunt your [芒芒的尸体] to revive**.

Voluntary detachment adds no [灵魂震荡], though like normal death it adds [灵魂裂痕] that temporarily lowers max Soul (up to **75%** cumulative from deaths, mended gradually via [灵魂池]; activating [魂墙(技能)] prevents death-caused rifts).

</div>
</div>

::: warning Avoid leaving corpses where lunar or shadow energy is active
Leaving a new [芒芒的尸体] in the Ruins, on Lunar Island, or on a Full or New Moon night can trigger [位面寄生] and turn it directly into a boss. Detach on safe, ordinary ground when scouting; see [parasitism factors](/en/mechanics/enemies#寄生概率因素).
:::

<details class="archive-disclosure">
<summary>Reviving and escaping after an accidental death</summary>

Haunting your corpse directly after an accidental death applies [灵魂震荡], temporarily lowering stat caps, movement speed, and attack/work efficiency; if your corpse is surrounded, you can right-click [狐狸的凶宅] or a [芒芒的坟墓] on the map to teleport home first.

If [死亡回归] is off cooldown, press <kbd>X</kbd> as a ghost and revive within **10 seconds** to clear [灵魂震荡] and gain [再一次的机会] (**7-day** default cooldown, shorter on Normal). Eating a `Telltale Heart` also clears Shock immediately; see [Character Mechanics: Death & Revival](/en/mechanics/core#death-revival).

</details>

### Fox's Murder House {#建家后-转化狐狸的凶宅}

Haunting an unburnt ordinary `Tent` while a ghost converts it into [狐狸的凶宅] (before your first conversion, nearby shelters glow warmly while you are a ghost, though only an ordinary Tent converts):

- **Ghost map-teleport point**: Ghost Mangem can right-click the Murder House directly on the map to teleport back to camp after scouting or dying far away.
- **Exclusive crafting tab**: Stand nearby to craft [电锯惊魂], [芒芒的墓碑], [芒式修补], and tier-three collars.
- **Sanity aura & sleeping rules**: Its aura **restores Sanity for Mangem only while draining other characters nearby**; **sleeping inside drains Sanity until you learn [落叶归根]** (which switches it to normal Sanity recovery), so place it apart from shared tents in co-op.

### Seal Collar, Dreadsaw & Exclusive Dishes {#有材料后-先升级项圈}

<div class="archive-stack-table">

| Gear | Station & Base Recipe | Function & Upgrade Paths |
| :--- | :--- | :--- |
| **Seal Collar Lv.II** | Science Machine: Lv.I Collar × **1** + Beefalo Wool × **2** + Silk × **2** + Bunny Puff × **1** | Never loses durability and **halves both Beast-exit Sanity cost and collar-removal Health loss**; upgrades further at [狐狸的凶宅] with Lunar Island or Ruins materials: [封印项圈-凝神] removes Beast-exit Sanity cost, while [恐惧具象·封印项圈] removes collar-removal Health loss and spends Sanity to restore Soul |
| **[电锯惊魂]** | [狐狸的凶宅]: Electrical Doodad × **1** + Frazzled Wires × **2** + Scrap × **3** + Nightmare Fuel × **6** | Never vanishes at zero durability (mended with Nightmare Fuel): chops trees at **2.5×** efficiency, splits large Meat or Fish into **2** Morsels / Fish Morsels for flexible cooking, and butchers [芒芒的尸体] into limbs; can also be fed three boss drops for permanent stacked upgrades |

</div>

Raw limbs butchered from corpses cook into **5** exclusive Crock Pot dishes (all compatible with Warly seasonings): [红烧芒肘] for work efficiency, [热心肠血冻] to lock body temperature in winter and summer, [星期四特惠套餐] to carry heavy objects without slowing, [烤全芒] for heavy Soul and Hunger recovery, and [凉拌脑花] to invert insanity and enlightenment checks (see [Items & Food](/en/mechanics/items#料理配方)). With Thulecite and a Purple Gem, you can also craft [芒芒的墓碑] to bury a corpse into [芒芒的坟墓]—preserving limbs and dishes long-term, offering a Shock-free revival anchor, and supplying shared boss-follower slots.

## Exclusive Bosses & Core Drops {#bosses-and-followers}

<div class="section-lead">

Both [芒伊月] and [荒尹沐] awaken when a [芒芒的尸体] undergoes [位面寄生]; before Lunar or Shadow Rifts open in the world, neither boss has **planar entity resistance**, so you don't need to wait for rifts to challenge them (active rifts grant extra buffs).

</div>

Place [芒芒尸体的设计图] beforehand to read local parasitism tendency by its silhouette color (dark purple favors shadow, ice white favors lunar, blue will not parasitize); placing a lit `Queen's Torch` beside a corpse blocks or aborts shadow parasitism, while right-clicking a corpse with a fully corrupted `King's Staff` starts the shadow parasitism countdown directly.

::: warning Core drops depend on which shard you fight in
- **[被囚禁的虚影]** drops only when defeating [芒伊月] on the **Surface (outside Caves)**.
- **[无主的先驱]** drops only when defeating [荒尹沐] in the **Caves**.

Defeating either boss in the opposite shard drops extra `Nightmare Fuel` instead of the core item; once a corpse becomes a boss, that shard enters a [位面封锁] cooldown (Forest and Caves tracked separately). <span class="heimu" title="You know too much">Not that anything stops you from fighting them off-shard just for practice, of course.</span>
:::

### Surface Boss: Mangelune (Imprisoned Gestalt) {#想要便于携带的战斗随从-芒伊月}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/tjjg_web.webm" caption="Mangelune's Triple Strike and Orbital Laser" width="320px" :manual="true" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

[芒伊月] is a pure lunar boss: Phase One zones with ground [虚影侵蚀区] and tracking [月能激光] (which you can bait into hurting her too); once her Phase One HP bottoms out, she becomes invincible inside a suppression field to recover before rising into Phase Two with rapid melee ([三连击] and [跳劈]) and [天基激光].

Keep two mechanics in mind on your first fight: **melee hits while she pauses to regroup or catches her breath can trigger a sweeping counterattack; emptying her Phase Two HP starts a 54-second near-death countdown—intercept incoming [修复型虚影] so her HP stays below 30% when the timer ends to defeat her.** Full guide: [Mangelune](/en/mechanics/yue#def-芒伊月).

Surface kills always drop [被囚禁的虚影]. Once used to revive [友善的芒伊月], she fires wisps from range and calls targeted laser support, and within **30 units** you can store her inside her token [光辉意志] via [蒙召] for travel.

</div>
</div>

### Cave Boss: Mangmire (Hostless Herald) {#想要兼顾劳作与战斗的随从-荒尹沐}

[荒尹沐] awakens from a shadow ritual circle: Phase One flanks with shadows and blinks away invincibly after taking several direct hits; Phase Two splits head and body (**victory depends on the floating head's HP—hitting the body transfers half damage to the head**), firing charged head volleys to stack [魂魄刻印] on you so [鬼火] relaying between the head, body, and shadows detonate them for heavy burst. A lit `Queen's Torch` within **10 units** directly burns incoming healing [编织梦魇]. Full guide: [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

Cave kills always drop [无主的先驱] (legacy [被侵蚀的虚影] remain compatible). When used to revive [友善的荒尹沐], her **12-order** [先驱意志] wheel directs body and shadows to chop, mine, harvest, collect, or fight.

### Core Drop Uses & Follower Rules {#打赢之后-怎样获得随从}

Each core drop has two additional uses beyond reviving a follower, with different trade-offs in slot usage, upkeep, and whether you can reclaim it:

<div class="archive-stack-table">

| Drop | Available Uses | Slots, Upkeep & Reclaimability |
| :--- | :--- | :--- |
| **[被囚禁的虚影]** | ① **Revive [友善的芒伊月]**<br>② **Grow [共生亮茄]**<br>③ **Upgrade [电锯惊魂] (adds planar damage)** | • **Friendly Mangelune**: Uses a grave follower slot; fights from range so she takes less damage, healed directly with `Salt Crystals` or `Brightshade Husks` (and can be fed up to **5** `Celestial Jewels` for passive regen); **Hibernate refunds the gestalt intact, combat death loses it**.<br>• **Symbiotic Brightshade**: **Zero grave slots**; stationary guardian that tends farms, fights shadows, and slowly self-heals; **right-click reclaims the gestalt** (**1**–**2**-day cooldown; lost on combat death).<br>• **Dreadsaw Ascension**: Permanently adds max durability and planar damage (**consumed permanently**). |
| **[无主的先驱]** | ① **Revive [友善的荒尹沐]**<br>② **Craft [替身面具]**<br>③ **Upgrade [电锯惊魂] (converts to planar)** | • **Friendly Mangmire**: Uses a grave follower slot; runs **12** work/combat orders, but active labor and combat drain HP via [暗影负载] (pausing labor at low HP), healed with `Salt Crystals` or `Dreadstone`; **Hibernate refunds the herald intact, combat death loses it**.<br>• **Understudy's Masque**: **Zero grave slots**; consumes the herald to convert a vanilla mask (**cannot reclaim the herald**, though masques with spare uses can Infect other masks); grants planar buffs and daily self-healing with no healing items needed.<br>• **Dreadsaw Roar-Drive**: Converts physical damage to planar and boosts fuel charging (**consumed permanently**). |

</div>

When giving a drop to a ground [芒芒的尸体] to revive a follower (requiring an intact [芒芒的坟墓] in that shard for a shared slot), note three common rules:

1. **Wheel tooltip detail**: Under `ESC → Options → Mangem Mod Settings`, switching Wheel Tooltips from Simple to **Detailed** shows full order costs and effects on hover; left-click the follower or token to inspect live HP and stance.
2. **Hibernate refund vs. combat death**: Ordering "Hibernate" on the wheel (or haunting the token as a ghost) returns the follower to a corpse and refunds the gestalt/herald and worn gear; **if a follower's HP reaches zero in combat, both the core drop and bound token are permanently lost**.
3. **Standby behavior difference**: In "Combat (Standby)", [友善的芒伊月] still defends you while following and clears shadow creatures; **[友善的荒尹沐] stays completely peaceful in "Combat (Standby)" and will not auto-defend you**—click empty ground to toggle "Combat (Alert)" or target an enemy directly to engage. Full rules: [Followers Overview](/en/mechanics/followers#follower-lifecycle).

## More Forms & Tactical Paths {#more-to-try}

<div class="section-lead">

Below is an overview of Mangem's high-risk form, deep gear interactions, and advanced follower playstyles—jump to any dedicated page whenever a build catches your eye.

</div>

<div class="archive-cards">
<div>

**[怨灵]: Low-Sanity Burst & Lethal-Hit Buffer**

Removing your [封印项圈] enters Wraith Mode: lower Sanity scales both damage dealt and damage taken, and attacks spend Soul or Sanity to heal (pair [凉拌脑花] for [理智反转] control). Lethal hits hold you at **1 HP** by spending Soul and then Sanity to absorb overflow; the [怨灵光轮] behind you (**1**–**4** wisps) shows how many backup layers remain, and running empty is still fatal. See [Wraith Mode](/en/mechanics/core#def-怨灵).

</div>
<div>

**[电锯惊魂] 8 Forms & [分头行动]**

Feed a non-cooling [被囚禁的虚影], `Shadow Atrium`, and [无主的先驱] in any order to combine up to **8** Dreadsaw forms (planar damage, mark bursts, combo ramp-up); right-click to start [分头行动] so your body works or fights independently, and learn [魂魄逸散] to unlock direct body control via [身体力行]. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).

</div>
<div>

**[引导信标]: Enlightened Crown Airdrop Support**

Activate [死体精通] and equip `Enlightened Crown` on [友善的芒伊月] to switch her token to an **8-slot** tactical wheel—channel nearby to charge targeted lasers, airstrikes, gestalt reinforcements, and exclusive temporary armor drops; crafting more unique gear types shortens cooldowns, lowers Soul costs, and boosts damage. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).

</div>
<div>

**[魂魄棋手]: Sage's Masque Shadow Formation**

Activate [死体精通] and equip `Sage's Masque` on [友善的荒尹沐] to command **4** invincible shadows across **10** orders—stacking marks, volleying, swapping positions, and chain-detonating (preparing wisps faster at low HP); scales with unique Resurrected Types defeated (such as lunar-mutated and shadow-parasitized creatures) to cut cooldowns and unlock planar damage. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#def-魂魄棋手).

</div>
<div>

**[共生亮茄] & Depressed Brightshade**

Plant a non-cooling [被囚禁的虚影] into land flora for a stationary guardian: waters and fertilizes nearby farm tiles each morning, intercepts shadow threats, and fires spores that weaken wild Brightshades into [致郁亮茄]; reclaim cooldowns can also be cleared early with [芒式修补]. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#共生亮茄).

</div>
<div>

**[替身面具]: Recruiting Vanilla Creatures**

Convert **18** vanilla masks with [无主的先驱] into a **10**-use [替身面具] (supports Infect durability splitting) and place it on **17** creature types—Pigs, Merms, Bunnymen, Rock Lobsters, Spiders, and more—for planar buffs and steady regen (up to **10** per player by default, kept across character swaps). See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具).

</div>
</div>

For exact formulas, all dish seasonings, vanilla gear synergies, [本源协调], or the full ink status bar registry, consult [Character Mechanics](/en/mechanics/core), [Equipment](/en/mechanics/equipment), [Items & Food](/en/mechanics/items), [Status Effects](/en/mechanics/statuses), and [Skill Tree](/en/mechanics/skilltree).
