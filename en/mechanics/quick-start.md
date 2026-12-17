---
pageClass: ink-archive
title: Quick Start
description: "Modular quick reference for Mangem Reborn: Gospel & Masque — core mechanics, Beast Form survival, detachment and Murder House gear, boss drop paths, and advanced playstyles."
outline: [2, 3]
prev: false
next:
  text: Changelog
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

This guide is for players who already know vanilla Don't Starve Together and are trying Mangem for the first time. If you played an older version and only want to review rework changes, jump straight to [Changelog](/en/mechanics/whats-new).

## Core Playstyle & Vanilla Differences {#playstyle}

**[兽化]: high-mobility barehanded combat.** Shifting raises move speed **35%** above standard vanilla characters (faster than a `Walking Cane` alone or `Cobblestones` alone), with innate damage reduction, terrain leaps across narrow creeks, raw-meat eating, and near-instant claw attacks close to a `Spear`, plus barehanded chopping and mining with [野兽体质]. The trade-offs are faster Hunger drain, no held tools or torches, no armor mitigation from head or body gear, and Hunger/Sanity costs when shifting.

**[灵魂出窍]: gear-safe ghost scouting and map teleportation.** Voluntarily detaching turns you into a ghost moving at **2× vanilla player-ghost movement speed** (faster than a living survivor holding a `Walking Cane` on `Cobblestones`), flying straight across ocean and Cave abysses while still revealing map fog and never triggering the "everyone dead" world-reset timer; open the map and right-click your [芒芒的尸体] or [狐狸的凶宅] to teleport back. The trade-off is stacking [灵魂裂痕] that temporarily lowers part of your max Soul, and leaving a new corpse in high-energy zones or on a Full or New Moon night can awaken a boss.

**Camp hub and meat-cooking system.** Haunting an ordinary `Tent` as a ghost converts it into [狐狸的凶宅], combining passive camp Sanity recovery, durability-free sleep, ghost teleportation, and an exclusive crafting station; unlocking upgraded [封印项圈] tiers and [电锯惊魂] lets you split large meat and dismantle corpses for **5** signature dishes, while scaling to a high planar-damage ceiling late-game.

**Exclusive bosses accessible by early-to-mid game.** Neither pattern-driven exclusive boss has planar entity resistance before world rifts open, letting prepared players claim [友善随从], [共生亮茄], [替身面具], and Dreadsaw upgrades ahead of schedule; once rifts open, both bosses scale up accordingly, with optional enhancement switches in server settings.

**Built-in guidance, keybar, and status HUD.** The bar above the top-left of your inventory tracks skill keys for your active form, the ink status bar displays buffs and cooldowns, the [Info Overlay](/en/mechanics/interface#info-overlay) shows `/mem` seal progress and companion inspect readouts, and key mechanics trigger "Second Person" prompts (echoed to chat). Customize keys, wheel tooltips, bond badges, and audiovisuals anytime under `ESC → Options → Mangem Mod Settings` (see [Interface, Keys & Guide](/en/mechanics/interface)).

::: tip Recommended settings for your first run
For a first run, **Standard (Default)** delivers the full solo experience. For a gentler introduction, pick **Casual**: it enables the "Modern" Beast cadence for faster hold-to-attack combos than Standard's "Classic" mode, turns off low-Sanity [嘲讽], [潜伏恐惧], and [技能局内觉醒], halves the extra materials required to upgrade tier-three collars (aside from the Lv.II collar itself), and eases form costs, death penalties, and follower sustain. For 2–4 player worlds, pick **Co-op**.

See [Server Settings: Difficulty Presets](/en/mechanics/settings#难度预设) for all 4 presets (Casual / Standard / Hard / Co-op) and Custom options.
:::

## Core Survival & Beast Form {#starting-out}

<div class="section-lead">

Baseline human form deals weak combat damage (a **0.5×** damage multiplier relative to standard vanilla survivors), so exploring and fighting mainly means shifting into [兽化] or removing your collar for [怨灵]; requiring no weapons while offering high speed, terrain leaps, innate mitigation, and raw-meat eating, [兽化] covers nearly all early scouting and combat at low cost.

</div>

<div class="archive-rules">

- **Base stats & inventory** Standard caps are **75 Health, 150 Hunger, 200 Sanity, and 150 Soul** (**100 / 175 / 200 / 200** on Casual), with a **14-slot** inventory (vanilla characters have 15) and a dedicated [封印项圈] slot separate from headwear.
- **Human form role** Melee and mounted damage are both halved (lower than Wendy or Wes, so a fresh `Ham Bat` hits softer than a single shifted claw), but normal Hunger drain and full gear access make it ideal for crafting at camp, holding a Torch at night, or tanking in armor.
- **Starting collar & removal cost** Your starting Lv.I collar suppresses [怨灵] while worn; taking it off deducts a chunk of current Health (**always leaving at least 1 Health, so low-HP removal is never fatal**) to enter high-risk, high-burst [怨灵]—keep the collar on at first and start with [兽化].

</div>

### Beast Form Controls & Limits {#先试一次兽化}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/combat-attack-rhythm.webm" caption="Comparing Beast Form attack cadences" width="280px" :manual="true" :intrinsic-width="660" :intrinsic-height="450" />

<div class="archive-copy">

Pressing <kbd>V</kbd> shifts into [兽化] and lifts human form's halved damage (restoring a **1.0×** standard damage multiplier), with **30** base damage per claw close to a `Spear` and near-instant startup (easily interrupting Spider or Hound lunges); press <kbd>R</kbd> to [跳跃] across narrow creeks and terrain obstacles or reposition.

<div class="archive-rules">

- **Jump landing protection** Under default "On (Adaptive)" controls, **pressing <kbd>R</kbd> while standing still leaps toward the cursor and blocks ocean or void landings, whereas pressing <kbd>R</kbd> while moving leaps straight ahead with no landing check**—watch your footing near coastlines or abyss edges (adjustable in local mod settings, where you can also bind a dedicated cursor-jump key).
- **Two attack cadences** Switched by the host in [Server Settings](/en/mechanics/settings#stats-and-beast): **"Modern"** (Casual default) chains claws faster while holding attack with slightly shorter reach; **"Classic"** (Standard default) reaches farther and scales higher with manual walk-canceling and [分头行动] (inside a `Dragonfly` "hit 6, walk 1" window, manual walk-canceling peaks at **12 claws** in both modes).
- **Equipment & seasonal insulation** [兽化] **cannot use hand items, and allowed open-top headgear, backpacks, amulets, `Rain Coat`, or `Floral Shirt` grant no armor mitigation** (closed-top hats like `Football Helmet`, `Winter Hat`, `Beefalo Hat`, and heavy winter coats unequip on shift). Innate winter warmth and summer heat sensitivity act like a mild Wilson's Beard—pair `Rabbit Earmuffs` or a `Thermal Stone` in winter and an `Eyebrella` in summer.
- **Effective durability benchmark** Despite **65%** innate mitigation (**75%** on Casual), having no armor to share damage leaves **75** standard Health with under a third of the effective durability of a Wilson in a `Log Suit`—two `Deerclops` swipes leave you frozen at critical HP and the third kills you (Casual survives only two or three more), so kite heavy hits with speed and [跳跃].
- **Shift cost** Entering [兽化] spends **20%** of max Hunger and leaving [兽化] spends **20%** of max Sanity (**10%** each on Casual, with a Lv.II collar halving the exit Sanity cost again); batch scouting, gathering, or combat into one shift to save stats.

</div>

</div>
</div>

### Food: Raw Meat, Prowling & Stashing {#食物-让打猎接上补给}

Natural Hunger drain in [兽化] is **2×** normal (**1.5×** on Casual). [兽化] can eat raw meat directly; pressing <kbd>X</kbd> toggles [捕猎姿态], letting you catch Rabbits and other critters or pounce birds barehanded with no skill prerequisites (learning [隐藏本能] raises catch odds, stops spooking critters starting at tier two, and auto-attempts catches on nearby prey when landing safely from a Prowl leap).

Eating ordinary food in [兽化] skips direct Health or Sanity losses, though eating negative-stat foods or mushrooms can still trigger brief [食物中毒] (stat drain, slowing, and a tinted screen).

Hold spare food on the cursor and **right-click the ground** to [藏食物] barehanded right from the start in a [坑洞] that slows spoilage by **75%** (matching a `Salt Box`, or **2×** the preservation duration of a regular `Ice Box`). Holes last **1** day by default, or **2** days with [野兽体质], then pop the food back onto the ground; shifting back to human form around camp or when food is scarce restores normal Hunger drain.

### Light: Dedicated Collar Slot & Night Protection {#照明-夜晚扎营和试胆大会}

<div class="archive-illustrated is-compact">

<MediaCard position="inline" src="/videos/soul-light-night-dodge.webm" caption="Light of the Otherworld blocking Charlie's night attack" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="384" />

<div class="archive-copy">

**[兽化] cannot hold a Torch or Lantern, and unskinned `Miner Hat` or `Moggles` automatically unequip on shift because they cover her ears** (only `Moggles` with a vanilla open-top skin stay wearable; see [Beast equipment limits](/en/mechanics/core#beast-equipment)). On early nights, shift back to human form to hold a Torch, wear a `Miner Hat`, or cook and prototype by a fire for Sanity; mobile [兽化] light comes from `Magiluminescence`, `Enlightened Crown`, or the night skills below.

In the skill tree, [融魂术] → [彼世的光芒] adds another layer of night protection: once active, it **blocks 1 Charlie night attack every 40 seconds** and makes your skill [鬼火] and [魂魄刻印] emit light (pair with [四象离魂] <kbd>G</kbd> later for orbiting mobile light). By default it requires dodging Charlie's night warnings to complete [技能局内觉醒]; see [Skill Tree](/en/mechanics/skilltree).

</div>
</div>

### Sanity & Recovery: Soul-to-Health Conversion {#理智和受伤-规划好每一步}

Alongside picking flowers, prototyping recipes, and sleeping, defeating shadow creatures is a major way to restore Sanity. Low Sanity can spawn the **850**-Health exclusive shadow [潜伏恐惧]: approaching it draws aggro even before you go insane, **but defeating it restores far more Sanity than regular shadows and drops multiple `Nightmare Fuel`** (even more Sanity with [幽灵体质]), making it an efficient recovery fight once learned.

On **Standard**, dropping below **50%** Sanity periodically triggers [嘲讽] to draw nearby aggro (**Casual** disables both Taunt and Lurking Terror); Pigs also treat [兽化] as a monster until you learn [隐藏本能].

Her exclusive resource [灵魂值] powers both sustain and active skills:

<div class="archive-rules">

- **Four practical uses** Automatically heals you out of combat; absorbs lethal hits and heals on attack in [怨灵]; fires ranged [鬼火] on right-click (usable while holding regular weapons or tools); and fuels orbiting wisps from [四象离魂], [分头行动], and select follower skills.
- **Three ways to refill** Gain Soul in combat via [顷刻炼化] (barehanded hits on souled targets) and [融魂术] (killing medium-to-large souled creatures like Pigs or Tallbirds); eating healing food like `Pierogi` at full Health also stores overflow healing in the [灵魂池] to convert gradually into Soul ([休养死息] speeds up both out-of-combat healing and Soul Pool conversion).

</div>

### Common Starter Skill Directions {#基础加点-先考虑这几个方向}

<div class="archive-stack-table">

| Skill | What It Does | Watch Out For |
| :--- | :--- | :--- |
| [顷刻炼化] | Restores Soul on barehanded hits against souled foes, sustaining [兽化] combat | No effect on soulless targets such as Clockworks |
| [休养死息] | Raises two-way conversion efficiency between Health and Soul | Speeds up both out-of-combat healing and converting overflow healing into Soul |
| [逐渐麻木] | Softens continuous Sanity changes from monster auras, dusk, and night | Also weakens positive Sanity auras (instant food Sanity is unaffected); raises both damage dealt and damage taken in [怨灵] |
| [精准度“优化”] | Speeds up [兽化] harvesting, raises barehanded damage, and unlocks [野兽体质] | Slows crafting speed while in [兽化]; tier three saves a swing per ordinary Spider on default stats |
| [野兽体质] | Unlocks barehanded chopping/mining in [兽化], shorter [跳跃] hang-time, and two-day stash holes | Each claw performs **40%** of a regular `Axe` or `Pickaxe` swing's work, but swings at **2×** the rate of standard chopping or mining—matching basic tool clear times without wearing down tools or using your hand slot |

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

1. In a **safe, out-of-combat spot**, press <kbd>C</kbd> twice to confirm [灵魂出窍]: your items stay equipped, and you become a ghost with **2× vanilla player-ghost movement speed**, flying straight across ocean and terrain obstacles while keeping map fog exploration active (unlike vanilla deaths).
2. When done, open the map and **right-click your [芒芒的尸体] (or an established [狐狸的凶宅] or [芒芒的坟墓]) on the map and confirm to teleport straight there**.
3. **Haunt your [芒芒的尸体] to revive**.

Voluntary detachment adds no [灵魂震荡] weakness on revival—it only stacks [灵魂裂痕] like a normal death to temporarily lower part of your max Soul (eating healing food at full Health banks overflow into the [灵魂池], which repairs rifts **1:1** first over time).

</div>
</div>

::: warning Avoid leaving new corpses in high-energy zones or on Full/New Moon nights
[位面寄生] **rolls only once at the exact moment a corpse spawns**: an older corpse left on safe camp ground during the day will never spontaneously turn into a boss even if it remains through a Full or New Moon night; simply avoid leaving a new [芒芒的尸体] in the Ruins, on Lunar Island, or during a Full or New Moon night (see [parasitism factors](/en/mechanics/enemies#寄生概率因素)).
:::

**Reviving and escaping after an accidental death**: Haunting your corpse directly after an accidental death applies [灵魂震荡], temporarily lowering stat caps, move speed, and attack/work efficiency; if your corpse is surrounded, right-click [狐狸的凶宅] or a [芒芒的坟墓] on the map to teleport home first.

- **Shock-free revival**: When [死亡回归] is ready, press <kbd>X</kbd> as a ghost and revive within **10 seconds** to prevent [灵魂震荡] and gain [再一次的机会] (**7-day** cooldown on Standard, **2 days** on Casual).
- **Clearing Shock afterward**: Eating a `Telltale Heart` after reviving also clears Shock immediately; see [Character Mechanics: Death & Revival](/en/mechanics/core#death-revival).

### Fox's Murder House {#建家后-转化狐狸的凶宅}

Once settled, haunting an unburnt ordinary `Tent` as a ghost converts it into the **indestructible** [狐狸的凶宅], serving four core camp roles:

- **Passive camp Sanity aura**: Simply cooking or sorting chests beside the Murder House steadily restores Sanity for Mangem (the aura drains Sanity from other characters, so place it apart from teammates' living areas in co-op).
- **Durability-free sleeping tent**: Sleeping restores Health as usual without consuming structure durability, though **sleeping inside drains Sanity until you learn [落叶归根]**, which switches it to normal Sanity recovery.
- **Ghost map-teleport & revival anchor**: Whether scouting afar or after an accidental death, ghost Mangem can right-click the Murder House on the map to teleport home; when current [灵魂值] is at **≥ 95% of your current available cap**, haunting it directly spends all Soul to revive on the spot (leaving the corpse at your previous death or detachment site intact).
- **Exclusive crafting station**: Stand nearby to unlock [电锯惊魂], [芒芒的墓碑], [芒式修补], and tier-three collar branches.

### Seal Collar, Dreadsaw & Exclusive Dishes {#有材料后-先升级项圈}

<div class="archive-stack-table">

| Gear | How to Unlock | Role & Upgrade Paths |
| :--- | :--- | :--- |
| **Seal Collar Lv.II** | Science Machine: upgrade starting collar with Beefalo Wool, Silk, and Bunny Puff | Indestructible; **halves both the Sanity cost of leaving [兽化] and the Health cost of unequipping into [怨灵]**; upgrades into tier-three branches at [狐狸的凶宅]: [封印项圈-凝神] waives Beast exit Sanity cost, while [恐惧具象·封印项圈] waives removal HP cost and spends Sanity to restore Soul |
| **[电锯惊魂]** | [狐狸的凶宅]: Electrical Doodad, Nightmare Fuel, and surface Junk Pile `Scrap` / `Frazzled Wires` | Never vanishes at zero durability (mended with Nightmare Fuel): delivers **2.5×** the per-swing chopping efficiency of a regular `Axe` (matching a `Moon Glass Axe`), splits `Meat` or `Raw Fish` into **2** `Morsels` / `Fish Morsels` (stretching single-meat Crock Pot dishes like `Meatballs` across two pots), and dismantles corpses into limbs; feeding three boss drops late-game unlocks high planar damage |

</div>

<div class="archive-rules">

- **Crafting corpses & limbs** No deaths are needed to stockpile [芒芒的尸体]—craft them anywhere from your Character tab using `Morsels` and `Nightmare Fuel` (or revive at a Murder House or grave after detaching to keep the corpse), then dismantle them with [电锯惊魂].
- **5 functional dishes** Limbs (raw or cooked) plus common raw or cooked ingredients cook into **5** Crock Pot dishes: [红烧芒肘] for work speed, [热心肠血冻] for winter/summer temperature lock, [星期四特惠套餐] for full speed under heavy loads, [烤全芒] for heavy Soul and Hunger restore, and [凉拌脑花] to invert insanity and enlightenment checks (recipes: [Items & Food](/en/mechanics/items#料理配方)).
- **Grave preservation & follower slots** Mid-game, craft [芒芒的墓碑] with Thulecite and a Purple Gem to bury a corpse into [芒芒的坟墓]—**preserving limbs and signature dishes long-term while providing the required follower slots for both friendly bosses** (also a Shock-free revival spot, consumed before learning [落叶归根]).

</div>

## Exclusive Bosses & Core Drops {#bosses-and-followers}

<div class="section-lead">

Both [芒伊月] and [荒尹沐] awaken when a [芒芒的尸体] undergoes [位面寄生], playing as pattern- and footwork-driven exclusive bosses: neither has **planar entity resistance** before world rifts open, so you can challenge them in the early-to-mid game once prepared to unlock follower and gear rewards early; once world rifts open, they gain matching enhancements to stay challenging, and server settings offer optional extra enhancement toggles for varied runs.

</div>

A crafted [芒芒的尸体] placed on the ground works just like a death corpse and **has a chance** to parasitize in matching environments (higher odds on Lunar Island or Ruins turf): **for [芒伊月] on the Surface, place a corpse on Lunar Island or during a Full Moon night; for [荒尹沐] in the Caves, place one in the Ruins or during the Nightmare Phase**.

When unsure, place the zero-cost [芒芒尸体的设计图] first to preview local tendency by silhouette color: dark purple favors shadow, ice white favors lunar, and blue will not parasitize.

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

**Hitting her at close range can trigger a counterattack while she regroups in Phase One or is weakened in Phase Two.** Her Phase Two [跳劈] also puts out nearby Campfires and Fire Pits when she lands.

Emptying her Phase Two Health bar starts a **54-second** countdown. Intercept the [修复型虚影] rushing toward her. If her Health is below **30%** when the countdown ends, you win. See the [Mangelune guide](/en/mechanics/yue#def-芒伊月) for details.

Surface kills always drop [被囚禁的虚影]. Once used to revive [友善的芒伊月], she fires wisps from range, calls targeted laser support, and can be stowed inside her token [光辉意志] via [蒙召] for travel.

</div>
</div>

### Cave Boss: Mangmire (Hostless Herald) {#想要兼顾劳作与战斗的随从-荒尹沐}

[荒尹沐] awakens from a shadow ritual circle: Phase One flanks with shadows and blinks away invincibly after taking several hits; Phase Two separates head and body, where **victory depends on the floating head's HP** (hitting the body transfers half damage to the head).

Keep in mind on your first fight: **her Phase Two head periodically fires charged volleys that stack [魂魄刻印], detonated for heavy burst by [鬼火] relaying between head, body, and shadows; clear incoming healing [编织梦魇] promptly with basic attacks.** Full guide: [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

Cave kills always drop [无主的先驱]. Used to revive [友善的荒尹沐], her **12-order** [先驱意志] wheel directs body and shadows to chop, mine, harvest, collect, or fight.

### Core Drop Uses & Follower Rules {#打赢之后-怎样获得随从}

Each core drop offers three parallel paths, trading off follower slots, upkeep, and whether it can be reclaimed:

<div class="archive-stack-table">

| Drop | Path | Slots & Upkeep | Reclaimable? |
| :--- | :--- | :--- | :--- |
| **[被囚禁的虚影]** | Revive [友善的芒伊月] | Uses a grave slot; ranged fire support that rarely takes hits, healed **20%** HP per `Salt Crystals` or `Brightshade Husk` | **Refunded intact on Hibernate** (lost on death) |
| **[被囚禁的虚影]** | Grow [共生亮茄] | **Uses no slots**; stationary guardian that tends farms, intercepts shadows, and slowly self-heals | **Right-click reclaims** (with cooldown; lost on death) |
| **[被囚禁的虚影]** | Upgrade [电锯惊魂] | Permanently raises max durability and adds planar damage | **Consumed permanently** |
| **[无主的先驱]** | Revive [友善的荒尹沐] | Uses a grave slot; **12** orders for labor and combat, zero idle drain, slow [暗影负载] drain only while working or fighting (halts work at **25%** HP), healed with `Salt Crystals` or `Dreadstone` | **Refunded intact on Hibernate** (lost on death) |
| **[无主的先驱]** | Craft [替身面具] | **Uses no slots**; converts common vanilla creatures into planar-buffed, daily self-healing understudies with no healing items needed | **Cannot refund herald** (spare uses can Assimilate) |
| **[无主的先驱]** | Upgrade [电锯惊魂] | Converts physical damage to planar and boosts fuel charging | **Consumed permanently** |

</div>

When giving a drop to a ground [芒芒的尸体] to revive a follower (each intact [芒芒的坟墓] provides **1** shared slot, and a solo Mangem can build **2** graves to bring both followers along at once), note three common rules:

1. **Wheel tooltips & status checks**: Under `ESC → Options → Mangem Mod Settings`, switching Wheel Tooltips from Simple to **Detailed** shows full order costs and effects on hover; token tiles show live HP percentage by default (or tactical badges via [Companion Bond Info](/en/mechanics/interface#bond-tile-info)), and left-clicking the follower or token opens a full status readout on the [Info Overlay](/en/mechanics/interface#info-overlay).
2. **Hibernate refund vs. combat death**: Ordering "Hibernate" on the wheel returns the follower to a corpse and refunds the gestalt/herald and worn gear; **if a follower's HP reaches zero in combat, both the core drop and bound token are permanently lost**.
3. **Standby behavior difference**: In "Combat (Standby)", [友善的芒伊月] still defends you while following and clears shadow creatures; **[友善的荒尹沐] stays completely peaceful in "Combat (Standby)" and will not auto-defend you**—click empty ground to toggle "Combat (Alert)" or target an enemy directly to engage. Full rules: [Followers Overview](/en/mechanics/followers#follower-lifecycle).

## More Forms & Tactical Paths {#more-to-try}

<div class="section-lead">

Below is an overview of Mangem's high-risk form, deep gear interactions, and optional follower tactical branches—tactical forms trade convenience for different roles rather than strictly outclassing standard mode, so jump to whichever style fits you.

</div>

<div class="archive-cards">
<div>

**[怨灵]: Low-Sanity Burst & Lethal-Hit Buffer**

Removing your [封印项圈] enters Wraith Mode and lifts human form's halved damage: lowering Sanity trades equal vulnerability for burst approaching Mighty Wolfgang, while hits spend Soul or Sanity to heal—ideal with [凉拌脑花] for [理智反转]. Lethal hits lock you at **1** Health while Soul and Sanity absorb overflow; the [怨灵光轮] tracks remaining layers, and running empty is still fatal. See [Wraith Mode](/en/mechanics/core#def-怨灵).

</div>
<div>

**[电锯惊魂] Multi-Form Upgrades & [分头行动]**

Feed an off-cooldown [被囚禁的虚影], `Shadow Atrium`, and [无主的先驱] in any order to combine **8** upgraded forms (adding or converting planar damage, mark detonations, and ramping combo hits); right-click starts [分头行动] so your body works or fights independently, and [魂魄逸散] unlocks direct piloting via [身体力行]. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).

</div>
<div>

**[引导信标]: Enlightened Crown Artillery Support**

An optional, higher-input branch for [友善的芒伊月] (not a straight upgrade over standard mode): activating [死体精通] and equipping `Enlightened Crown` trades armed melee for a positional fire-support hub—channel beside her to call lasers, bombardments, gestalt reinforcements, and temporary armor airdrops; crafting more unique gear types shortens tactical cooldowns and eventually boosts laser damage. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).

</div>
<div>

**[魂魄棋手]: Sage's Masque Shadow Formation**

An optional, higher-input branch for [友善的荒尹沐] (not a straight upgrade over standard mode): activating [死体精通] and equipping `Sage's Masque` trades everyday labor and Head Out for single-target burst from an invincible shadow formation—stacking [魂魄刻印], firing volleys, swapping positions, and chain-detonating Ghost Fire against giant bosses; scales permanently with unique Resurrected Types defeated to cut select cooldowns, boost damage, and unlock planar conversion. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#def-魂魄棋手).

</div>
<div>

**[共生亮茄]: Farm Care & Camp Guardian**

Plant an off-cooldown [被囚禁的虚影] into land flora to grow a stationary guardian that uses no follower slots: waters and fertilizes nearby farm tiles each morning, intercepts approaching shadow creatures, and fires spores at wild Brightshades to weaken them into manageable [致郁亮茄]. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#共生亮茄).

</div>
<div>

**[替身面具]: Recruiting Vanilla Creatures**

Transform vanilla masks with [无主的先驱] into [替身面具] (spare durability can split onto other masks via Assimilate) and place them on Pigs, Merms, Bunnymen, Rock Lobsters, Spiders, and other common creatures to recruit planar-buffed, daily self-healing understudies without using grave follower slots. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具).

</div>
</div>

For exact formulas, all dish seasonings, vanilla gear synergies, [本源协调], or the full ink status bar registry, consult [Character Mechanics](/en/mechanics/core), [Equipment](/en/mechanics/equipment), [Items & Food](/en/mechanics/items), [Status Effects](/en/mechanics/statuses), and [Skill Tree](/en/mechanics/skilltree).
