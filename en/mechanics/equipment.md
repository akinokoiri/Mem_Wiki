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

<script setup>
import ChainsawBuilder from '../../.vitepress/theme/components/ChainsawBuilder.vue'
import ItemSummary from '../../.vitepress/theme/components/ItemSummary.vue'
</script>

<span id="_3-装备" class="dst-anchor"></span>

# Equipment {#核心装备}

<SectionRail :items="[
  { id: 'collar-slot', label: 'Collar Slot & Headgear' },
  { id: 'seal-collar', label: 'Seal Collar' },
  { id: 'dreadsaw', label: 'Dreadsaw & Upgrades' },
  { id: 'head-out', label: 'Head Out & Hands-On' },
  { id: 'vanilla-gear-synergy', label: 'Vanilla Gear Synergies' }
]" />

This page covers Mangem's two signature pieces of gear and how vanilla items interact with the mod: [封印项圈] sits in a dedicated Collar slot to reduce [兽化] and collar-removal costs, with Lunar and Shadow branches boosting Sanity or Soul recovery; [电锯惊魂] handles chopping, dismantling, three permanent upgrades (**8** forms total), and [分头行动]; the closing section covers special interactions with `Enlightened Crown`, `Queen's Torch`, and `King's Staff`.

## Collar Slot & Headgear {#collar-slot}

<div class="section-lead">

Seal Collars use a dedicated equipment slot exclusive to Mangem without occupying the head slot or conflicting with headgear. `Enlightened Crown`, `Bone Helm`, and functional hats equip directly in the head slot and work independently.

</div>

<MediaCard position="center"
  src="/mechanics/collar-dedicated-slot.webp"
  caption="Bottom inventory bar (14 slots) with the dedicated Collar slot on the right (and persistent skill key hints above left)"
  width="760px" :intrinsic-width="1199" :intrinsic-height="123" loading="lazy" />

<span id="物品栏与装备继承" class="dst-anchor"></span>

- **Dedicated slot**: only Mangem has the Collar slot, and it accepts [封印项圈] exclusively; other characters carry collars as ordinary items and cannot equip them.
- **Inventory size**: Mangem's base inventory has **14 slots** (any item left in slot **15** of an older save drops at your feet on load).
- **No conflict with headgear**: `Enlightened Crown`, `Bone Helm`, `Miner Hat`, `Gardeneer Hat`, goggles, and other hats equip directly in the head slot with independent armor, lighting, and night vision without interfering with Seal Collars (legacy hats stored inside old collar containers are extracted automatically on load or equip).
- **Beast Form equipment rules**: the collar slot works normally in [兽化], while the head slot continues to follow [Beast Form equipment restrictions](/en/mechanics/core#beast-equipment).
- **Nine-slot equipment bar compatibility**: compatible with the nine-slot equipment bar mod (`workshop-3776018992`, verified on `v0.8.86`); extended slots likewise follow Beast Form auto-unequipping, [暗影观察者] immunity, full-jewel `Enlightened Crown` effects, and Head Out gear transfers.

## [#封印项圈]<DSTIcon icon="collar" />Seal Collar {#seal-collar}

<div class="section-lead">

[封印项圈] comes in three tiers across four models (Lv.I → Lv.II → [封印项圈-凝神] / [恐惧具象·封印项圈]). All models have **no durability**, never break, provide no armor / planar defense / faction reduction, and **cannot be repaired with [芒式修补]** (unlike the old version, collars provide no defense or durability).

</div>

<span id="封印项圈" class="dst-anchor"></span><span id="def-封印项圈lv1" class="dst-anchor"></span><span id="def-封印项圈lv2" class="dst-anchor"></span><span id="def-封印项圈lv3" class="dst-anchor"></span>

- **Lv.I**: carried from spawn; suppresses [怨灵] while worn, without reducing transformation or collar-removal costs.
- **Lv.II**: unlocked at a Science Machine; halves both the Sanity cost of leaving [兽化] and the Health cost of removing the collar.
- **Tier-III branches ([封印项圈-凝神] / [恐惧具象·封印项圈])**: upgraded at [狐狸的凶宅] using standard Lunar Island or Ruins materials, with the Lunar branch focused on Sanity recovery and the Shadow branch focused on Soul recovery.

### Tiers & Crafting Recipes {#等级与制作配方}

[Server Settings: Collar Recipe Cost](/en/mechanics/settings#common-switches) scales only the **extra upgrade materials** of Tier-III branch collars ([封印项圈-凝神] / [恐惧具象·封印项圈]): Easy (including Casual / Normal presets) halves them, while Hard doubles them. The prerequisite Lv.II collar is always **1**, and Lv.I / Lv.II recipes are unaffected.

<ComparisonTable label-id="等级与制作配方" class="collar-table">

| Tier | Crafting Tech | Default Recipe | Easy / Hard Extra Materials | Beast Exit Sanity Reduction | Collar Removal HP Reduction |
|---|---|---|---|---:|---:|
| **Seal Collar Lv.I** | Character tab | Nightmare Fuel × 3 | Unchanged | None | None (−20% max HP, min 1 HP) |
| **Seal Collar Lv.II** | Science Machine | Seal Collar Lv.I × 1 + Beefalo Wool × 2 + Silk × 2 + Bunny Puff × 1 | Unchanged | **50%** | **50%** (−10% max HP, min 1 HP) |
| [封印项圈-凝神] (Lunar Collar) | [狐狸的凶宅] | Seal Collar Lv.II × 1 + Moon Shard × 10 + Moon Moth × 2 + Moon Rock × 4 | Easy: Moon Shard 5 + Moon Moth 1 + Moon Rock 2<br>Hard: Moon Shard 20 + Moon Moth 4 + Moon Rock 8 | **100%** (no Sanity loss) | **50%** (−10% max HP, min 1 HP) |
| [恐惧具象·封印项圈] (Shadow Collar) | [狐狸的凶宅] | Seal Collar Lv.II × 1 + Thulecite × 4 + Nightmare Fuel × 6 + Living Log × 2 | Easy: Thulecite 2 + Nightmare Fuel 3 + Living Log 1<br>Hard: Thulecite 8 + Nightmare Fuel 12 + Living Log 4 | **50%** | **100%** (no HP loss, stagger only) |

</ComparisonTable>

<p class="archive-table-note">Removing a collar deducts current Health as a share of max Health (default 20%, configurable in Server Settings), leaving at least 1 HP without lowering max Health; if removed remotely during Hands-On, that HP cost converts into an equal Soul cost instead. With Safe Collar Swap enabled, directly swapping to another Seal Collar costs no HP.</p>

### [#恐惧具象·封印项圈][#封印项圈-凝神]Seal Collar - Focus & Embodied Dread Seal Collar {#lv4-暗项圈与月项圈}

<div class="archive-stack-table">

| Property | <DSTIcon icon="collar-lv4-yue" />Seal Collar - Focus (Lunar Collar) | <DSTIcon icon="collar-lv4-an" />Embodied Dread Seal Collar (Shadow Collar) |
| :--- | :--- | :--- |
| **Form & removal costs** | Leaving [兽化] costs no Sanity (100% reduction); removing collar halves HP loss (50% reduction) | Removing collar costs no HP (100% reduction, stagger only); leaving [兽化] halves Sanity loss (50% reduction) |
| **Faction & traits** | — | Shadow item carrying **Level 3** [暗影等级]; Greater Gestalts become actively hostile while worn |
| **Ongoing recovery** | Restores **+3.33 Sanity/min**, stacking with hats | While Soul is below max, drains **−20 Sanity/min** and restores **0.125–0.50 Soul/s** across four Sanity tiers (see table below) |
| **Recovery bonus** | Less Soul grants stronger Sanity recovery: scales linearly by Soul missing from **raw max Soul** (**1.0×** at raw max, up to **1.5×**, or **+50%**, at empty Soul; when [灵魂裂痕] or other cap penalties apply, full panel Soul can still be **> 1.0×**) | Lower Sanity grants stronger Soul recovery: scales linearly by **0%–+50%** with missing Sanity (`1 + 0.5 × (1 − Sanity ratio)`, **1.0×** at full Sanity, **1.5×** at empty Sanity; excludes original-cost refunds from [友善的荒尹沐] dismissing living summons). Whenever net Soul change per second is positive, the collar's own Soul regen also receives this bonus |

</div>

#### Shadow Collar: Four-Tier Soul Regen & Recovery Bonus {#暗项圈四档理智回魂效率}

[恐惧具象·封印项圈] (Shadow Collar) scales Soul recovery with Sanity through two separate rules:

- **Four-tier Soul regen (with 5% recovery buffer)**: base Soul regen splits into four tiers by current Sanity percentage, updating tiers **only while Soul is below max and the collar is actively regenerating**. Dropping below `75% / 50% / 25%` (strictly below) immediately steps up to a higher tier, while recovering Sanity must rise above `80% / 55% / 30%` to step back down, preventing rapid tier flicker near thresholds. While idling at full Soul, tiers do not update and brief dips leave no stored upgrade.
- **Soul recovery bonus (continuous linear scaling)**: the Soul gain bonus does not jump in tiers — it always scales continuously from real-time Sanity (`1 + 0.5 × (1 − Sanity ratio)`, range **0%–+50%**), and also multiplies the collar's own Soul regen whenever net Soul change per second is positive:

| Tier & Sanity Thresholds (Step Up / Step Down) | Base Soul Regen Speed | Actual Regen Without Other Drain | Minimum Actual Regen in Recovery Buffer |
| :--- | :---: | :---: | :---: |
| Tier I (initial / > 80% return) | 0.125 Soul/s | 0.125–0.141 Soul/s | — |
| Tier II (< 75% up / > 80% down) | 0.25 Soul/s | 0.281–0.313 Soul/s | 0.275 Soul/s (80% Sanity) |
| Tier III (< 50% up / > 55% down) | 0.375 Soul/s | 0.469–0.516 Soul/s | 0.459 Soul/s (55% Sanity) |
| **Tier IV (< 25% up / > 30% down)** | **0.50 Soul/s** | **0.688–0.750 Soul/s** | **0.675 Soul/s (30% Sanity)** |

All continuous Soul regen and drain effects sum their per-second rates first, and the Shadow Collar's recovery bonus applies only when net recovery is above **0**. At Tier IV (base **+0.50 Soul/s**), Shadow Collar therefore exactly offsets the default **−0.50 Soul/s** upkeep of either standard [分头行动] or [四象离魂], keeping Soul steady (note: during [身体力行], the collar sits on the stationary head and pauses its Soul regen, so it cannot offset Head Out upkeep). Likewise, [封印项圈-凝神] (Lunar Collar)'s low-Soul bonus amplifies only net-positive Sanity recovery and scales against **raw max Soul** (so full panel Soul under cap penalties can still be **> 1.0×**).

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
- **Corpse & meat dismantling**: while equipped or held on the cursor, right-clicking dismantles [芒芒的尸体] into **1** [芒头], **2** [芒手], **1** [芒身], and **2** [芒腿] (costs **10** durability), breaks down those body parts into `Morsel` (**1** durability each), or splits Meat / Raw Fish and their cooked or dried forms into **2** matching Morsels / Fish Morsels (raw / cooked / dried cost **3 / 1 / 2** durability). Dismantling raw, cooked, or dried `Monster Meat` yields Monster Morsels only when a compatible mod such as `Uncompromising Mode` is enabled; without one, dismantling still spends durability and destroys the meat for no output.
- **Shadow Level & Sanity exemption**: base Dreadsaw carries **Level 1** [暗影等级], reaching **Level 7** with all three upgrades (even an un-upgraded Dreadsaw counts toward [友善的荒尹沐]'s Shadow inheritance while durability is **`> 0`**; a broken **0**-durability saw is excluded). As a shadow item, equipping it drains **−3 Sanity/min** per Shadow Level (**−3/min** base, **−21/min** maxed; other characters follow standard vanilla shadow-item Sanity exemptions or reductions such as Maxwell or Wanda), while **Mangem herself is completely exempt from this Sanity drain**.

### Three Permanent Upgrades {#电锯升级}

Give the matching material directly to [电锯惊魂] to apply that upgrade permanently. All three upgrades stack freely in any combination for **8** forms:

1. **Imprisoned Gestalt Upgrade** (adds suffix ` - Ascended`): give a **non-cooling** [被囚禁的虚影] (a cooling gestalt cannot be used). Max durability **+50**, base planar damage **+10**, [暗影等级] **+2**, and converts [电锯轰鸣] combo bonus into planar damage.
2. **Shadow Atrium Upgrade** (renames base to `Heartstopper`): give a `Shadow Atrium`. Max durability **+100**, [暗影等级] **+3**, unlocks right-click toggling for [刻印形态], and raises `Nightmare Fuel` repair from **44** to **66** durability.
3. **Hostless Herald Upgrade** (adds prefix `Roar-Driven `): give a [无主的先驱] (legacy [被侵蚀的虚影] from older saves remain compatible). Max durability **+50**, [暗影等级] **+1**, converts **26 physical damage into 26 planar damage** (`49 Physical → 23 Physical + 26 Planar`), and increases `Pure Horror` fueling duration for [电锯轰鸣] while restoring durability.

Combined under the "`Roar-Driven ` + base + ` - Ascended`" rule, all **8** forms are: **Dreadsaw**, **Dreadsaw - Ascended**, **Heartstopper**, **Roar-Driven Dreadsaw**, **Heartstopper - Ascended**, **Roar-Driven Dreadsaw - Ascended**, **Roar-Driven Heartstopper**, and **Roar-Driven Heartstopper - Ascended**.

<ChainsawBuilder />

<span id="特殊工作模式" class="dst-anchor"></span>

### [#刻印形态]Mark Mode & Revved Up {#刻印形态与电锯轰鸣}

<span id="def-电锯轰鸣" class="dst-anchor"></span>

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/dreadsaw-forms.webm"
  caption="Upgrading Dreadsaw with all three materials, toggling Mark Mode, and building Revved Up combos"
  width="420px" :intrinsic-width="560" :intrinsic-height="382" />

<div class="archive-copy">

- **[刻印形态]**: right-click to toggle on or off after upgrading with `Shadow Atrium`; each hit spends **3** [灵魂值] by default (configurable in Server Settings) to apply **1** stack of [魂魄刻印].
- **[电锯轰鸣]**: give `Pure Horror` to start the timed combo damage-boost state; see [Status Effects: Revved Up](/en/mechanics/statuses#def-电锯轰鸣) for charge duration, durability restoration, planar conversion, and decay rules.

</div>
</div>

## [#分头行动]<DSTIcon icon="ftxd" />Head Out & Hands-On {#head-out}

<div class="section-lead">

Mangem can separate her head and body: standard [分头行动] uses [电锯惊魂] to let you pilot the head while the body fights as a follower; with [魂魄逸散] active, you can perform [身体力行] directly on yourself without a Dreadsaw, piloting the headless body while the head stays behind.

</div>

<span id="分头行动" class="dst-anchor"></span>

<div class="headless-guide">

### Controls, Costs & Safe Reattach {#操作、消耗与安全合体}

<div class="archive-rules">

- **Separate** both standard [分头行动] and [身体力行] require being **dismounted** and having current [灵魂值] **≥ 15**, immediately spending **10** [灵魂值] on activation (standard Head Out triggers by right-clicking yourself with Dreadsaw equipped or right-clicking Dreadsaw in your inventory, plus **1** Dreadsaw durability; [身体力行] needs no Dreadsaw, triggers by right-clicking yourself directly, and also costs **5 Hunger**).
- **Reattach** right-click the **body** in standard Head Out, right-click the **stationary head** in Hands-On, or press the [灵魂出窍] key (default <kbd>C</kbd>) to reattach voluntarily for **10** [灵魂值]. You must have **> 10** Soul before acting (so Soul remains above zero after paying) to panic nearby panicable creatures; reattaching at **≤ 10** Soul (including **10** exact, which empties Soul), running out of Soul, or exceeding **25 units** between head and body triggers a forced reattach with a **10 grogginess** penalty.
- **Recall body** [#别捣鼓了，回来！]once your body locks onto an enemy, right-click yourself with [别捣鼓了，回来！] to make it drop aggro.
- **Upkeep** drains **0.5** [灵魂值] per second by default (adjustable in [Server Settings: Head Out Drain Rate](/en/mechanics/settings#灵魂与刻印); set to **0** to disable ongoing Soul drain); also applies a **−60 Sanity/min (−1/s)** drain offset by a positive Sanity aura from the body follower or stationary head within **10 units** (nearly zero loss up close, approaching **−60/min** at range). All [灵魂值] recovery is **halved** while separated.
- **Glimmerflies & disconnect safety** **remaining [闪萤] stacks on the separated half merge back onto the main body on reattach**; disconnecting or changing characters at the Celestial Portal automatically reattaches and returns gear (ordinary disconnects still apply the forced-reattach grogginess penalty).

</div>

### Equipment Ownership During Head Out {#真实装备交接规则}

While separated, gear in the corresponding slots transfers directly onto the separated half; on reattach or death, items re-equip into their original slots first (returning to your inventory if a slot is occupied or disallowed in [兽化], or dropping at your feet if your inventory is full) without accidentally triggering collar-removal HP loss:

- **Standard [分头行动]**: transfers your **hand** and **body** gear (including matching extended slots on the `workshop-3776018992` nine-slot equipment bar) to the body follower; the piloted head cannot equip those two slots while separated.
- **[身体力行]**: transfers your **head gear** (including nine-slot headgear extensions) and worn [封印项圈] to the stationary head. Clicking the collar slot on your HUD with an empty cursor unequips the collar remotely, while **clicking it with another collar swaps collars directly**; [恐惧具象·封印项圈] pauses its ongoing Soul regen on the stationary head and cannot offset Head Out upkeep.

### Head & Body Roles {#头部与身体的分工表现}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/ftxd_web.webm" 
  caption="Detached body fighting with an upgraded Dreadsaw during Head Out" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

- **Standard Head Out · Head (Player)**: ignores terrain and collision, cannot mount creatures; enemy detection range shrinks to **8 units** (**5 units** with [幽灵体质]) and multiplies with [捕猎姿态]'s range reduction; exceeding **25 units** from the body forces reattach with **10 grogginess**.
- **Standard Head Out · Body (Follower)**: inherits Mangem's active [兽化] and [怨灵] states, with **halved damage multiplier** and **splash attacks**; takes no direct Health loss, converting all post-mitigation damage taken into player [灵魂值] loss. Barehanded Beast auto-attacks hit every **8 frames** in Classic mode (**3.75 hits/s**, range **2.5**) or every **12 frames** in Modern mode (**2.5 hits/s**, range **2.0**); see [Barehanded Attack Cadence](/en/mechanics/core#beast-combat).
- **Hands-On behavior & distance limits**: **< 8 units** causes no [暗影观察者] vision obstruction; **8–20 units** deepens obstruction with distance; **20–25 units** stays at maximum obstruction; exceeding **25 units** forces reattach. You can feed food directly to the stationary head; [怨灵光轮] hides automatically during Hands-On.
- **Shared aggro**: as soon as either head or body enters combat, both count as in combat; out of combat, enemies do not actively attack the body follower or stationary head.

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

- **[野兽体质]** command the body in [兽化] to chop, mine, hammer, dig, pick, and collect; chopping/mining/hammering runs every **7 frames** (~**4.3 actions/s**) regardless of combat mode.
- **[精准度“优化”]** Beast Form unarmed damage bonuses (`+5% / +10% / +15%`) sync live to the body follower in standard Head Out.
- **[幽灵体质]** shrinks detached detection range further to **5 units**, and separating makes nearby shadow creatures (such as Crawling Horrors and Terrorbeaks) currently targeting you drop aggro and flee briefly (voluntary reattachment already panics nearby panicable creatures without this skill).
- **[魂魄逸散]** grants a **1-second** protection window after the body takes a hit, reducing subsequent damage taken during that window by **−80%**; also unlocks [身体力行] (see [Spirit Dissipation Details](/en/mechanics/skilltree#mem_spirit_link)).

</div>

</div>
</div>

</div>

## Vanilla Gear Synergies {#vanilla-gear-synergy}

<div class="section-lead">

Several vanilla items have dedicated interactions with this mod's status effects, Planar Parasitism, boss fights, and friendly followers.

</div>

### Enlightened Crown & Celestial Jewel Interactions {#启迪之冠与天体珠宝联动}

When a player **equips** an `Enlightened Crown` (including the head slot, compatible `workshop-3776018992` nine-slot headgear extensions, the [身体力行] stationary head, and legacy collar containers; **keeping it in your inventory or a backpack has no effect**) or gives it to a follower to wear, effects apply by socketed `Celestial Jewel` count:

- **5 Celestial Jewels · Cleanse & block Lunar Burn**: equipping an `Enlightened Crown` with **5** jewels (or socketing the **5**th jewel while equipped) immediately cleanses [月光灼烧] and grants continuous immunity while worn; keeping it in your inventory or a backpack neither cleanses nor blocks the debuff.
- **Not blocked**: a full-jewel crown **neither cleanses nor blocks** [位面实体降格], and **does not block** ground burning from [月夷焦土] (**25** damage/s, halved in the Caves).
- **1–5 Celestial Jewels · Crown gestalts extend Downgrade**: while wearing an `Enlightened Crown` with **1–5** Celestial Jewels, vanilla crown gestalt projectiles that hit a target **already affected by** [位面实体降格] extend its remaining duration by **jewels × 0.4 seconds** (**+0.4 s to +2.0 s**), up to **18.0 seconds** (if remaining duration already exceeds **18.0 seconds**, the original duration is preserved; this only extends an existing Downgrade without applying a fresh one or adding rage, and boss or follower gestalt projectiles do not trigger it).
- **Given to Friendly Mangelune**: with [死体精通] active, giving `Enlightened Crown` to [友善的芒伊月] switches her into [引导信标] mode; a **5**-jewel crown also creates a constant **14**-unit Enlightenment area around her, stops vanilla surface/cave wild Gestalts and Greater Gestalts from **actively targeting or pack-aggroing the owner within 14 units** (if a Greater Gestalt already locked on and leaped outside the ring, retreating within **14 units** can still take that hit), and upgrades the **extra support meteors** of Heavenly Host and Fixed Star from **50%** cave interception to **100% cave penetration** (Heavenly Host's primary meteor already ignores cave ceilings); see [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#guiding-beacon).

### Queen's Torch & King's Staff Interactions {#queen-torch-king-cane}

- **`Queen's Torch`**:
  - **Burn [编织梦魇]**: during the [荒尹沐] fight, a lit `Queen's Torch` (held or burning on the ground) within **10 units** of an approaching [编织梦魇] burns it away immediately — preventing both boss healing and shadow creature spawns; see [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#def-编织梦魇).
  - **Block Shadow Parasitism**: a lit `Queen's Torch` within **16 units** of [芒芒的尸体] prevents [暗影位面寄生] and `King's Staff` corruption; if the **7-second** Shadow Parasitism countdown has already started, bringing a lit torch into range aborts the transformation immediately (**does not block Lunar Gestalt Parasitism**); see [Planar Parasitism](/en/mechanics/enemies#def-位面寄生).
  - **Follower refusal**: neither [友善的芒伊月] nor [友善的荒尹沐] accepts `Queen's Torch`.
- **`King's Staff` (Forced corruption & Mangmire buffs)**:
  - **Force Shadow Parasitism**: while the world is not under [位面封锁], right-clicking an unembalmed [芒芒的尸体] with no active parasitism countdown using a ready, fully corrupted (**100**) `King's Staff` starts the **7-second** Shadow Parasitism countdown and puts the staff on a **30-second** cooldown (failed attempts do not trigger the cooldown).
  - **Empower [友善的荒尹沐]**: when the main body holds an unbroken `King's Staff`, it contributes **Level 7** [暗影等级] (**Level 10** when fully corrupted) and grants **1.3×** move speed to the whole squad; full corruption also raises single-swing work output across **4** tasks (chopping, mining, digging, hammering) to **1.5×** and speeds up picking, harvesting, and collecting actions to **1.5×**. In [魂魄棋手] mode, any usable staff adds **+5** initial bounces to newly fired wisps, and a fully corrupted staff adds **+3** effective Revenant Compendium count; see [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#人偶武装·收集).
