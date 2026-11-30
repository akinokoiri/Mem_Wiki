---
pageClass: ink-archive archive-enemies
title: 位面寄生与敌人
description: "位面寄生如何将芒芒的尸体转化为 Boss、国王魔杖与女王火炬如何触发或阻止寄生、各类生物与随从档案入口，以及潜伏恐惧机制。"
outline: [2, 4]
prev:
  text: 技能树
  link: /mechanics/skilltree
next:
  text: 芒伊月
  link: /mechanics/yue
---

# 位面寄生与敌人 {#三、-敌人与随从}

<SectionRail :items="[
  { id: 'def-位面寄生', label: '位面寄生' },
  { id: '寄生概率因素', label: '位面能量与干预' },
  { id: 'def-潜伏恐惧', label: '潜伏恐惧' }
]" />

芒伊木死后留下的[芒芒的尸体]在特定环境或道具干预下会触发[位面寄生]，复活为月亮或暗影专属 Boss；击败 Boss 后得到的掉落物，则可用于复活[友善随从]、培育[共生亮茄]或制作[替身面具]。本页说明位面寄生的条件，并收录低理智时出现的[潜伏恐惧]。

<nav class="creature-directory" aria-label="生物与随从档案">

- <img src="/mem_yue.webp" alt="" width="64" height="72" loading="lazy" /> [芒伊月](/mechanics/yue) 月亮阵营 Boss：月亮裂隙强化、虚影侵蚀区、二阶段近战与怒气，以及 54 秒濒死阶段
- <img src="/shadowmem.webp" alt="" width="64" height="72" loading="lazy" /> [荒尹沐](/mechanics/shadowmem) 暗影阵营 Boss：复活仪式、受击闪现、转阶段与头身分离齐射
- <img src="/shadowmem_pet.webp" alt="" width="64" height="72" loading="lazy" /> [友善随从总览](/mechanics/followers) 两类 Boss 随从的名额上限、通用指挥与协同保护规则
- <img src="/mem_yue_pet.webp" alt="" width="64" height="72" loading="lazy" /> [友善芒伊月与引导信标](/mechanics/yue-pet) 光辉意志常规轮盘、限时近战与佩戴启迪之冠后的引导信标形态
- <img src="/shadowmem_pet_body.webp" alt="" width="64" height="72" loading="lazy" /> [友善荒尹沐与魂魄棋手](/mechanics/shadowmem-pet) 先驱意志轮盘的劳作与战斗，以及魂魄棋手战术轮盘
- <img src="/icons/icon_mem_lunarthrall_ally.webp" alt="" width="64" height="64" loading="lazy" /> [共生亮茄与替身面具](/mechanics/symbionts) 共生亮茄的照料与枯萎病传播、替身面具与替身生物

</nav>

## [#位面寄生]<DSTIcon icon="shadowaligned" />位面寄生

<div class="section-lead">

[芒芒的尸体]生成时依据所在位置的暗影或月亮能量判定寄生概率与阵营归属；Boss 现身后当前世界进入[位面封锁]。

</div>

<div class="archive-illustrated">

<MediaCard position="inline" loading="lazy" 
  src="/box_jisheng.webp" 
  caption="准备寄生尸体的入侵型虚影（左）\n与进入暗影寄生倒计时的尸体（右）" 
  width="320px"
/>

<div class="archive-copy">

每具新生成的[芒芒的尸体]都会检测所在位置的[位面能量]，先按暗影与月亮的总能量判定是否触发寄生，两种能量并存时再按各自权重比例决定归属[暗影位面寄生]还是[月亮位面寄生]：

- **[月亮位面寄生]**：判定为月亮寄生后，周围会刷出无法检查的**入侵型虚影**，钻入尸体将其复活为[芒伊月]。入侵型虚影必定触发月亮寄生（与旧版不同，不再有暗影亲和反转或伪装虚影）。
- **[暗影位面寄生]**：判定为暗影寄生（或被原版`国王魔杖`主动腐化）后，尸体进入 **7 秒**寄生倒计时，随后展开约 **31 秒**的暗影法阵复活仪式，复活为[荒尹沐]。

</div>
</div>

### 寄生概率因素 {#寄生概率因素}

[#位面能量]寄生概率与倾向由尸体所在位置的[位面能量]决定。下表各项增益分别作用于对应阵营：

<span id="暗影能量" class="dst-anchor"></span><span id="def-暗影能量" class="dst-anchor"></span><span id="-1"></span><span id="月亮能量" class="dst-anchor"></span><span id="def-月亮能量" class="dst-anchor"></span>

<ComparisonTable label-id="寄生概率因素" class="energy-table">

| 影响因素 | <DSTIcon icon="shadowaligned" /> 暗影能量 | <DSTIcon icon="moonaligned" /> 月亮能量 | 提升效果 |
| :--- | :--- | :--- | :--- |
| 地皮 | 暗影远古地皮<span class="energy-exclusion">不含档案馆类地皮</span> | 月岛、月亮裂隙、月亮蘑菇林相关地皮<span class="energy-exclusion">不含月亮码头、贝壳海滩地皮</span> | 放大同阵营已有能量并压制对立阵营能量<span class="energy-exclusion">基础能量为零时单靠地皮无法触发；将唯一能量压至零可阻止寄生</span> |
| 所在区域 | 暗影远古及洞穴喷气孔区域<span class="energy-exclusion">不含档案馆类区域</span> | 月岛、月亮裂隙、月亮蘑菇林相关区域<span class="energy-exclusion">不含月亮码头、寄居蟹岛区域</span> | 寄生权重 ↑<br>寄生概率 ↑ |
| 月相 | 新月 | 满月 | 寄生权重 ↑<br>寄生概率 ↑ |
| 特殊环境 | 梦魇循环处于暴动周期 | 位于月亮风暴区域 | 寄生权重 ↑<br>寄生概率 ↑ |
| 裂隙 | 暗影裂隙的阶段与距离<span class="energy-exclusion">非暴动产生的梦魇裂缝</span> | 月亮裂隙的阶段与距离<span class="energy-exclusion">非月岛上的天体裂缝</span> | 寄生权重 ↑<br>寄生概率 ↑ |

</ComparisonTable>

<div class="archive-table-note">

可使用[芒芒尸体的设计图]查看当前位置的寄生倾向与概率。

</div>

### 触发、阻止与中断寄生 {#主动干预、冷却拦截与寄生锁定}

<span id="def-位面封锁" class="dst-anchor"></span>

<div class="archive-rules">

- **国王魔杖主动腐化** 未用[尸体防腐核心]改造且尚未进入寄生倒计时的[芒芒的尸体]，可用原版`国王魔杖`主动腐化，直接启动暗影寄生倒计时；使用后魔杖进入 **30 秒**冷却。
- **女王火炬压制** 尸体周围 **16 码**内有点燃的原版`女王火炬`时，不会启动暗影寄生，已开始的暗影寄生倒计时也会被直接驱散。
- **位面封锁** 寄生 Boss 生成后，当前世界进入默认 **10 天**的[位面封锁]（森林与洞穴独立计时）。封锁期间不会触发新的寄生；若**入侵型虚影**钻入尸体的瞬间、或暗影寄生 **7 秒**倒计时结束的瞬间世界已处于[位面封锁]中，寄生均会失败——尸体直接炸裂销毁，掉落 `噩梦燃料 ×1`、`小肉 ×1`、`骨头碎片 ×1`，不会复活 Boss。详见[位面封锁](/mechanics/statuses#def-位面封锁)。
- **阻止与中断寄生** 一旦开始寄生，[芒芒的尸体]便无法再被点燃（火苗会被位面力量扑灭）。若想阻止 Boss 复活，可用爆炸物炸毁尸体、用[尸体防腐核心]改造尸体、用电锯将其拆解，或在暗影寄生倒计时期间用点燃的`女王火炬`驱散。

</div>

## 其余生物

<section class="creature-entry terror-guide">

### [#潜伏恐惧]<DSTIcon icon="mem_ruinsnightmare" />潜伏恐惧

[潜伏恐惧]是芒伊木在低理智时可能招来的恐惧类影怪，基础属性与原版`潜伏梦魇`相近，但更难察觉，会在玩家附近游荡。**即使尚未进入疯狂状态，靠得太近也可能遭到它的攻击；** 身处启蒙区域时同样可能刷出。

<nav class="phase-links" aria-label="潜伏恐惧查阅入口">

[属性](#terror-attributes) · [出现与潜伏](#terror-spawn) · [攻击与脱战](#terror-combat) · [位面强化](#位面状态强化) · [掉落与理智恢复](#terror-loot) · [相关设置](#terror-settings)

</nav>

#### 基础属性与特性 {#terror-attributes}

<CreatureDossier 
  title="潜伏恐惧"
  image="/mem_ruinsnightmare.webp"
  :stats="[
    { label: '生命值', value: '850', icon: '/icons/icon_health.webp' },
    { label: '物理伤害', value: '50'},
    { label: '物理防御', value: '0' },
    { label: '位面伤害', value: '25 (仅位面强化)' },
    { label: '位面防御', value: '0' },
    { label: '移动速度', value: '5 → 6.5 (位面强化)' },
    { label: '攻击距离', value: '3.5' },
    { label: '攻击间隔', value: '1.5' },
    { label: '理智光环', value: '-100 / 分钟（有仇恨时，对疯狂状态的玩家）', icon: '/icons/icon_sanity.webp' },
    { label: '阵营', value: '暗影', icon: '/icons/icon_shadowaligned.webp' },
  ]"
  :details="[
    { label: '主动仇恨', value: '处于疯狂状态的玩家，或进入 3 码内的玩家' },
    { label: '特性', value: '位面实体抵抗 (仅位面强化)\n免疫冷冻/催眠/燃烧/电击硬直\n无视地形、无视大部分实体碰撞' },
  ]"
/>

#### 出现与潜伏 {#terror-spawn}

##### 生成条件 {#terror-spawn-conditions}

<p class="archive-rule-summary"><span>理智 &lt; <strong>50%</strong>（反转时 &gt; 50%）</span><span>每 <strong>15～30 秒</strong>判定</span><span>基础 <strong>40%</strong></span><span>玩家周围 <strong>15 码</strong></span><span>同时最多 <strong>1 只</strong></span></p>

芒伊木存活且理智低于 **50%** 时，每 15～30 秒判定一次是否刷出（若开启[理智反转]，且当前处于常规理智模式、未被强制置为疯狂或启蒙，则改按 `1 − 理智比例` 判定，即理智 **> 50%** 时才会刷出）。每名芒伊木场上最多同时存在 1 只未开始消散的潜伏恐惧；判定通过后，会在距离玩家 15 码的可通行地面刷出。

基础刷出概率为 **40%**，并随所在位置的[位面能量]浮动：[暗影能量]高于[月亮能量]时更容易出现（最高变为 2.5 倍），反之更难出现（最低变为 0.2 倍），最终概率限制在 5%～95% 之间。若周围没有合适的可通行落点，本轮跳过。

##### 可见程度与启蒙区域 {#terror-visibility}

未交战时，它会在目标附近游荡，不像普通影怪那样刻意与玩家保持距离，甚至可能与玩家擦肩而过。它的身形比普通影怪更淡：未锁定你时随理智变化增减透明度（常规模式下按 `(1 − 理智比例)²`、启蒙模式下按 `理智比例²` 显现），一旦锁定你就会变为最清晰的状态。

**启蒙状态不会阻止刷出**：刷出条件只看当前理智百分比（[理智反转]仍按上文规则生效，进入启蒙状态本身不会阻止刷出）。身处启蒙状态时，未锁定你的潜伏恐惧仍会隐约露出淡影，锁定你后则会清晰显现。

<span class="heimu" title="游戏之外的幕后">以名字中的“潜伏”为核心理念再设计；即使在启蒙区域，它仍是芒芒内心暗影力量的具象化。</span>

#### 攻击、受击反应与脱战 {#terror-combat}

<div class="archive-illustrated">

<MediaCard position="inline" manual
  src="/videos/qfmy_web.webm"
  caption="位面强化后的潜伏恐惧在攻击玩家后恢复潜伏"
  width="320px" :intrinsic-width="640" :intrinsic-height="360" />

<div class="archive-copy">

##### 什么时候会攻击 {#terror-aggro}

- **疯狂状态**：主动寻找并追击处于疯狂状态的玩家。
- **靠得太近**：玩家踏入其 3 码范围内时，即使没有陷入疯狂也会引来仇恨。
- **受到攻击**：立刻锁定攻击者，并唤来附近影怪助战。

佩戴`骨头头盔`等带有暗影支配效果的装备时，它同样会像普通影怪一样只跟随骚扰而不主动出击。

##### 常态攻击与受击反击 {#terror-attacks}

平时使用近战攻击，攻击间隔 **1.5 秒**、攻击距离 **3.5 码**；获得位面强化后，近战出手时还会向前突进。

未处于攻击或硬直动作时若受到攻击，有 **75%** 概率瞬移换位，并在目标两侧唤出暗影双角夹击（与原版`潜伏梦魇`相同），其余情况下仅瞬移换位；每次普通近战结束后，约有 **1/3** 概率原地停下嘲讽。

</div>
</div>

##### 失去仇恨与消散 {#terror-disengage}

只要目标仍处于疯狂状态，潜伏恐惧就会一直维持仇恨。未疯狂却因靠太近引来仇恨的玩家，必须先拉开距离：停留在 **2.5 码内**会不断重置脱战计时；拉开距离后通常过 **4 秒**才会脱离仇恨，期间双方若有攻击还会延长追击时间。

理智回到 **50% 或以上**后（若满足上文[理智反转]条件，则改为理智降至 **50% 或以下**），场上的潜伏恐惧会在下一次判定时开始消散；正在交战的个体会先打完当前战斗或动作再消散，**恢复理智并不能让正在攻击你的潜伏恐惧立刻停手。**

#### 位面强化 {#位面状态强化}

潜伏恐惧有两种进入位面强化的途径：

- **暗影裂隙强化**：当前世界开启`暗影裂隙`期间自动获得位面强化；裂隙关闭后，并非天生强化的个体会退回普通状态。
- **刷出时自带强化**：即使没有开启暗影裂隙，刷出时也有概率直接成为天生强化个体。基础概率为 **10%**，同样随玩家所在位置的暗影与月亮能量浮动（暗影占优时最高变为 2.5 倍），实际最高 **25%**；天生强化不会随裂隙关闭而退去。

强化后获得 **25 点位面伤害**和位面实体抵抗，移动速度从 5 提升至 6.5，近战带有突进，掉落与击杀理智奖励也会变化。

**[位面封锁]期间**：刷出概率降为平时的 20%，刷出时自带强化的概率降为零（若场上已有开启的暗影裂隙，裂隙赋予的位面强化仍正常生效）。

#### 掉落与理智恢复 {#terror-loot}

玩家常规击杀时，按潜伏恐惧死亡时的状态结算（若由巨大伯尼等带疯狂标签的非玩家单位完成最后一击，则不论状态均只掉落单个`噩梦燃料`）：

<ComparisonTable label-id="terror-loot">

| 状态 | 掉落物 | 击杀理智恢复 |
| :--- | :--- | :--- |
| 普通 | `噩梦燃料` ×3；另分别有 50%、25% 概率各掉落 1 个 | +55 |
| 位面强化 | `纯粹恐惧` ×3，另有 50% 概率 +1；`噩梦燃料` ×2，另有 67% 概率 +1 | +66 |

</ComparisonTable>

相比同状态的原版`潜伏梦魇`，普通潜伏恐惧多掉 **1 个噩梦燃料**，位面强化时多掉 **1 个噩梦燃料和 1 个纯粹恐惧**。击杀恢复的理智值归属于完成最后一击的目标（须拥有理智值）。

#### 相关设置 {#terror-settings}

“**嘲讽与潜伏恐惧**”默认设为**全部开启**，可选择：

- **全部开启**：保留低理智嘲讽和潜伏恐惧生成。
- **仅潜伏恐惧**：保留潜伏恐惧生成，关闭低理智嘲讽。
- **完全关闭**：同时关闭这两项机制。

这里的“低理智嘲讽”指芒伊木吸引附近生物仇恨的机制，与潜伏恐惧攻击后的嘲讽动作不同。

</section>
