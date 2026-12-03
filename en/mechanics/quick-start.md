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

**[兽化] excels at high mobility and barehanded combat.** Shifting lets you outrun a `Walking Cane` or `Cobblestones` barehanded (**+35%** move speed) with innate damage reduction, leap across narrow creeks and terrain obstacles, eat raw meat, and land near-instant barehanded combos (each claw close to a `Spear`), while learning [野兽体质] adds barehanded chopping and mining; the trade-offs are faster Hunger drain, no held tools or torches, no armor mitigation from worn head or body gear, and Hunger/Sanity costs when shifting in or out of [兽化].

**[灵魂出窍] lets you scout across terrain as a ghost and teleport via the map.** Voluntarily detaching turns you into a **2×**-speed ghost without dropping gear (unlike vanilla deaths, it keeps map fog exploration active and never starts the "everyone dead" world-reset timer), letting you fly straight over ocean or Cave abysses and right-click your [芒芒的尸体] or [狐狸的凶宅] on the map to teleport; the catch is stacking [灵魂裂痕] that temporarily lowers part of your max Soul, and a new corpse left where lunar or shadow energy is active—or on a Full or New Moon night—can mutate into a boss.

**Core camp structure, Dreadsaw dishes, and progression-scaling bosses.** Haunting an ordinary `Tent` as a ghost converts it into [狐狸的凶宅] (providing passive camp Sanity regen, durability-free sleeping, ghost teleportation, and an exclusive crafting station), unlocking upgraded collars and [电锯惊魂]—which makes full use of meat ingredients by splitting large meat and dismantling corpses for **5** signature dishes, while scaling to a high planar-damage ceiling once upgraded late-game. Both mechanically distinct exclusive bosses can be challenged in the early-to-mid game once prepared, letting you claim [友善随从], [共生亮茄], [替身面具], and Dreadsaw upgrades ahead of schedule; once world rifts open, they scale up accordingly to stay challenging, with optional extra enhancement toggles in server settings for different runs.

**Built-in Second Person guidance, a persistent keybar, and an ink status bar.** The bar above the top-left of your inventory updates skill keybinds for your current form, the ink status bar tracks buffs and cooldowns, and key mechanics trigger short pop-up hints (important ones are echoed to chat for review); customize keys, wheel tooltips, and audiovisuals anytime under `ESC → Options → Mangem Mod Settings` (see [Interface, Keys & Guide](/en/mechanics/interface)).

::: tip Recommended settings for your first run
When creating a world, consider the **Normal** preset: it enables the "Modern" Beast cadence by default for faster combos while holding the attack key, disables low-Sanity [嘲讽], lowers form-shift costs and death penalties, and keeps [技能局内觉醒] and [潜伏恐惧]. For a relaxed learning run, **Casual** also turns off awakening and Lurking Terror while boosting character and follower sustain.

"Normal" and "Default" are separate presets; see [Server Settings: Difficulty Presets](/en/mechanics/settings#难度预设) for the full comparison.
:::

## Core Survival & Beast Form {#starting-out}

<div class="section-lead">

Because baseline human form hits weakly (**0.5**× damage), heading out to explore or fight usually means shifting into [兽化] or removing your collar for [怨灵]; requiring no crafted weapons while offering fast movement, terrain leaps, innate damage reduction, and raw-meat eating, [兽化] handles almost all early-game scouting and combat at low cost.

</div>

Default base caps are **75 Health, 150 Hunger, 200 Sanity, and 150 Soul** (Normal gives **100** Health, **300** Soul, and **175** for both Hunger and Sanity), paired with a **14-slot** inventory (vanilla characters have 15) and a dedicated [封印项圈] slot. Baseline human form (mounted attacks are halved too—weaker than Wendy or Wes, so a fresh `Ham Bat` hits softer than a single shifted claw) carries no extra Hunger drain or gear restrictions, suiting conserving food and crafting at camp, holding a Torch at night, or wearing armor to tank hits. Your starting Lv.I collar never conflicts with helmets or hats and suppresses [怨灵] while worn; removing it deducts a chunk of current Health (**always leaving at least 1 Health, so taking it off at low HP cannot kill you**) and enters high-risk, high-burst [怨灵], so on your first run you can keep the collar on and start with [兽化].

### Beast Form Controls & Limits {#先试一次兽化}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/combat-attack-rhythm.webm" caption="Comparing Beast Form attack cadences" width="280px" :manual="true" :intrinsic-width="660" :intrinsic-height="450" />

<div class="archive-copy">

Pressing <kbd>V</kbd> shifts into [兽化], restoring a **1.0** attack multiplier with nearly instant claw startup (easily interrupting Spider or Hound lunges) and per-claw damage close to a `Spear`; press <kbd>R</kbd> to [跳跃] across narrow creeks and terrain obstacles or reposition. Under default "On (Adaptive)" controls, **standing still and pressing <kbd>R</kbd> leaps toward the cursor while automatically blocking accidental leaps into ocean or void, whereas pressing <kbd>R</kbd> while moving leaps straight forward in your facing direction with no landing check**—be mindful near coastlines or Cave abyss edges (you can switch jump modes or bind a dedicated cursor-jump key in mod settings).

Beast Form offers two attack cadences that the host can switch in [Server Settings](/en/mechanics/settings#stats-and-beast): **"Modern" mode** (Normal default) chains claws faster while holding the attack key—easier on your hands, with slightly shorter reach and a slightly lower ceiling—whereas **"Classic" mode** (Default preset) reaches farther and hits a higher ceiling when paired with manual walk-canceling and [分头行动], at the cost of chaining slower while holding the attack key and requiring more manual input (inside a `Dragonfly` "hit 6, walk 1" window, manual walk-canceling peaks at **12 claws** in both modes).

[兽化] **cannot use hand equipment, and allowed open-top headgear, backpacks, amulets, `Rain Coat`, or `Floral Shirt` provide no armor mitigation** (closed-top hats like `Football Helmet`, `Winter Hat`, `Beefalo Hat`, and heavy winter coats automatically unequip upon shifting). [兽化] also carries innate winter warmth and summer heat sensitivity—like a milder version of Wilson's Beard—so pairing `Rabbit Earmuffs` or a `Thermal Stone` keeps you warm in winter while an `Eyebrella` covers rain and heat in summer. Even with **65%** innate damage reduction (higher on Normal), having no armor to share hits means **75** default Health gives less than a third of the effective durability of a Wilson in a `Log Suit`—taking two `Deerclops` swipes leaves you frozen at critical HP and the third kills you (Normal only survives two or three more), so rely on speed and [跳跃] to kite heavy blows rather than facetanking.

Entering and leaving [兽化] each cost a percentage chunk of max Hunger and Sanity (**20%** each by default, halved on Normal, with a Lv.II collar halving the exit Sanity cost again). Grouping scouting, gathering, or fighting into a single [兽化] stretch cuts down on back-and-forth switching costs.

</div>
</div>

### Food: Raw Meat, Prowling & Stashing {#食物-让打猎接上补给}

Natural Hunger drain in [兽化] is **2×** normal (**1.5×** on Normal). [兽化] can eat raw meat directly; pressing <kbd>X</kbd> toggles [捕猎姿态], letting you catch Rabbits and other critters or pounce birds barehanded with no skill prerequisites (learning [隐藏本能] raises catch odds, stops spooking critters starting at tier two, and auto-attempts catches on nearby prey when landing safely from a Prowl leap).

Eating ordinary food in [兽化] skips direct Health or Sanity losses, though eating negative-stat foods or mushrooms can still trigger brief [食物中毒] (stat drain, slowing, and a tinted screen).

Hold spare food on the cursor and **right-click the ground** to [藏食物] barehanded right from the start in a [坑洞] that slows spoilage by **75%** (matching a `Salt Box`, or **2×** the preservation duration of a regular `Ice Box`). Holes last **1** day by default, or **2** days with [野兽体质], then pop the food back onto the ground; shifting back to human form around camp or when food is scarce restores normal Hunger drain.

### Light: Dedicated Collar Slot & Night Protection {#照明-夜晚扎营和试胆大会}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" src="/videos/soul-light-night-dodge.webm" caption="Light of the Otherworld blocking Charlie's night attack" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="384" />

<div class="archive-copy">

**[兽化] cannot hold a Torch or Lantern, and unskinned `Miner Hat` or `Moggles` also automatically unequip upon shifting because they cover her ears** (only `Moggles` with a vanilla open-top skin stay wearable; see the full [Beast equipment whitelist](/en/mechanics/core#beast-equipment)). On early nights, shift back to human form to hold a Torch, wear a `Miner Hat` alongside your collar while keeping your hand slot free, or camp by a fire to cook meat and prototype recipes for Sanity; mobile [兽化] lighting relies on `Magiluminescence` in the body slot, `Enlightened Crown`, or the night-protection skills below.

In the skill tree, [融魂术] → [彼世的光芒] adds another layer of night protection: once active, it **blocks 1 Charlie night attack every 40 seconds** and makes your skill [鬼火] and [魂魄刻印] emit light (pair with [四象离魂] <kbd>G</kbd> later for orbiting mobile light). By default it requires dodging Charlie's night warnings to complete [技能局内觉醒]; see [Skill Tree](/en/mechanics/skilltree).

</div>
</div>

### Sanity & Recovery: Soul-to-Health Conversion {#理智和受伤-规划好每一步}

Alongside picking flowers, prototyping recipes, and sleeping, killing shadow creatures is a major way to recover Sanity. Low Sanity can spawn the **850**-Health exclusive shadow [潜伏恐惧]: although tougher than ordinary shadows and hostile if approached even before you go insane, **defeating it restores far more Sanity than regular shadow creatures and drops multiple `Nightmare Fuel`** (even more Sanity with [幽灵体质]), turning it into an efficient low-Sanity recovery target once you know its pattern. In addition, the **Default** preset periodically triggers [嘲讽] below **50%** Sanity to draw nearby aggro (**Normal** disables Taunt), and Pigs treat [兽化] as a monster until you learn [隐藏本能].

Her exclusive resource [灵魂值] serves three main combat and survival roles: **automatically spending Soul out of combat to slowly heal you**, **buffering lethal hits and healing on hit in [怨灵]**, and **sustaining orbiting wisps from [四象离魂], [分头行动], and certain follower skills**. You refill Soul in combat through [顷刻炼化] (barehanded hits on souled foes) and [融魂术] (killing medium-to-large souled creatures like Pigs or Tallbirds); eating healing food like `Pierogi` at full Health also banks a share of the overflow into the [灵魂池] to gradually convert into Soul (learning [休养死息] speeds up both out-of-combat healing and overflow conversion into Soul).

### Common Starter Skill Directions {#基础加点-先考虑这几个方向}

<div class="archive-stack-table">

| Skill | What It Does | Watch Out For |
| :--- | :--- | :--- |
| [顷刻炼化] | Restores Soul on barehanded hits against souled foes, sustaining [兽化] combat | No effect on soulless targets such as Clockworks |
| [休养死息] | Raises two-way conversion efficiency between Health and Soul | Speeds up both out-of-combat healing and converting overflow healing into Soul |
| [逐渐麻木] | Softens continuous Sanity changes from monster auras, dusk, and night | Also weakens positive Sanity auras (instant food Sanity is unaffected); raises both damage dealt and damage taken in [怨灵] |
| [精准度“优化”] | Speeds up [兽化] harvesting, raises barehanded damage, and unlocks [野兽体质] | Slows crafting speed while in [兽化]; tier three saves a swing per ordinary Spider on default stats |
| [野兽体质] | Unlocks barehanded chopping/mining in [兽化], shorter [跳跃] hang-time, and two-day stash holes | Each claw works at **40%** efficiency, but swings twice as fast as a regular Axe or Pickaxe—matching basic tool clear times without wearing down tools or using your hand slot |

</div>

None of these nodes require awakening challenges. After converting [狐狸的凶宅], learning [落叶归根] turns Murder House sleep into normal Sanity recovery and upgrades corpse and grave revivals; see [Skill Tree](/en/mechanics/skilltree) for all nodes and awakening conditions.

## Detachment, Murder House & Core Gear {#settling-in}

<div class="section-lead">

Early on, [灵魂出窍] lets you fly across oceans and abysses to scout the map without dropping your items; once settled, converting an ordinary `Tent` into [狐狸的凶宅] establishes a camp hub for Sanity recovery and teleportation while unlocking core gear and exclusive dishes.

</div>

### Out of Body Scouting & Map Teleport {#用一次出窍摸清路线}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/ghost-map-teleport.webm" caption="Right-clicking the map to teleport after detaching and reviving at a grave (Fallen Leaves Return to Roots preserves the grave)" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

When scouting Lunar Island, swamps, or Cave Ruins branches, you can detach as a ghost:

1. In a **safe, out-of-combat spot**, press <kbd>C</kbd> twice to confirm [灵魂出窍]: your items stay equipped, and you become a **2×**-speed ghost flying straight across ocean and terrain obstacles while keeping map fog exploration active (unlike vanilla deaths).
2. When done, open the map and **right-click your [芒芒的尸体] (or an established [狐狸的凶宅] or [芒芒的坟墓]) on the map and confirm to teleport straight there**.
3. **Haunt your [芒芒的尸体] to revive**.

Voluntary detachment adds no [灵魂震荡] weakness on revival—it only stacks [灵魂裂痕] like a normal death to temporarily lower part of your max Soul (eating healing food at full Health banks overflow into the [灵魂池], which repairs rifts **1:1** first over time).

</div>
</div>

::: warning Avoid leaving new corpses in high-energy zones or on Full/New Moon nights
[位面寄生] **rolls only once at the exact moment a corpse spawns**: an older corpse left on safe camp ground during the day will never spontaneously turn into a boss even if it remains through a Full or New Moon night; simply avoid leaving a new [芒芒的尸体] in the Ruins, on Lunar Island, or during a Full or New Moon night (see [parasitism factors](/en/mechanics/enemies#寄生概率因素)).
:::

<details class="archive-disclosure">
<summary>Reviving and escaping after an accidental death</summary>

Haunting your corpse directly after an accidental death applies [灵魂震荡], temporarily lowering stat caps, movement speed, and attack/work efficiency; if your corpse is surrounded, you can right-click [狐狸的凶宅] or a [芒芒的坟墓] on the map to teleport home first.

If [死亡回归] is off cooldown, press <kbd>X</kbd> while in ghost form and revive within **10 seconds** to clear [灵魂震荡] and gain [再一次的机会] (**7-day** default cooldown, shorter on Normal). Eating a `Telltale Heart` also clears Shock immediately; see [Character Mechanics: Death & Revival](/en/mechanics/core#death-revival).

</details>

### Fox's Murder House {#建家后-转化狐狸的凶宅}

Once settled, haunting an unburnt ordinary `Tent` as a ghost converts it into the **indestructible** [狐狸的凶宅], serving four core camp roles:

- **Passive camp Sanity aura**: Simply cooking or sorting chests beside the Murder House steadily restores Sanity for Mangem (the aura drains Sanity from other characters, so place it apart from teammates' living areas in co-op).
- **Durability-free sleeping tent**: Sleeping restores Health as usual without consuming structure durability, though **sleeping inside drains Sanity until you learn [落叶归根]**, which switches it to normal Sanity recovery.
- **Ghost map-teleport & revival anchor**: Whether scouting afar or after an accidental death, ghost Mangem can right-click the Murder House on the map to teleport home; at **≥ 95%** current [灵魂值], haunting it directly spends all Soul to revive on the spot (leaving your original corpse intact).
- **Exclusive crafting station**: Stand nearby to unlock [电锯惊魂], [芒芒的墓碑], [芒式修补], and tier-three collar branches.

### Seal Collar, Dreadsaw & Exclusive Dishes {#有材料后-先升级项圈}

<div class="archive-stack-table">

| Gear | How to Unlock | Role & Upgrade Paths |
| :--- | :--- | :--- |
| **Seal Collar Lv.II** | Science Machine: upgrade your starting collar with Beefalo Wool, Silk, and a Bunny Puff | Never loses durability and **halves both the Sanity cost of leaving [兽化] and the Health cost of taking off your collar into [怨灵]**; upgrades into tier-three branches at [狐狸的凶宅] with Lunar Island or Ruins materials: [封印项圈-凝神] removes the Sanity cost of leaving Beast Form, while [恐惧具象·封印项圈] removes the Health cost of taking off your collar and spends Sanity to restore Soul |
| **[电锯惊魂]** | [狐狸的凶宅]: craft with Electrical Doodad, Nightmare Fuel, and `Scrap` / `Frazzled Wires` scavenged from surface `Junk Piles` | Never vanishes at zero durability (mended with Nightmare Fuel): combines `Moon Glass Axe`-speed **2.5×** tree chopping, splitting Meat or `Raw Fish` into **2** `Morsels` / `Fish Morsels` to double Crock Pot fillers (for `Meatballs` or `Pierogi`), and dismantling corpses into limbs; feeding three boss drops late-game permanently stacks upgrades to a high planar-damage ceiling |

</div>

You don't need deaths to stockpile [芒芒的尸体] for cooking or followers—craft one directly in your Character crafting tab with `Morsels` and `Nightmare Fuel` with no crafting station required (or revive at a Murder House or grave after detaching to keep the original corpse). Butchered raw limbs cook into **5** exclusive Crock Pot dishes built around everyday needs: [红烧芒肘] for work efficiency, [热心肠血冻] to lock body temperature in winter and summer, [星期四特惠套餐] to carry heavy objects without slowing, [烤全芒] for heavy Soul and Hunger recovery, and [凉拌脑花] to invert insanity and enlightenment checks (see [Items & Food](/en/mechanics/items#料理配方)). Mid-game, combine Thulecite and a Purple Gem to craft [芒芒的墓碑] and bury a corpse into [芒芒的坟墓]—primarily **preserving limbs and signature dishes long-term while providing the required follower slots for both friendly bosses** (and serving as a Shock-free revival point, though haunting it before learning [落叶归根] consumes the grave).

## Exclusive Bosses & Core Drops {#bosses-and-followers}

<div class="section-lead">

Both [芒伊月] and [荒尹沐] awaken when a [芒芒的尸体] undergoes [位面寄生], playing as pattern- and footwork-driven exclusive bosses: neither has **planar entity resistance** before world rifts open, so you can challenge them in the early-to-mid game once prepared to unlock follower and gear rewards early; once world rifts open, they gain matching enhancements to stay challenging, and server settings offer optional extra enhancement toggles for varied runs.

</div>

A crafted [芒芒的尸体] placed on the ground works just like a corpse left after death and **has a chance** to trigger parasitism in matching environments (standing on Lunar Island or Ruins turf raises the odds substantially): **to challenge [芒伊月] on the Surface, craft and place a corpse on Lunar Island or during a Full Moon night; to challenge [荒尹沐] in the Caves, craft and place a corpse in the Ruins or during the Nightmare Phase**. When unsure, place the zero-cost [芒芒尸体的设计图] first to confirm local tendency by its silhouette color (dark purple favors shadow, ice white favors lunar, blue will not parasitize).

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

Surface kills always drop [被囚禁的虚影]. Once used to revive [友善的芒伊月], she fires wisps from range, calls targeted laser support, and can be stowed inside her token [光辉意志] via [蒙召] for travel.

</div>
</div>

### Cave Boss: Mangmire (Hostless Herald) {#想要兼顾劳作与战斗的随从-荒尹沐}

[荒尹沐] awakens from a shadow ritual circle: Phase One flanks with shadows and blinks away invincibly after taking several hits; Phase Two splits head and body (**victory depends on the floating head's HP—hitting the body transfers half damage to the head**), firing charged head volleys to stack [魂魄刻印] on you so [鬼火] relaying between the head, body, and shadows detonate them for heavy burst, while incoming healing [编织梦魇] should be cleared promptly with basic attacks. Full guide: [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

Cave kills always drop [无主的先驱]. When used to revive [友善的荒尹沐], her **12-order** [先驱意志] wheel directs body and shadows to chop, mine, harvest, collect, or fight.

### Core Drop Uses & Follower Rules {#打赢之后-怎样获得随从}

Each core drop has two additional uses beyond reviving a follower, with different trade-offs in slot usage, upkeep, and whether you can reclaim it:

<div class="archive-stack-table">

| Drop | Available Uses | Slots, Upkeep & Reclaimability |
| :--- | :--- | :--- |
| **[被囚禁的虚影]** | ① **Revive [友善的芒伊月]**<br>② **Grow [共生亮茄]**<br>③ **Upgrade [电锯惊魂] (adds planar damage)** | • **Friendly Mangelune**: Uses a grave follower slot; provides ranged fire support and rarely takes hits, healed for one-fifth of her Health per `Salt Crystals` or `Brightshade Husk`; **Hibernate refunds the gestalt intact, combat death loses it**.<br>• **Symbiotic Brightshade**: **Uses no grave slots**; stationary guardian that tends farms, intercepts shadow creatures, and slowly self-heals; **right-click reclaims the gestalt** (with a recharge cooldown; lost on combat death).<br>• **Dreadsaw Ascension**: Permanently adds max durability and planar damage (**consumed permanently**). |
| **[无主的先驱]** | ① **Revive [友善的荒尹沐]**<br>② **Craft [替身面具]**<br>③ **Upgrade [电锯惊魂] (converts to planar)** | • **Friendly Mangmire**: Uses a grave follower slot; runs **12** orders covering chopping, mining, harvesting, and combat—**loses no Health while idle or following**, draining slowly via [暗影负载] only during active work or combat (halting labor at one-quarter Health without dying), and a single `Salt Crystals` or `Dreadstone` sustains two shadows working continuously for nearly half a day; **Hibernate refunds the herald intact, combat death loses it**.<br>• **Understudy's Masque**: **Uses no grave slots**; consumes the herald to convert a vanilla mask (**cannot reclaim the herald**, though masques with spare uses can Infect other masks); understudy creatures gain planar buffs and daily self-healing with no healing items needed.<br>• **Dreadsaw Roar-Drive**: Converts physical damage to planar and boosts fuel charging (**consumed permanently**). |

</div>

When giving a drop to a ground [芒芒的尸体] to revive a follower (each intact [芒芒的坟墓] provides **1** shared slot, and a solo Mangem can build **2** graves to bring both followers along at once), note three common rules:

1. **Wheel tooltip detail**: Under `ESC → Options → Mangem Mod Settings`, switching Wheel Tooltips from Simple to **Detailed** shows full order costs and effects on hover; left-click the follower or token to inspect live HP and stance.
2. **Hibernate refund vs. combat death**: Ordering "Hibernate" on the wheel returns the follower to a corpse and refunds the gestalt/herald and worn gear; **if a follower's HP reaches zero in combat, both the core drop and bound token are permanently lost**.
3. **Standby behavior difference**: In "Combat (Standby)", [友善的芒伊月] still defends you while following and clears shadow creatures; **[友善的荒尹沐] stays completely peaceful in "Combat (Standby)" and will not auto-defend you**—click empty ground to toggle "Combat (Alert)" or target an enemy directly to engage. Full rules: [Followers Overview](/en/mechanics/followers#follower-lifecycle).

## More Forms & Tactical Paths {#more-to-try}

<div class="section-lead">

Below is an overview of Mangem's high-risk form, deep gear interactions, and advanced follower playstyles—jump to any dedicated page whenever a build catches your eye.

</div>

<div class="archive-cards">
<div>

**[怨灵]: Low-Sanity Burst & Lethal-Hit Buffer**

Removing your [封印项圈] enters Wraith Mode and immediately lifts human form's halved damage penalty: lowering Sanity trades equal incoming vulnerability for high burst approaching Mighty Wolfgang, while attacks spend Soul or Sanity to heal—ideal alongside [凉拌脑花] to manage Sanity via [理智反转]. Lethal hits hold you at **1** Health by spending Soul and then Sanity to absorb overflow damage; the [怨灵光轮] behind you visually tracks your remaining safety layers, and running empty is still fatal. See [Wraith Mode](/en/mechanics/core#def-怨灵).

</div>
<div>

**[电锯惊魂] Multi-Form Upgrades & [分头行动]**

Feed an off-cooldown [被囚禁的虚影], `Shadow Atrium`, and [无主的先驱] in any order to stack up to **8** upgraded forms (adding or converting planar damage, mark-detonation bursts, and ramping combo damage); right-click to start [分头行动] so your body works or fights independently, and learn [魂魄逸散] to unlock direct body piloting via [身体力行]. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).

</div>
<div>

**[引导信标]: Enlightened Crown Artillery Support**

Activate [死体精通] and equip `Enlightened Crown` on [友善的芒伊月] to turn her into a positional fire-support hub—channel beside her to call targeted lasers, area bombardments, gestalt reinforcements, and exclusive temporary armor airdrops; the more unique gear types you have personally crafted, the shorter the tactical cooldowns, lower the Soul consumption, and higher the damage. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).

</div>
<div>

**[魂魄棋手]: Sage's Masque Shadow Formation**

Activate [死体精通] and equip `Sage's Masque` on [友善的荒尹沐] to trade everyday labor for an invincible shadow formation—stacking [魂魄刻印], firing focused volleys, swapping positions, and chain-detonating Ghost Fire to lock down giant bosses; scales permanently with unique Resurrected Types defeated (such as lunar-mutated and shadow-parasitized foes) to cut cooldowns and unlock planar damage. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#def-魂魄棋手).

</div>
<div>

**[共生亮茄]: Farm Care & Camp Guardian**

Plant an off-cooldown [被囚禁的虚影] into land flora to grow a stationary guardian that uses no follower slots: automatically waters and fertilizes nearby farm tiles each morning, intercepts approaching shadow creatures, and fires spores at wild Brightshades to weaken them into manageable [致郁亮茄]. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#共生亮茄).

</div>
<div>

**[替身面具]: Recruiting Vanilla Creatures**

Transform vanilla masks with [无主的先驱] into [替身面具] (masques with spare durability can split uses onto other masks via Infect) and place them on Pigs, Merms, Bunnymen, Rock Lobsters, Spiders, and other common creatures to recruit planar-empowered, daily self-healing understudy companions without using grave follower slots. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具).

</div>
</div>

For exact formulas, all dish seasonings, vanilla gear synergies, [本源协调], or the full ink status bar registry, consult [Character Mechanics](/en/mechanics/core), [Equipment](/en/mechanics/equipment), [Items & Food](/en/mechanics/items), [Status Effects](/en/mechanics/statuses), and [Skill Tree](/en/mechanics/skilltree).
