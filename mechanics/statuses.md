---
pageClass: ink-archive archive-statuses
title: 状态效果
description: 读懂水墨状态栏规则，并按分类查找全部 27 项状态、闪萤、理智反转、位面实体降格及相关规则。
outline: [2, 3]
prev:
  text: 物品与料理
  link: /mechanics/items
next:
  text: 技能树
  link: /mechanics/skilltree
---

<script setup>
import StatusFilterBar from '../.vitepress/theme/components/StatusFilterBar.vue'
</script>

# 状态效果 {#状态与机制}

<SectionRail :items="[
  { id: 'status-bar-guide', label: '水墨状态栏' },
  { id: '战斗状态', label: '战斗状态' },
  { id: '死亡与复活', label: '死亡与复活' },
  { id: '食物与阵营', label: '食物与阵营' },
  { id: '形态与随从', label: '形态与随从' },
  { id: '冷却与封锁', label: '冷却与封锁' },
  { id: '原版机制', label: '相关规则说明' }
]" />

本页集中说明模组水墨状态栏的读法，并收录全部状态的效果、数值、持续时间、叠加与解除规则；触发这些状态的攻击、装备或操作可由各条目的来源链接跳转查看。

## 读懂水墨状态栏 {#status-bar-guide}

<div class="section-lead">

状态栏采用单列水墨样式，左侧用四色竖条区分条目；有倒计时的状态始终排在常驻（`∞`）状态上方，超过 **8 项**时自动折叠。

</div>

<div class="status-bar-legend" aria-label="状态栏四色竖条说明">
  <div class="is-debuff">
    <strong>红条 · 减益</strong>
    <span>月光灼烧、位面实体降格、魂魄刻印、灵魂震荡、灵魂裂痕、食物中毒等负面状态。</span>
  </div>
  <div class="is-cooldown">
    <strong>蓝条 · 冷却与封锁</strong>
    <span>死亡回归冷却、花期未至、彼世的光芒冷却、位面封锁等计时器。</span>
  </div>
  <div class="is-stance">
    <strong>紫条 · 姿态与常驻</strong>
    <span>兽化、怨灵、分头行动、芒伊月：近战模式、启迪强化、天启强化；另含三个灵魂、轨道增援、电锯轰鸣。</span>
  </div>
  <div class="is-buff">
    <strong>金条 · 增益</strong>
    <span>闪萤、再一次的机会、食物增益、暗影协同、虚影协同等正向状态。</span>
  </div>
</div>

> [!NOTE] 机制分类与 UI 竖条色差异
> 有 3 项条目的游戏内左侧竖条色与机制分类不同：[三个灵魂]（减益）、[轨道增援]（增益）与[电锯轰鸣]（增益）在状态栏中显示为 **紫条**。下方卡片的左侧色条与游戏内实际 UI 保持一致。

<StatusFilterBar />

## 战斗状态 {#战斗状态}

<div class="section-lead">

[月光灼烧]与[月夷焦土]是两种不同的月能灼烧；[位面实体降格]破除位面减伤；引爆[魂魄刻印]即可获得[闪萤]，持有闪萤时[电锯轰鸣]不会因停手衰减。

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#月光灼烧]月光灼烧

<MediaCard position="right" manual src="/videos/lunar-burning-damage.webm" caption="月光灼烧的伤害" width="160px" :intrinsic-width="80" :intrinsic-height="104" />

持续 **3.0 秒**的月能火焰减益，基础造成 **每秒 10 点**[月能灼烧伤害]（洞穴减半为 `0.5×`），并对玩家与怪物产生不同的控制效果：

- **对玩家**：<StatRate stat="sanity">理智每秒回复 <strong>15</strong> 点</StatRate>，并持续施加[极限催眠]大幅减速（状态结束时清空催眠值）。
- **对非玩家生物**：移动速度降至 **0.6×**；可恐慌的生物与暗影生物在灼烧期间会持续恐慌乱跑（灼烧结束后约 **1 秒**恢复；敌对[荒尹沐]阵营最多恐慌 **3 秒**即挣脱并短暂免疫）。
- **多来源取高**：不同攻击来源独立计时，同时存在时取最高伤害倍率结算，避免友方低倍率灼烧（如[引导信标]激光的 `0.2×` 友伤灼烧）覆盖敌方全额伤害。
- **满冠清除与免疫**：穿戴镶满 **5 颗**天体珠宝的`启迪之冠`可立即清除并持续免疫该减益，各形态与随从的穿戴判定见[核心装备：启迪之冠联动](/mechanics/equipment#启迪之冠与天体珠宝联动)。

来源：[芒伊月]的[虚影侵蚀区]、[月能激光]、部分近战攻击及[常规型敌意虚影-耀斑]等。

</section>

<section class="status-entry" data-cat="debuff" data-ui="none">

### [#月夷焦土]月夷焦土

**非默认可选机制**（默认关闭，困难预设开启；**不占用水墨状态栏位**，仅在生命徽章显示蓝色灼烧外环）。

开启「芒伊月：月夷焦土」后，敌对[芒伊月]的[天基激光]会在地面铺设持续 **45 秒**的`月能地块`：踏入的目标每秒承受 **25 点**[月能灼烧伤害]（洞穴内减半）并持续受到[极限催眠]减速；穿戴镶满 **5 颗**天体珠宝的`启迪之冠`**无法免疫**。详细规则与免疫单位见[芒伊月：月夷焦土](/mechanics/yue#moon-scorched-earth)。

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#位面实体降格]位面实体降格

<MediaCard position="right" manual src="/videos/planar-downgrade-effect.webm" caption="位面实体降格特效" width="240px" :intrinsic-width="400" :intrinsic-height="400" />

破除位面减伤或施加易伤的战斗减益：

- **核心效果**：移除目标的位面实体抵抗（原版对普通伤害开平方的减伤）；对原本没有位面实体抵抗的目标，改为使其受到的伤害提高 **+20%（×1.20）**。
- **持续时间**：基础 **12.0 秒**（不叠层；若目标自身与已装备物品合计位面防御 **≥ 20**，初始持续时间延长至 **24.0 秒**）。穿戴镶有`天体珠宝`的`启迪之冠`时，触发的皇冠虚影或[引导信标]「月晕」命中已带有降格的目标可延长剩余时间（上限 **24.0 秒**），详见[核心装备：启迪之冠联动](/mechanics/equipment#启迪之冠与天体珠宝联动)。
- **启迪之冠不能免疫**：镶满 **5 颗**天体珠宝的`启迪之冠`对此减益**既不免疫也不清除**。
- **本源协调豁免**：主人激活[本源协调]技能后，[友善的芒伊月]常驻免除该状态的破防与易伤惩罚（无需开启晶石协同；仍保留被施加降格时 **50%** 概率获得怒气，以及下方的涟漪扩散效果）。
- **位面实体涟漪**：[芒伊月]或[友善的芒伊月]带有该状态时，近战命中会清除自身降格，并以受击目标为中心向周围 **8 码**内的单位扩散[位面实体降格]（友善随从触发时的友军豁免范围见[友善芒伊月：位面实体涟漪](/mechanics/yue-pet#位面实体涟漪)）。

来源：[天基激光]、[常规型敌意虚影-耀斑]等。

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#魂魄刻印]魂魄刻印

<MediaCard position="right" manual src="/mechanics/soul-mark-vfx.webp" caption="位面升级的魂魄刻印（左）与常态魂魄刻印（右）" width="260px" :intrinsic-width="420" :intrinsic-height="220" />

叠加在目标身上的层数标记，可由造成伤害的[鬼火]引爆。

<dl class="imprint-facts">
<div><dt>层数上限</dt><dd>10 层</dd></div>
<div><dt>衰减等待</dt><dd>6 秒</dd></div>
<div><dt>衰减速度</dt><dd>1 层／秒</dd></div>
</dl>

#### 叠层、锁定与引爆

- **层数衰减与蓄力锁定**：6 秒内未再叠层则开始衰减，每秒减少 1 层；[友善的荒尹沐]在[魂魄棋手]下发动[「长考」](/mechanics/shadowmem-pet#sage-wheel)锁定时无时限暂停衰减（状态栏显示 `∞`）。目标死亡或变为鬼魂时清空。
- **引爆条件**：被能造成伤害的[鬼火]命中时引爆全部层数（发射鬼火的单位视为引爆者）；若目标处于无敌、完全免疫该弹体（如查理弹反姿态），或鬼火在[本源协调]下弹射经过友军，均**不会**引爆。
- **引爆伤害**：按引爆者是否拥有[灵魂值]计算基础伤害，再加上按层数分档的固定伤害：

<div class="imprint-recovery">
<section aria-labelledby="soul-mark-soul-damage">
<p id="soul-mark-soul-damage" class="imprint-label">有灵魂值的单位 → 基础伤害</p>
<p class="imprint-equation"><span class="formula-factor">引爆者已损灵魂值</span> <span class="formula-factor"><span class="formula-operator">×</span> 层数</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>20%</strong></span></p>
</section>
<section aria-labelledby="soul-mark-health-damage">
<p id="soul-mark-health-damage" class="imprint-label">没有灵魂值的单位 → 基础伤害</p>
<p class="imprint-equation"><span class="formula-factor">引爆者已损生命值</span> <span class="formula-factor"><span class="formula-operator">×</span> 层数</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>2%</strong></span></p>
</section>
</div>

<p class="archive-table-note"><strong>高上限折算</strong>：默认灵魂上限（<strong>150</strong>）或生命上限 <strong>≤ 1000</strong> 时，直接按实际已损值计算；仅当引爆者的可用灵魂上限 <em>M</em> &gt; 150（基准 <em>R</em> = 150）或可用生命上限 <em>M</em> &gt; 1000（基准 <em>R</em> = 1000）时，已损值才按 <code>已损量 × 2R / (M + R)</code> 折算（折算后上限相当于 <strong>300</strong> 已损灵魂或 <strong>2000</strong> 已损生命）。</p>

<table class="imprint-bonus-table">
<thead><tr><th scope="col">引爆层数</th><th scope="col">额外固定伤害（不叠加）</th></tr></thead>
<tbody>
<tr><td>1～4 层</td><td>+0</td></tr>
<tr><td>5～9 层</td><td><strong>+5</strong></td></tr>
<tr><td>10 层</td><td><strong>+15</strong></td></tr>
</tbody>
</table>

- **位面刻印伤害**：由位面来源施加的刻印（如经[被囚禁的虚影]升级的 `-升格` 电锯），玩家与常规形态友善随从单次即时引爆时全额转为**位面伤害**；敌对[荒尹沐]阵营引爆或[魂魄棋手]延迟引爆窗口结算时，按 **50% 物理 + 50% 位面**混合结算（仅看该枚刻印本身是否带位面升级）。
- **敌方荒尹沐归属规则**：敌对[荒尹沐]的影子或躯体引爆刻印时，已损生命与击杀回血统一归入**召唤它的存活 Boss 本体**（一阶段本体或二阶段浮空头；仅在该 Boss 已阵亡或无归属时才按发射单位自身计算）。

#### 击杀恢复与获得闪萤 {#击杀恢复与返层}

- **击杀恢复**：若引爆伤害直接击杀目标，有灵魂值的**引爆者**每层恢复 **6 点**灵魂（按开服配置「电锯刻印灵魂消耗 × **2**」计算，默认消耗为 **3**）；无灵魂值的**引爆者**恢复 `生命上限 × 层数 × 2%` 点生命（敌对[荒尹沐]本体的击杀回血减半为 **×0.5**）。
- **引爆后获得闪萤**：玩家、友善随从、分头躯体与荒尹沐阵营引爆[魂魄刻印]后，即可获得同等层数的[闪萤]（与旧版不同，无需学习[灵魂实体专精]）。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#闪萤]闪萤

<span id="def-闪耀刻印" class="dst-anchor"></span>

<section class="imprint-reference">

提供攻击闪避并维持[电锯轰鸣]连击的限时增益：引爆[魂魄刻印]即可获得同等层数的[闪萤]（与旧版不同，无需学习技能）；再次获得会累加层数并刷新 **10.0 秒**持续时间，超出 **10 层**的溢出部分会立即结算下方的到期恢复。

<dl class="imprint-facts">
<div><dt>层数上限</dt><dd>10 层</dd></div>
<div><dt>持续时间</dt><dd>10.0 秒</dd></div>
<div><dt>每层闪避</dt><dd>5% <small>最高 50%</small></dd></div>
</dl>

#### 基础效果 {#基础与技能效果}

<MediaCard position="right" manual src="/mechanics/shining-mark-evasion-vfx.webp" caption="闪萤触发闪避时的特效" width="200px" :intrinsic-width="300" :intrinsic-height="300" />

- **闪避攻击**：每层提供 **+5%** 闪避率（上限 50%；敌对[荒尹沐]本体每层减半为 **+2.5%**、上限 **25%**）；成功闪避时消耗当前层数的一半（向上取整，仅剩 1 层时清空）。
- **暂停电锯轰鸣衰减**：持有期间暂停[电锯轰鸣]因停手造成的连击衰减。

#### 到期与溢出恢复 · 灵魂实体专精三级 {#三级恢复结算}

学习[灵魂实体专精]三级后，[闪萤]**自然到期**或**层数溢出**时会按层数恢复灵魂或生命（敌对荒尹沐阵营自带该恢复效果）：

<div class="imprint-recovery">
<section aria-labelledby="imprint-soul-recovery">
<p id="imprint-soul-recovery" class="imprint-label">有灵魂值的单位 → 恢复灵魂值</p>
<p class="imprint-equation">消散层数 × 3 点灵魂</p>

| 消散层数 | 额外恢复 |
| :--- | :--- |
| 5～9 层 | 最大灵魂值的 **+5%** |
| ≥ 10 层 | 最大灵魂值的 **+10%** |

<p class="archive-table-note">无论闪萤来自何种途径，每层基础恢复量均读取开服配置「电锯刻印灵魂消耗」（默认 <strong>3 点</strong>）。</p>

</section>
<section aria-labelledby="imprint-health-recovery">
<p id="imprint-health-recovery" class="imprint-label">没有灵魂值的单位 → 恢复生命值</p>
<p class="imprint-equation">生命上限 × 消散层数 × 0.5%</p>

| 消散层数 | 额外恢复 |
| :--- | :--- |
| 5～9 层 | 生命上限的 **+3%** |
| ≥ 10 层 | 生命上限的 **+5%** |

<p class="archive-table-note">敌对荒尹沐本体的到期回血折算为 <strong>0.5 倍</strong>；处于<a href="/mechanics/shadowmem-pet#def-魂魄棋手">魂魄棋手</a>下的随从到期回血折算为 <strong>0.25 倍</strong>。</p>

</section>
</div>

#### 彼世的光芒与分头躯体 {#彼世的光芒与分身}

- **受击获得闪萤与照明**：激活[彼世的光芒]后，受击随机获得 **1～5 层**[闪萤]（骑乘时由坐骑代承的伤害、被格挡转移的伤害与查理夜袭均不触发），持有任意层数时身边绕飞的**环绕萤火**会更明亮并提供照明；成功抵挡查理夜袭额外获得 **1 层**。
- **闪避转化为刻印**：[彼世的光芒]生效下通过[闪萤]成功闪避攻击时，消耗的层数会转移到攻击者身上变为[魂魄刻印]。
- **分头躯体合并**：上述效果同样对[分头行动]与[身体力行]分离出的躯体生效；接头或躯体收回时，剩余层数会合并回玩家身上，专精三级的恢复也会直接归给玩家。

</section>
</section>

<section class="status-entry" data-cat="buff" data-ui="stance">

### [#电锯轰鸣]电锯轰鸣

给[电锯惊魂]喂`纯粹恐惧`后开启的限时连击状态（状态栏显示为**紫条**），可与[刻印形态]共存：

| 电锯条件 | 每次纯粹恐惧充能 | 剩余时长上限 | 附加效果 |
| :--- | ---: | ---: | :--- |
| 未用无主的先驱升级 | +60 秒 | 180 秒 | — |
| 已用无主的先驱升级 | **+120 秒** | **360 秒** | 立即恢复 **44 点**耐久 |

- **连击增伤**：每次命中 +1 层（无上限），默认每层 `+1 物理伤害`；经被囚禁的虚影升级后转为 `+1 位面伤害`。
- **层数衰减**：停手 1 秒后按每秒 1、2、3……层递增衰减，持有者受击时当前连击层数减半；持有[闪萤]期间暂停时间衰减。

三项升级及其组合见[核心装备：电锯惊魂](/mechanics/equipment#dreadsaw)。

</section>

## 死亡与复活 {#死亡与复活}

<div class="section-lead">

普通死亡留下[灵魂震荡]与[灵魂裂痕]；[灵魂出窍]不新增震荡但仍计裂痕；[死亡回归]复活可清除震荡并获得[再一次的机会]。

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂震荡]灵魂震荡

<MediaCard position="right" manual src="/videos/soul-shock-shadow-heart-cure.webm" caption="使用暗影心房解除灵魂震荡" width="220px" :intrinsic-width="640" :intrinsic-height="704" />

<p class="archive-rule-summary"><span>生命 · 理智 · 灵魂上限</span><span>单次合计扣减 <strong>125%</strong></span><span>累计最高 <strong>225%</strong></span><span>每项保底 <strong>25%</strong></span></p>

<div class="archive-rules">

- **触发与累计** 普通死亡（非[灵魂出窍]）复活时，生命、理智与灵魂这三项上限合计降低 125 个百分点（随机分摊，每项最低保留 25%）；未恢复的残余带入下一次复活，合计最高 225%。[死亡回归]与[芒芒的坟墓]复活均视同获得[再一次的机会]，不仅不新增震荡，还会清空历史震荡。
- **期间惩罚** 移速、攻击与砍／采／敲／挖效率各 **−20%**，且采集与收获动作变慢；禁止恢复[灵魂值]并拒收新的溢出治疗，**已在[灵魂池]内的存量不会暂停，而是继续按原速率流失蒸发**（既不转化为灵魂值，也不修补[灵魂裂痕]），同时禁用脱战回血与制作栏生命／灵魂兑换。
- **自动恢复** 每 5 秒三项各自恢复最多 2.5 个百分点；觉醒[魂墙(技能)]后恢复翻倍至每 5 秒 5 个百分点（与旧版不同，不免疫震荡）。
- **即时解除** 食用`告密的心`、`暗影心房`或`附身暗影心房`均可立即清除震荡（均不直接清除[灵魂裂痕]；两种心房的回满与灵魂池注入数值见[特殊可食用物品](/mechanics/items#special-edibles)）。

</div>

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂裂痕]灵魂裂痕

<p class="archive-rule-summary"><span>灵魂上限损失</span><span>每次死亡默认 <strong>25%</strong>（休闲 <strong>10%</strong>）</span><span>死亡累计上限 <strong>75%</strong> · 制作尸体可达 <strong>90%</strong></span></p>

<div class="archive-rules">

- **触发** 每次死亡（含[灵魂出窍]与触发面具寄生致死）按[开服配置：死亡灵魂裂痕](/mechanics/settings#death-penalties)增加灵魂上限损失——标准／困难／多人预设默认 **25%**，休闲预设 **10%**（面板服可在 `0%～25%` 间自选）；**死亡新增裂痕累计上限为 75%**，以灵魂上限制作[芒芒的尸体]可进一步叠至最高 **90%**。
- **修补与免疫** [灵魂池]优先 1∶1 修补，强心针也可修复；觉醒[魂墙(技能)]仅免疫死亡与复活产生的裂痕，不免疫制作[芒芒的尸体]消耗的灵魂上限。

</div>

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#完美复活][#再一次的机会]再一次的机会

[死亡回归]窗口内复活或作祟[芒芒的坟墓]复活时获得（持续 **30.0 秒**，前 10 秒强光、后 20 秒柔光），清除历史[灵魂震荡]并使当次复活的[最低三维比例]提高 **25 个百分点**。

- **前 10 秒**：被敌人察觉的范围缩至 **5 码**（可叠加[捕猎姿态]），每秒自动拾取附近的地面物品，若有空余装备槽会自动穿戴（背包优先）。
- **全程 30 秒**：移动速度 **+30%**、自带照明、低理智[嘲讽]失效；死亡即提前结束。

</section>

## 食物与阵营 {#食物与阵营}

<div class="section-lead">

[兽化]进食特定食物会触发[食物中毒]判定；专属料理的限时增益如下；[本源协调]的阵营协同通过右键晶石切换、常驻生效。

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#食物中毒]食物中毒

<MediaCard position="right" manual src="/videos/food-poisoning-filter.webm" caption="食物中毒的视野滤镜" width="280px" :intrinsic-width="640" :intrinsic-height="360" />

**触发条件**：仅芒伊木处于[兽化]状态下食用非豁免食物时判定——生／熟蘑菇 **20%** 概率、任一基础属性为负值的食物 **10%** 概率（按食物原始属性判定，因此原本带有负属性的[热心肠血冻]与[星期四特惠套餐]同样有 **10%** 概率触发）。

- **持续与症状（3 选 1）**：持续 **10.0 秒**，固定触发其中一种效果——<StatRate stat="sanity">理智每秒流失 <strong>1</strong> 点</StatRate>、<StatRate stat="health">生命每秒流失 <strong>0.5</strong> 点</StatRate>（真实伤害）或<StatRate stat="hunger">饱食每秒流失 <strong>1</strong> 点</StatRate>（结束时有 20% 概率原地留下粪肥）。
- **减速与视野滤镜**：持续施加[极限催眠]大幅减速（结束时不清空原有催眠值），并随机附带中毒画面滤镜；再次触发会刷新持续时间。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#体温恒定]体温恒定

食用[热心肠血冻]获得，持续 **300 秒（5 分钟）**，将体温锁定在 **20° ～ 50°** 安全区间内。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#理智反转]理智反转

<span id="def-暗影臣民" class="dst-anchor"></span>

食用[凉拌脑花]获得，持续 **300 秒（5 分钟）**：

- **持续扣理智**：<StatRate stat="sanity">理智每秒扣除 <strong>1</strong> 点</StatRate>（即每分钟 60 点），属于[理智值修正]，不受`蜂王冠`反转光环影响。
- **理智判定反转**：面板显示的理智数值不变，但**高理智视为疯狂、低理智视为清醒**（启蒙区域内相反）：
  - **常规理智模式**：理智 **≥ 85%** 进入疯狂，降至 **≤ 82.5%** 恢复清醒。
  - **启蒙区域模式**：理智 **≤ 15%** 进入启蒙，升至 **≥ 17.5%** 脱离启蒙。
  - **影怪与嘲讽**（仅在常规理智模式且未被强制疯狂／启蒙时生效）：原版影怪改为理智 **≥ 50%** 时刷新（**< 50%** 消散）；芒伊木的[潜伏恐惧]与低理智[嘲讽]改为理智 **> 50%** 时触发（**≤ 50%** 消散且不嘲讽）。
- **刷新与边界**：再次食用刷新 300 秒倒计时（与旧版不同，不提供暗影中立或[暗影观察者]免疫）。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#强壮搬运]强壮搬运 · [#工作高效]工作高效

- **[强壮搬运]**：食用[星期四特惠套餐]获得，持续 **480 秒（1 天）**，背负重物时不减速。
- **[工作高效]**：食用[红烧芒肘]获得，持续 **240 秒（4 分钟／半天）**，使砍伐、开采与敲击的工作效率提升至 **2 倍**（与原版`甜蜜金块`调味效果相同，无额外负面效果）。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#暗影协同]暗影协同 · [#虚影协同]虚影协同

学习并激活[本源协调]后，存活状态下直接右键物品栏或地上的`绝望石`、`纯粹辉煌`即可切换（**不会消耗晶石**），效果**常驻生效（`∞`）**：

- **[暗影协同]**（`绝望石`）：获得暗影阵营，来自暗影阵营的伤害 **−10%（0.9×）**，对月亮阵营造成的伤害 **+10%（1.1×）**。
- **[虚影协同]**（`纯粹辉煌`）：获得月亮阵营，来自月亮阵营的伤害 **−10%（0.9×）**，对暗影阵营造成的伤害 **+10%（1.1×）**。
- **切换、解除与随从同步**：再次右键同种晶石即可关闭，右键另一种晶石直接切换。效果自动同步给名下所有随从及其召唤物（新招募或转交主人时实时更新），玩家死亡、重修技能树或随从离队时自动移除；原本属于对立阵营的随从不会获得相反阵营的协同。

</section>

<section class="status-entry" data-cat="debuff" data-ui="stance">

### [#三个灵魂]三个灵魂

赋予双阵营属性并允许穿行障碍物、但伴随间歇失控干扰的特殊减益（状态栏呈**紫条**）：仅通过食用旧存档遗留的[被侵蚀的虚影]获得（当前无新获取途径），持续 **480 秒（1 天）**。

- **双阵营与穿障**：同时获得 <DSTIcon icon="moonaligned" />**月亮阵营** 与 <DSTIcon icon="shadowaligned" />**暗影阵营** 标签，并可**穿过墙体、树木、岩石与各类生物**（保留世界边缘与地面碰撞，仍不可跨越海面或虚空）。
- **间歇失控干扰**：每隔 **10～20 秒**，若角色未在攻击或执行动作（走路时也会触发），可能冒出体内低语、随机做表情或不受控地走几步；移动或执行任意操作即可随时打断。

</section>

## 形态与随从 {#形态与随从}

<div class="section-lead">

这组条目均为状态栏实时提示（**紫条**），用于查看常驻形态或绑定随从的限时续航。

</div>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#兽化状态]兽化状态 · [#怨灵状态]怨灵状态 {#兽化身躯}

<span id="def-兽化身躯" class="dst-anchor"></span><span id="def-怨灵身躯" class="dst-anchor"></span>

- **兽化状态**：常驻（`∞`），按 <kbd>V</kbd> 进入，默认 65% 减伤与 2.0× 饱食消耗，详见[兽化](/mechanics/core#def-兽化)。
- **怨灵状态**：常驻（`∞`），摘除项圈槽中的[封印项圈]进入，理智越低造成的伤害与受到的伤害越高，详见[怨灵](/mechanics/core#def-怨灵)。

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#分头行动状态]分头行动

常驻（`∞`），涵盖普通[分头行动]与[身体力行]。默认<StatRate stat="soul">灵魂值每秒消耗 <strong>0.5</strong> 点</StatRate>，所有正向灵魂获取量减半，头身相距越远理智流失越快；接头、距离过远或灵魂耗尽时结束，详见[核心装备：分头行动](/mechanics/equipment#head-out)。

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#芒伊月：近战模式]芒伊月：近战模式 · [#轨道增援]轨道增援

- [芒伊月：近战模式]：显示绑定[友善的芒伊月]手持近战武器的剩余时长（默认 480 秒，蒙召收起期间暂停计时），详见[友善随从](/mechanics/followers)。
- [轨道增援]：显示绑定[友善的芒伊月]从[走私空投仓]获得临时护甲的剩余时长（**240 秒**，状态栏呈**紫条**，蒙召收起期间暂停计时）。

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#启迪强化]启迪强化 · [#天启强化]天启强化

绑定[友善的芒伊月]处于[引导信标]形态并在场、且仍有剩余信号弹强化时间时，同步显示在主人状态栏中的限时提示（**紫条**）：

- **启迪强化**：投喂普通`信号弹`引爆后开启或刷新 **60 秒**「启迪」强化（不补充战术充能）。
- **天启强化**：投喂`敌对信号弹`引爆后开启或刷新 **180 秒**「天启」强化（立即补满「中天」与「月晕」各 **3 层**充能；期间投喂普通`信号弹`可延长 **+60 秒**，上限 **180 秒**）。
- **暂停与清除**：脱离引导姿态时强化效果暂停，状态栏仍继续显示剩余倒计时；执行[蒙召]收起、摘下`启迪之冠`、随从休眠或阵亡时清除并从状态栏移除。详见[引导信标：信号弹强化](/mechanics/yue-pet#北冕弧-8-格战术轮盘与双阶信号弹强化)。

</section>

## 冷却与封锁 {#冷却与封锁}

<div class="section-lead">

各项技能冷却与世界的[位面封锁]均在状态栏中以**蓝条**显示。

</div>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#彼世的光芒冷却]彼世的光芒冷却

- **触发**：[彼世的光芒]成功抵挡黑夜查理袭击时触发。
- **时长**：**40.0 秒**（每名玩家独立计时，重修技能树不会重置）。冷却期间待在完全黑暗中无法自动挡下查理夜袭，需及时回到光亮处躲避。

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#死亡回归冷却]死亡回归冷却 · [#花期未至]花期未至

- **[死亡回归冷却]**：发动[死亡回归]后的技能冷却，默认 **3360 秒（7 天）**（每名玩家独立计时，可在开服配置调整）；人类形态或[怨灵]状态下按 <kbd>X</kbd> 可查看剩余时间。
- **[花期未至]**：点出[落叶归根]并从尸体复活、成功在附近留下[归途之花]后的冷却，固定 **480 秒（1 天）**（每名玩家独立计时；若附近无空地未能生成花朵，则不进入冷却）。

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#位面封锁]位面封锁

[位面寄生]成功刷出 Boss 后，当前世界进入全服共用的封锁期，默认 **10 天**（可在开服配置调整，地表与洞穴分开计时）。封锁期间当前世界不会触发新的位面寄生，[潜伏恐惧]的刷新频率降为平时的 **0.2×**，且不会刷出位面变异个体，详见[位面寄生](/mechanics/enemies#def-位面寄生)。

</section>

<span id="伤害与催眠机制" class="dst-anchor"></span>

## 相关规则说明 {#原版机制}

<div class="section-lead">

下列为《饥荒：联机版》原版基础规则以及本模组常用的相关规则说明。

</div>

另注：[W.A.R.B.I.S.盔甲-过载]的泄压电波施加的潮湿效果不占用水墨状态栏位，详见[芒伊月：Boss 专属护甲强化](/mechanics/yue#启迪强化)。

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#月能灼烧伤害]月能灼烧伤害

原版伤害类型（“月能灼烧伤害”为社区常用译法），位面防御对它的减伤效率仅为普通位面伤害的 1/4：

$$\text{实际伤害} = \max\left(0,\; \text{面板数值} \times \text{对月亮阵营承伤倍率} - \frac{\text{位面防御}}{4}\right)$$

本模组的月能灼烧伤害在**洞穴中减半（×0.5）**；持续灼烧会先按每秒伤害套用公式，再按每次跳伤的间隔折算。常见来源包括[月能激光]、[天基激光]、[月光灼烧]、[月夷焦土]以及[启迪陷阱-焦散]（含友方[支援型启迪陷阱-焦散]）。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### 冰冻、燃烧、麻痹与传送规则 {#ice-fire-rules}

- **血肉实体与纯影子差异**：敌友双方的[芒伊月]、[荒尹沐]（含二阶段浮空头与无头身体）以及分离出的[身体(友善的荒尹沐)]共 6 类血肉实体均具备爆炸抗性与冰冻抗性（连续被冰冻时抗性逐步提高、单次冻结时间缩短），可被正常点燃、电击麻痹（穿戴绝缘装备时可免疫）与外部传送，并免疫催眠；纯暗影影子（[沐尹荒]、[友善的沐尹荒]与[魂魄棋手]战术影子）同样可被外部传送，但免疫冰冻、燃烧、催眠与电击硬直。
- **燃烧与非战斗避火**：上述 6 类血肉实体的基础燃烧时间为 **6 秒**，没有内置火伤减免，着火期间会像普通生物一样向外散发热量并可能引燃周围可燃物（有别于着火不向外引燃的[共生亮茄]）；脱离战斗时会自动绕开地面持续火源与`月能地块`。
- **月能灼烧与冰火交互**：[月能激光]、[天基激光]等造成的[月能灼烧伤害]属于独立伤害体系——激光命中会直接解除目标的冰冻状态，但月能火焰与普通火焰互不引燃、互不扑灭。
- **外部传送超距归队**：随行中的友善随从本体（[友善的芒伊月]、[友善的荒尹沐]）因传送魔杖等外部传送与主人相距超过 **40 码**、且 **5 秒**后仍未回到范围内时，会自动传送回主人附近（触发边界见[友善随从总览](/mechanics/followers#freeze-fire-refusal)）；敌友荒尹沐分离出的无头身体与影子（[身体(友善的荒尹沐)]、[沐尹荒]、[友善的沐尹荒]及[魂魄棋手]战术影子）因外部传送与头部相距超过 **40 码**、且 **5 秒**后仍未回到范围内时，也会自动传送回头部附近。归队直接移动原实体，保留生命值、装备、技能冷却与冰冻／麻痹等控制状态：[友善的芒伊月]化作月光光尘往返（不触发[蒙召]冷却），荒尹沐侧头部与身体沉入暗影池再浮出（不附带「易位」的无敌或扑灭`营火`／`火坑`效果），纯暗影影子直接暗影瞬移。敌对首领本体（敌对[芒伊月]、[荒尹沐]一阶段及二阶段浮空头）被外部传送时不会传回玩家身边，二阶段浮空头仍作为无头身体与合围[沐尹荒]的归队中心。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#极限催眠]极限催眠

将目标催眠值推至即将入睡的上限，表现为显著减速，再受到一点额外催眠便会直接睡着。[月光灼烧]（结束时清空催眠值）、[月夷焦土]与[食物中毒]（后两者结束时不清空原有催眠值）均会施加该效果。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#索敌忽视]索敌忽视

尚未仇恨你的普通怪物在例行搜寻目标扫到你时，按概率直接跳过你（**不会消除已有仇恨**，且对 Boss 无效）。常见来源为兽化下的[捕猎姿态]（基础 **40%**，可由[隐藏本能]进一步提高，详见[角色机制：捕猎](/mechanics/core#beast-hunt)）。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#理智值修正]理智值修正

直接计入角色理智变化的持续修正，没有理智光环的距离衰减，**不会被`蜂王冠`反转**。例如[兽化]时<StatRate stat="sanity">理智每分钟回复 <strong>3</strong> 点</StatRate>，[怨灵]与[理智反转]则各使<StatRate stat="sanity">理智每分钟流失 <strong>60</strong> 点</StatRate>。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#暗影等级]暗影等级

部分暗影装备携带的等级数值，与是否扣除理智分开计算：

- **作用范围**：强化麦斯威尔的暗影角斗士（每级 +4 基础伤害），并决定[友善的荒尹沐]的装备继承、高阶灵魂消耗减免与鬼火直击增伤，详见[友善荒尹沐：暗影等级继承](/mechanics/shadowmem-pet#人偶武装·收集)。
- **模组装备等级**：[电锯惊魂]初始 **1 级**、满配最高 **5 级**（其他角色手持时每级使<StatRate stat="sanity">理智每分钟流失 <strong>3</strong> 点</StatRate>，芒伊木豁免）；[恐惧具象·封印项圈]（暗项圈）自带 **3 级**暗影等级。

</section>
