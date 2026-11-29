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
- **Inventory size**: Mangem's base inventory has **14 slots** (any item left in slot 15 of an older save drops safely at your feet on load).
- **Independent coexistence with headgear**: Enlightened Crown, Bone Helm, Miner Hat, Gardeneer Hat, goggles, and other hats equip directly in the native head slot with independent armor, lighting, and night vision without interfering with Seal Collars (legacy hats stored inside old collar containers are extracted automatically on load or equip).
- **Beast Form equipment whitelist**: the dedicated collar slot stays available in [兽化], while the native head slot continues to follow [Beast Form equipment rules](/en/mechanics/core#beast-equipment).
- **Nine-slot equipment bar compatibility**: bridged for the nine-slot equipment bar mod (`workshop-3776018992`, verified on `v0.8.86`), covering Beast Form unequipping on extended slots, [暗影观察者] immunity, full-jewel Enlightened Crown checks, and Head Out equipment handoff.

## [#封印项圈]<DSTIcon icon="collar" />Seal Collar {#seal-collar}

<div class="section-lead">

[封印项圈] comes in three tiers across four models (Lv.I → Lv.II → [封印项圈-凝神] / [恐惧具象·封印项圈]). All models have **no durability**, never break, provide no armor / planar defense / faction reduction, and **cannot be repaired with [芒式修补]** (unlike the old version, collars provide no defense or durability).

</div>

<span id="封印项圈" class="dst-anchor"></span><span id="def-封印项圈lv1" class="dst-anchor"></span><span id="def-封印项圈lv2" class="dst-anchor"></span><span id="def-封印项圈lv3" class="dst-anchor"></span>

- **Lv.I**: carried from spawn; suppresses [怨灵] while worn, with no form-penalty reductions.
- **Lv.II**: crafted at a Science Machine; halves both the Sanity cost of leaving [兽化] and the Health penalty of removing the collar.
- **Tier-III branches ([封印项圈-凝神] / [恐惧具象·封印项圈])**: upgraded at [狐狸的凶宅] using standard Lunar Island or Ruins exploration materials, with the Lunar branch aiding Sanity recovery and the Shadow branch aiding Soul recovery.

### Tiers & Crafting Recipes {#等级与制作配方}

The [Server Settings: Collar Recipe Cost](/en/mechanics/settings#common-switches) option **scales only the extra exploration materials of the Tier-III branch collars ([封印项圈-凝神] / [恐惧具象·封印项圈])**: Easy (including Casual / Normal presets) halves them, while Hard doubles them. The prerequisite Lv.II collar is always 1, and Lv.I / Lv.II recipes are unaffected.

<ComparisonTable label-id="等级与制作配方" class="collar-table">

| Tier | Crafting Tech | Default Recipe | Easy / Hard Extra Materials | Beast Exit Sanity Reduction | Collar Removal HP Reduction |
|---|---|---|---|---:|---:|
| **Seal Collar Lv.I** | Character tab | Nightmare Fuel × 3 | Unchanged | 0% | 0% (−20% max HP, min 1 HP) |
| **Seal Collar Lv.II** | Science Machine | Seal Collar Lv.I × 1 + Beefalo Wool × 2 + Silk × 2 + Bunny Puff × 1 | Unchanged | **50%** | **50%** (−10% max HP, min 1 HP) |
| [封印项圈-凝神] (Lunar Collar) | [狐狸的凶宅] | Seal Collar Lv.II × 1 + Moon Shard × 10 + Moon Moth × 2 + Moon Rock × 4 | Easy: Moon Shard 5 + Moon Moth 1 + Moon Rock 2<br>Hard: Moon Shard 20 + Moon Moth 4 + Moon Rock 8 | **100%** (no Sanity loss) | **50%** (−10% max HP, min 1 HP) |
| [恐惧具象·封印项圈] (Shadow Collar) | [狐狸的凶宅] | Seal Collar Lv.II × 1 + Thulecite × 4 + Nightmare Fuel × 6 + Living Log × 2 | Easy: Thulecite 2 + Nightmare Fuel 3 + Living Log 1<br>Hard: Thulecite 8 + Nightmare Fuel 12 + Living Log 4 | **50%** | **100%** (no HP loss, stagger only) |

</ComparisonTable>

<p class="archive-table-note">Removing a collar deducts current Health as a share of max Health (default base 20%, configurable in Server Settings), leaving at least 1 HP without lowering max Health; exception: if removed remotely during Hands-On and still in Hands-On on settlement, the body's negative Health change converts into Soul loss. With Safe Collar Swap enabled, directly replacing with another Seal Collar triggers no removal HP loss.</p>

### [#恐惧具象·封印项圈][#封印项圈-凝神]Seal Collar - Focus & Embodied Dread Seal Collar {#lv4-暗项圈与月项圈}

<div class="archive-stack-table">

| Property | <DSTIcon icon="collar-lv4-yue" />Seal Collar - Focus (Lunar Collar) | <DSTIcon icon="collar-lv4-an" />Embodied Dread Seal Collar (Shadow Collar) |
| :--- | :--- | :--- |
| **Form penalties** | Leaving [兽化] costs zero Sanity (100% reduction); removing collar halves HP loss (50% reduction) | Removing collar costs zero HP (100% reduction, stagger only); leaving Beast Form halves Sanity loss (50% reduction) |
| **Faction & traits** | — | Shadow item carrying **Level 3** [暗影等级]; Greater Gestalts become actively hostile while worn |
| **Ongoing recovery** | Passive **+3.33 Sanity/min**, stacking with hats | While Soul is below max, drains **−20 Sanity/min** and provides **0.125–0.50 Soul/s** base passive Soul regen across four Sanity tiers (see table below) |
| **Resource amplification** | Lower Soul grants higher positive Sanity recovery (scales linearly by current Soul missing from **raw max Soul**: **1.0×** at raw max, up to **1.5× / +50%** at empty Soul; when [灵魂裂痕] or other cap penalties apply, full panel Soul can still exceed **1.0×**) | Regular positive Soul gain scales **continuously and linearly by 0%–+50%** with missing Sanity (`1 + 0.5 × (1 − Sanity ratio)`, **1.0×** at full Sanity, **1.5×** at empty Sanity; excludes original-cost refunds from [友善的荒尹沐] dismissing living summons); when net Soul flow is positive, the collar's own passive Soul regen also receives this multiplier |

</div>

#### Shadow Collar: Four-Tier Base Regen & Continuous Soul Boost {#暗项圈四档理智回魂效率}

[恐惧具象·封印项圈] (Shadow Collar) divides its **base passive Soul regen rate** into four tiers by current Sanity percentage, updating tiers **only when Soul is below max and needs regen**: it steps up to a higher tier when Sanity **drops strictly below** `75% / 50% / 25%`, and steps back down only when Sanity **rises strictly above** `80% / 55% / 30%` (`+5%` hysteresis buffer; tiers do not update while idling at full Soul, so dipping and recovering into the hysteresis band before spending Soul does not retain an upgrade). Meanwhile, the **positive Soul gain boost** does not jump in four tiers — it always calculates continuously and linearly from real-time Sanity ratio (`1 + 0.5 × (1 − Sanity ratio)`, range **0%–+50%**), and also multiplies the collar's own passive Soul regen whenever net Soul flow is positive:

| Tier & Sanity Thresholds (Step Up / Step Down) | Base Passive Soul Regen | No Other Drain · Standard Range Actual | Hysteresis Recovery Minimum Actual |
| :--- | :---: | :---: | :---: |
| Tier I (initial / > 80% return) | 0.125 Soul/s | 0.125–0.141 Soul/s | — |
| Tier II (< 75% up / > 80% down) | 0.25 Soul/s | 0.281–0.313 Soul/s | 0.275 Soul/s (80% Sanity) |
| Tier III (< 50% up / > 55% down) | 0.375 Soul/s | 0.469–0.516 Soul/s | 0.459 Soul/s (55% Sanity) |
| **Tier IV (< 25% up / > 30% down)** | **0.50 Soul/s** | **0.688–0.750 Soul/s** | **0.675 Soul/s (30% Sanity)** |

All external continuous Soul gain and drain rates are summed first, and positive Soul amplification applies only when the net rate is positive; thus at Tier IV (base **+0.50 Soul/s**), Shadow Collar offsets the default **−0.50 Soul/s** upkeep of either ordinary [分头行动] or [四象离魂] during rate summation (note: during [身体力行], the real collar transfers to the grounded head and pauses passive Soul regen, so it cannot offset Head Out drain). [封印项圈-凝神] (Lunar Collar)'s low-Soul bonus likewise amplifies only net-positive Sanity recovery, calculated against **raw max Soul** (so full panel Soul with cap penalties can still be **> 1.0×**).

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
- **Corpse & meat dismantling**: while equipped or held on the cursor, dismantles [芒芒的尸体] (costs 10 durability; yields 1 [芒头], 2 [芒手], 1 [芒身], 2 [芒腿]), breaks down body parts (Head, Torso, Hand, Leg; costs 1 durability for a `Morsel`), or splits Meat / Raw Fish, Cooked Meat / Fish Steak, or Jerky / Fishy Jerky into **2** matching Morsels / Fish Morsels (raw / cooked / dried cost **3 / 1 / 2** durability respectively). Dismantling `Monster Meat`, `Cooked Monster Meat`, or `Monster Jerky` produces matching Monster Morsels only if a compatible mod such as `Uncompromising Mode` is enabled (without one, Dismantle still appears, spends saw durability, and consumes the meat for no output).
- **Shadow Level & Sanity exemption**: base Dreadsaw already carries **Level 1** [暗影等级], stacking up to **Level 7** with all three upgrades (even an un-upgraded Dreadsaw can be given to [友善的荒尹沐] for Shadow Level inheritance while durability is **`> 0`**; a depleted `0%` Dreadsaw is skipped by inheritance). As a shadow item, its base Sanity drain is **−3 Sanity/min** per Shadow Level (−3/min base, up to −21/min maxed; other characters remain subject to vanilla shadow-item Sanity exemptions or reductions such as Maxwell or Wanda), while **Mangem herself is completely exempt from this Sanity drain**.

### Three Permanent Upgrades {#电锯升级}

Give the matching material directly to [电锯惊魂] to apply that upgrade permanently. All three upgrades stack freely in any combination for 8 forms:

1. **Imprisoned Gestalt Upgrade** (adds suffix ` - Ascended`): give a **non-cooling** [被囚禁的虚影] (a cooling gestalt is refused). Max durability **+50**, base planar damage **+10**, converts [电锯轰鸣] combo bonus to planar damage, and [暗影等级] **+2**.
2. **Shadow Atrium Upgrade** (renames base to `Heartstopper`): give a `Shadow Atrium`. Max durability **+100**, unlocks right-click toggling for [刻印形态], raises Nightmare Fuel repair from **44** to **66**, and [暗影等级] **+3**.
3. **Hostless Herald Upgrade** (adds prefix `Roar-Driven `): give a [无主的先驱] (legacy [被侵蚀的虚影] from older saves remain compatible). Max durability **+50**, converts **26 physical damage into 26 planar damage** (`49 Physical → 23 Physical + 26 Planar`), boosts `Pure Horror` fueling efficiency for [电锯轰鸣] while restoring durability, and [暗影等级] **+1**.

Combined under the "`Roar-Driven ` + base + ` - Ascended`" rule, all 8 forms are: **Dreadsaw**, **Dreadsaw - Ascended**, **Heartstopper**, **Roar-Driven Dreadsaw**, **Heartstopper - Ascended**, **Roar-Driven Dreadsaw - Ascended**, **Roar-Driven Heartstopper**, and **Roar-Driven Heartstopper - Ascended**.

<ChainsawBuilder />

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
- **[电锯轰鸣]**: feed `Pure Horror` to start the timed combo damage-boost state; see [Status Effects: Revved Up](/en/mechanics/statuses#def-电锯轰鸣) for charge duration, durability restoration, planar conversion, and decay rules.

</div>
</div>

## [#分头行动]<DSTIcon icon="ftxd" />Head Out & Hands-On {#head-out}

<div class="section-lead">

Use [电锯惊魂] for standard [分头行动], where you pilot the head while the body follower acts on its own; with [魂魄逸散] active, you can perform [身体力行] directly on yourself without a Dreadsaw, letting you pilot the body while the stationary head stays behind.

</div>

<span id="分头行动" class="dst-anchor"></span>

<div class="headless-guide">

### Controls, Costs & Safe Reattach {#操作、消耗与安全合体}

<div class="archive-rules">

- **Separate** both standard [分头行动] and [身体力行] require being **dismounted** (rejected while riding a mount before charging costs) and having current [灵魂值] **≥ 15** to start, immediately spending **10** [灵魂值] on activation (standard Head Out triggers by right-clicking yourself while equipping Dreadsaw or right-clicking Dreadsaw in inventory and spends **1** Dreadsaw durability; [身体力行] is a separate self-action requiring no Dreadsaw and also costs **5 Hunger**).
- **Reattach** right-click the **body follower** in standard Head Out, right-click the **stationary head** in Hands-On, or press the [灵魂出窍] key (default <kbd>C</kbd>) to reattach voluntarily for **10** [灵魂值]; **Soul must remain positive after payment** (i.e. **> 10** Soul before acting) to panic nearby creatures; having **exactly 10** Soul depletes it completely and triggers a Soul-depletion forced reattach instead, inflicting the same **10 grogginess** penalty as failing to pay or exceeding leash range (**> 25 units**).
- **Recall body** [#别捣鼓了，回来！]when your body holds aggro, right-click yourself with [别捣鼓了，回来！] so it drops its target.
- **Upkeep** drains **0.5 [灵魂值]** per second by default (adjustable in [Server Settings: Head Out Drain Rate](/en/mechanics/settings#灵魂与刻印); set to 0 to disable); also applies a **−60 Sanity/min (−1/s)** modifier offset by a positive sanity aura from the body follower (Head Out) or stationary head (Hands-On) within **10 units** (nearly lossless up close, approaching −60/min at range). All [灵魂值] recovery received while separated is **halved**.
- **Glimmerflies & safety** **remaining [闪萤] stacks on the duplicate merge back onto the main body on reattach**; disconnecting or switching characters at the Celestial Portal automatically reattaches and returns gear (ordinary disconnects resolve as forced/imperfect reattaches without waiving the grogginess penalty).

</div>

### Equipment Ownership During Head Out {#真实装备交接规则}

Head Out and Hands-On transfer your actual gear to the separated half; on reattach or true death, items equip back into their original empty slots first (returning to inventory if the slot is occupied or disallowed in Beast Form, or dropping at your feet if the inventory cannot receive them) without accidentally triggering collar-removal penalties:

- **Standard [分头行动]**: transfers the player's **hand** and **body** gear (including matching hand/body slots on the bridged `workshop-3776018992` nine-slot equipment bar) to the body follower; the piloted head cannot equip those two slots while separated.
- **[身体力行]**: transfers the player's **native head gear** (including bridged nine-slot headgear extensions) and the worn [封印项圈] to the stationary head; besides clicking the player's collar-slot button with an empty cursor to unequip remotely, **clicking it while holding a new collar directly swaps collars**, and [恐惧具象·封印项圈]'s passive Soul regen pauses during [身体力行], so it cannot offset Head Out drain.

### Head & Body Roles {#头部与身体的分工表现}

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/ftxd_web.webm" 
  caption="Detached body fighting with an upgraded Dreadsaw during Head Out" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

- **Standard Head Out · Head (Player)**: ignores terrain and collision, cannot mount creatures; enemy detection range shrinks to **8 units** (**5 units** with [幽灵体质]) and stacks with [捕猎姿态]'s concealment multiplier; moving **> 25 units** from the body also forces reattach with a **10 grogginess** penalty.
- **Standard Head Out · Body (Follower)**: inherits Mangem's [兽化] and [怨灵] stats, with **halved attack multiplier** and **splash damage**; takes no real Health loss, converting all damage taken into player [灵魂值] loss. Barehanded Beast auto-attacks hit every **8 frames** in Classic mode (3.75 hits/s, range 2.5) or every **12 frames** in Modern mode (2.5 hits/s, range 2.0); see [Barehanded Attack Cadence](/en/mechanics/core#beast-combat).
- **Hands-On distance thresholds**: **< 8 units** causes no [暗影观察者] distance interference; **8–20 units** interference gradually intensifies with distance; **20–25 units** stays at maximum interference; **> 25 units** forces reattach. You can feed the stationary head directly; [怨灵光轮] hides automatically during Hands-On.
- **Shared aggro**: if either head or body enters combat, both count as in combat; out of combat, neither the body follower nor the stationary head is actively targeted.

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
- **[精准度“优化”]** Beast Form unarmed damage bonuses (`+5% / +10% / +15%`) sync live to the body follower in standard Head Out.
- **[幽灵体质]** shrinks detached detection range further to **5 units**, and separating drops aggro from and briefly frightens away nearby terror/nightmare shadow creatures currently targeting you (voluntary reattachment already panics nearby haunt-panicable creatures without this skill, though ordinary Crawling Horrors and Terrorbeaks are not haunt-panicable).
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

When a player **actually equips** an `Enlightened Crown` (valid equipped slots include the native head slot, bridged `workshop-3776018992` nine-slot headgear extensions, legacy collar containers, and the linked [身体力行] duplicate; **keeping it in inventory or a backpack has no effect**) or gives it to a follower, effects apply by socketed jewel count:

- **5 Celestial Jewels · Cleanse & block Lunar Burn**: equipping a 5-jewel Enlightened Crown in a valid slot (or socketing the 5th jewel while validly equipped) immediately cleanses [月光灼烧] and grants continuous immunity to it; keeping it in inventory or a backpack neither cleanses nor blocks the debuff.
- **Not blocked**: a maxed crown **neither blocks nor cleanses** [位面实体降格], and **does not block** ground burning from [月夷焦土] (25 damage/s, halved in the Caves).
- **1–5 Celestial Jewels · Crown gestalt projectiles extend Downgrade**: when a player validly wearing an Enlightened Crown socketed with **1–5** Celestial Jewels triggers a vanilla crown gestalt projectile hitting a target **already affected by** [位面实体降格], its remaining Downgrade duration extends by **jewels × 0.4 seconds** (**+0.4 s to +2.0 s**), capped at **18.0 seconds** for the extension (if remaining duration already exceeds 18.0 seconds, it is preserved rather than truncated; only extends an existing Downgrade without applying a fresh one or adding rage, and boss or follower projectiles do not trigger this).
- **Follower tactical mode**: with [死体精通] learned and active, giving `Enlightened Crown` to [友善的芒伊月] switches her to [引导信标] mode; a full 5-jewel crown also provides a constant 14-unit Enlightenment zone around her, prevents vanilla cave/surface wild Gestalts and Greater Gestalts from **actively picking the owner within 14 units** for attacks, watching, or pack-aggro chaining (if a Greater Gestalt already locked on and leaped, retreating within 14 units can still take the hit if still targeted on impact), and upgrades the **extra support meteors** of Heavenly Host / Fixed Star from 50% cave interception to **100% cave ceiling penetration** (Heavenly Host's primary reinforcement meteor already ignores cave interception); see [Friendly Mangelune & Guidance Beacon](/en/mechanics/yue-pet#guiding-beacon).

### Queen's Torch & King's Staff Interactions {#queen-torch-king-cane}

- **`Queen's Torch`**:
  - **Burn [编织梦魇]**: during the [荒尹沐] fight, a lit `Queen's Torch` (held or dropped) within **10 units** of a sacrificing [编织梦魇] immediately burns the approaching [编织梦魇] to ash — preventing both boss healing and shadow creature spawns; see [Mangmire: Woven Nightmare](/en/mechanics/shadowmem#def-编织梦魇).
  - **Block Shadow Parasitism**: a lit `Queen's Torch` within **16 units** of [芒芒的尸体] blocks [暗影位面寄生] and King's Staff corruption, continuously checking and aborting any active 7-second shadow countdown if the torch enters range (**does not block Lunar Gestalt Parasitism**); see [Planar Parasitism](/en/mechanics/enemies#def-位面寄生).
  - **Follower refusal**: both [友善的芒伊月] and [友善的荒尹沐] refuse to accept `Queen's Torch`.
- **`King's Staff` (Forced corruption & Mangmire buffs)**:
  - **Force Shadow Parasitism**: a fully corrupted (100) `King's Staff` off cooldown can right-click an unembalmed [芒芒的尸体] with no active shadow parasitism countdown while the world is not under [位面封锁] to immediately start the **7-second Shadow Parasitism countdown** (**30-second** cooldown; rejected attempts consume no recharge).
  - **Empower [友善的荒尹沐]**: holding a usable `King's Staff` contributes Shadow Level (**7** normal / **10** fully corrupted) and grants **1.3×** move speed to all units; full corruption raises 4 work tasks (chopping, mining, digging, hammering) to **1.5×** efficiency and action speed; in Soul Chessmaster mode, any usable staff adds **+5** initial bounces to newly fired wisps, and a fully corrupted staff additionally adds **+3** effective Revenant Compendium count; see [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet#人偶武装·收集).
