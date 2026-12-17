---
pageClass: ink-archive archive-enemies
title: Parasitism & Enemies
description: "How Planar Parasitism turns Mangem's Corpse into exclusive bosses, how King's Staff and Queen's Torch trigger or block parasitism, creature archive links, and Lurking Terror mechanics."
outline: [2, 4]
prev:
  text: Skill Tree
  link: /en/mechanics/skilltree
next:
  text: Mangelune
  link: /en/mechanics/yue
---

# Parasitism & Enemies {#三、-敌人与随从}

<SectionRail :items="[
  { id: 'def-位面寄生', label: 'Planar Parasitism' },
  { id: '寄生概率因素', label: 'Probability Factors' },
  { id: '主动干预、冷却拦截与寄生锁定', label: 'Triggering & Blocking' },
  { id: 'def-潜伏恐惧', label: 'Lurking Terror' }
]" />

[芒芒的尸体] left on death can undergo [位面寄生] under specific environmental or relic conditions, reviving into exclusive Lunar or Shadow bosses; boss drops in turn revive [友善随从], cultivate [共生亮茄], or craft [替身面具]. This page explains parasitism conditions alongside low-Sanity [潜伏恐惧].

<nav class="creature-directory" aria-label="Creature and follower archive">

- <img src="/mem_yue.webp" alt="" width="64" height="72" loading="lazy" /> [Mangelune](/en/mechanics/yue) Lunar boss: Lunar Rift bonuses, Gestalt Erosion Zones, melee rage, and 54-second near-death phase
- <img src="/shadowmem.webp" alt="" width="64" height="72" loading="lazy" /> [Mangmire](/en/mechanics/shadowmem) Shadow boss: awakening ritual, hit blink, transition, and head-body split salvos
- <img src="/shadowmem_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Followers Overview](/en/mechanics/followers) Follower slots, unified commands, and coordination protection for both boss followers
- <img src="/mem_yue_pet.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Mangelune & Beacon](/en/mechanics/yue-pet) Standard Radiant Will wheel, timed melee, and Guidance Beacon mode with Enlightened Crown
- <img src="/shadowmem_pet_body.webp" alt="" width="64" height="72" loading="lazy" /> [Friendly Mangmire & Soul Chessmaster](/en/mechanics/shadowmem-pet) Pioneer Will work/combat wheel and Soul Chessmaster wheel
- <img src="/icons/icon_mem_lunarthrall_ally.webp" alt="" width="64" height="64" loading="lazy" /> [Symbiotic Brightshade & Understudy's Masque](/en/mechanics/symbionts) Symbiotic Brightshade care & Blight spread, plus Understudy's Masque and Understudy creatures

</nav>

## [#位面寄生]<DSTIcon icon="shadowaligned" />Planar Parasitism {#位面寄生}

<div class="section-lead">

When [芒芒的尸体] spawns, local shadow or lunar energy determines parasitism chance and faction; once a boss appears, the shard enters [位面封锁].

</div>

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_jisheng.webp" 
  caption="Incursive Gestalt approaching a corpse (left)\nand a corpse in Shadow Parasitism countdown (right)" 
  width="320px"
/>

<div class="archive-copy">

Every newly spawned [芒芒的尸体] evaluates local [位面能量]: higher faction energy raises the overall parasitism chance, and when both Shadow and Lunar energy are present, the outcome between [暗影位面寄生] and [月亮位面寄生] is chosen in proportion to each faction's share:

- **[月亮位面寄生]**: on success, spawns a natural **Incursive Gestalt** (uninspectable) nearby that enters the corpse to revive [芒伊月]. Incursive Gestalts represent genuine Lunar Parasitism exclusively (unlike the old version, there is no Shadow Affinity inversion or disguised gestalt).
- **[暗影位面寄生]**: on winning the roll (or forced corruption via vanilla `King's Staff`), begins a **7-second** parasitism countdown followed by a roughly **31-second** shadow awakening ritual that revives [荒尹沐].

</div>
</div>

### Parasitism Probability Factors {#寄生概率因素}

[#位面能量]Geographic and celestial factors first provide **base energy** for their respective faction, and **turf** underfoot then amplifies or suppresses existing energy:

<span id="暗影能量" class="dst-anchor"></span><span id="def-暗影能量" class="dst-anchor"></span><span id="-1"></span><span id="月亮能量" class="dst-anchor"></span><span id="def-月亮能量" class="dst-anchor"></span>

<ComparisonTable label-id="寄生概率因素" class="energy-table">

| Factor | <DSTIcon icon="shadowaligned" /> Shadow Energy | <DSTIcon icon="moonaligned" /> Lunar Energy | Effect |
| :--- | :--- | :--- | :--- |
| Biome / Region | Shadow Ruins &amp; Cave Fumarole regions<span class="energy-exclusion">excludes Archive region</span> | Lunar Island, Lunar Rift, Lunar Grotto regions<span class="energy-exclusion">excludes Moon Quay &amp; Hermit Island</span> | Adds base energy (raises trigger chance &amp; faction share) |
| Moon Phase | New Moon night | Full Moon night | Adds base energy (raises trigger chance &amp; faction share) |
| Special Environment | Nightmare Cycle in Nightmare phase | Inside a Moonstorm | Adds base energy (raises trigger chance &amp; faction share) |
| Rifts | Shadow Rift stage &amp; proximity<span class="energy-exclusion">excludes Nightmare Fissures</span> | Lunar Rift stage &amp; proximity<span class="energy-exclusion">excludes Lunar Island Celestial Fissures</span> | Adds base energy (raises trigger chance &amp; faction share) |
| Turf | Shadow Ruins turf<span class="energy-exclusion">excludes Archive turf</span> | Lunar Island, Lunar Rift, Lunar Grotto turf<span class="energy-exclusion">excludes Moon Quay &amp; Shell Beach turf</span> | Scales matching existing energy &amp; heavily suppresses opposing energy<span class="energy-exclusion">cannot trigger parasitism on its own at zero base energy; laying opposing turf to suppress active energy to zero prevents parasitism</span> |

</ComparisonTable>

<div class="archive-table-note">

Place [芒芒尸体的设计图] to preview local parasitism tendency and chance.

</div>

### Triggering, Blocking & Interrupting Parasitism {#主动干预、冷却拦截与寄生锁定}

<span id="def-位面封锁" class="dst-anchor"></span>

Specific relics can actively force or suppress Shadow Parasitism; once parasitism starts or the shard enters [位面封锁], corpse handling rules shift accordingly.

<div class="archive-columns">
<div>

#### Active Corruption & Torch Suppression {#parasitism-relics}

- **King's Staff forced corruption**　Holding a **fully corrupted**, off-cooldown vanilla `King's Staff` lets you corrupt any [芒芒的尸体] not upgraded with [尸体防腐核心] and not yet counting down, starting the **7-second** Shadow Parasitism countdown directly (**30-second** staff cooldown). Cannot start under [位面封锁] or within **16 units** of a lit `Queen's Torch`.
- **Queen's Torch suppression**　A lit vanilla `Queen's Torch` within **16 units** of a corpse prevents Shadow Parasitism from starting and dispels an active Shadow Parasitism countdown.

</div>
<div>

#### Preventing Revival & Planar Lockdown {#parasitism-lockdown}

- **Preventing & interrupting parasitism**　Once a corpse enters Shadow Parasitism countdown or is targeted by an **Incursive Gestalt**, it can no longer be ignited. To prevent boss revival, hammer it, dismantle it with Dreadsaw, destroy it via explosion, or upgrade it with [尸体防腐核心].
- **Planar Lockdown**　Once a parasitic boss spawns, the shard enters a default **10-day** [位面封锁] (tracked separately for Forest and Caves) where no new parasitism triggers. If the shard is already in lockdown when an **Incursive Gestalt** enters the corpse or when the **7-second** countdown ends, the corpse bursts and drops `Nightmare Fuel ×1`, `Morsel ×1`, and `Bone Shards ×1`. For HUD display see [Planar Lockdown](/en/mechanics/statuses#def-位面封锁).

</div>
</div>

<span id="hostile-shared-rules" class="dst-anchor"></span>

## Other Creatures {#其余生物}

<section class="creature-entry terror-guide">

### [#潜伏恐惧]<DSTIcon icon="mem_ruinsnightmare" />Lurking Terror {#潜伏恐惧}

[潜伏恐惧] is a terror-type shadow creature attracted by Mangem at low Sanity. Its base stats resemble vanilla `Lurking Nightmare`, but it is harder to spot and lingers close by. **It can attack even before you become insane**, and can still spawn in Enlightenment zones.

<nav class="phase-links" aria-label="Lurking Terror jump links">

[Stats](#terror-attributes) · [Spawning & Stealth](#terror-spawn) · [Combat & Disengage](#terror-combat) · [Planar Enhancement](#位面状态强化) · [Loot & Sanity](#terror-loot) · [Settings](#terror-settings)

</nav>

#### Base Stats & Traits {#terror-attributes}

<CreatureDossier 
  title="Lurking Terror"
  image="/mem_ruinsnightmare.webp"
  :stats="[
    { label: 'Health', value: '850', icon: '/icons/icon_health.webp' },
    { label: 'Physical Damage', value: '50'},
    { label: 'Physical Defense', value: '0' },
    { label: 'Planar Damage', value: '25 (only while planar-enhanced)' },
    { label: 'Planar Defense', value: '0' },
    { label: 'Move Speed', value: '5 → 6.5 (planar-enhanced)' },
    { label: 'Attack Range', value: '3.5' },
    { label: 'Attack Period', value: '1.5 s' },
    { label: 'Sanity Aura', value: '-100 / min (when aggroed, to insane players)', icon: '/icons/icon_sanity.webp' },
    { label: 'Faction', value: 'Shadow', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: 'Aggro Priority', value: 'Insane players, players within 3 units' },
    { label: 'Traits', value: 'Planar Entity Resistance (only while planar-enhanced)\nImmune to freeze, burn, sleep, and electric stun\nIgnores terrain and entity collisions' },
  ]"
/>

#### Spawning & Stealth {#terror-spawn}

##### Spawn Conditions {#terror-spawn-conditions}

<p class="archive-rule-summary"><span>Sanity &lt; <strong>50%</strong> (&gt; 50% when inverted)</span><span>Rolls every <strong>15–30 s</strong></span><span>Base <strong>40%</strong></span><span><strong>15 units</strong> away</span><span>Max <strong>1</strong> active</span></p>

While Mangem is alive with Sanity below **50%**, a spawn roll runs every **15–30 seconds**, spawning on passable ground **15 units** away on success; each Mangem maintains at most **1** non-despawning Lurking Terror at a time. Under [理智反转] in normal Sanity areas (with no forced insanity or enlightenment), the threshold inverts to Sanity **`> 50%`**.

Base spawn chance is **40%**, scaling with local [位面能量] within **8%–95%**: higher [暗影能量] than [月亮能量] raises it up to **2.5×** of base chance (capped at **95%**), while higher lunar energy lowers it down to **0.2×** of base chance (**8%**); during [位面封锁], this spawn chance drops further to **20%** (**1.6%–19%**). If no passable spot exists nearby, the roll is skipped.

##### Visibility & Enlightenment Zones {#terror-visibility}

Out of combat, it wanders close by instead of keeping its distance like ordinary shadow creatures, and may even brush past you. Its silhouette is fainter than ordinary shadows, turning fully visible once it locks onto a target; while unaggroed, visibility scales with mental distortion (clearer at lower Sanity in normal areas, or at higher Sanity in Enlightenment zones).

- **Nearly transparent at low Sanity in Enlightenment zones**: inside **Enlightenment zones** such as Lunar Island, Lurking Terror still spawns at Sanity **`< 50%`** ([理智反转] does not invert this threshold in Enlightenment zones). Because unaggroed visibility drops at lower Sanity in Enlightenment zones, a lurking individual is nearly transparent until you step within **3 units**, provoking it to strike and reveal itself.

<span class="heimu" title="Behind the scenes">Redesigned around the word "lurking" in its name; even in Enlightenment zones it manifests the shadow power inside Mangem.</span>

#### Combat, Hit Reactions & Disengaging {#terror-combat}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/qfmy_web.webm"
  caption="Planar-enhanced Lurking Terror slipping back into stealth after striking"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

##### Aggro Triggers {#terror-aggro}

- **Insanity**: actively hunts and chases insane players.
- **Stepping close (3 units)**: entering within **3 units** provokes aggro even while sane.
- **Attacked**: immediately locks onto the attacker and calls nearby shadow creatures to assist.

While wearing shadow-domination gear such as a `Bone Helm`, it harasses and follows without actively attacking.

##### Standard Attacks & Hit Reactions {#terror-attacks}

Uses melee attacks (**1.5-second** period, **3.5-unit** range); when planar-enhanced, melee swings also lunge forward.

- **Vanish & twin-horn clamp**: when hit outside an attack or vanish-reposition animation, has a **75%** chance to vanish, reposition, and summon shadow twin horns on both sides of the **attacker** to clamp inward, and a **25%** chance to simply vanish and reappear nearby (hits taken mid-attack or mid-vanish do not trigger repositioning).
- **Post-attack taunt**: after each standard melee swing, has roughly a **1/3** chance to pause in place and taunt.

</div>
</div>

##### Losing Aggro & Despawning {#terror-disengage}

Keeps aggro indefinitely on insane targets. Sane players aggroed by proximity must back off: staying within **2.5 units** refreshes combat; after pulling away it usually drops aggro after **4 seconds**, extended by recent hits.

Once Sanity recovers to **50% or higher** (or drops to **50% or lower** while the [理智反转] conditions above apply), existing Lurking Terrors begin despawning on the next check; an engaged individual finishes its current combat and actions before despawning. **Restoring Sanity does not abort an attack already underway.**

#### Planar Enhancement {#位面状态强化}

Lurking Terror enters its planar-enhanced state in two ways:

- **Shadow Rift empowerment**: gains planar enhancement while a `Shadow Rift` is open in the shard; non-innate individuals revert when the rift closes.
- **Innate random spawn**: even without a Shadow Rift, can spawn innately enhanced at a **10%** base chance, scaling with local [位面能量] within **2%–25%** (up to **2.5×** of base chance, or **25%**, when [暗影能量] exceeds [月亮能量], and down to **0.2×** of base chance, or **2%**, when lunar energy exceeds shadow energy); innate enhancement persists even if rifts close.

Enhanced individuals gain **25 planar damage**, Planar Entity Resistance, speed increased from 5 to 6.5, lunging melee attacks, and upgraded drops and Sanity rewards.

**During [位面封锁]**: Lurking Terror's spawn chance drops to **20%** of its non-lockdown rate, and innate planar-spawn chance becomes zero (existing Shadow Rift empowerment still follows rift status).

#### Loot & Sanity Recovery {#terror-loot}

Normal player kills settle drops and Sanity rewards by the Lurking Terror's state at death (the Sanity reward goes to the killer if they have a Sanity meter):

<ComparisonTable label-id="terror-loot">

| State | Drops | Kill Sanity Reward |
| :--- | :--- | :--- |
| Standard | `Nightmare Fuel` ×3; plus independent 50% and 25% chances for 1 more each | +55 |
| Planar-Enhanced | `Pure Horror` ×3 (50% chance for +1); `Nightmare Fuel` ×2 (67% chance for +1) | +66 |

</ComparisonTable>

Compared to vanilla `Lurking Nightmare` in the same state, a standard individual drops **1** extra `Nightmare Fuel`, while a planar-enhanced individual drops **1** extra `Nightmare Fuel` and **1** extra `Pure Horror`. However, if [友善的芒伊月], [友善的荒尹沐] (including her body and shadows), hostile [芒伊月], a `Greater Gestalt`, or giant `Bernie` lands the killing blow, it always drops just **1** `Nightmare Fuel` (kills by [共生亮茄] still retain full drops).

#### Related Settings {#terror-settings}

"**Taunt & Lurking Terror**" defaults to **Both On**, with three options:

- **Both On**: keeps both low-Sanity Taunt and Lurking Terror spawns.
- **Terror Only**: keeps Lurking Terror spawns while disabling low-Sanity Taunt.
- **Disabled**: disables both mechanics.

"Low-Sanity Taunt" refers to Mangem provoking nearby creatures, distinct from Lurking Terror's post-attack taunt animation.

</section>
