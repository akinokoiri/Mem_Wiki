---
pageClass: ink-archive archive-items
title: Equipment
description: Mangem's Collar slot, three tiers of Seal Collars, Dreadsaw upgrades, and Head Out mechanics.
outline: [2, 3]
prev:
  text: Character Mechanics
  link: /en/mechanics/core
next:
  text: Items & Food
  link: /en/mechanics/items
---

<span id="_3-装备" class="dst-anchor"></span>

# Equipment {#核心装备}

<SectionRail :items="[
  { id: 'collar-slot', label: 'Collar Slot & Headgear' },
  { id: 'seal-collar', label: 'Seal Collar' },
  { id: 'dreadsaw', label: 'Dreadsaw & Upgrades' },
  { id: 'head-out', label: 'Head Out & Hands-On' },
  { id: 'vanilla-gear-synergy', label: 'Vanilla Gear Synergies' }
]" />

This page covers Mangem's two core pieces of gear plus mod-specific vanilla gear interactions: [封印项圈] equips in a dedicated Collar slot to reduce form-switching penalties, with Lunar/Shadow branches aiding Sanity or Soul recovery; [电锯惊魂] handles chopping, dismantling, three permanent upgrades (8 forms total), and [分头行动]; the closing section covers special interactions with `Enlightened Crown`, `Queen's Torch`, and `King's Staff`.

## Collar Slot & Headgear {#collar-slot}

<div class="section-lead">

Seal Collars use a dedicated equipment slot exclusive to Mangem without occupying the head slot or conflicting with headgear. Enlightened Crown, Bone Helm, and functional hats equip directly in the head slot and work independently.

</div>

<MediaCard position="center"
  src="/mechanics/collar-dedicated-slot.webp"
  caption="Bottom inventory bar (14 slots) with the dedicated Collar slot on the right (and persistent skill key hints above left)"
  width="760px" :intrinsic-width="1199" :intrinsic-height="123" loading="lazy" />

<span id="物品栏与装备继承" class="dst-anchor"></span>

- **Dedicated slot**: shown only for Mangem and accepts [封印项圈] exclusively; other characters hold collars as ordinary items and cannot equip them.
- **Inventory size**: Mangem's base inventory is adjusted to **14 slots** (any item left in slot 15 of an older save drops safely at your feet on load).
- **Independent coexistence with headgear**: Enlightened Crown, Bone Helm, Miner Hat, Gardeneer Hat, goggles, and other hats equip directly in the native head slot with independent armor, lighting, and night vision without interfering with Seal Collars (legacy hats stored inside old collar containers are extracted automatically on load or equip).
- **Beast Form equipment whitelist**: the dedicated collar slot stays available in [兽化], while the native head slot continues to follow [Beast Form equipment rules](/en/mechanics/core#beast-equipment).
- **Nine-slot equipment bar compatibility**: supported for the nine-slot equipment bar mod, covering Beast Form unequipping on extended slots, [暗影观察者] immunity, maxed Enlightened Crown checks, and Head Out equipment handoff.

## [#封印项圈]<DSTIcon icon="collar" />Seal Collar {#seal-collar}

<div class="section-lead">

[封印项圈] comes in three tiers across four models (Lv.I → Lv.II → Lv.III - Lunar / Shadow). All models have **no durability**, never break, provide no armor / planar defense / faction reduction, and **cannot be repaired with [芒式·修补]** (unlike the legacy version, collar defense and durability have been removed).

</div>

<span id="封印项圈" class="dst-anchor"></span><span id="def-封印项圈lv1" class="dst-anchor"></span><span id="def-封印项圈lv2" class="dst-anchor"></span><span id="def-封印项圈lv3" class="dst-anchor"></span>

- **Lv.I**: carried from spawn; suppresses [怨灵] while worn, with no form-penalty reductions.
- **Lv.II**: crafted at a Science Machine; halves both the Sanity cost of leaving [兽化] and the Health penalty of removing the collar.
- **Lv.III (Lunar / Shadow branches)**: upgraded at [狐狸的凶宅] using standard Lunar Island or Ruins materials, with the Lunar branch aiding Sanity recovery and the Shadow branch aiding Soul recovery.

### Tiers & Crafting Recipes {#等级与制作配方}

The [Server Settings: Equipment Recipes](/en/mechanics/settings#common-switches) option **scales only the extra exploration materials of Lv.III collars**: Easy (including Casual / Normal presets) halves them, while Hard doubles them. The prerequisite Lv.II collar is always 1, and Lv.I / Lv.II recipes are unaffected.

<ComparisonTable label-id="等级与制作配方" class="collar-table">

| Tier | Crafting Tech | Default Recipe | Easy / Hard Extra Materials | Beast Exit Sanity Reduction | Collar Removal HP Reduction |
|---|---|---|---|---:|---:|
| **Seal Collar Lv.I** | Character tab | Nightmare Fuel × 3 | Unchanged | 0% | 0% (−20% max HP, min 1 HP) |
| **Seal Collar Lv.II** | Science Machine | Seal Collar Lv.I × 1 + Beefalo Wool × 2 + Silk × 2 + Bunny Puff × 1 | Unchanged | **50%** | **50%** (−10% max HP, min 1 HP) |
| **[月项圈]** (Seal Collar Lv.III - Lunar) | [狐狸的凶宅] | Seal Collar Lv.II × 1 + Moon Shard × 10 + Moon Moth × 2 + Moon Rock × 4 | Easy: Moon Shard 5 + Moon Moth 1 + Moon Rock 2<br>Hard: Moon Shard 20 + Moon Moth 4 + Moon Rock 8 | **100%** (no Sanity loss) | **50%** (−10% max HP, min 1 HP) |
| **[暗项圈]** (Seal Collar Lv.III - Shadow) | [狐狸的凶宅] | Seal Collar Lv.II × 1 + Thulecite × 4 + Nightmare Fuel × 6 + Living Log × 2 | Easy: Thulecite 2 + Nightmare Fuel 3 + Living Log 1<br>Hard: Thulecite 8 + Nightmare Fuel 12 + Living Log 4 | **50%** | **100%** (no HP loss, stagger only) |

</ComparisonTable>

<p class="archive-table-note">Removing a collar deducts current Health down to at least 1 HP and never lowers maximum Health.</p>

### [#暗项圈][#月项圈]Seal Collar Lv.III - Lunar & Lv.III - Shadow {#lv4-暗项圈与月项圈}

<span id="def-封印项圈lv3·暗" class="dst-anchor"></span><span id="def-封印项圈lv4·暗" class="dst-anchor"></span><span id="def-封印项圈lv3·月" class="dst-anchor"></span><span id="def-封印项圈lv4·月" class="dst-anchor"></span>

<div class="archive-stack-table">

| Property | <DSTIcon icon="collar-lv4-yue" />Seal Collar Lv.III - Lunar | <DSTIcon icon="collar-lv4-an" />Seal Collar Lv.III - Shadow |
| :--- | :--- | :--- |
| **Form penalties** | Leaving [兽化] costs zero Sanity (100% reduction); removing collar halves HP loss (50% reduction) | Removing collar costs zero HP (100% reduction, stagger only); leaving Beast Form halves Sanity loss (50% reduction) |
| **Faction & traits** | — | Shadow item carrying **Level 3** [暗影等级]; Greater Gestalts become actively hostile while worn |
| **Ongoing recovery** | Passive **+3.33 Sanity/min** stacking with hats | While Soul is below max, drains **−20 Sanity/min** and restores **0.125–0.50 Soul/s** by Sanity bracket (see table below) |
| **Resource amplification** | Lower Soul grants higher positive Sanity recovery (scales linearly with missing Soul: **1.0×** at full Soul, up to **1.5× / +50%** at empty Soul) | All positive Soul gain increases by **+10% to +40%** by Sanity bracket (see table below) |

</div>

#### Shadow Collar: Sanity & Soul Recovery Rate {#暗项圈四档理智回魂效率}

[暗项圈] splits into four efficiency tiers by current Sanity percentage; when Sanity rises, it must exceed a threshold by **5%** before stepping down, preventing flicker near boundaries:

| Sanity Bracket | Soul Regen / s | Positive Soul Gain Bonus |
| :--- | :---: | :---: |
| Sanity > 75% | 0.125 Soul/s | +10% |
| Sanity 50% – 75% | 0.25 Soul/s | +20% |
| Sanity 25% – 50% | 0.375 Soul/s | +30% |
| **Sanity < 25%** | **0.50 Soul/s** | **+40%** |

All continuous Soul gain and drain rates are summed before settling, so positive and negative rates directly offset each other; in the lowest Sanity bracket (**0.50 Soul/s**), [暗项圈] exactly offsets the default per-second Soul drain of either [分头行动] or [四象离魂]. [月项圈]'s low-Soul bonus only amplifies net-positive Sanity recovery and stays **1.0×** at full Soul.

## [#电锯惊魂]<DSTIcon icon="dj" />Dreadsaw & Upgrades {#dreadsaw}

<div class="section-lead">

Crafted at [狐狸的凶宅], [电锯惊魂] combines fast chopping, meat and corpse dismantling, [分头行动], and three stackable permanent upgrades (8 forms total).

</div>

<span id="电锯惊魂" class="dst-anchor"></span>

<ItemSummary 
  title="Dreadsaw"
  image="/mem_dj-0.webp"
  :stats="[
    { label: 'Recipe', value: '1 Electrical Doodad + 2 Frazzled Wires \n+ 3 Scrap + 6 Nightmare Fuel' },
    { label: 'Base Damage', value: '49 Physical + 0 Planar' },
    { label: 'Base Durability', value: '200 (never vanishes at 0)' }
  ]"
  :details="[
    { label: 'Tech Unlock', value: 'Fox\'s Murder House' },
    { label: 'Durability Use', value: '−2 per attack, −1 per chop (2.5× chop efficiency)' }
  ]"
/>

- **Standard use**: hand equipment with **2.5×** chopping efficiency (same as Moon Glass Axe). Repairing with `Nightmare Fuel` restores **44** base durability per fuel (**66** after upgrading with `Shadow Atrium`).
- **Corpse & meat dismantling**: while equipped or held on the cursor, dismantles [芒芒的尸体] (costs 10 durability; yields 1 [芒头], 2 [芒手], 1 [芒身], 2 [芒腿]), breaks down body parts (Head, Body, Hand, Leg; costs 1 durability for a `Morsel`), or splits raw/cooked/dried meat (costs 2/1/3 durability) into matching Morsels. Dismantling `Monster Meat` produces Monster Morsels only if the `Uncompromising Mode` mod is enabled.
- **Shadow Level Sanity exemption**: upgraded Dreadsaws carry [暗影等级] (up to level 6). Other characters suffer **−3 Sanity/min** per Shadow Level while holding it (up to −18/min); **Mangem is completely exempt from this Sanity drain**.

### Three Permanent Upgrades {#电锯升级}

Give the matching material directly to [电锯惊魂] to apply that upgrade permanently. All three upgrades stack freely in any combination for 8 forms:

1. **Imprisoned Gestalt Upgrade** (adds suffix `Pioneer's`): give a **non-cooling** [被囚禁的虚影] (a cooling gestalt is refused). Max durability **+50**, base planar damage **+10**, converts [电锯轰鸣] combo bonus from `+1/stack Physical` to **`+1/stack Planar`**, and [暗影等级] **+2**.
2. **Shadow Atrium Upgrade** (renames base to `Heartstopper Dreadsaw`): give a `Shadow Atrium`. Max durability **+100**, unlocks right-click toggling for [刻印形态], raises Nightmare Fuel repair from **44** to **66**, and [暗影等级] **+3**.
3. **Hostless Herald Upgrade** (adds prefix `Roaring`): give a [无主的先驱] (legacy [被侵蚀的虚影] from older saves remain compatible). Max durability **+50**, converts **26 physical damage into 26 planar damage** (`49 Physical → 23 Physical + 26 Planar`), doubles `Pure Horror` fueling duration (`60s → 120s`, cap `180s → 360s`) while **immediately restoring 44 durability**, and [暗影等级] **+1**.

<ChainsawBuilder />

<p class="archive-table-note">Localization note: in the current build, English Dreadsaw upgrade names may appear with swapped or unspaced affixes in-game (such as <code>RoaringDreadsaw</code> or <code>DreadsawPioneer's</code>); the builder above displays the intended readable names.</p>

<span id="特殊工作模式" class="dst-anchor"></span>

### [#刻印形态]Mark Mode & Revved Up {#刻印形态与电锯轰鸣}

<span id="def-电锯轰鸣" class="dst-anchor"></span>

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/dreadsaw-forms.webm"
  caption="Upgrading Dreadsaw with all three materials, unsealing Mark Mode, and building Revved Up combos"
  width="420px" :intrinsic-width="560" :intrinsic-height="382" />

<div class="archive-copy">

- **[刻印形态]**: right-click to unseal or seal after upgrading with `Shadow Atrium`; each hit spends **3 [灵魂值]** by default (configurable in Server Settings) to apply **1 stack of [魂魄刻印]**.
- **[电锯轰鸣]**: feed `Pure Horror` to start the timed combo state (base: `+60s` per fuel, `180s` cap; upgraded with [无主的先驱]: `+120s` per fuel, `360s` cap, plus `44` durability restored immediately). Each hit adds **1 combo stack** to boost damage (`+1 Physical` per stack by default, or **`+1 Planar`** per stack after upgrading with [被囚禁的虚影]); pausing attacks for **1 second** decays stacks at an accelerating per-second rate, and taking a hit halves current combo stacks (rounded down); holding [闪萤] pauses time-based decay. See [Status Effects: Revved Up](/en/mechanics/statuses#def-电锯轰鸣) for full decay rules.

</div>
</div>

## [#分头行动]<DSTIcon icon="ftxd" />Head Out & Hands-On {#head-out}

<div class="section-lead">

Use [电锯惊魂] to separate head and body: standard [分头行动] lets you pilot the head while the body acts as a follower; learning [魂魄逸散] unlocks [身体力行], letting you pilot the body while the head stays behind.

</div>

<span id="分头行动" class="dst-anchor"></span>

<div class="headless-guide">

### Controls, Costs & Safe Reattach {#操作、消耗与安全合体}

<div class="archive-rules">

- **Separate** right-click yourself while equipping or holding Dreadsaw, immediately spending **10 [灵魂值]** ([身体力行] also costs **5 Hunger**).
- **Reattach** right-click your body or press the [灵魂出窍] key (default <kbd>C</kbd>) for **10 [灵魂值]**; paying successfully panics nearby creatures, while failing to pay or being forced to reattach inflicts **10 grogginess**.
- **Recall body** [#别捣鼓了，回来！]when your body holds aggro, right-click yourself with [别捣鼓了，回来！] so it drops its target.
- **Upkeep** drains **0.5 [灵魂值]** per second by default (adjustable in [Server Settings: Head Out Soul Drain](/en/mechanics/settings#灵魂与刻印); set to 0 to disable); also applies a **−60 Sanity/min (−1/s)** modifier offset by a positive sanity aura from the grounded body/head within **10 units** (nearly lossless up close, approaching −60/min at range). All [灵魂值] recovery received while separated is **halved**.
- **Glimmerflies & safety** **remaining [闪萤] stacks on the duplicate merge back onto the main body on reattach**; disconnecting or switching characters at the Celestial Portal safely reattaches automatically.

</div>

### Equipment Ownership During Head Out {#真实装备交接规则}

Head Out and Hands-On transfer your actual gear to the separated body; on reattach or true death, items return to their original equipment slots first so full inventories do not spill gear and collar-removal penalties are not accidentally triggered:

- **Standard [分头行动]**: transfers the player's **hand** and **body** gear (including matching hand/body slots on supported multi-slot equipment mods) to the grounded body; the piloted head cannot equip those slots while separated.
- **[身体力行]**: transfers the player's **native head gear** to the grounded head; the **dedicated collar slot stays locked in place**, allowing remote collar removal via its slot button when needed.

### Head & Body Roles {#头部与身体的分工表现}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/ftxd_web.webm" 
  caption="Detached body fighting with an upgraded Dreadsaw during Head Out" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

- **Standard Head Out · Head (Player)**: ignores terrain and collision, cannot mount creatures; enemy detection range shrinks to **8 units** (**5 units** with [幽灵体质]) and stacks with [捕猎姿态].
- **Standard Head Out · Body (Follower)**: inherits Mangem's [兽化] and [怨灵] stats, with **halved attack multiplier** and **splash damage**; takes no real Health loss, converting all damage taken into player [灵魂值] loss. Barehanded Beast auto-attacks hit every **8 frames** in Classic mode (3.75 hits/s, range 2.5) or every **12 frames** in Modern mode (2.5 hits/s, range 2.0); see [Barehanded Attack Cadence](/en/mechanics/core#beast-combat).
- **Hands-On distance thresholds**: **< 8 units** causes no [暗影观察者] distance interference; **8–20 units** interference gradually intensifies with distance; **20–25 units** stays at maximum interference; **> 25 units** forces reattach. You can feed the grounded head directly; [怨灵光轮] hides automatically during Hands-On.
- **Shared aggro**: if either head or body enters combat, both count as in combat; out of combat, the grounded half is not actively targeted.

</div>
</div>

### Skill Bonuses {#技能加成}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/ftxdgz_web.webm" 
  caption="Commanding the body to work in Beast Form Head Out with Beastly Constitution" 
  width="320px" :intrinsic-width="640" :intrinsic-height="400" />

<div class="archive-copy">

<div class="archive-rules">

- **[野兽体质]** command the body in [兽化] to chop, mine, hammer, dig, pick, and collect; chopping/mining/hammering runs every **7 frames** (about 4.3 actions/s) regardless of combat mode.
- **[精准度“优化”]** Beast Form unarmed damage bonuses (`+5% / +10% / +15%`) sync live to the detached duplicate.
- **[幽灵体质]** shrinks detached detection range further to **5 units**, and separating/reattaching drops aggro or panics nearby terror/nightmare shadow creatures.
- **[魂魄逸散]** for **1 second** after the body takes its first hit, subsequent damage taken is **−80%**; unlocks [身体力行] (see [Spirit Dissipation Details](/en/mechanics/skilltree#mem_spirit_link)).

</div>

</div>
</div>

</div>

## Vanilla Gear Synergies {#vanilla-gear-synergy}

<div class="section-lead">

The following vanilla items have dedicated interactions and counters against this mod's status effects, Planar Parasitism, boss fights, and friendly followers.

</div>

### Enlightened Crown & Celestial Jewel Interactions {#启迪之冠与天体珠宝联动}

When wearing an `Enlightened Crown` socketed with **5 Celestial Jewels** (in the native head slot, supported nine-slot headgear extensions, or a Head Out / Hands-On duplicate), the following rules apply:

- **Cleanse & block Lunar Burn**: equipping, picking up, or socketing the 5th jewel immediately cleanses [月光灼烧] and grants continuous immunity to it.
- **Not blocked**: a maxed crown **neither blocks nor cleanses** [位面实体降格], and **does not block** ground burning from Lunar Energy Tiles (25 damage/s, halved in the Caves).
- **Crown gestalt projectiles extend Downgrade**: when a player wearing an Enlightened Crown socketed with **1–5** Celestial Jewels fires a vanilla crown gestalt projectile that hits a target **already affected by** [位面实体降格], its remaining Downgrade duration extends by **jewels × 0.4 seconds** (**+0.4 s to +2.0 s**), capped at **18.0 seconds** total. This only extends an existing Downgrade — it never applies a fresh one, shortens duration, or builds rage (boss and follower projectiles do not trigger this).
- **Follower tactical mode**: with [死体精通] learned, giving `Enlightened Crown` to [友善的芒伊月] switches her to [引导信标] mode, and a full 5-jewel crown adds a constant 14-unit Lunacy zone, protection from wild Inimical Gestalt pack-aggro, and 100% Cave ordinary-flare success; see [Friendly Mangelune & Beacon](/en/mechanics/yue-pet#guiding-beacon).

### Queen's Torch & King's Staff Interactions {#queen-torch-king-cane}

- **`Queen's Torch`**:
  - **Burn [编织梦魇]**: during the [荒尹沐] fight, a lit `Queen's Torch` (held or dropped) within **10 units** immediately burns approaching [编织梦魇] to ash — preventing both boss healing and shadow creature spawns; see [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#def-编织梦魇).
  - **Block Shadow Parasitism**: a lit `Queen's Torch` within **16 units** of [芒芒的尸体] blocks [暗影位面寄生] and King's Staff corruption, continuously checking and aborting any active 7-second shadow countdown if the torch enters range (**does not block Lunar Gestalt Parasitism**); see [Planar Parasitism](/en/mechanics/enemies#def-位面寄生).
  - **Follower refusal**: both [友善的芒伊月] and [友善的荒尹沐] refuse to accept `Queen's Torch`.
- **`King's Staff` (Forced corruption & Mangmire buffs)**:
  - **Force Shadow Parasitism**: a fully corrupted (100) `King's Staff` can right-click an unsalted, non-counting [芒芒的尸体] to immediately start the **7-second Shadow Parasitism countdown** (**30-second** cooldown).
  - **Empower [友善的荒尹沐]**: holding a usable `King's Staff` contributes Shadow Level (**7** normal / **10** fully corrupted) and grants **1.3×** move speed to all units; full corruption raises 4 work tasks (chopping, mining, digging, hammering) to **1.5×** efficiency and action speed; in Soul Chessmaster mode it also adds **+5** initial bounces to newly fired wisps and **+3** effective Revenant Compendium count while fully corrupted; see [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#人偶武装·收集).
