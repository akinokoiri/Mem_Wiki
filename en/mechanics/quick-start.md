---
pageClass: ink-archive
title: Quick Start
description: "From Beast Form exploration, the dedicated Collar slot, and Second Person guidance to Out of Body Experience, exclusive bosses, and followers — get up to speed with Mangem Reborn: Gospel & Masque."
outline: [2, 3]
prev: false
next:
  text: What's New
  link: /en/mechanics/whats-new
---

# Quick Start {#极速上手}

<SectionRail :items="[
  { id: 'playstyle', label: 'Core Differences' },
  { id: 'starting-out', label: 'Early Beast Form' },
  { id: 'settling-in', label: 'Detach & Settle' },
  { id: 'bosses-and-followers', label: 'Bosses & Followers' },
  { id: 'more-to-try', label: 'Next Paths' }
]" />

This guide is for players who already know vanilla Don't Starve Together and are trying Mangem for the first time. If you played an older version and only want to review rework changes, jump straight to [What's New](/en/mechanics/whats-new).

## How Does She Differ from Vanilla Characters? {#playstyle}

**[兽化] runs fast and fights barehanded.** Movement speed increases by 35%; you can eat raw meat, leap over obstacles, and land fast barehanded combos. Learning [野兽体质] also lets you chop trees and mine rocks barehanded. The trade-offs are faster hunger drain, no hand-slot gear, and Hunger/Sanity costs when entering or leaving [兽化].

**[灵魂出窍] lets you scout as a ghost first.** Voluntarily turning into a ghost grants much higher movement speed without dropping items; once done scouting, teleport back to your [芒芒的尸体] via the map to revive. While voluntarily detached, the vanilla "everyone dead world reset" countdown freezes across both Forest and Caves.

**Defeating exclusive bosses lets you revive them as followers and open several late-game branches.** Revive [友善随从] from boss drops; equipping `Enlightened Crown` or `Sage's Masque` on them unlocks a new playstyle, and spare drops can also grow [共生亮茄] or craft [替身面具].

**Built-in Second Person guidance and a persistent key-hint bar.** Enabled by default, the bar at the bottom of the screen above the top-left of your inventory dynamically shows your current skill keybinds for each form (and stays visible as a ghost), while important moments display short prompts that are also logged to chat for easy review. Customize keys, audio, and UI anytime under `ESC → Options → Mangem Mod Settings`; see [Interface, Keys & Guide](/en/mechanics/interface).

::: tip Recommended settings for your first run
When creating a world, start with the **Normal** preset: it uses Modern Beast combat cadence, softens form-switching and Soul Rift penalties, disables low-Sanity [嘲讽], and keeps [技能局内觉醒] and [潜伏恐惧]. For a relaxed learning run, pick **Casual**, which also disables awakening and Lurking Terror while boosting follower sustain.

Numbers below use the **Default** preset; "Normal" and "Default" are separate presets. See [Server Settings: Difficulty Presets](/en/mechanics/settings#难度预设) for the full table.
:::

## Early Game: Getting Used to Beast Form {#starting-out}

<div class="section-lead">

Keep your [封印项圈] equipped while learning [兽化]: it uses a dedicated slot and never competes with hats, but Beast Form forbids hand tools and torches and doubles hunger drain.

</div>

Mangem's default caps are **75 Health, 150 Hunger, 200 Sanity, and 150 Soul**, with a **14-slot** inventory and a dedicated [封印项圈] slot starting with a Lv.I collar. Keep the collar on early to get comfortable switching between human form and [兽化]; removing it enters high-risk [怨灵], best saved until you know her rhythm.

### Try Beast Form First {#先试一次兽化}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/combat-attack-rhythm.webm" caption="Comparing Beast Form attack cadences" width="280px" :manual="true" :intrinsic-width="660" :intrinsic-height="450" />

<div class="archive-copy">

Press <kbd>V</kbd> to toggle [兽化], then press <kbd>R</kbd> to [跳跃] across terrain or obstacles. Under the default "Split Idle/Move" habit, standing still leaps toward the cursor while moving leaps in your movement direction; Safe Jump defaults to "Strict" to prevent accidental jumps into ocean or void, and both can be adjusted in local settings.

[兽化] includes barehanded attacks and flat damage reduction, whereas human form has only a **0.5** attack multiplier. Early on, use [兽化] to practice kiting common enemies like Spiders. Faster swings shift standard kiting counts (for instance, sneaking extra hits on a Tallbird at safe spacing); if Classic hold-F feels slow, the host can switch to Modern Beast combat mode in [Server Settings](/en/mechanics/settings#stats-and-beast).

**[兽化] cannot use hand equipment, and worn armor provides no ordinary protection.** Even with **65%** innate damage reduction, a 75 Health cap cannot tank hits casually.

Entering [兽化] costs [饱食度] and leaving costs [理智值], each **20%** of maximum by default. Group exploring, gathering, and fighting into a single [兽化] stretch, then return to human form at a safe spot to organize and craft.

</div>
</div>

### Food: Keep Hunting Ahead of Hunger {#食物-让打猎接上补给}

Natural hunger drain in [兽化] is **2×**. Clear Frogs, Spiders, or Pigs while exploring and eat raw meat directly; after learning [隐藏本能] II, pair [捕猎姿态] (<kbd>X</kbd>) to catch small animals and pounce birds barehanded.

[兽化] ignores direct Health/Sanity penalties from eating raw or monster food, but can still trigger [食物中毒] (brief stat drain, slowing, and visual filters; mushrooms have a higher chance), so raw eating is not completely risk-free.

Hold spare food on the cursor and **right-click the ground** to [藏食物] in a private [坑洞] (accessible only to you) with Salt Box-grade preservation. Holes last **1 day** by default, or **2 days** with [野兽体质], then eject their contents. Return to human form while organizing camp or short on food to restore normal hunger drain.

### Light: Night Campfires and Building Courage {#照明-夜晚扎营和试胆大会}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/soul-light-night-dodge.webm" caption="Light of the Otherworld blocking Charlie's night attack" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="540" />

<div class="archive-copy">

**[兽化] cannot hold a Torch or Lantern.**

Prepare a Campfire or Fire Pit and fuel before dusk early on; use night to cook meat, recover stats, craft tools, and prototype recipes for extra [理智值].

Because [封印项圈] uses its own dedicated slot, **lighting headgear like a Miner Hat or Moggles goes directly in the head slot without removing your collar**; removing the collar still enters [怨灵], and [兽化] still enforces its headgear whitelist.

**For an emergency safety net in the dark, pick up [彼世的光芒] early, though long night travel still needs proper lighting.** Learn its prerequisite [融魂术] first; with [技能局内觉醒] enabled, you must also earn **10 courage** before it activates.

::: tip Building Courage
In human form with a Torch ready, step into darkness, listen for Charlie's warning, and equip your Torch to step back into light before the strike lands. Waiting longer after the warning banks more courage; getting hit before reaching the goal loses **95%** of your current progress (keeping only 5%). Learn the warning rhythm before pushing close calls. The Casual preset disables awakening so the skill activates immediately.
:::

Once active, you **block one Charlie attack every 40 seconds**, triggering [彼世的光芒冷却] and granting **1 stack of [闪萤]**, while your [鬼火] and marks emit light. Pairing [灵魂实体专精] III recovers Soul when Glimmerflies expire or overflow. Later, combine it with [四象离魂] (<kbd>G</kbd>) for wider mobile lighting; [四象离魂] drains **0.5 Soul** per second and **0.5 Soul** per collision hit by default (adjustable in [Server Settings](/en/mechanics/settings#灵魂与刻印)).

</div>
</div>

### Sanity: Spend It Carefully Early On {#理智和受伤-规划好每一步}

Early [理智值] recovery is limited, so rely mainly on [兽化] and save Sanity-draining [怨灵] for mid-to-late game.

Once comfortable with shadow creature patterns, [兽化] mobility handles occasional shadows cleanly; [幽灵体质] increases Sanity restored from killing terror-type shadow creatures. Defeating [潜伏恐惧] also restores substantial Sanity, but with 850 Health it is rarely worth farming early — picking flowers and prototyping recipes are safer.

Enabled by default, [嘲讽] periodically draws aggro from nearby creatures when **Sanity falls below 50%**, so stay alert near Beefalo herds or the Pig King; [兽化] is also treated as a monster by Pigs. The Normal preset disables Taunt while keeping [潜伏恐惧].

### Recovery: Turning Soul into Health {#恢复-把灵魂转成生命}

[顷刻炼化] restores Soul on barehanded hits against souled enemies; [融魂术] restores Soul when killing souled targets with **> 150** max Health. Stored [灵魂值] automatically converts into [生命值] while out of combat and free of [灵魂震荡].

Eating healing food at full Health **sends overflow healing into the [灵魂池]**, which repairs [灵魂裂痕] 1:1 first and then gradually converts into [灵魂值]. Learning [休养死息] boosts conversion efficiency in both directions.

### Starter Skills: Early Directions to Consider {#基础加点-先考虑这几个方向}

<div class="archive-stack-table">

| Skill | What It Does | Watch Out For |
| :--- | :--- | :--- |
| [顷刻炼化] | Restores Soul on barehanded hits against souled foes, sustaining [兽化] combat | No effect on soulless targets such as Clockworks |
| [休养死息] | Boosts two-way conversion between Health and Soul | Great for frequent fights and steady healing |
| [逐渐麻木] | Softens continuous Sanity changes such as dusk/night and monster auras | Also weakens positive auras (instant food Sanity is unaffected); raises [怨灵] offense and vulnerability multipliers |
| [精准度“优化”] | Boosts [兽化] gathering speed and barehanded damage; unlocks [野兽体质] | Slows crafting speed; at Lv.III under default stats, hundred-HP Spiders drop from 4 hits to 3 |
| [野兽体质] | Barehanded chopping/mining in [兽化], faster [跳跃], and 2-day food stash holes | — |

</div>

None of the skills above require [技能局内觉醒]. See [Skill Tree](/en/mechanics/skilltree) for all prerequisites and the awakening conditions for the 7 nodes.

## Settling In: Easier Exploration and Form Switching {#settling-in}

<div class="section-lead">

Once stabilized, scout routes with [灵魂出窍], upgrade your collar to Lv.II first, and haunt a Tent as a ghost to create [狐狸的凶宅].

</div>

### Scout a Route with Out of Body Experience {#用一次出窍摸清路线}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/ghost-map-teleport.webm" caption="Right-clicking a corpse on the map to teleport after detaching" width="280px" :manual="true" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

When locating terrain, Lunar Island, or Cave branches, scout as a ghost first:

1. In a **safe, out-of-combat spot**, press <kbd>C</kbd> twice to confirm [灵魂出窍]. Your items stay on you, ghost movement speed rises by 200%, and you reveal the map directly.
2. Open the map and **right-click a valid [芒芒的尸体] anchor to teleport back** (standard map-teleport rules apply).
3. **Haunt your [芒芒的尸体] to revive**, then pack supplies and head out.

Both detachment and normal death inflict a **25% max-Soul** [灵魂裂痕] by default (repaired via [灵魂池], or prevented from death by [魂墙(技能)]), but voluntary detachment adds no new [灵魂震荡].

</div>
</div>

::: warning Watch where your corpse spawns
A newly created [芒芒的尸体] can trigger [位面寄生] and rise as a boss; areas like the Ruins and Lunar Island raise the odds. Pick safe ordinary ground for your first detachment and check [parasitism factors](/en/mechanics/enemies#寄生概率因素) beforehand.
:::

<details class="archive-disclosure">
<summary>What if you die by accident?</summary>

Check whether the area around your [芒芒的尸体] is safe first. Haunting to revive after a normal death applies [灵魂震荡], temporarily lowering stat caps, speed, and combat/work output; retreat and recover rather than reviving repeatedly inside a mob pack.

If [死亡回归] is off cooldown, press <kbd>X</kbd> as a ghost and revive within the next **10 seconds** to clear [灵魂震荡] and gain the escape buff [再一次的机会]; default cooldown is **7 days**, so save it for emergencies. [灵魂震荡] fades over time or via a Telltale Heart, while [灵魂裂痕] must be mended by [灵魂池]. See [Character Mechanics: Death & Revival](/en/mechanics/core#death-revival).

</details>

### Upgrade Your Collar First Once You Have Materials {#有材料后-先升级项圈}

If you switch frequently between [兽化] and human form, make **Lv.II [封印项圈]** your first gear upgrade:

<div class="archive-stack-table">

| Tier | Tech & Recipe | Effect |
| :--- | :--- | :--- |
| **Lv.II** | Science Machine: Lv.I Collar + 2 Beefalo Wool + 2 Silk + 1 Bunny Puff | **Halves both the Sanity cost of leaving Beast Form and the Health penalty of removing the collar** |
| **Seal Collar Lv.III - Lunar / Shadow** | See [Equipment: Seal Collar](/en/mechanics/equipment#等级与制作配方) | Lunar removes Beast-exit Sanity loss and boosts positive Sanity gain; Shadow removes collar-removal Health loss and converts Sanity into Soul |

</div>

None of the collar tiers have defense or durability; they use a dedicated Collar slot that coexists with helmets.

### At Base: Convert Fox's Murder House {#建家后-转化狐狸的凶宅}

Before you have ever created a [狐狸的凶宅], turning into a ghost highlights unburnt ordinary Tents and 15 other vanilla shelters within **40 units**; only an ordinary Tent converts into [狐狸的凶宅]. The converted house unlocks her exclusive crafting tab, acts as a ghost teleport anchor, and emits a Sanity-restoring aura.

**Sleeping in the house drains Sanity by default** until you learn [落叶归根]; check with teammates before converting a shared Tent in multiplayer (so you don't disrupt their Sanity recovery while sleeping).

## Preparing for Combat: Exclusive Bosses & Followers {#bosses-and-followers}

<div class="section-lead">

Both exclusive bosses awaken when a [芒芒的尸体] undergoes [位面寄生] — you don't need to wait until Lunar Rifts are active. Defeating them lets you revive [友善随从] that share grave follower slots.

</div>

Once you have sustained light, supplies, and a reliable damage setup, use [芒芒尸体的设计图] to read local parasitism affinity (black favors shadow, blue favors lunar, white means zero chance). A successful parasitism triggers a world-wide [位面封锁] cooldown.

### Want a Portable Combat Follower: Mangelune {#想要便于携带的战斗随从-芒伊月}

<div class="archive-illustrated">

<MediaCard position="inline" src="/videos/tjjg_web.webm" caption="Mangelune's Triple Strike and Orbital Laser" width="320px" :manual="true" :intrinsic-width="569" :intrinsic-height="320" />

<div class="archive-copy">

[芒伊月] is now a pure lunar-faction boss: Phase One pressures with [虚影侵蚀区] zoning and tracking [月能激光], while Phase Two shifts to Triple Strike, Leaping Cleave, rage cycling, and [天基激光]. If her randomized loadout feels too harsh, disengage and leave — **she rerolls equipment out of combat on the next day**.

Remember two keys on your first fight: **hitting her while weakened or pausing to regroup can trigger a counterattack; at near-death she enters a 54-second countdown where you must intercept [修复型虚影] to stop healing and push Mangelune below 30% HP to finish the kill.** See [Mangelune Guide](/en/mechanics/yue#def-芒伊月).

Defeating her outside the Caves drops [被囚禁的虚影], which revives [友善的芒伊月]: she offers ranged support, timed melee, and targeted Orbital Lasers, and can be stored inside [光辉意志] anytime via [蒙召].

</div>
</div>

### Want a Work-and-Combat Follower: Mangmire {#想要兼顾劳作与战斗的随从-荒尹沐}

[荒尹沐] fights alongside shadows in Phase One and blinks after taking four hits; after entering Phase Two her head and body separate, charging up continuous barrages from the head, relaying Ghost Fires, and flanking you with shadows. Holding a lit `Queen's Torch` within 10 units burns incoming healing [编织梦魇] directly. See [Mangmire Guide](/en/mechanics/shadowmem#def-荒尹沐).

Defeating Mangmire in the Caves always drops [无主的先驱] (legacy [被侵蚀的虚影] from older saves remain compatible) to revive [友善的荒尹沐]: use the 12-slot [先驱意志] wheel to direct shadows and body to chop, mine, collect, or fight. She starts in Standby follow mode — issue work or combat orders with the token and watch [暗影负载] health drain.

### How to Obtain Followers After Winning {#打赢之后-怎样获得随从}

1. Build and bury at least one [芒芒的坟墓] — **total living graves in the world form the shared follower slots for both boss followers** (Ascended or hidden followers still occupy 1 slot).
2. Give a non-cooling [被囚禁的虚影] or [无主的先驱] to a [芒芒的尸体] on the ground.
3. The follower revives and grants her command token (starting HP scales with corpse freshness).

Before bringing followers into heavy fights, practice **Standby/Alert toggling, guard rings, healing, and reclaiming materials via hibernation** at base. See [Followers Overview](/en/mechanics/followers#follower-lifecycle).

## More to Try Once You're Comfortable {#more-to-try}

<div class="section-lead">

In mid-to-late game, explore these six advanced routes at your own pace; each carries its own prerequisites or trade-offs.

</div>

<div class="archive-cards">
<div>

**[怨灵]: Low-Sanity High-Risk Combat**

Remove your [封印项圈] to enter Wraith Mode: lower Sanity increases both damage dealt and taken, attacks can spend Soul or Sanity to heal, and lethal damage is converted into Soul cost at near-death; [怨灵光轮] (1–4 wisps) shows how much safety margin remains, though running out of resources is still fatal. See [Wraith Mode](/en/mechanics/core#def-怨灵).

</div>
<div>

**[电锯惊魂]: 8 Forms & [分头行动]**

A hand weapon with 49 base damage that never vanishes at zero durability. Combine [被囚禁的虚影] (Pioneer's), `Shadow Atrium` (Heartstopper), and [无主的先驱] (Roaring) into 8 forms, and pair [分头行动] and [身体力行] to let your head and body act separately. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).

</div>
<div>

**[引导信标]: Enlightened Crown Airdrop Tactics**

After learning [死体精通], equip `Enlightened Crown` on [友善的芒伊月] to switch her token wheel to 8 airdrop slots; the more unique equipment types you have crafted, the stronger she grows, unlocking airdrops and exclusive armors. See [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#def-引导信标).

</div>
<div>

**Soul Chessmaster: New Orders for Friendly Mangmire**

After learning [死体精通], equip `Sage's Masque` on [友善的荒尹沐] to have four shadows execute 10 orders such as Initiative, Check, Long Think, and Transpose, scaling with the revenant kill compendium to convert part of their damage into planar damage and unlock chain detonation. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#sage-mode).

</div>
<div>

**[共生亮茄] & Depressed Brightshade**

Plant a non-cooling [被囚禁的虚影] into a land plant to grow a stationary plant guardian that uses no grave slots: 8-unit farm care with morning watering and fertilizing, 12-unit defense against shadow threats, and spores that weaken wild Brightshades into [致郁亮茄]. See [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts#共生亮茄).

</div>
<div>

**[替身面具]**

Transform 18 vanilla masks with [无主的先驱] into a 10-durability [替身面具] and place it on 17 whitelisted creatures to make them follow you in combat (up to 10 per player, using no grave slots); masks can be split via Infect, and Understudy creatures keep following after you switch characters. See [Symbiotic Brightshade & Understudy Mask](/en/mechanics/symbionts#替身面具).

</div>
</div>

For exact formulas, dish seasonings, King's Staff and Queen's Torch interactions, [本源协调], or the full status registry, consult [Character Mechanics](/en/mechanics/core), [Equipment](/en/mechanics/equipment), [Items & Food](/en/mechanics/items), [Status Effects](/en/mechanics/statuses), and [Skill Tree](/en/mechanics/skilltree).
