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

- <img src="/mem_yue.webp" alt="" width="64" height="72" loading="lazy" /> [芒伊月](/mechanics/yue) 月亮阵营 Boss：月亮裂隙强化、虚影侵蚀区、怒气近战与 54 秒濒死阶段
- <img src="/shadowmem.webp" alt="" width="64" height="72" loading="lazy" /> [荒尹沐](/mechanics/shadowmem) 暗影阵营 Boss：复活仪式、受击闪现、转阶段与头身分离齐射
- <img src="/shadowmem_pet.webp" alt="" width="64" height="72" loading="lazy" /> [友善随从总览](/mechanics/followers) 双 Boss 随从的随从名额、通用指挥与协同保护规则
- <img src="/mem_yue_pet.webp" alt="" width="64" height="72" loading="lazy" /> [友善芒伊月与引导信标](/mechanics/yue-pet) 光辉意志常规轮盘、限时近战与佩戴启迪之冠后的引导信标形态
- <img src="/shadowmem_pet_body.webp" alt="" width="64" height="72" loading="lazy" /> [友善荒尹沐与魂魄棋手](/mechanics/shadowmem-pet) 先驱意志轮盘劳作/战斗与魂魄棋手轮盘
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

每具新生成的[芒芒的尸体]都会检测所在位置的[位面能量]，按[暗影位面寄生]与[月亮位面寄生]两路分别结算：

- **[月亮位面寄生]**：检定通过后，周围自然刷新**入侵型虚影**（不可检查），钻入尸体后复活为[芒伊月]。入侵型虚影只代表月亮阵营寄生（与旧版不同，已取消暗影亲和反转与伪装虚影机制）。
- **[暗影位面寄生]**：检定胜出（或由原版`国王魔杖`主动腐化）后进入 **7 秒**寄生倒计时，随后展开约 **31 秒**暗影法阵复苏仪式，复活为[荒尹沐]。

</div>
</div>

### 寄生概率因素 {#寄生概率因素}

[#位面能量]寄生概率与倾向由尸体所在位置的[位面能量]决定。下表各项增益分别作用于对应阵营：

<span id="暗影能量" class="dst-anchor"></span><span id="def-暗影能量" class="dst-anchor"></span><span id="-1"></span><span id="月亮能量" class="dst-anchor"></span><span id="def-月亮能量" class="dst-anchor"></span>

<ComparisonTable label-id="寄生概率因素" class="energy-table">

| 影响因素 | <DSTIcon icon="shadowaligned" /> 暗影能量 | <DSTIcon icon="moonaligned" /> 月亮能量 | 提升效果 |
| :--- | :--- | :--- | :--- |
| 地皮 | 暗影远古地皮<span class="energy-exclusion">不含档案馆类地皮</span> | 月岛、月亮裂隙、月亮蘑菇林相关地皮<span class="energy-exclusion">不含月亮码头、贝壳海滩地皮</span> | 寄生权重 ↑ |
| 所在区域 | 暗影远古区域<span class="energy-exclusion">不含档案馆类区域</span> | 月岛、月亮裂隙、月亮蘑菇林相关区域<span class="energy-exclusion">不含月亮码头、寄居蟹岛区域</span> | 寄生权重 ↑<br>寄生概率 ↑ |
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

- **国王魔杖主动腐化** 未经过[尸体防腐核心]改造且未在倒计时的[芒芒的尸体]，可被原版`国王魔杖`主动腐化并直接启动暗影寄生倒计时；施放后法杖进入 **30 秒**冷却。
- **女王火炬阻断** 尸体周围 **16 码**内存在点燃的原版`女王火炬`时，会阻止启动暗影寄生，并驱散进行中的暗影寄生倒计时。
- **位面封锁** 寄生 Boss 生成后，当前世界进入默认 **10 天**的[位面封锁]（森林与洞穴独立计时）。封锁期间不会触发新的寄生；若**入侵型虚影**在钻入尸体的瞬间、或暗影寄生 **7 秒**倒计时结束的瞬间世界已处于[位面封锁]中，寄生均会失败——尸体直接炸裂并销毁，掉落 `噩梦燃料 ×1`、`小肉 ×1`、`骨头碎片 ×1`，不会复活 Boss。详见[位面封锁](/mechanics/statuses#def-位面封锁)。
- **寄生锁定与中断** 一旦进入寄生流程，该[芒芒的尸体]将无法被点燃（火苗会被位面力量熄灭）。如需阻止复活，可通过爆炸摧毁尸体、[尸体防腐核心]升级、电锯分解尸体，或借助`女王火炬`驱散暗影寄生倒计时。

</div>

## 其余生物

<section class="creature-entry terror-guide">

### [#潜伏恐惧]<DSTIcon icon="mem_ruinsnightmare" />潜伏恐惧

[潜伏恐惧]是芒伊木在低理智时可能招来的恐惧类影怪，基础属性与原版`潜伏梦魇`相近，但更难察觉，会在玩家附近徘徊。**尚未进入疯狂状态，也可能因靠近它而遭到攻击。** 启蒙区域仍可能生成它。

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
    { label: '主动仇恨', value: '疯狂状态下或进入 3 码内的玩家' },
    { label: '特性', value: '位面实体抵抗 (仅位面强化)\n免疫冷冻/催眠/燃烧/电击硬直\n无视地形、无视大部分实体碰撞' },
  ]"
/>

#### 出现与潜伏 {#terror-spawn}

##### 生成条件 {#terror-spawn-conditions}

<p class="archive-rule-summary"><span>理智 &lt; <strong>50%</strong>（反转时 &gt; 50%）</span><span>每 <strong>15～30 秒</strong>评估</span><span>基础 <strong>40%</strong></span><span>玩家周围 <strong>15 码</strong></span><span>同时最多 <strong>1 只</strong></span></p>

芒伊木存活且理智值低于上限的 **50%** 时，每 15～30 秒评估一次生成（处于[理智反转]且为普通理智模式、无强制疯狂／启蒙时，改按 `1 − 理智比例` 判定，即理智 **> 50%** 触发生成）。每名芒伊木同时最多维持 1 只尚未进入消散流程的潜伏恐惧；成功判定后，尝试在玩家周围 15 码的可通行地面生成。

生成的基础概率为 **40%**，受当前位置的[位面能量]影响：[暗影能量]高于[月亮能量]时更易出现（最高 2.5 倍），反之更难出现（最低 0.2 倍）；最终概率限制在 5%～95%。没有合适落点时，这次不会生成。

##### 可见程度与启蒙区域 {#terror-visibility}

未交战时，它在目标附近徘徊，没有普通恐惧类影怪那种始终与玩家保持距离的行为，可能与玩家擦肩而过。它比普通恐惧类影怪更透明；未锁定时按理智曲线淡隐（常规模式按 `(1 − 理智比例)²`、启蒙模式按 `理智比例²` 显形），锁定你后取最高可见度。

**启蒙不会阻止生成**：生成仍检查理智百分比（受[理智反转]按上述规则影响，不受启蒙状态本身阻断）。启蒙状态下未锁定你时仍可隐约看到淡影，锁定你后明显显形。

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
- **近距离接触**：玩家进入其 3 码范围，即使没有疯狂，也可能被锁定。
- **受到攻击**：获得攻击者仇恨，并可向附近影怪传递目标。

佩戴`骨头头盔`等暗影支配效果仍会影响它的攻击意愿（转为骚扰而不主动攻击）。

##### 常态攻击与受击反击 {#terror-attacks}

常态使用近战攻击，基础间隔 **1.5 秒**、攻击距离 **3.5 码**。位面强化后，近战攻击还会向前突进。

非攻击或硬直期间受击时，有 **75%** 概率在消失、换位后在目标两侧召出暗影双角夹击（同原版潜伏梦魇）；否则消失换位后重新出现。一次常态攻击结束后，有约 **1/3** 概率停下做嘲讽动作。

</div>
</div>

##### 失去仇恨与消散 {#terror-disengage}

对仍处于疯狂状态的目标，潜伏恐惧会继续维持仇恨。因贴近而被锁定的非疯狂玩家，需要拉开距离：处于 **2.5 码内**会持续刷新脱战计时；离开后通常需经过 **4 秒**，近期相互攻击还会延长交战。

理智恢复至 **50% 或以上**后（处于上述[理智反转]生效条件时，改为理智降至 **50% 或以下**），在下一次检查时，现有的潜伏恐惧会开始消散；正在交战的个体会先处理当前战斗和动作，再进入消散流程。**恢复理智不会立即让眼前的攻击停止。**

#### 位面强化 {#位面状态强化}

潜伏恐惧有两种进入位面强化的途径：

- **暗影裂隙强化**：当前世界存在开启的`暗影裂隙`时，获得位面强化；裂隙关闭后，非天生强化个体恢复普通状态。
- **生成时随机强化**：即使没有暗影裂隙，也可能生成天生强化的个体。基础概率 **10%**，同样受玩家当前位置的暗影、月亮能量影响（暗影优势最高 2.5 倍），实际最高 **25%**；天生强化不会因裂隙关闭而消失。

强化后获得 **25 点位面伤害**和位面实体抵抗，移动速度从 5 提升至 6.5，近战带有突进，掉落与击杀理智奖励也会变化。

**[位面封锁]期间**：生成概率降为原来的 20%，生成时的随机强化概率归零。这项限制针对随机强化；已有暗影裂隙带来的强化仍由裂隙状态决定。

#### 掉落与理智恢复 {#terror-loot}

玩家常规击杀时，按潜伏恐惧死亡时的状态结算：

<ComparisonTable label-id="terror-loot">

| 状态 | 掉落物 | 击杀理智恢复 |
| :--- | :--- | :--- |
| 普通 | `噩梦燃料` ×3；另分别有 50%、25% 概率各掉落 1 个 | +55 |
| 位面强化 | `纯粹恐惧` ×3，另有 50% 概率 +1；`噩梦燃料` ×2，另有 67% 概率 +1 | +66 |

</ComparisonTable>

相比同状态的原版`潜伏梦魇`，普通潜伏恐惧多掉 **1 个噩梦燃料**，位面强化时多掉 **1 个噩梦燃料和 1 个纯粹恐惧**。理智奖励给予完成击杀且具有理智值的攻击者。

#### 相关设置 {#terror-settings}

“**嘲讽与潜伏恐惧**”默认设为**全部开启**，可选择：

- **全部开启**：保留低理智嘲讽和潜伏恐惧生成。
- **仅潜伏恐惧**：保留潜伏恐惧生成，关闭低理智嘲讽。
- **完全关闭**：同时关闭这两项机制。

这里的“低理智嘲讽”指芒伊木吸引附近生物仇恨的机制，与潜伏恐惧攻击后的嘲讽动作不同。

</section>
