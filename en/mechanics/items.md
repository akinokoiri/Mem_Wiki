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

Cannot be crafted directly: convert an **unburnt vanilla ordinary `Tent`** by haunting it as a ghost (burnt tents refuse conversion).

- **Hint before converting a house**: a Mangem who has never converted a house sees unburnt ordinary Tents and 15 other vanilla shelters glow within **40 units** while a ghost, though only an unburnt ordinary Tent can convert into [狐狸的凶宅].
- **Structure cap**: world limit is **$2 \times \text{Mangem players in world}$**.
- **Tech & sleeping**: infinite durability; standing nearby opens the Fox's Murder House crafting tab. Emits a <DST icon="sanity">+26/min</DST> Sanity aura for Mangem (−26/min for others when empty, −3/min when occupied). Sleeping drains <DST icon="sanity">−2</DST> Sanity per sleep tick even at full Sanity until [落叶归根] is learned, after which it restores Sanity normally.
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
- **Reviving followers**: give a **non-cooling** [被囚禁的虚影] to revive [友善的芒伊月] (cooling gestalts are rejected with a message); give `Hostless Herald` or [被侵蚀的虚影] to revive [友善的荒尹沐].
- **Natural parasitism**: corpses inside a Moonstorm gain **+15 base Lunar Energy**; mixed shadow/lunar areas roll strictly by true energy share, and rolling shadow starts the 7-second transformation timer directly.
- **King's Staff & Queen's Torch interactions**:
  - **King's Staff**: a fully corrupted (100) King's Staff off cooldown can right-click an un-embalmed corpse not yet counting down while the world is not under [位面封锁] to force a **7-second shadow parasitism timer**, putting the staff on a **30-second** recharge cooldown (rejected attempts consume no cooldown).
  - **Queen's Torch**: a held or grounded lit Queen's Torch blocks natural Shadow Parasitism and King's Staff triggers within **16 units**, and continuously checks during the 7-second shadow timer to abort transformation in real time; **does not block Lunar Parasitism**.
- **Revival & detonation**: Mangem ghosts can map-teleport and haunt to revive; learning [落叶归根] leaves a [归途之花] on corpse revival; corpses crafted, assembled, or left at death while [易燃易爆] is active acquire explosive eligibility and can be ignited to detonate (existing ordinary corpses are unchanged and burn to ash).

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
- **Container & dish preservation**: 4-slot container accepting body parts (Head, Torso, Hand, Leg), **all 5 exclusive dishes and all 20 seasoning variants**, Salt Crystals / Desiccant Pouches / Desiccant Sacks, and Petals / Dark Petals. Base spoilage slowdown is **70%**; each slot holding Salt Crystals / Desiccant Pouch / Desiccant Sack adds +10% / +20% / +30% (up to 100% never-spoil). Upgrading with [尸体防腐核心] grants permanent freshness directly.
- **Haunting revival**: counts as reviving during [死亡回归] (without using Death Return's cooldown), improving stat inheritance and adding **+25 percentage points** to [最低三维比例]. Without [落叶归根] the grave is destroyed; with it, the grave remains intact on a **1-day** shared cooldown on that grave.
- **Follower slot cap**: total living graves in the current world shard (surface and Caves counted separately) equal the shared **follower slot cap** for [友善的芒伊月] and [友善的荒尹沐] (Ascended/stored followers still occupy 1 slot). If destroying a grave leaves followers over the cap, excess followers are removed by the overflow rule; see [Friendly Followers](/en/mechanics/followers).

### [#魂墙(物品)]<DSTIcon icon="soul_wall" />Soul Wall {#魂墙}

<ItemSummary 
  title="Soul Wall"
  image="/wall_segment-14.webp"
  :stats="[
    { label: 'Recipe', value: '1 Soul' },
    { label: 'Health', value: '1 Health' }
  ]"
/>

Unlocked after learning and activating [魂墙(技能)]: a fast-to-craft translucent wall with the same blocking rules as a Stone Wall, but only 1 Health.

### [#芒芒尸体的设计图]<DSTIcon icon="mem_corpse_site" />Mangem's Corpse Blueprint {#芒芒尸体的设计图}

- Zero-cost, non-colliding temporary structure; insert `Torso × 1 → Hand × 2 + Leg × 2 → Head × 1` in order to assemble a [芒芒的尸体] with random freshness and default skin.
- Color-codes local [位面寄生] affinity on placement: **Dark Purple** (higher shadow tendency, including nonzero ties between shadow and lunar), **Ice White** (higher lunar tendency), and **Blue** (zero Planar Parasitism chance).
- Unfinished blueprints collapse after **60 seconds** (timer persists across saves).

<div class="blueprint-colors">
<figure class="is-black"><img src="/mechanics/corpse-blueprint-black.webp" alt="Dark-purple Mangem's Corpse Blueprint" width="300" height="200" loading="lazy" /><figcaption><strong>Dark Purple</strong>Higher Shadow tendency (incl. nonzero tie)</figcaption></figure>
<figure class="is-white"><img src="/mechanics/corpse-blueprint-white.webp" alt="Ice-white Mangem's Corpse Blueprint" width="300" height="200" loading="lazy" /><figcaption><strong>Ice White</strong>Higher Lunar tendency</figcaption></figure>
<figure class="is-blue"><img src="/mechanics/corpse-blueprint-blue.webp" alt="Blue Mangem's Corpse Blueprint" width="300" height="200" loading="lazy" /><figcaption><strong>Blue</strong>No Planar Parasitism</figcaption></figure>
</div>

### [#归途之花]<DSTIcon icon="return_flower" />Homeward Bloom {#归途之花}

Spawns on nearby open ground when reviving from [芒芒的尸体] after learning [落叶归根]: a Mangem ghost can map-teleport to it **1** time before it withers, and successful flower creation starts the creator's **480-second (1-day)** personal cooldown (shown as [花期未至] on the status bar).

## Items {#_2-物品}

<div class="section-lead">

[芒式修补] repairs durability and freshness across two modes; [尸体防腐核心] embalms graves, corpses, and followers; plus reclaim cooldown rules for [被囚禁的虚影] and how to use Dreadstone and Pure Brilliance.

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
    { label: 'Special Target Rules', value: 'Seal Collars blocked; Understudy\'s Masque intercepted at zero cost; cooling Imprisoned Gestalt repairable to refill' }
  ]"
/>

<div class="repair-workspace">

<aside class="repair-sidecar" id="修补模拟器" aria-label="Repair Simulator" tabindex="-1">

<RepairCalculator />
<p class="repair-tool-note">Adjust target remaining durability or toggle perishable stack mode to compare Reverse and Gambler repair success odds, cost, and Soul changes.</p>

</aside>

<div class="repair-explanation">

- **Repair scope, stack settlement & refilling**: repairs most items with durability, freshness, charge, or health. For **perishable stacks**, the entire stack shares a single roll; on success it batch-repairs as many items as remaining tool durability covers and updates the stack's freshness as a weighted average (single-item targets restore directly to full on success). Refill **5 / 10 / 20 / 100** durability using `Thulecite` / `Red, Blue, or Purple Gems` / `Yellow, Orange, or Green Gems` / `Iridescent Gem`.
- **Three special target rules**:
  - ① [封印项圈] (no durability): hides the repair action outright and cannot be repaired;
  - ② [替身面具]: still shows the right-click repair option, but executing it intercepts before the full-durability check with a dedicated refusal line, **consuming zero durability**;
  - ③ [被囚禁的虚影] (while cooling): **repairable with** [芒式修补] as a chargeable target; a successful repair immediately refills its charge and clears the reclaim cooldown.

#### Reverse (Default) {#反转术式-默认}

- **Chance**: success rate equals one minus the fraction of durability remaining (`1 − remaining durability ratio`; more damaged items succeed more often).
- **Durability cost & Soul reward**: closer to **30%** success rate lowers per-item durability cost (the 30% success point spends **0 durability**, though initiating still requires **≥ 1** remaining tool durability) and increases Soul restored on success (up to <DST icon="soul">+70</DST>; excess Soul converts to Sanity at 2×, then to Health at 0.5×).
- **Failure penalty**: closer to **70%** success rate increases Soul lost on failure (up to <DST icon="soul">−70</DST>), deducts the single-item durability cost, and adds a brief stagger; missing Soul converts to `Sanity` at double rate, and missing Sanity converts to `Health` (**retains at least 1 HP, non-lethal**).

#### Gambler (Alternate) {#顺向修补-备用}

Non-default alternate mode: all difficulty presets default to **Reverse**; this mode takes effect only when manually switching "Mangem Repair Mode" to Gambler in [Server Settings](/en/mechanics/settings#common-switches).

- **Chance & cost**: success rate equals remaining durability percentage and requires **≥ 10** remaining tool durability; single-item targets cost a flat **10** durability, while perishable stacks cost **10 × actual items repaired** on success (failure costs a flat **10**).
- **Failure penalty**: deducts <DST icon="sanity">30</DST> Sanity with a brief stagger, and rolls (50% for 1, then another 50% for a 2nd) to summon lootless Shadow Creatures nearby.

</div>
</div>

### [#尸体防腐核心]<DSTIcon icon="tomb-upgrader" />Corpse Embalming Core {#尸体防腐核心}

<ItemSummary 
  title="Corpse Embalming Core"
  image="/mem_tomb_upgrader-0.webp"
  :stats="[
    { label: 'Recipe', value: '1 Blue Gem + 1 Salt Crystals + 1 Infused Moon Shard' },
    { label: 'Edible Effect', value: '+66 Sanity; 0% penalty chance if Mangem is not yet self-embalmed, 30% chance if Mangem is already self-embalmed (70% chance for others) of −10 Health & −10 Sanity' }
  ]"
  :details="[
    { label: 'Skill Unlock', value: 'Corpse Mastery' }
  ]"
/>

Strictly restricted to upgrading [芒芒的坟墓] and embalming corpses/followers under [死体精通] (cannot be used on Chests or Scaled Chests):

<div class="archive-rules">

- **[芒芒的坟墓]** permanent freshness; haunting to revive grants an extra **+25 percentage points** to [最低三维比例].
- **[芒芒的尸体]** preservation scales with world moisture (dramatically extended or permanent in dry weather); immune to [位面寄生]; salting freshness rises to **30%**; haunting revival adds an extra **+25 percentage points** to [最低三维比例] (does not change freshness-tier inheritance multipliers).
- **Mangem herself** drying rate from wetness **+50%**.
- **[友善随从]** increases healing received.
- **Eating directly** restores **+66 Sanity**; if Mangem **does not yet have the self embalming upgrade**, eating grants it with **0% penalty**; if she already has it (including via reviving from an upgraded corpse), eating has a **30%** chance of **−10 Health and −10 Sanity**; other characters have a **70%** chance of **−10 Health and −10 Sanity**.

</div>

The embalming upgrade inherits seamlessly between player and corpse, follower and corpse, and across follower hibernation and revival.

### Imprisoned Gestalt, Dreadstone & Pure Brilliance {#关键掉落与结晶道具联动说明}

- **[被囚禁的虚影] reclaim cooldown**: reclaiming a planted Symbiotic Brightshade returns a [被囚禁的虚影] carrying a save-persistent cooldown of **$1 + (1 - \text{HP ratio})$ days** (full HP **1 day = 480s**, low HP up to **2 days = 960s**). While cooling, it refuses Brightshade implantation, [电锯惊魂] upgrades, and reviving [友善的芒伊月] from [芒芒的尸体]; however, it **is repairable with** [芒式修补] as a chargeable target, refilling immediately and clearing the cooldown on success. See [Mangelune](/en/mechanics/yue#def-被囚禁的虚影) for drop sources.
- **Dreadstone & Pure Brilliance**: a living player with [本源协调] active right-clicks `Dreadstone` or `Pure Brilliance` in inventory or on the ground **without consuming it** to toggle or clear permanent team-wide [暗影协同] / [虚影协同] (unlike the old version, not triggered by eating).

## [#食物]Body Parts & Exclusive Dishes {#_4-食物与料理}

<div class="section-lead">

Mangem's body parts (Head, Torso, Hand, Leg) provide `0.5 meat` and `1` of their corresponding part value in a Crock Pot; all five exclusive dishes can be seasoned with Warly's **Portable Seasoning Station** using all 4 spices (Garlic Powder / Honey Crystals / Chili Flakes / Seasoning Salt, **20 seasoned variants** total) while keeping their full buffs, and all preserve inside [芒芒的坟墓].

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

Eating these 5 exclusive dishes in [兽化] avoids their direct negative basic-stat losses, but still checks [食物中毒] against each dish's original attributes — [热心肠血冻] and [星期四特惠套餐] have negative base stats and still carry a **10%** chance to trigger poisoning.

<ComparisonTable label-id="料理配方" class="recipe-table">

| Dish | Crock Pot Recipe (**raw parts only**) | <DSTIcon icon="hunger" /> Hunger | <DSTIcon icon="sanity" /> Sanity | <DSTIcon icon="health" /> Health | <DSTIcon icon="soul" /> Soul | <DSTIcon icon="spoil" /> Freshness | Special Effect (retained across all 20 seasonings) |
|------|------|:----:|:----:|:----:|:----:|:----:|----------|
| [#红烧芒肘][红烧芒肘] | Hand/Leg + Meat > 0 + Raw Garlic/Raw Onion (40s) | 75 | +55 | +30 | — | 15 days | [工作高效] (same effect as vanilla work efficiency buff, no extra downsides) |
| [#热心肠血冻][热心肠血冻] | Torso + Nightmare Fuel + Ice + Sweetener (40s) | 100 | −30 | +40 | — | 15 days | **300s** [体温恒定] (locks body temp to 20°–50°) |
| [#凉拌脑花][凉拌脑花] | Head + Ice + Raw Pepper + Bone Shards (40s) | 37.5 | +33 | +10 | — | 3 days | **300s** [理智反转] (−1 Sanity/s, inverts insanity/enlightenment and shadow spawns; see [Status Effects](/en/mechanics/statuses#def-理智反转)) |
| [#星期四特惠套餐][星期四特惠套餐] | Hand/Leg + Raw Drumstick + Raw/Roasted Potato + Raw Koalefant Trunk / Raw Winter Koalefant Trunk (40s) | 150 | +74 | −5 | — | 3 days | **480s (1 day)** [强壮搬运] (no speed penalty carrying heavy items) |
| [#烤全芒][烤全芒] | Head + Torso + Hand + Leg (60s) | 255 | 0 | +5 | +70 | 10 days | Restores **70** Soul immediately and adds **70** pending Soul to [灵魂池]; 30% chance of −15 Sanity |

</ComparisonTable>

<p class="archive-table-note">Although roasted body parts can still enter a Crock Pot for 0.5 meat, all 5 exclusive recipes require <strong>raw body parts</strong> and do not accept roasted ones; among the other specified ingredients, <strong>Garlic, Onion, Pepper, Drumstick, and Koalefant Trunk / Winter Koalefant Trunk must also be raw</strong> — only <strong>Potato</strong> accepts both raw and roasted.</p>

### Mangem's Special Consumables {#special-edibles}

<span id="芒伊木特殊可食用物品" class="dst-anchor"></span>

[兽化]'s immunity to ordinary negative food stats **does not negate** Sanity penalties from the special items below:

<ComparisonTable label-id="芒伊木特殊可食用物品" class="effects-table">

| Item | <DSTIcon icon="hunger" /> Hunger | <DSTIcon icon="sanity" /> Sanity | <DSTIcon icon="health" /> Health | <DSTIcon icon="soul" /> Soul | Special Effect |
|------|:----:|:----:|:----:|:----:|------|
| `Nightmare Fuel` | 0 | −15 | 0 | +30 | Directly restores Soul |
| `Pure Horror` | 0 | −30 | 0 | +60 | Directly restores Soul |
| `Telltale Heart` | 0 | +5 | 0 | 0 | Clears [灵魂震荡] and its cap penalties; does not clear [灵魂裂痕] |
| `Shadow Atrium` | 0 | Full | Full | Missing + 60 (each halved in Head Out) | Clears [灵魂震荡], refills **Health and Sanity** to usable caps (**does not restore Hunger**); refills missing [灵魂值] first then adds **60** directly (both positive Soul gains halve during [分头行动], though small deficits may still top off), and also injects a full **60** into [灵魂池] (does not clear Soul Rift directly) |
| `Possessed Shadow Atrium` | 0 | Full | Full | Missing + 120 (each halved in Head Out) | Clears [灵魂震荡], refills **Health and Sanity** to usable caps (**does not restore Hunger**); refills missing [灵魂值] first then adds **120** directly (both positive Soul gains halve during [分头行动], though small deficits may still top off), and also injects a full **120** into [灵魂池] (does not clear Soul Rift directly) |
| `Pure Brilliance` / `Dreadstone` | — | — | — | — | **Inedible** (unlike the old version, not triggered by eating): with [本源协调] active, **right-click without consuming** in inventory or on the ground to toggle permanent [虚影协同] / [暗影协同] |

</ComparisonTable>
