---
pageClass: ink-archive archive-items
title: Items & Food
description: Mangem's exclusive structures, corpse interactions with King's Staff and Queen's Torch, tools, body parts, and five signature dishes (with 20 seasoning variants).
outline: [2, 3]
prev:
  text: Equipment
  link: /en/mechanics/equipment
next:
  text: Status Effects
  link: /en/mechanics/statuses
---

<script setup>
import ItemSummary from '../../.vitepress/theme/components/ItemSummary.vue'
import RepairCalculator from '../../.vitepress/theme/components/RepairCalculator.vue'
</script>

# Items & Food {#二、-建筑、物品、装备与料理}

<SectionRail :items="[
  { id: '_1-建筑', label: 'Structures' },
  { id: '_2-物品', label: 'Items' },
  { id: '_4-食物与料理', label: 'Body Parts & Dishes' },
  { id: 'special-edibles', label: 'Special Consumables' }
]" />

This page documents Mangem's exclusive structures, tools, corpse mechanics, and five Crock Pot dishes. [封印项圈], [电锯惊魂], and [分头行动] are covered in [Equipment](/en/mechanics/equipment).

## Structures {#_1-建筑}

<div class="section-lead">

[狐狸的凶宅], [芒芒的尸体], and [芒芒的坟墓] all serve as Mangem ghost map-teleport and revival anchors; [芒芒尸体的设计图] and [归途之花] are temporary structures.

</div>

### [#狐狸的凶宅]<DSTIcon icon="hlxz" />Fox's Murder House {#狐狸的凶宅}

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/mem_hlxz_open-0.webp" 
  caption="Fox's Murder House" 
  width="240px"
/>

<div class="archive-copy">

Cannot be crafted directly: convert an **unburnt ordinary `Tent`** by haunting it as a ghost (burnt tents cannot be converted).

- **Hint before converting a house**: a Mangem who has never converted a house sees unburnt ordinary Tents and 15 other vanilla shelters glow within **40 units** while a ghost, though only an unburnt ordinary Tent can convert into [狐狸的凶宅].
- **Structure cap**: world limit is **$2 \times \text{Mangem players in world}$**.
- **Tech & Sanity aura**: infinite durability; standing nearby opens the Fox's Murder House crafting tab. Within the aura, Mangem's <StatRate stat="sanity">Sanity recovers by <strong>26</strong> points per minute</StatRate>; other characters lose **26** points per minute (other characters' drain drops to **3** per minute while someone sleeps inside).
- **Sleeping inside**: usable day or night, spending **1** Hunger and restoring **1** Health per second; before learning [落叶归根], <StatRate stat="sanity">Sanity drops by <strong>2</strong> points per second</StatRate>, whereas after learning it sleeping restores **1** Sanity per second.
- **Haunting revival & teleport**: haunting at ≥ 95% current [灵魂值] spends all Soul to revive; Mangem ghosts can right-click it on the map to teleport directly.

</div>
</div>

### [#芒芒的尸体]<DSTIcon icon="corpse" />Mangem's Corpse {#芒芒的尸体}

<ItemSummary 
  title="Mangem's Corpse"
  image="/death2-54.webp"
  :stats="[
    { label: 'Recipe A', value: '6 Morsels + 4 Nightmare Fuel' },
    { label: 'Recipe B', value: '6 Morsels + 40 Max Soul' },
    { label: 'Base Spoilage', value: '3 days (Salt restores +20% freshness / +30% after embalming)', icon: '/icons/icon_spoil.webp' },
  ]"
/>

<div class="archive-illustrated">

<MediaCard position="inline" manual 
  src="/videos/chainsaw-corpse-disassembly.webm" 
  caption="Dismantling a corpse with Dreadsaw"
  width="320px"
  :intrinsic-width="640"
  :intrinsic-height="508"
/>

<div class="archive-copy">

- **Core uses**: functions identically to a corpse left on death; can be dismantled with a `Deconstruction Staff` or [电锯惊魂] into 1 [芒头], 2 [芒手], 1 [芒身], and 2 [芒腿]. Max-Soul lost from Recipe B counts as [灵魂裂痕] ([魂墙(技能)] does not block this crafting cost).
- **Preservation & salting**: default spoilage time is **3 days** (extended to roughly 7 / 14 / 20 days by [参点防腐剂]). Feeding `Salt Crystals` to an un-embalmed corpse restores **20%** freshness; after embalming with [尸体防腐核心], salting restores **30%** freshness.
- **Reviving followers**: give a non-cooling [被囚禁的虚影] to a grounded corpse to revive [友善的芒伊月]; give [无主的先驱] (compatible with legacy [被侵蚀的虚影]) to revive [友善的荒尹沐].
- **Planar Parasitism & intervention**: corpses in shadow or lunar energy zones may trigger [位面寄生] and awaken as [荒尹沐] or [芒伊月]; a fully corrupted (**100**) `King's Staff` can force a **7-second** shadow parasitism timer on an un-embalmed corpse (**30-second** staff cooldown), while a lit `Queen's Torch` blocks or aborts shadow parasitism within **16 units** (does not block Lunar Parasitism); see [Planar Parasitism](/en/mechanics/enemies#def-位面寄生) for full conditions and lockdown rules.
- **Revival & detonation**: Mangem ghosts can right-click a corpse on the map to teleport and haunt to revive; learning [落叶归根] leaves a [归途之花] on corpse revival; corpses left on death, crafted, or assembled while [易燃易爆] is active become explosive and detonate when burned through (previously existing ordinary corpses still burn to ash).

</div>
</div>

### [#芒芒的坟墓]<DSTIcon icon="mb" />Mangem's Tombstone / Mangem's Grave {#芒芒的墓碑-芒芒的坟墓}

<ItemSummary 
  title="Mangem's Tombstone"
  image="/mem_fm.webp"
  :stats="[
    { label: 'Recipe', value: '3 Thulecite + 3 Dark Petals + 1 Purple Gem' },
    { label: 'Shard Grave Cap', value: '2 base, +2 per extra Mangem' }
  ]"
  :details="[
    { label: 'Tech', value: 'Fox\'s Murder House' },
    { label: 'Follower Slots', value: 'Total living graves in shard = friendly follower slot cap' }
  ]"
/>

#### Burial, Preservation & Follower Slots {#埋葬、保鲜与随从名额}

- **Burial**: [#埋葬]right-click a [芒芒的尸体] while holding [芒芒的墓碑] to bury it into [芒芒的坟墓]<span id="def-maizang" class="dst-anchor"></span> (containing 1 Head, 2 Hands, 1 Torso, 2 Legs).
- **Container & dish preservation**: 4-slot container accepting body parts (Head, Torso, Hand, Leg), **5 exclusive dishes and all 20 seasoning variants**, Salt Crystals / Desiccants, and Petals / Dark Petals. Base spoilage slowdown is **70%** (30% spoilage rate, slightly below a vanilla `Salt Box`'s 75%); each **1** occupied slot holding `Salt Crystals` / `Desiccant Pouch` / `Desiccant Sack` (regardless of stack size) adds **+10% / +20% / +30%** slowdown (reaching **100%** never-spoil), and upgrading with [尸体防腐核心] grants permanent freshness directly.
- **Haunting revival**: counts as reviving during [死亡回归] (without using Death Return's cooldown, and preventing/clearing [灵魂震荡]): inherits **100%** of pre-death Hunger and Sanity ratios and raises post-revival [最低三维比例] by **+25 percentage points** (base 25% → **50%**). Without [落叶归根] the grave is destroyed; after learning it, the grave remains intact and enters a **1-day** revival cooldown.
- **Follower slot cap**: total living graves in the current world shard (surface and Caves counted separately) equal the shared **follower slot cap** for [友善的芒伊月] and [友善的荒尹沐] (a Mangelune stored in [光辉意志] via [蒙召] still occupies 1 slot). If a grave is destroyed and leaves followers over the cap, excess followers revert to corpses by rule; see [Friendly Followers](/en/mechanics/followers#follower-lifecycle).

### [#魂墙(物品)]<DSTIcon icon="soul_wall" />Soul Wall {#魂墙}

<ItemSummary 
  title="Soul Wall"
  image="/wall_segment-14.webp"
  :stats="[
    { label: 'Recipe', value: '1 Soul' },
    { label: 'Health', value: '1 Health' }
  ]"
/>

Unlocked after learning and activating [魂墙(技能)]: a translucent wall with faster crafting (~**0.3 s** quick craft vs. the standard **1 s** craft) and the same blocking rules as a Stone Wall, but only 1 Health.

### [#芒芒尸体的设计图]<DSTIcon icon="mem_corpse_site" />Mangem's Corpse Blueprint {#芒芒尸体的设计图}

- Zero-cost, non-colliding temporary silhouette; insert `Torso × 1 → Hand × 2 + Leg × 2 → Head × 1` in order to assemble a [芒芒的尸体] with random freshness and default appearance.
- Once placed on the ground, it uses high-contrast tinting and self-illumination to indicate local [位面寄生] energy (the placement preview silhouette stays translucent blue) clearly across turfs and lighting filters: **Dark Purple** (favors shadow; also used when shadow and lunar energy are equal and nonzero), **Ice White** (favors lunar), and **Blue** (will not trigger Planar Parasitism).
- Collapses automatically and refunds inserted limbs if unfinished after **60 seconds**.

<div class="blueprint-colors">
<figure class="is-black"><img src="/mechanics/corpse-blueprint-black.webp" alt="Dark-purple Mangem's Corpse Blueprint" width="300" height="200" loading="lazy" /><figcaption><strong>Dark Purple</strong>Favors Shadow (incl. tied shadow/lunar)</figcaption></figure>
<figure class="is-white"><img src="/mechanics/corpse-blueprint-white.webp" alt="Ice-white Mangem's Corpse Blueprint" width="300" height="200" loading="lazy" /><figcaption><strong>Ice White</strong>Favors Lunar</figcaption></figure>
<figure class="is-blue"><img src="/mechanics/corpse-blueprint-blue.webp" alt="Blue Mangem's Corpse Blueprint" width="300" height="200" loading="lazy" /><figcaption><strong>Blue</strong>Will not trigger Planar Parasitism</figcaption></figure>
</div>

### [#归途之花]<DSTIcon icon="return_flower" />Homeward Bloom {#归途之花}

After learning [落叶归根], reviving from [芒芒的尸体] leaves a [归途之花] on nearby open ground: Mangem ghosts can right-click it on the map to teleport **1** time before it withers. Each bloom puts the character into [花期未至] for **1 day (480 seconds)**, during which reviving from corpses will not leave another flower.

## Items {#_2-物品}

<div class="section-lead">

[芒式修补] repairs item durability, freshness, and cooldown charge; [尸体防腐核心] embalms graves, corpses, and followers; plus how to toggle Synergy with `Dreadstone` and `Pure Brilliance`. For boss drops [被囚禁的虚影] and [无主的先驱], see [Mangelune](/en/mechanics/yue#def-被囚禁的虚影) and [Mangmire](/en/mechanics/shadowmem#def-无主的先驱).

</div>

### [#芒式修补]<DSTIcon icon="mem_repair" />Mangem Repair {#芒式修补工具}

<ItemSummary 
  title="Mangem Repair"
  image="/mem_repair-0.webp"
  :stats="[
    { label: 'Recipe', value: '5 Moon Rocks + 5 Living Logs + 1 Iridescent Gem' },
    { label: 'Durability', value: '100 (never vanishes at 0)' }
  ]"
  :details="[
    { label: 'Tech Unlock', value: 'Fox\'s Murder House' },
    { label: 'Restriction', value: 'Cannot repair Understudy\'s Masque (consumes no durability)' }
  ]"
/>

<div class="repair-workspace">

<aside class="repair-sidecar" id="修补模拟器" aria-label="Repair Simulator" tabindex="-1">

<RepairCalculator />
<p class="repair-tool-note">Adjust target remaining durability or toggle perishable stack mode to compare Reverse and Gambler repair success odds, cost, and Soul changes.</p>

</aside>

<div class="repair-explanation">

- **Repair scope & stack handling**: repairs most items with durability, freshness, cooldown charge, or health (**except [替身面具]**, which cannot be targeted and spends no tool durability). Single-item targets restore to full on success; **perishable stacks** roll success once for the whole stack, batch-repairing as many items as remaining tool durability covers and updating stack freshness proportionally.
- **Refilling tool durability**: give `Thulecite`, `Red / Blue / Purple Gems`, `Yellow / Orange / Green Gems`, or `Iridescent Gem` to refill **5 / 10 / 20 / 100** durability.

#### Reverse (Default) {#反转术式-默认}

- **Chance**: success rate equals the target's **missing durability or freshness percentage** (`100% − current remaining percentage`; more worn items are easier to repair).
- **Best at 70% remaining**: the closer remaining percentage is to **70%** (**30%** success rate), the less durability a single item costs and the more Soul a successful repair restores — **at an exact 70%, a single item spends 0 tool durability** (starting still requires `≥ 1` remaining tool durability) and restores up to **+70 Soul**; further from that point costs more (up to **30** durability per single item).
- **Overflow conversion**: once Soul is full on a successful repair, excess Soul first converts at **1 Soul → 2 Sanity**; once Sanity is also full, remaining excess Sanity converts at **2 Sanity → 1 Health** (so at full Soul and full Sanity, each **1** excess Soul converts to **1** Health).
- **Heaviest backlash at 30% remaining**: failure still spends the single-item tool durability cost and causes a brief stagger; the closer remaining percentage is to **30%** (**70%** success rate), the more Soul is lost on failure (up to **−70 Soul**). When Soul is insufficient, missing Soul first deducts Sanity at **1:2**; if Sanity still runs short, the remaining unpaid **Sanity shortfall** deducts Health at **1:1** (so with zero Soul and zero Sanity, each **1** missing Soul costs **2** Health; **retains at least 1 HP, non-lethal**).

#### Gambler (Alternate) {#顺向修补-备用}

Non-default alternate mode: all difficulty presets default to **Reverse**; this mode takes effect only when manually switching "Mangem Repair Mode" to Gambler in [Server Settings](/en/mechanics/settings#common-switches).

- **Chance & cost**: success rate equals the target's current remaining durability percentage and requires **≥ 10** remaining tool durability; single-item targets cost a flat **10** durability, while perishable stacks cost **10 × actual items repaired** on success (failure costs a flat **10**).
- **Failure penalty**: deducts **30** Sanity with a brief stagger, and has a **50%** chance to spawn **1** lootless Shadow Creature nearby (rolling another **50%** chance for a **2nd** if the first spawns).

</div>
</div>

### [#尸体防腐核心]<DSTIcon icon="tomb-upgrader" />Corpse Embalming Core {#尸体防腐核心}

<ItemSummary 
  title="Corpse Embalming Core"
  image="/mem_tomb_upgrader-0.webp"
  :stats="[
    { label: 'Recipe', value: '1 Blue Gem + 1 Salt Crystals + 1 Infused Moon Shard' },
    { label: 'Edible Effect', value: '+66 Sanity; first eat grants Mangem self-embalming, repeat eat has 30% chance (70% for others) of −10 Health & −10 Sanity' }
  ]"
  :details="[
    { label: 'Skill Unlock', value: 'Corpse Mastery' }
  ]"
/>

Craftable after learning and activating [死体精通]; can be applied to the following targets or eaten directly:

<div class="archive-rules">

- **[芒芒的坟墓]** permanent freshness; haunting to revive grants an extra **+25 percentage points** to [最低三维比例].
- **[芒芒的尸体]** preservation scales with world moisture (dramatically extended or permanent in dry weather); grants immunity to [位面寄生] (and immediately purges active shadow or lunar parasitism when applied); salting freshness rises from 20% to **30%**; haunting revival adds **+25 percentage points** to [最低三维比例] (without changing freshness-tier inheritance multipliers).
- **Mangem herself** natural drying rate from wetness adds **+50%** of the base human rate (human form **1.0× → 1.5×**; [兽化] rises from **0.1×** to **0.6×**).
- **[友善随从]** raises direct healing from `Salt Crystals`, `Brightshade Husks`, or `Dreadstone` from 20% to **30%** max Health. With Friendly Mangelune holding a `Brightshade Sword`, <StatRate stat="health">Health rises <strong>4.5</strong> points every <strong>5</strong> seconds</StatRate> (up from **3**). When Friendly Mangmire wears a `Halfwit's Masque` or `Toady's Masque`, each **5** mask durability spent every **5 seconds** restores **3** Health (up from **2**).
- **Eating directly** restores **+66 Sanity**. If Mangem **does not yet have the self-embalming upgrade**, eating grants it directly with no downside; if she **already has it** (including via reviving from an upgraded corpse), eating again has a **30%** chance to lose **10 Health and 10 Sanity**; other characters have a **70%** chance to lose **10 Health and 10 Sanity**.

</div>

The embalming upgrade inherits seamlessly between player and corpse, follower and corpse, and across follower hibernation and revival.

### Dreadstone & Pure Brilliance {#关键掉落与结晶道具联动说明}

After learning [本源协调], a living player can right-click `Dreadstone` or `Pure Brilliance` in inventory or on the ground **without consuming it** to toggle or clear permanent team-wide [暗影协同] / [虚影协同] (unlike the old version, no longer triggered by eating); see [Status Effects: Shadow & Gestalt Synergy](/en/mechanics/statuses#def-暗影协同) for bonus values and follower sharing rules.

## [#食物]Body Parts & Exclusive Dishes {#_4-食物与料理}

<div class="section-lead">

Mangem's raw or roasted body parts (Head, Torso, Hand, Leg) each provide `0.5 meat` and `1` of their corresponding part value in a Crock Pot; all five exclusive dishes can be seasoned with Warly's **Portable Seasoning Station** using all 4 spices (Garlic Powder / Honey Crystals / Chili Flakes / Seasoning Salt, **20 seasoned variants** total) while keeping their full buffs, and all preserve inside [芒芒的坟墓].

</div>

### [#芒芒的肢体]<DSTIcon icon="corpse" />Body Parts (Head, Torso, Hand, Leg) {#芒芒的肢体}

<MediaCard position="inline" loading="lazy" 
  src="/box_6.webp" 
  caption="Left to right: Mangem's Head, Torso, Hand, and Leg" 
/>

<ComparisonTable label-id="芒芒的肢体">

| Name | <DSTIcon icon="hunger" /> Hunger | <DSTIcon icon="sanity" /> Sanity | <DSTIcon icon="health" /> Health | <DSTIcon icon="soul" /> Soul | <DSTIcon icon="spoil" /> Freshness | Notes |
|------|:----:|:----:|:----:|:----:|:----:|------|
| Mangem's Head | 25 | −30 | 0 | +20 | 2 days | Meat 0.5 |
| Roasted Mangem's Head | 30 | −10 | 3 | +20 | 10 days | Meat 0.5 |
| Mangem's Torso | 62.5 | −30 | 0 | +30 | 2 days | Meat 0.5 |
| Roasted Mangem's Torso | 75 | −10 | 8 | +30 | 10 days | Meat 0.5 |
| Mangem's Hand / Leg | 12.5 | −15 | 0 | +5 | 1.5 days | Meat 0.5 |
| Roasted Mangem's Hand | 18 | −5 | 5 | +5 | 7.5 days | Meat 0.5 |
| Roasted Mangem's Leg | 18 | −5 | 12 | +5 | 7.5 days | Meat 0.5 |

</ComparisonTable>

After learning [易燃易爆], body parts (Head, Torso, Hand, Leg) can be thrown as explosive bombs.

### Crock Pot Recipes {#料理配方}

Eating these 5 exclusive dishes in [兽化] avoids their direct negative Health or Sanity losses, but still checks [食物中毒] against each dish's original stats — [热心肠血冻] (−30 Sanity) and [星期四特惠套餐] (−5 Health) have negative base stats and still carry a **10%** chance to trigger poisoning.

<ComparisonTable label-id="料理配方" class="recipe-table">

| Dish | Crock Pot Recipe | <DSTIcon icon="hunger" /> Hunger | <DSTIcon icon="sanity" /> Sanity | <DSTIcon icon="health" /> Health | <DSTIcon icon="soul" /> Soul | <DSTIcon icon="spoil" /> Freshness | Special Effect (retained across all 20 seasonings) |
|------|------|:----:|:----:|:----:|:----:|:----:|----------|
| [#红烧芒肘][红烧芒肘] | Hand/Leg (raw/roasted) + Meat > 0 + Garlic/Roasted Garlic/Onion/Roasted Onion (40s) | 75 | +55 | +30 | — | 15 days | **240s** (half a day) [工作高效] (**2×** chopping, mining, and hammering efficiency, same as vanilla `Honey Crystals` seasoning) |
| [#热心肠血冻][热心肠血冻] | Torso (raw/roasted) + Nightmare Fuel + Ice + Sweetener (40s) | 100 | −30 | +40 | — | 15 days | **300s** [体温恒定] (locks body temp to 20°–50°) |
| [#凉拌脑花][凉拌脑花] | Head (raw/roasted) + Ice + Pepper/Roasted Pepper + Bone Shards (40s) | 37.5 | +33 | +10 | — | 3 days | **300s** [理智反转]. <StatRate stat="sanity">Sanity drops <strong>1</strong> point per second</StatRate>, and the checks for insanity, enlightenment, and shadow spawns flip. See [Status Effects](/en/mechanics/statuses#def-理智反转). |
| [#星期四特惠套餐][星期四特惠套餐] | Hand/Leg (raw/roasted) + Drumstick/Fried Drumstick + Potato/Roasted Potato + Koalefant Trunk (Summer/Winter)/Koalefant Trunk Steak (40s) | 150 | +74 | −5 | — | 3 days | **480s (1 day)** [强壮搬运] (no speed penalty carrying heavy items) |
| [#烤全芒][烤全芒] | Head + Torso + Hand + Leg (all raw/roasted) (60s) | 255 | 0 | +5 | +70 | 10 days | Restores **70** Soul immediately and adds **70** pending Soul to [灵魂池]; 30% chance of −15 Sanity |

</ComparisonTable>

<p class="archive-table-note">All 5 exclusive recipes accept <strong>both raw and roasted body parts</strong> (Roasted Mangem's Head, Torso, Hand, and Leg) as well as their corresponding <strong>cooked ingredients</strong> (Roasted Garlic, Roasted Onion, Roasted Pepper, Fried Drumstick, Roasted Potato, and Koalefant Trunk Steak).</p>

### Mangem's Special Consumables {#special-edibles}

<span id="芒伊木特殊可食用物品" class="dst-anchor"></span>

[兽化]'s immunity to negative Health or Sanity stats on ordinary food **does not negate** Sanity costs from the special items below:

<ComparisonTable label-id="芒伊木特殊可食用物品" class="effects-table">

| Item | <DSTIcon icon="hunger" /> Hunger | <DSTIcon icon="sanity" /> Sanity | <DSTIcon icon="health" /> Health | <DSTIcon icon="soul" /> Soul | Special Effect |
|------|:----:|:----:|:----:|:----:|------|
| `Nightmare Fuel` | 0 | −15 | 0 | +30 | Directly restores Soul |
| `Pure Horror` | 0 | −30 | 0 | +60 | Directly restores Soul |
| `Telltale Heart` | 0 | +5 | 0 | 0 | Clears [灵魂震荡] and its cap penalties; does not clear [灵魂裂痕] |
| `Shadow Atrium` | 0 | Full | Full | Full (+60 Pool) | Clears [灵魂震荡] and refills **Health, Sanity, and [灵魂值]** to usable caps (**does not restore Hunger**; during [分头行动] or [身体力行], halved Soul gain restores **half of missing Soul + 30**, up to full), plus injects **60** into [灵魂池] (does not clear Soul Rift directly) |
| `Possessed Shadow Atrium` | 0 | Full | Full | Full (+120 Pool) | Clears [灵魂震荡] and refills **Health, Sanity, and [灵魂值]** to usable caps (**does not restore Hunger**; during [分头行动] or [身体力行], halved Soul gain restores **half of missing Soul + 60**, up to full), plus injects **120** into [灵魂池] (does not clear Soul Rift directly) |
| `Pure Brilliance` / `Dreadstone` | — | — | — | — | **Inedible** (unlike the old version, not triggered by eating): with [本源协调] active, **right-click the crystal (without consuming it)** in inventory or on the ground to toggle ongoing [虚影协同] / [暗影协同] |

</ComparisonTable>
