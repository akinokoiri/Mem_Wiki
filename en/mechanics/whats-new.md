---
pageClass: ink-archive archive-changelog
title: Changelog
description: "Version changelog for Mangem Reborn: Gospel & Masque — reverse-chronological summary of key release changes, legacy save compatibility notes, terminology rename reference, and historical version archive."
outline: [2, 3]
prev:
  text: Quick Start
  link: /en/mechanics/quick-start
next:
  text: Character Mechanics
  link: /en/mechanics/core
---

# Changelog {#whats-new}

<SectionRail :items="[
  { id: 'v2026-12-19', label: '2026.12.19 Update' },
  { id: 'latest-fixes', label: 'Bug Fixes' },
  { id: 'history', label: 'Version Archive' }
]" />

This page records version updates in reverse chronological order; expand current terminology renames, bug fixes, or historical releases on demand. **Active stats and full mechanic rules for the current version are always authoritative on their dedicated Wiki pages**; this page serves only as a change overview and old-versus-new numeric comparison.

## 2026.12.19 · Guidance Beacon and Understudy's Masque Fixes {#v2026-12-19}

This hotfix addresses casting errors with the [引导信标] and a problem with new followers after the [替身面具] changes hands. Soul costs, cooldowns and the chance of possession are unchanged.

<details class="archive-disclosure">
<summary><span id="latest-fixes" class="dst-anchor"></span>Bug Fixes (2)<span class="disclosure-description">Zenith, Fixed Star and how allies react to a new understudy</span></summary>
<div class="archive-disclosure-body">

- Fixed an error that could occur when using the [Guidance Beacon](/en/mechanics/yue-pet#guiding-beacon) to cast Zenith or casting Fixed Star while channeling.
- Fixed a case where, after the masque possessed an [understudy creature’s killer](/en/mechanics/symbionts#understudy-squad), the new understudy would not immediately follow its owner and the owner and other followers could keep attacking it.

</div>
</details>

## Historical Version Archive {#history}

<details class="archive-disclosure">
<summary><span id="v2026-12-18" class="dst-anchor"></span>2026.12.18 · Winter's Feast Support, Caustic Gestalts &amp; Combat Polish<span class="disclosure-description">Ice skating, Caustic Greater Gestalts, Overcharge armor and Leap Strike</span></summary>
<div class="archive-disclosure-body">

##### Release Highlights {#latest-highlights}

<div class="archive-rules">

- **2026 Winter's Feast Support & Dialogue** Supports ice skating with `Frosted Fin Cap` and `Elf Cap`, disabling [兽化] and [灵魂出窍] while skating and updating the bottom key-hint bar immediately; adds bilingual lines for Winter's Feast, missing vanilla entries, and caustic Greater Gestalts. See [1. Character, Equipment & Interface](#latest-character-ui).
- **Caustic Snare Laser Detonation Spawns Greater Gestalts** Any laser hitting a grounded [启迪陷阱-焦散] or [支援型启迪陷阱-焦散] deals **30** [月能灼烧伤害] and releases **1** corresponding caustic Greater Gestalt aligned with the snare's faction to hunt enemies. See [2. Friendly Followers & Tactics](#latest-followers) and [3. Boss Encounter Adjustments](#latest-bosses).
- **[W.A.R.B.I.S.盔甲-过载] & Nine-Slot Compatibility** Multi-target melee swings share **1** **2-stack** voltage payment and **10-hop** chain pool, unifying hostile and friendly [芒伊月]'s electrified [近战反击] ignition and **0.53-second** knockback shock stun; Nine-Slot Equipment support updates to `v0.9.0`. See [1. Character, Equipment & Interface](#latest-character-ui).
- **Hostile [芒伊月] Phase Two [跳劈] Aim Lock** Phase Two [跳劈] now locks target ground coordinates when the wind-up starts instead of re-tracking at wind-up end and takeoff, letting early lateral dodging reliably avoid impact. See [3. Boss Encounter Adjustments](#latest-bosses).

</div>

##### 1. Character, Equipment & Interface {#latest-character-ui}

- **Winter's Feast Ice-Skating Compatibility & Key-Hint Bar Refresh**: Keeps form transitions safe while skating and keeps the bottom key-hint bar aligned with currently usable actions. See [Character Mechanics](/en/mechanics/core) and [Interface, Keys & Guide](/en/mechanics/interface).
  - **Skill boundaries while skating**: While actively ice skating on water or ice with `Frosted Fin Cap` or `Elf Cap`, [兽化] and [灵魂出窍] are disabled (pressing Detach while skating also clears the pending **5-second** double-tap confirmation), while `Reattach` and [四象离魂] stay usable; standard [分头行动] cannot ice skate.
  - **Instant key-hint bar refresh**: Starting or stopping ice skating immediately refreshes the bottom skill key-hint bar, hiding currently unavailable [兽化], Exit Beast Form, and Detach prompts; when **0** entries remain visible, the entire bar hides automatically.
- **Winter's Feast & Vanilla Bilingual Dialogue Completion**: Adds **44** new and **1** revised (**50** lines total) bilingual dialogue entries covering **2026** Winter's Feast items, creatures, and buffs plus missing vanilla entries (trunks, gifting, crowns, mosquitoes, and food buffs), and adds generic plus Mangem inspection lines for **Standard Greater Gestalt - Caustic** and **Support Greater Gestalt - Caustic**.
- **Nine-Slot Equipment Mod Compatibility Upgrade**: Verified compatibility with Nine-Slot Equipment (`workshop-3776018992`) updates from `v0.8.86 → v0.8.86`, `v0.9.0`, supporting the updated body appearance layout and crown visibility toggle while syncing cross-slot `Enlightened Crown` detection and lunacy head/face visuals on both the main body and the [身体力行] head. See [Equipment: Dedicated Collar Slot](/en/mechanics/equipment#collar-slot).
- **[W.A.R.B.I.S.盔甲-过载] Multi-Target Shock Sharing & Unified Counter Effects**: Stabilizes multi-target melee shock value and unifies confirmed-hit effects across hostile and friendly electrified melee counterattacks. See [Mangelune: W.A.R.B.I.S. Armor - Overcharge](/en/mechanics/yue#warbis-overcharge).
  - **Shared shock across a cleave**: At **3** or more total voltage stacks, a melee swing hitting multiple targets spends **1** payment of **2** voltage stacks to electrify every struck target, sharing one chain-lightning pool of up to **10** hops while each target retains its own base damage.
  - **Unified electrified [近战反击]**: Confirmed direct hits from both hostile and friendly [芒伊月] wearing this armor now ignore insulation to force-ignite the target (blocked or invulnerable hits no longer ignite) and apply roughly a **0.53-second** shock stun to non-insulated players during the knockback slide.

##### 2. Friendly Followers & Tactics {#latest-followers}

- **[支援型启迪陷阱-焦散] Laser Detonation Spawns Allied Greater Gestalts**: Gives grounded [引导信标] allied snares a follow-up pursuit threat when triggered by any laser. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet) and [Mangelune: Ways to Set Off a Snare Early](/en/mechanics/yue#caustic-snare-detonation).
  - **Laser detonation & faction rule**: Any laser hitting a grounded [支援型启迪陷阱-焦散] (including [天基激光], [月能激光], Celestial Champion's beam, and Scrappy Werepig's laser cannon) resolves its **30** [月能灼烧伤害] burst and spawns **1** allied **Support Greater Gestalt - Caustic**; the snare alone decides faction, even when detonated by an enemy laser.
  - **Allied caustic Greater Gestalt stats & exclusions**: Has **200** Health and lasts up to **30 seconds**, prioritizing the owner's current target, re-acquiring targets if a charge misses, and dealing **90** physical damage plus [月光灼烧] before dissipating; mining it in **3** hits or letting it expire spawns no Gestalt.
- **[友善的芒伊月] Electrified [近战反击] Alignment**: During timed melee mode, confirmed direct hits from electrified [近战反击] while wearing [W.A.R.B.I.S.盔甲-过载] now match hostile Mangelune by ignoring insulation to force-ignite the target and applying roughly a **0.53-second** knockback shock stun to non-insulated players. See [Mangelune: W.A.R.B.I.S. Armor - Overcharge](/en/mechanics/yue#warbis-overcharge).

##### 3. Boss Encounter Adjustments {#latest-bosses}

- **[启迪陷阱-焦散] Laser Detonation Spawns Hostile Greater Gestalts**: Creates a clear chain-reaction hazard between grounded hostile caustic snares and beams, rewarding timely snare clearing and careful beam positioning. See [Mangelune: Ways to Set Off a Snare Early](/en/mechanics/yue#caustic-snare-detonation).
  - **Laser detonation rule**: Any laser hitting a grounded [启迪陷阱-焦散] (dropped by hostile [芒伊月] or an exposed spoofed signal) uniformly resolves its **30** [月能灼烧伤害] burst and spawns **1** hostile **Standard Greater Gestalt - Caustic**; the snare alone decides faction, so your own laser still releases a hostile Gestalt from an enemy or spoofed-signal snare.
  - **Hostile caustic Greater Gestalt stats & exclusions**: Has **200** Health and lasts up to **30 seconds**, re-acquiring targets if a charge misses and dealing **90** physical damage plus [月光灼烧] before dissipating; mining it in **3** hits, letting it expire, or shattering immediately on a direct impact within **1 unit** spawns no Gestalt; vanilla [启迪陷阱] behavior is unchanged.
- **Hostile [芒伊月] Phase Two [跳劈] Aim Lock**: Phase Two [跳劈] now locks target ground coordinates once when the wind-up starts instead of re-reading live position at wind-up end and takeoff, letting early lateral movement reliably dodge the landing zone. See [Mangelune: Beast Harnessing Moonlight](/en/mechanics/yue#利用月光的野兽).

##### Bug Fixes (5) {#v2026-12-18-fixes}

- Fixed [芒芒的尸体] revival FX triggering errors in the **2026** game update.
- Fixed steam FX from [W.A.R.B.I.S.盔甲-过载] and [W.A.R.B.I.S.盔甲-加速] lingering and interfering with later effects when the wearer leaves the scene or is removed.
- Fixed ending [分头行动] (`Reattach`) or reviving via a corpse while ice skating causing unintended shoreline collisions or drowning.
- Fixed [W.A.R.B.I.S.盔甲-过载] multi-target melee chain lightning sharing a single target's base damage, and blocked or missed counterattacks still erroneously igniting targets.
- Fixed the [身体力行] appearance bridge breaking and `Enlightened Crown` head/face visuals desyncing when lit or extinguished after Nine-Slot Equipment (`workshop-3776018992`) updated to `v0.9.0`.

</div>
</details>

<details class="archive-disclosure">
<summary><span id="v2026-12" class="dst-anchor"></span>2026.12.16 · Follower Mechanics, Boss Fights &amp; Status Rules<span class="disclosure-description">Four server presets &amp; Info Overlay, Guidance Beacon &amp; Soul Chessmaster updates, caustic snares &amp; freeze/fire/shock/teleport rules, renames &amp; 12 fixes · Expand on demand</span></summary>
<div class="archive-disclosure-body">

Below is the historical archive from the **2026.12.16** release; several caustic snare and Overcharge armor details were further adjusted in **2026.12.18** above, so always consult each mechanic's dedicated page for active rules.

##### Update Highlights {#v2026-12-highlights}

<div class="archive-rules">

- **Server & In-Game UI** Server difficulty is reorganized into four presets — Casual / Standard (Default) / Hard / Co-op — plus Custom; adds a draggable bottom-left [Info Overlay](/en/mechanics/interface#info-overlay), live awakening progress in the skill tree, [Companion Bond Info](/en/mechanics/interface#bond-tile-info), and new ink status-bar timers. See [Character, Equipment & Interface Settings](#v2026-12-character-ui).
- **Followers & Tactical Modes** [友善的芒伊月] adds [Lunar Planar Resonance](/en/mechanics/yue-pet#lunar-planar-resonance), while [引导信标] shifts to two-tier crafting growth, distinct mobile and channeling signal radii, and infinite-durability "Godsend" gear; [友善的荒尹沐] shifts to four-tier [暗影等级] scaling, while [魂魄棋手]'s "Long Think" becomes continuous stationing and unlocks planar damage earlier. See [Friendly Followers & Tactical Modes](#v2026-12-followers).
- **Bosses & Caustic Snares** [启迪陷阱-焦散] and allied [支援型启迪陷阱-焦散] deal [月能灼烧伤害] on impact, during pulses, and when they explode. All [天基激光] variants now follow the same rules for boat damage. Hostile [芒伊月] refines distance management, counterattack telegraphs in reflective armor, and supply-pod anti-snatch rules, while hostile [荒尹沐] lets players actively block marking magenta homing Ghost Fires. See [Boss Fight Adjustments](#v2026-12-bosses).
- **Status Effects & Targeting** Removes blanket immunity to freezing, burning, shock, and external teleportation on bosses and followers (including detached bodies), unifying explosion and escalating freeze resistances while adding laser unfreezing, shadow melee pursuit when Mangmire's floating head is frozen, and automatic return when followers or split units are teleported far away, plus unified threat retention, five-tier escort order, and continuous kiting. See [Shared Combat Mechanics](#v2026-12-combat).
- **Controls & Loadouts** Right-click [鬼火] no longer requires empty hands and automatically skips ambient birds, all five exclusive dishes accept cooked ingredients, maxed [电锯惊魂] [暗影等级] is tuned back to **5**, resurrected-creature kill eligibility is unified, and both exclusive W.A.R.B.I.S. armors gain wearing synergy with `W.A.R.B.I.S. Head Gear`. See [Character, Equipment & Interface Settings](#v2026-12-character-ui).

</div>

::: warning Legacy Save Compatibility & Important Reminders {#v2026-12-warnings}
- **Older saves on Normal now use Custom.** You can start the world directly and keep all saved settings without saving them again. See [Server Settings](/en/mechanics/settings#难度预设).
- **[友善的荒尹沐] is no longer immune to fire damage**: Both [友善的荒尹沐]'s main body and detached [身体(友善的荒尹沐)] are no longer immune to fire damage, and no burnable boss or follower carries built-in fire damage reduction — while burning, they radiate heat outward like ordinary creatures and can ignite nearby flammables (automatically steering clear of persistent ground fires out of combat). See [Status Effects: Freeze, Fire, Shock & Teleport Rules](/en/mechanics/statuses#ice-fire-rules).
- **Certain landing and swap moves extinguish Campfires and Fire Pits**: [跳劈] landings from hostile or friendly [芒伊月] (**5.5-unit** radius), as well as the takeoff and landing points of hostile [荒尹沐]'s blinks/swaps and [魂魄棋手]'s "Transpose" (**4.8-unit** radius), extinguish all flames in range at once and empty `Campfire` and `Fire Pit` fuel (routine teleports by [友善的荒尹沐] and [友善的沐尹荒] no longer extinguish fires). See [Status Effects: Freeze, Fire, Shock & Teleport Rules](/en/mechanics/statuses#ice-fire-rules).
:::

##### Character, Equipment & Interface Settings {#v2026-12-character-ui}

###### Server Presets & In-Game Interface {#v2026-12-presets-ui}

Separates server difficulty into four clear solo and co-op presets, and brings routine status checks and awakening progress readouts into non-intrusive in-game HUD elements.

- **Server difficulty** now offers **4 presets** (Casual, Standard by default, Hard, and Co-op) plus Custom. The **45** settings managed by presets now include Mangelune’s Total War, Friendly Mangmire’s skill cooldown, and Tactics Growth Rate. Switching presets preserves Ghost Fire damage, Anti-Rollback Penalty, Body Effect Limit, and Body Cost Mode. Head Out’s Soul drain per second still varies by difficulty. See [Difficulty Presets](/en/mechanics/settings#难度预设).
- **Dropdown steps & recipe option order**: "[兽化状态] Hunger Rate" and "Tactics: Growth Rate" dropdowns add a **`0×`** option, and "Collar Recipe Cost" is reordered to Easy → Default → Hard.
- **Draggable bottom-left [Info Overlay](/en/mechanics/interface#info-overlay) & awakening progress**: Typing `/mem` (supporting Chinese and English full names and initialisms) or left-click inspecting either friendly follower or their token now displays details inside a draggable bottom-left overlay (restoring normal overhead inspection dialogue on followers and readable by other characters holding a token); when [技能局内觉醒] is enabled, selecting a sealed or lock node in the in-game skill tree displays current awakening progress directly.
- **Expanded local settings & [Companion Bond Info](/en/mechanics/interface#bond-tile-info)**: `ESC → Options → Mangem Mod Settings` expands from **13 → 15** options (plus **6** skill keybinds), adding "Info overlay position" and "Companion Bond Info". By default, token inventory slots show the bound follower's current Health percentage along the bottom in green, yellow, or red; switching to "Detailed" adds active shadow count, available on-field Ghost Fire count, dual mini durability bars for standard Mangelune's head and body armor, or [引导信标]'s next passive recovery countdown along the top of the slot.
- **New ink status-bar entries**: Adds remaining-duration timers for [启迪强化] and [天启强化]; [魂魄刻印] protected during [魂魄棋手]'s "Long Think" displays `∞`. See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings) and [Status Effects](/en/mechanics/statuses#status-bar-guide).

###### Controls, Dishes & Awakening Eligibility {#v2026-12-controls-dishes}

- **[鬼火] no longer requires empty hands**: Right-clicking enemies to launch bouncing [鬼火] now works while holding ordinary weapons or tools (automatically yielding to active area-targeting or charging gear and never overriding right-click interactions other than inspect or walk); automatic bounces no longer target Crows, Redbirds, Snowbirds, Canaries, Quagmire Pigeons, or `Puffins` (**6** ambient bird species, while still bouncing normally onto lunar-mutated birds and `Crystal-Crested Buzzards`). See [Character Mechanics: Ghost Fire](/en/mechanics/core#def-鬼火).
- **Exclusive dishes accept cooked ingredients**: All **5** exclusive dishes can now be cooked with raw or roasted [芒芒的肢体] and cooked variants of their paired ingredients — [红烧芒肘] accepts `Roasted Garlic` and `Roasted Onion`, [凉拌脑花] accepts `Roasted Pepper`, and [星期四特惠套餐] accepts `Fried Drumstick` and `Koalefant Trunk Steak`. See [Items & Food](/en/mechanics/items#_4-食物与料理).
- **Ghost inspection dialogue restored**: While Mangem is in ghost form, inspecting items or creatures and triggering failed-action prompts now show her own character lines and custom descriptions instead of generic garbled ghost strings. See [Character Mechanics: Death & Revival](/en/mechanics/core#death-revival).
- **Unified resurrected-creature roster for [死体精通] & [魂魄棋手]**: Both progressions now share one resurrected-creature roster (see [Corpse Mastery: Awakening Conditions](/en/mechanics/skilltree#mem_skill_body_lock_corpse--哪些生物计入)):
  - **Included & excluded creatures**: Covers **13** vanilla lunar-mutated or possessed creatures, **2** friendly follower main bodies (excluding detached body and shadows), and masked creatures revived by vanilla `Herald of Tenebrau` (`Void Masque`); excludes living understudy creatures converted via [替身面具], `Deadly Brightshade`, [共生亮茄], `Bright-Eyed Frog`, and both hostile bosses.
  - **Solo point total & legacy save backfill**: Defeating every listed creature once solo records **31** types (worth **31** effective [魂魄棋手] growth points at the default **1×** "Tactics: Growth Rate"; when [魂魄棋手] herself holds a fully corrupted `King's Staff`, she gains **+3** bonus points, up to **34**); older saves keep existing progress and automatically credit previously missed vanilla masked creatures.

###### Core Equipment & Vanilla Headgear Synergy {#v2026-12-equipment-synergy}

- **[电锯惊魂] maxed [暗影等级] tuned down**: Max-upgraded [暗影等级] changes from **7 → 5** (base **1**, `Shadow Atrium` and `Roar-Driven ` each **+2**, ` - Ascended` adjusted from **+2 → 0**), lowering non-Mangem wielders' Sanity drain while holding a maxed Dreadsaw from **21 → 15** per minute. See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).
- **[位面实体降格] duration cap raised**: Initial [位面实体降格] duration against targets with **≥ 20** total planar defense, as well as the extension cap from `Enlightened Crown` projectiles (**1–5** socketed `Celestial Jewels`) or [引导信标] "Halo" [虚影侵蚀区], increases uniformly from **18 seconds → 24 seconds** (each hit still extends duration by **0.4 seconds** per Celestial Jewel). See [Status Effects: Planar Entity Downgrade](/en/mechanics/statuses#def-位面实体降格).
- **Both exclusive W.A.R.B.I.S. armors pair with `W.A.R.B.I.S. Head Gear` & Overcharge arc updates**: Triggered after a **3-second** sync when a follower wears an unbroken `W.A.R.B.I.S. Head Gear` at the same time (see [Equipment: Vanilla Gear Synergies](/en/mechanics/equipment#warbis-headgear-synergy) and [Mangelune: W.A.R.B.I.S. Armor - Overcharge](/en/mechanics/yue#warbis-overcharge)):
  - **[W.A.R.B.I.S.盔甲-加速]**: Shortens its automatic speed-stack interval while locked onto a target from **12 seconds → 6 seconds**, and widens its full-speed frontal cone across headgear target-lock tiers **0–3** from **180°** up to **270°**.
  - **[W.A.R.B.I.S.盔甲-过载] headgear synergy**: Deploys a persistent **3-unit** high-voltage static field; while the headgear's locked target is within **3 units**, it automatically deals **25** base electric damage with **4-unit** chain lightning every **6 → 3 seconds** across lock tiers **0–3**.
  - **[W.A.R.B.I.S.盔甲-过载] arc telegraph & ally protection**: Before a follower or hostile [芒伊月] in Overcharge armor fires a max-charge straight electric arc, a **0.55-second** ground warning track now appears along the locked direction, and hostile boss discharges no longer hit her own-side spawns.

##### Friendly Followers & Tactical Modes {#v2026-12-followers}

###### Guidance Beacon {#v2026-12-guidance-beacon}

Lowers routine tactical casting costs, separates mobile versus stationary channeling radii, and strengthens mid-to-high-tier positional support and healing coordination. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).

- **Two-tier crafting growth**: Crafting growth changes from **3 tiers (1–80 / 81–160 / > 160) → 2 tiers** — effective crafting points **1–80** shorten tactical cooldowns by **0.5%** per point (up to **40%**), removing the former **81–160** Soul-cost reduction tier; points above **80** add **0.125%** direct damage per point to [天基激光] (including Revelation tracking spirals) and [月能激光] (replacing **+0.5%** per point above **160**, and no longer scaling Flare guards or "Fixed Star" greater gestalts).
- **Base Soul costs & empowerment discounts**: Base Soul costs across "Zenith", "Halo", "Heavenly Host", "Godsend", and "Fixed Star" drop respectively from **20 / 25 / 40 / 40 / 80 → 15 / 15 / 30 / 30 / 60**, multiplied by fixed empowerment discounts — **0.8×** while unempowered, **0.9×** under [启迪强化], and **0.9×** on "Zenith" and "Halo" / **1×** on the remaining three tactics under [天启强化].
- **Mobile & channeling signal radii**: Signal radius changes from a fixed **14 units** to **14 units** while mobile and **28 units** while stationary Channeling, governing target-selection range, Enlightenment zone, **5**-`Celestial Jewel` wild-gestalt protection ring, passive recovery range, and aggro-draw radius alike; stationary Channeling ends automatically only when the owner steps past **28 units**.
- **Passive recovery & flare empowerment timers**: Each passive recovery tick no longer scales with crafted gear count, instead randomly restoring **1–20** Health or **1–40** Soul to the owner inside the signal ring; removes the **180-second** cooldown on `Hostile Flares`, lets `Flares` extend [天启强化] by **60 seconds** (cap **180 seconds**), keeps remaining time across owner swaps and reloads, and draws nearby aggro only on flare blasts or tactical casts (removing the **4-second** periodic shadow taunt).
- **"Godsend", "Heavenly Host" & "Fixed Star" updates**:
  - **"Godsend"**: Now draws **1** infinite-durability temporary item at equal odds from a fixed roster for the active empowerment tier — **36** standard items while unempowered (lasting **240 seconds**), **5** Brightshade items under [启迪强化] (lasting **240 seconds**, with bonuses unified to **+5** planar defense or planar damage), and **2** exclusive upgraded armors under [天启强化] (lasting **480 seconds**).
  - **"Heavenly Host"**: Drops meteors around a **14-unit** ring (**5** meteors under [启迪强化], or **10** meteors in two opposing half-rings under [天启强化], spawning allied [增援型敌意虚影-耀斑] and [支援型启迪陷阱-焦散]), and additionally dispatches **4** [支援型修复虚影] under [启迪强化] and [天启强化] (each restoring **6%** max Health on arrival; under [天启强化], each initial gestalt that completes healing sends **1** replacement, up to **8** total per cast).
  - **"Fixed Star"**: Expands suppression field radius from **14 units → 20 units**, speeds up guard-gestalt firing intervals from **0.4 seconds → 0.27 seconds**, and raises greater guard gestalt base damage from **60 → 90**; during [启迪强化] and [天启强化], it also launches **3** predictive waves of up to **5** [支援型启迪陷阱-焦散] each based on enemy movement.

###### Friendly Mangelune (Standard Mode) {#v2026-12-friendly-yue}

Provides reliable planar damage conversion for lunar planar loadouts while improving multi-target ranged volleys and timed-melee combo flow. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#yue-pet-combat).

- **[Lunar Planar Resonance](/en/mechanics/yue-pet#lunar-planar-resonance) & multi-target ranged volleys**: Wearing **≥ 2** valid lunar planar gear pieces or having fed **≥ 1** `Celestial Jewel` activates Lunar Planar Resonance (upgrading ranged attacks' and ranged counterfire's [魂魄刻印] to planar damage, and adding **+15** planar damage to timed-melee weakness counterattacks); [Soul Entity Mastery II](/en/mechanics/skilltree#mem_skill_soul_fire_2) on her changes from applying **2** mark stacks per wisp to locking **3-shot** ranged attacks and counterfire onto up to **3** additional enemies within **12 units** for synchronized volleys.
- **Timed-melee frontal [三连击] & combo retention**: Timed-melee [三连击] widens into a **180°, 3-unit** frontal cleave (removing hit **3**'s [月光灼烧], retaining remaining combo swings for **2.5 seconds** when the first two hits kill with no other enemy nearby, refreshing [跳劈] cooldown only when [跳劈] itself lands the kill, and adjusting weakness duration from **8 seconds → 10 seconds**).
- **Standard command wheel & temporary-armor unequip guard**: "Orbital Reinforcement" cost drops from **50 → 40** Soul; triggering the **5%** signal-exposure mishap on "Orbital Reinforcement" or "Broadcast Coordinates" now sets that order's cooldown to **3 seconds**; "Broadcast Coordinates" removes its `0.2×` (`1/5` damage) friendly-fire protection, now dealing full damage to allies; reviving the follower into a fresh token starts all three cooldown orders on full cooldown; temporary armors that dissolve when removed now require the **5-second** double right-click confirmation on the follower.
- **Refuses shadow equipment**: [友善的芒伊月] now refuses shadow equipment and any gear carrying a [暗影等级] (both when handed directly and via token warp; see [Friendly Mangelune: Doll Armament](/en/mechanics/yue-pet#人偶武装)).

###### Friendly Mangmire (Standard Mode) {#v2026-12-friendly-shadowmem}

Speeds up early-to-mid-game gear stat inheritance and gives high-Shadow-Level builds a clear progression of Soul-cost discounts and Ghost Fire damage scaling. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#shadow-pet-empower).

- **Four-tier [暗影等级] progression**:
  - **Gear stat inheritance (levels 1–10)**: Main-body [暗影等级] gear stat inheritance for her detached body and shadows rises from **8% per level (full at level 13) → 10% per level (full at level 10)**.
  - **Melee planar marks (level 9)**: Body and shadow melee attacks now unlock planar marks at **9** effective Shadow Levels on the main body.
  - **Soul cost discounts (levels 11–15)**: Lowers base Soul costs for summoning [友善的沐尹荒] and starting [分头行动(友善的荒尹沐)] by **8%** per level (**40%** total reduction at level **15**, dropping base costs from **25 / 50 → 15 / 30**, with dismissals and reunions refunding proportionally from actual Soul paid).
  - **Ghost Fire damage scaling (above level 15)**: Each level above **15** adds **10%** direct-hit damage to standard-mode automatic and ranged-counter Ghost Fires (removing extra bounces above level **12**, returning bounces to a fixed **5**, or **10** with [灵魂实体专精二级]).
- **`King's Staff` adjustment & labor Health drain**: Holding an uncorrupted `King's Staff` returns to vanilla Shadow Level **4** (removing the extra **+3**, while fully corrupted still totals **10**) and blocks `Red Gem` fireballs; active labor [暗影负载] Health drain on the main body decreases from **0.5 → 0.45** per working unit per second.
- **Head Out body damage sharing**: During Head Out, [身体(友善的荒尹沐)] transfers a flat **50%** of post-mitigation damage taken to Mangmire's main body.

###### Soul Chessmaster {#v2026-12-soul-chessmaster}

Lets players hold and end "Long Think" stationing freely around combat flow, unlocks mid-game planar bonuses earlier, and eliminates Health loss when wisps return out of combat. See [Friendly Mangmire & Soul Chessmaster: Soul Chessmaster](/en/mechanics/shadowmem-pet#sage-mode).

- **Continuous stationing in "Long Think"**: "Long Think" removes its fixed **29-second** duration cap, stationing continuously in place until manually ended or the target disengages (base cooldown changes from **30 seconds → 40 seconds** starting on cast, with a fixed **3-second** cooldown added when ending "Long Think").
- **Lower unlock threshold for planar damage**: Effective resurrected-creature kill points required to unlock planar marks plus chain-detonation and "Long Think" planar bonuses decrease from **20 → 12** (keeping **16%** bonus Ghost Fire direct-hit damage per point above **20**); planar-sourced damage resolved during the delayed detonation period splits **50% physical + 50% planar**.
- **Full Health refund on returning wisps & running formation**: All Ghost Fires flying back to the main body out of combat now refund **100%** of the Health actually spent when created (removing the return penalty on promoted wisps); the **4** tactical shadows now run into place when reforming their diamond formation.

##### Boss Fight Adjustments {#v2026-12-bosses}

###### Caustic Snares & Orbital Laser Boat Damage {#v2026-12-snares-lasers}

Meteors now explode on a direct hit. Snares left on the ground give a warning before they explode. All Orbital Laser variants now follow the same rules for damage to boats.

- **[启迪陷阱-焦散] and [支援型启迪陷阱-焦散] rework** Both versions deal [月能灼烧伤害] within **3 units** on impact, during pulses, and when they explode. Sleep immunity does not prevent this damage. See [Mangelune's snares](/en/mechanics/yue#启迪陷阱-焦散).
  - **Direct hits** The meteor deals **30** damage on impact. If a target is within **1 unit** of the center, the meteor immediately explodes for another **30** damage and leaves no snare.
  - **Pulse damage** Without a direct hit, the meteor leaves a snare for **20–30 seconds**. Targets in range lose **5 Health** per second while it pulses.
  - **Blast warning** The snare stops pulsing **1 second** before it explodes on its own. Its light draws inward and a warning sounds. The explosion deals **30** damage whether the snare expires or someone mines it. Snares from hostile airstrikes or an exposed signal drop no `Moon Shards`.
- **Unified [天基激光] boat damage**: All hostile and allied [天基激光] variants (including **7-column** sweep arrays, tracking spirals, stationary spirals, and Guidance Beacon "Zenith") now uniformly deal **15** hull damage and open a small leak when hitting boats. See [Mangelune: Orbital Laser](/en/mechanics/yue#def-天基激光).

###### Hostile Mangelune {#v2026-12-hostile-yue}

Sharpens range management against close versus ranged weapons and gives melee players wearing reflective armor clearer reaction time to dodge. See [Mangelune](/en/mechanics/yue#def-芒伊月).

- **Expanded safe distance & permanent frontal [三连击]**: During Phase One attack cooldowns and Phase Two melee weakness, Mangelune keeps roughly a **10-unit** safe distance by default, temporarily expanding it up to roughly **14 units** after taking hits from farther away; Phase Two [三连击] permanently cleaves a **180°, 3-unit** frontal arc under default settings (no longer restricted to "Total War"), and while pursuing her primary target she can swing once every **6 seconds** at another enemy within **3 units** that recently attacked her without losing her primary target.
- **Longer counter telegraphs against reflective armor**: Phase Two weakness [近战反击] has a **0.32-second** base telegraph; while she is not under [位面实体降格] and wears armor that causes reflective hitstun to the attacker, the telegraph automatically extends to **0.52 seconds** (or **0.58 seconds** while wearing `Bramble Husk` or `Brambleshade Armor` against attackers not immune to bramble reflection).
- **Stronger transition suppression field**: Her **20-unit** transition suppression field speeds up guard-gestalt firing intervals from **0.5 seconds → 0.27 seconds** and raises greater guard gestalt base damage from **60 → 90** (retaining her primary target across phase transitions, with boss-side spawns never damaging one another).
- **Armor pool, [月光龙鳞甲-碎晶] & supply-pod anti-snatch lock**: Removes `Thulecite Suit` from the pre-rift base armor pool; changes [月光龙鳞甲-碎晶] initial shard ammo on equip from **8 → 0**, and when the boss dies permanently in that armor each ingredient in the world's active recipe rolls independently at **80%** to drop; each hostile Mangelune triggers her special response and calls a replacement pod only the **first time her supply pod is opened early** by a player, after which all subsequent supply pods for that boss are encrypted and can no longer be opened early.

###### Hostile Mangmire {#v2026-12-hostile-shadowmem}

- **Players can actively block marking magenta homing Ghost Fires**: Living players within **1.8 units** can now step into the flight path to block Mangmire's magenta marking Ghost Fires for teammates (including volleys stockpiled every **6 seconds** by the Phase Two floating head and wisps relaying between shadow nodes); blocked wisps dissipate immediately on contact, dealing **0.5×** standard Ghost Fire damage and applying **1** non-detonating [魂魄刻印] stack (keeping **5** bounces when targeting non-player creatures). See [Mangmire: Ghost Fire Relay](/en/mechanics/shadowmem#鬼火传递).

##### Shared Combat Mechanics {#v2026-12-combat}

###### Threat Retention, Follower Escort Order & Continuous Kiting {#v2026-12-aggro-kiting}

<span id="cross-system-combat" class="dst-anchor"></span>Stabilizes aggro ownership in co-op and multi-follower fights, unifies follower escort order, and makes ranged follower and understudy movement smoother.

- **Boss & Flare guard threat retention**: Both hostile and friendly bosses along with [常规型敌意虚影-耀斑] and [增援型敌意虚影-耀斑] prioritize targets dealing sustained high damage during group fights rather than switching targets on stray hits; active aggro priority is strictly symmetrical across the two hostile bosses ([芒伊月] targets shadow-aligned creatures before players; [荒尹沐] targets lunar-aligned creatures before players, and neither initiates on unengaged player followers).
- **5-tier friendly follower escort order**: Both friendly followers select combat targets in a fixed order — ① target manually picked via command wheel > ② self-defense > ③ focus the owner's current target > ④ protect the owner plus same-owner friendly followers and understudy creatures > ⑤ actively clear nearby hostiles.
- **Continuous kiting for ranged followers & understudy creatures**: Ranged [友善的芒伊月], standard [友善的沐尹荒], and standby understudy creatures move continuously around targets at safe spacing during attack cooldowns, automatically reversing direction along coastlines or terrain edges (understudy creatures keep roughly **10 units** of safe distance by default, expanding up to roughly **14 units** after taking hits from farther away). See [Followers Overview: Shared Commands & Protection Rules](/en/mechanics/followers#common-command) and [Understudy Creatures](/en/mechanics/symbionts#understudy-squad).
- **Knockback against large creatures** Both hostile and friendly Mangelune can push back some large creatures that resist normal knockback. When Melee Counterattack or a knockback hit of Triple Strike connects, a mobile target slides back without interrupting its current action. Heavier creatures slide a shorter distance.

###### Freezing, Burning, Shock & External Teleportation {#v2026-12-freeze-fire}

Removes blanket immunity to freezing, burning, electric shock, and external teleportation on bosses and followers — keeping existing control, elemental, and teleport items and skills meaningful in boss fights instead of rendering them useless through flat immunity, while balancing combat with resistances and out-of-combat fire avoidance. See [Status Effects: Freeze, Fire, Shock & Teleport Rules](/en/mechanics/statuses#ice-fire-rules).

- **Unified resistances & status rules (6 flesh entities)**: Hostile and friendly [芒伊月], [荒尹沐] (including Phase Two floating head and headless body), and detached [身体(友善的荒尹沐)] share explosion resistance and escalating freeze resistance, can be ignited, shocked (negated by insulated gear; hostile bosses build shock resistance), and externally teleported, while staying sleep-immune; pure shadows ([沐尹荒], [友善的沐尹荒], and [魂魄棋手] tactical shadows) can be teleported too, but stay immune to freeze, fire, sleep, and electric hitstun.
- **Vanilla fire spread & out-of-combat avoidance**: None of the 6 flesh entities have built-in fire damage reduction; while burning, they radiate heat outward and can ignite nearby flammables by vanilla rules ([共生亮茄] still does not spread fire outward), and out of combat they automatically steer clear of persistent ground fires and `Lunar Energy Tiles`.
- **Follower & split-unit return after distant external teleportation**: If external teleportation leaves an escorting friendly follower or detached body/shadow over **40 units** from her owner or head for **5 seconds**, it teleports back while keeping statuses and cooldowns (Mangelune uses lunar motes, Mangmire's head and body use a shadow pool, and pure shadows blink directly, with no invulnerability or fire extinguishing; hostile boss main bodies do not return to players).
- **Shadow melee shift when freezing hostile Phase Two Mangmire's floating head**: Freezing the Phase Two floating head stops the headless body in place immediately, while up to **4** active [沐尹荒] (plus manifested [寄生幻影] when "In Lockstep" is enabled) break formation to pursue melee targets autonomously within **16 units** until the floating head unfreezes.
- **Command-wheel lock & channeling interruption rules**: While either friendly follower is frozen, her command wheel locks temporarily in both standard and tactical modes and cannot break freeze early via "Ascension" or "Hibernate"; during stationary Channeling, [友善的芒伊月] is immune to electric shock interruption, but being frozen still ends Channeling immediately and refunds any unexploded flare.
- **Lunar laser unfreezing & independent burn system**: Direct hits from [天基激光] and [月能激光] unfreeze targets immediately; [月能灼烧伤害] and ordinary fire operate independently, neither igniting nor extinguishing each other.

##### <span id="latest-renames" class="dst-anchor"></span>Terminology Renames (5 Items) {#v2026-12-renames}

<div class="archive-stack-table">

| Former Name | Current Official Name | Notes & Link |
| :--- | :--- | :--- |
| Infect (Understudy's Masque split action) | **Assimilate** | Action name for dividing Understudy's Masque durability evenly onto another vanilla mask unified to `Assimilate`; see [Understudy's Masque](/en/mechanics/symbionts#替身面具) |
| Enlightened Trap (Boss airstrike / Guidance Beacon ally trap) | **[启迪陷阱-焦散] / [支援型启迪陷阱-焦散]** | A direct hit makes the meteor explode immediately. Otherwise, it leaves a snare behind. See [Mangelune's summons](/en/mechanics/yue#启迪陷阱-焦散) and [Guidance Beacon](/en/mechanics/yue-pet#支援型启迪陷阱-焦散). |
| Hunting (Chinese bottom key-hint bar label) | **Prowl** | Bottom skill key-hint bar label for Beast stealth hunting unified (`Prowl` in English); see [Skill Keybindings & Hint Bar](/en/mechanics/interface#key-bindings) |
| Ward Guard (Chinese follower inspect UI) | **Station Guard** | Stationed status label in follower inspection details unified to `Station Guard`; see [Followers Overview](/en/mechanics/followers#common-command) |
| Friendly Mangmire (Clone) | **Friendly Mangmire (Body)** | Friendly Mangmire's detached Head Out unit is formally named `Friendly Mangmire (Body)` / `Body`; see [Friendly Mangmire (Body)](/en/mechanics/shadowmem-pet#身体-友善的荒尹沐) |

</div>


##### Bug Fixes & Performance Optimizations (12 Items) {#v2026-12-fixes}

- Fixed an issue where Anti-Rollback Penalty could differ from the server setting. Switching difficulty presets now leaves this setting unchanged.
- Fixed deaths caused by vanilla `Herald of Tenebrau` parasitism skipping death stat records and [灵魂裂痕] calculation, as well as non-parasitized deaths such as mounted deaths failing to leave [芒芒的尸体].
- Fixed player death and revival resolution potentially interfering with Winona's vine save, WX-78 revival handling, and death-cause display.
- Fixed top boss health bars from the `Epic Health Bar` mod flickering or disappearing while bosses are frozen.
- Fixed saving and re-entering a world during post-kill body recovery after defeating hostile Phase Two [荒尹沐] losing loot and [无主的先驱], as well as reloading during transitions or on kill occasionally scrambling boss state, spawning extra shadows, or firing Ghost Fires.
- Fixed hostile Phase Two [荒尹沐]'s **46-second** out-of-combat rejoin countdown ignoring headless-body combat and refreshing on **0**-damage hits, plus [编织梦魇] destruction backlash and "Mangmire: Soul Persist" shared damage missing source attribution or being reduced by damage mitigation.
- Fixed [友善的沐尹荒] occasionally stalling in place outside her tether range or remaining invisible after an interrupted blink lunge, alongside recall residue on [身体(友善的荒尹沐)] and tokens failing to clean up synchronously when [友善的荒尹沐] dies.
- Fixed [友善的芒伊月]'s standard-wheel "Orbital Reinforcement" opening its aiming reticle with less than **40** Soul, allied [天基激光] occasionally skipping hull damage when hitting creatures and boats simultaneously, and inconsistent impact damage radii on non-snare meteors in [引导信标] "Heavenly Host" and "Godsend" (unified to **3.5 units**).
- Fixed defeating masked creatures parasitized by vanilla `Herald of Tenebrau` failing to count toward resurrected-creature kill progress, and updated [魂魄棋手] wheel "Hibernate" and "Transpose" hover descriptions to match actual behavior.
- Completed death-announcement source names for [鬼火], [魂魄刻印], [月光灼烧], Enlightened drop meteors, "Mangmire: Soul Persist", and shadow backlash, and added hit sound effects plus turning particle trails across all **3** Ghost Fire types.
- Added several non-combat idle animations and inspection easter-egg interactions for [友善的芒伊月] and [友善的荒尹沐] without affecting combat or labor.
- Compressed mod audio files and switched audio assets to on-demand loading, reducing mod download size and runtime memory usage.


</div>
</details>

<details class="archive-disclosure">
<summary><span id="v2026-11-29" class="dst-anchor"></span>2026.11.29 · Mangem Reborn: Gospel &amp; Masque<span class="disclosure-description">Initial Guidance Beacon &amp; Soul Chessmaster, Symbiotic Brightshade &amp; Understudy's Masque, dedicated Collar slot, in-game settings &amp; Second Person guidance, rework renames &amp; moved mechanics · Expand on demand</span></summary>
<div class="archive-disclosure-body">

Below is the historical archive from the **2026.11.29** rework release (alongside a same-day packaging hotfix that cleaned up empty folders with no in-game changes); several initial numbers were subsequently adjusted in **2026.12.16** above, so always consult each mechanic's dedicated page for active rules.

::: tip Legacy Save Upgrade Notice {#save-backup}
When the **client world creation/host screen** launches a pre-rework save for the first time, the game automatically shows a backup prompt in your current UI language to create a full `[Mangem pre-update backup]` save copy in one click (dedicated servers instead log a reminder for the host to stop the server and back up manually); upon entering the save, legacy collars move automatically into the new dedicated Collar slot, and carried items affected by the **15 slots → 14 slots** inventory change are returned safely. See [Interface, Keys & Guide: Save Protection](/en/mechanics/interface#save-safety).
:::

##### <span id="highlights" class="dst-anchor"></span>Character, Core Equipment & Statuses {#v2026-11-character}

- **Dedicated Collar slot & 14-slot inventory**: [封印项圈] now equips into its own Collar slot alongside hats and helmets, with all defense and durability removed; former Lv.II and ordinary Lv.III merged into Lv.II, and former Lv.IV Lunar/Shadow branches are renamed [封印项圈-凝神] and [恐惧具象·封印项圈]. See [Equipment: Seal Collar](/en/mechanics/equipment#collar-slot).
- **8 Dreadsaw upgrade combinations**: Feeding an off-cooldown [被囚禁的虚影] (` - Ascended`), `Shadow Atrium` (`Heartstopper`), and [无主的先驱] (`Roar-Driven `) to the Dreadsaw in any order unlocks **8** forms (carrying base **1** [暗影等级] at release, up to **7** maxed). See [Equipment: Dreadsaw](/en/mechanics/equipment#dreadsaw).
- **Two Beast combat modes & Wraith Halo**: Added a Classic/Modern Beast combat mode switch; Wraith Mode now shows a player-only [怨灵光轮] above and behind Mangem's head and blocks lethal hits by spending Soul or Sanity in sequence; jump feel and equipment handoff during [分头行动] were reworked as well. See [Character Mechanics: Three Forms](/en/mechanics/core#three-forms).
- **Seasoned exclusive dishes & Cold Tossed Brains rework**: All **5** exclusive dishes can be seasoned with Warly's **4** seasonings (**20** seasoned dishes total) and stay fresh inside graves; [凉拌脑花] is reworked into [理智反转]; [芒式修补] is renamed and can also repair a cooling [被囚禁的虚影] directly back to ready state. See [Items & Food](/en/mechanics/items#_4-食物与料理).
- **Corpse interactions with King's Staff & Queen's Torch**: A fully corrupted `King's Staff` can directly trigger Shadow Parasitism on an un-embalmed corpse (not upgraded with [尸体防腐核心]), while a burning `Queen's Torch` nearby prevents or aborts Shadow Parasitism; freshness restored by salting an embalmed corpse is tuned to **30%**. See [Items & Food: Mangem's Corpse](/en/mechanics/items#def-芒芒的尸体).
- **Ink status bar & status effect updates**: Added an ink-style status bar; with [彼世的光芒] active, taking hits grants [闪萤] and dodging counter-applies [魂魄刻印] to attackers, and the skill gains an independent cooldown; [本源协调] switches ongoing Synergy directly by right-clicking `Dreadstone` or `Pure Brilliance` (without consuming the crystal); wearing a **5**-jewel `Enlightened Crown` cleanses and blocks [月光灼烧] (without blocking [位面实体降格] or [月夷焦土]), with initial [位面实体降格] duration against targets at **≥ 20** total planar defense and crown extension cap set to **18 seconds**. See [Status Effects](/en/mechanics/statuses#status-bar-guide) and [Skill Tree](/en/mechanics/skilltree).

##### Boss Fight Overhauls {#v2026-11-bosses}

- **Planar Parasitism rule adjustments**: Removed the old shadow-parasitism bias and disguised gestalt mechanics, added lunar energy bonuses inside Moonstorms, and separated Surface and Caves [位面封锁] cooldowns (counted from when a corpse actually turns into a boss) to block new parasitism while active. See [Parasitism & Enemies](/en/mechanics/enemies#def-位面寄生).
- **Mangelune changed to pure lunar faction**: Removed Phase Two shadow red-eye mode, adding buffs while Lunar Rifts are open (including reworked [W.A.R.B.I.S.盔甲-过载], plus [月光龙鳞甲-碎晶] with Uncompromising Mode enabled), rage, close/ranged counterattacks, a **20-unit** transition suppression field (initial **0.5-second** firing interval and **60** greater gestalt base damage) with [修复型虚影] healing, and a **54-second** near-death execution countdown; [月夷焦土] now only lays `Lunar Energy Tiles`, laser telegraph trimming is split into the separate "Mangelune: Undeclared War" switch, and Orbital Laser and Lunar Laser base damages can be tuned separately. See [Mangelune](/en/mechanics/yue#def-芒伊月).
- **Mangmire awakening ritual & Phase Two overhaul**: Added a pure-shadow revival ritual, buffs while Shadow Rifts are open, and custom combat music; Phase One blinks away after **4** hits taken, while the Phase Two floating head charges timed Ghost Fire volleys and swaps places with an active body or shadow after **4** hits taken; added `Queen's Torch` burning of nearby [编织梦魇]; adjusted "Mangmire: Mind Blockade", reworked optional multiplayer enhancement "Mangmire: In Lockstep" (adding [寄生幻影]), and added "Mangmire: Soul Persist" (both off by default across all four presets at initial release); Cave loot changed to [无主的先驱]. See [Mangmire](/en/mechanics/shadowmem#def-荒尹沐).

##### <span id="随从与盟友新体系" class="dst-anchor"></span>Followers, In-Game Interface & Server Settings {#v2026-11-followers}

- **Shared grave slots & base commands for both boss followers**: [友善的芒伊月] and [友善的荒尹沐] share follower slots capped by active [芒芒的坟墓] count in the current world (Surface and Caves counted separately; followers stored via "Ascension" still use a slot); ownership, Combat (Standby) / Combat (Alert) toggling, and token-drop stationing rules are unified. See [Followers Overview](/en/mechanics/followers#follower-lifecycle).
- **Friendly Mangelune · Initial Guidance Beacon release**: After activating [死体精通], equipping `Enlightened Crown` switches to an **8-slot** command wheel (**5** rechargeable tactics + **3** general orders, initial **14-unit** operating radius), calling drop pods via "Godsend - Revelation" while empowered by a `Hostile Flare` to obtain **2** exclusive armors for the follower; initial release scaled across **3 tiers** (**1–80 / 81–160 / > 160**) of cumulative unique crafted gear types to reduce cooldowns, lower Soul costs, and boost damage. See [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#def-引导信标).
- **Friendly Mangmire · Initial Soul Chessmaster release**: Standard mode syncs detached body and shadow attack/defense stats live with main-body [暗影等级] (initial **8%** per level, full at level **13**); after activating [死体精通], equipping `Sage's Masque` switches to [魂魄棋手] mode with a **10-slot** command wheel, spending Health automatically to stockpile wisps (faster at lower Health) for chain mark detonations, with initial "Long Think" lasting **29 seconds** and planar conversion unlocking at **20** resurrected-creature kills. See [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#sage-mode).
- **Symbiotic Brightshade & Blight**: Using an off-cooldown [被囚禁的虚影] on a land plant grows a stationary [共生亮茄] that automatically tends nearby farmland and spreads spores to weaken wild Brightshades into [致郁亮茄]; uses no grave follower slots. See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#共生亮茄).
- **Hostless Herald & Understudy's Masque**: Transform **18** vanilla masks with [无主的先驱] into [替身面具] and place it on **17** whitelisted creature types to turn them into understudy creatures (configurable cap, using no grave follower slots). See [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts#替身面具).
- **In-game personal settings, Second Person guidance & server config groups**: Added `ESC → Options → Mangem Mod Settings` (**3** tabs with **13** initial personal settings + **6** skill keybinds supporting middle and side mouse buttons), a dynamic skill key-hint bar, and an offline local skin selector; added **16** Second Person on-screen guidance prompts and **6** exploration clues (including shelter shimmer hints before unlocking Fox's Murder House); reorganized world mod settings into **10** collapsible groups supporting both client free input and web-panel step dropdowns, adding "Death Soul Rift", "Mangelune: Undeclared War", "Orbital Laser: Damage", "Lunar Laser: Base DPS", "Mangmire: Soul Persist", "Friendly Mangmire: CD", "Tactics: Growth Rate", and "Understudy: Max Hosts". See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings) and [Server Settings](/en/mechanics/settings).

##### <span id="renames" class="dst-anchor"></span>Rework Terminology Rename Reference {#v2026-11-renames}

Shadow and lunar affixes across the mod follow a unified format (shadow prefix + base name + lunar suffix; in English, a trailing space for shadow prefixes and ` - ` for lunar suffixes); Wiki articles use the updated official names, while legacy links and hover terms redirect automatically (for the **2026.12.16** additions covering `Assimilate`, [启迪陷阱-焦散] / [支援型启迪陷阱-焦散], `Prowl`, `Station Guard`, and `Body` — **5** renames total — see [2026.12.16 Current Terminology Renames](#latest-renames) above):

<div class="archive-stack-table">

| Former Name | Current Official Name | Notes & Link |
| :--- | :--- | :--- |
| Mangem (former mod title) | **Mangem Reborn: Gospel & Masque** | Short title `Mangem Reborn`; Chinese title hyphenated from middle dot to `-` |
| Mangem - Phantom Apparition / Seal - Phantom Apparition / Corpse - Phantom Apparition | **Phantom Apparition Mangem / Phantom Apparition Seal / Phantom Apparition Corpse** | Unified shadow-prefix naming |
| Shining Mark | **[闪萤]** | Updated status mechanics; see [Status Effects: Glimmerflies](/en/mechanics/statuses#def-闪萤) |
| Seal Collar Lv.IV (Lunar / Shadow), Seal Collar Lv.III - Lunar / Lv.III - Shadow | **[封印项圈-凝神] / [恐惧具象·封印项圈]** | Former Lv.II and Lv.III merged into Lv.II; see [Seal Collar](/en/mechanics/equipment#def-封印项圈) |
| Mangem Technique: Repair | **[芒式修补]** | Simplified naming; see [Mangem Repair](/en/mechanics/items#def-芒式修补) |
| Roaring ... / Pioneer's ... (Dreadsaw affixes) | **`Roar-Driven ` / ` - Ascended`** | Unified shadow prefix and lunar suffix (**8** forms total); see [Dreadsaw](/en/mechanics/equipment#dreadsaw) |
| Enlightened Inimical Gestalt / Standard & Reinforcement Inimical Gestalt: Flare | **[常规型敌意虚影-耀斑] / [增援型敌意虚影-耀斑]** | Distinguishes hostile boss spawns from Beacon ally reinforcements; see [Mangelune Derivatives](/en/mechanics/yue#def-常规型敌意虚影-耀斑) |
| W.A.R.B.I.S. Armor: Enlightened / Overcharge, Moonglass Mail: Enlightened / Shatter | **[W.A.R.B.I.S.盔甲-过载] / [月光龙鳞甲-碎晶]** | Unified lunar hyphen suffix for Mangelune's upgraded armors; see [Mangelune: Boss-Exclusive Armor Upgrades](/en/mechanics/yue#启迪强化) |
| W.A.R.B.I.S. Armor: Acceleration / Brightshade Armor: Invasion | **[W.A.R.B.I.S.盔甲-加速] / [亮茄盔甲-侵袭]** | Unified lunar hyphen suffix for Guidance Beacon armors; see [Guidance Beacon](/en/mechanics/yue-pet#def-引导信标) |
| Enlightened %s / %s of Revelation, : Notional / : Enlightened (Beacon buffs & temp gear) | **`%s - Enlightened` / `%s - Revelation`, ` - Notional` / ` - Enlightened`** | Unified lunar hyphen suffix |
| Combat · Standby / Combat · Alert | **Combat (Standby) / Combat (Alert)** | Unified follower command-wheel combat button labels |
| Mangelune Melee Mode (missing colon in ZH) | **[芒伊月：近战模式]** | Standardized colon formatting (`Mangelune: Melee Mode`); see [Status Effects](/en/mechanics/statuses#def-芒伊月：近战模式) |
| Shadow Subjects (old Cold Tossed Brains buff) | **[理智反转]** | Reworked into Sanity Inversion; see [Status Effects: Sanity Inversion](/en/mechanics/statuses#def-理智反转) |
| Corrupted Gestalt (Cave Mangmire drop) | **[无主的先驱]** | Cave Mangmire now always drops Hostless Herald; legacy [被侵蚀的虚影] in old saves remain compatible |
| MangECHOES Settings (old English panel name) | **Mangem Mod Settings** | Unified English naming across in-game and server menus; English proper nouns also unified: `Mangem's Hand`, `Enlightened Trap`, `Gestalt Erosion Zone`, `Guidance Beacon`, `Understudy's Masque` |

</div>

##### <span id="removed-or-moved" class="dst-anchor"></span>Removed & Moved Legacy Mechanics {#v2026-11-removed}

<div class="archive-rules">

- **7 personal preferences moved out of server config** Jump habit, Safe Jump, Soul floating text, Buff panel, Buff timer format, Dreadsaw Revved Up sound, and Beast Form attack sound moved from server settings into local `ESC → Options → Mangem Mod Settings`, saved independently per device and inherited automatically on first update. See [Interface, Keys & Guide](/en/mechanics/interface#in-game-settings).
- **Legacy revival side-statuses removed** [复生虚弱], [澎湃心核], and [永恒心核] and their triggers have been removed; current revival penalties focus on [灵魂震荡] and [灵魂裂痕]. See [Character Mechanics: Death & Revival Penalties](/en/mechanics/core#def-死亡复活惩罚).
- **Origin Coordination no longer eats crystals** Removed the old eat-to-trigger method; living players now right-click `Dreadstone` or `Pure Brilliance` directly to toggle ongoing Synergy (without consuming the crystal). See [Items & Food: Crystal Interactions](/en/mechanics/items#_2-物品) and [Origin Coordination](/en/mechanics/skilltree#mem_skill_body_medicine).
- **Mangelune Phase Two shadow red-eye & old regen removed** Mangelune is now pure lunar faction with no shadow red-eye mode; "Mangelune: Healing" now scales healing per [修复型虚影] and other heals (indirectly affecting how long the transition takes to reach its healing threshold), while the near-death countdown length stays fixed. See [Mangelune](/en/mechanics/yue#moon-transition).
- **Woven Nightmare active-kill penalty removed** Actively killing [编织梦魇] no longer spawns extra shadow creatures; a burning `Queen's Torch` nearby burns them directly. See [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#编织梦魇).
- **Page structure split** Collar, Dreadsaw, and Head Out moved from Items & Food to [Equipment](/en/mechanics/equipment); Friendly Followers split into [Followers Overview](/en/mechanics/followers), [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet), [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet), and [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts); Mod Settings split into [Interface, Keys & Guide](/en/mechanics/interface) and [Server Settings](/en/mechanics/settings). Old bookmark links forward automatically.

</div>

</div>
</details>
