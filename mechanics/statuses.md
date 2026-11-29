---
pageClass: ink-archive archive-statuses
title: 状态效果
description: 读懂水墨状态栏规则，并按分类查找全部 25 项状态、闪萤、理智反转、位面实体降格及相关规则。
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
    <span>兽化、怨灵、分头行动、芒伊月：近战模式；另含三个灵魂、轨道增援、电锯轰鸣。</span>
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

- **持续与伤害**：持续 **3.0 秒**，基础速率 **每秒 10 点**月能灼烧伤害（洞穴减半为 `0.5×`）。按**攻击来源独立计时并取最高倍率**，避免友方低倍率（`0.2×`）灼烧覆盖敌方全额伤害。
- **附带控制与理智**：持续期间为玩家回复约 **+15 理智值／秒**并拉满[极限催眠]减速（状态结束清空催眠值）；非玩家生物移速降至 **0.6×** 并施加 **1 秒**恐慌。
- **满冠净化与免疫**：有效穿戴满 5 颗天体珠宝的`启迪之冠`可当场净化并持续免疫本减益，生效条件与细则见[核心装备：启迪之冠联动](/mechanics/equipment#启迪之冠与天体珠宝联动)。

来源：[芒伊月]的[虚影侵蚀区]、[月能激光]、部分近战攻击及[常规型敌意虚影-耀斑]等。

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#月夷焦土]月夷焦土

此效果**并非常驻机制**，默认关闭，仅在开启开服设置「芒伊月：月夷焦土」（困难预设开启，详见[芒伊月：月夷焦土](/mechanics/yue#moon-scorched-earth)）时由 Boss 的[天基激光]触发。站在月能地块上时受到的持续灼烧，与[月光灼烧]相互独立：

- **伤害速率**：基础 **每秒 25 点**月能灼烧伤害（洞穴减半为 `0.5×`）。
- **免疫**：**不受**满 5 颗天体珠宝`启迪之冠`的免疫效果阻断，离开月能地块才会停止受烫。

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#位面实体降格]位面实体降格

<MediaCard position="right" manual src="/videos/planar-downgrade-effect.webm" caption="位面实体降格特效" width="240px" :intrinsic-width="400" :intrinsic-height="400" />

- **持续时间**：基础 **12.0 秒**（非叠层，目标自身与装备总位面防御 **≥ 20** 时延至 **18.0 秒**）；玩家有效穿戴嵌珠宝`启迪之冠`可借原版虚影弹延长既有降格，详见[核心装备：启迪之冠联动](/mechanics/equipment#启迪之冠与天体珠宝联动)。
- **效果**：移除目标的位面实体抵抗（原版对非位面伤害开平方的减伤）；对无位面实体抵抗的目标，使其受到的伤害 **×1.20（+20%）**。
- **启迪之冠不能免疫**：满 5 颗天体珠宝的`启迪之冠`**不免疫也不净化**本减益。
- **本源协调豁免**：[友善的芒伊月]在[本源协调]生效期间豁免本减益的负面惩罚（仍保留 50% 叠怒与近战溅射）。
- **位面实体涟漪**：芒伊月或[友善的芒伊月]带有该状态时，近战命中会清除自身降格，并使目标周围 **8 码**内的受击方也受到[位面实体降格]（[友善的芒伊月]触发时排除玩家与一般友军，波及周围 8 码内的非友方目标及其他[友善的芒伊月]）。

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

- **层数衰减与蓄力锁定**：停叠 6 秒后每秒减少 1 层；[友善的荒尹沐]魂魄棋手形态蓄力（长考）锁定期间暂停衰减。死亡或变为鬼魂时统一清理。
- **引爆与防误爆**：受到可造成伤害的[鬼火]命中时引爆全部层数（发射者视为引爆者）；命中完全免伤、查理弹反目标或[本源协调]下向友军弹射时**不会**引爆。
- **引爆伤害**：按引爆者是否有[灵魂值]计算基础伤害，再加上层数固定加值（由经[被囚禁的虚影]升级的 `-升格` 形态电锯等位面来源施加的刻印，玩家与友善随从引爆时全额转为位面伤害；敌对[荒尹沐]阵营引爆**已获位面升级的刻印**时按 **50% 物理 + 50% 位面**混合结算，仅取决于该枚刻印本身是否带位面升级，不随裂隙关闭失效；敌对衍生物统一锚定**引爆者所属的**存活 Boss 本体计算已损生命，查不到归属或所属 Boss 已死时回退实际引爆者，不会转给场上另一只 Boss）：

<div class="imprint-recovery">
<section aria-labelledby="soul-mark-soul-damage">
<p id="soul-mark-soul-damage" class="imprint-label">有灵魂值的单位 → 基础伤害</p>
<p class="imprint-equation"><span class="formula-factor">引爆者已损<DST icon="soul">灵魂值</DST></span> <span class="formula-factor"><span class="formula-operator">×</span> 层数</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>20%</strong></span></p>
</section>
<section aria-labelledby="soul-mark-health-damage">
<p id="soul-mark-health-damage" class="imprint-label">没有灵魂值的单位 → 基础伤害</p>
<p class="imprint-equation"><span class="formula-factor">引爆者已损<DST icon="health">生命值</DST></span> <span class="formula-factor"><span class="formula-operator">×</span> 层数</span> <span class="formula-factor"><span class="formula-operator">×</span> <strong>2%</strong></span></p>
</section>
</div>

<p class="archive-table-note"><strong>超标双曲弹性软上限</strong>：当引爆者的可用灵魂值上限 <em>M</em> &gt; 150（基准 <em>R</em> = 150）或可用生命值上限 <em>M</em> &gt; 1000（基准 <em>R</em> = 1000）时，公式中的已损资源先按 <code>已损量 × 2R / (M + R)</code> 折算后再计算基础伤害（未超过基准线时原样计算）。</p>

<table class="imprint-bonus-table">
<thead><tr><th scope="col">引爆层数</th><th scope="col">额外固定伤害（不叠加）</th></tr></thead>
<tbody>
<tr><td>1～4 层</td><td>+0</td></tr>
<tr><td>5～9 层</td><td><strong>+5</strong></td></tr>
<tr><td>10 层</td><td><strong>+15</strong></td></tr>
</tbody>
</table>

#### 击杀恢复与获得闪萤 {#击杀恢复与返层}

- **击杀恢复**：若本次引爆伤害击杀目标，有灵魂者回复 `单次刻印消耗 × 层数 × 2` 灵魂（默认单次刻印消耗为 3）；无灵魂者回复 `生命上限 × 层数 × 2%`（敌对[荒尹沐]阵营衍生物统一锚定**引爆者所属的**存活 Boss 本体结算，查不到归属或所属 Boss 已死时回退实际引爆者，不会转给场上另一只 Boss；Boss 击杀回血在受恢复倍率缩放后再**减半为 ×0.5**）。
- **引爆后获得闪萤**：玩家、友善随从、分身与荒尹沐阵营引爆[魂魄刻印]后即可获得同等层数的[闪萤]（与旧版不同，无需学习[灵魂实体专精]）。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#闪萤]闪萤

<span id="def-闪耀刻印" class="dst-anchor"></span>

<section class="imprint-reference">

引爆[魂魄刻印]后即可获得同等层数的[闪萤]（与旧版不同，无需学习技能）；再次获得累加层数并刷新 **10.0 秒**，超过 10 层的溢出部分立即进入结算。

<dl class="imprint-facts">
<div><dt>层数上限</dt><dd>10 层</dd></div>
<div><dt>持续时间</dt><dd>10.0 秒</dd></div>
<div><dt>每层闪避</dt><dd>5% <small>最高 50%</small></dd></div>
</dl>

#### 基础效果 {#基础与技能效果}

<MediaCard position="right" manual src="/mechanics/shining-mark-evasion-vfx.webp" caption="闪萤触发闪避时的特效" width="200px" :intrinsic-width="300" :intrinsic-height="300" />

- **闪避攻击**：每层提供 **+5%** 闪避率（上限 50%；敌对[荒尹沐]本体每层减半为 **+2.5%**、上限 **25%**）；成功闪避时消耗当前层数的一半（向上取整，1 层时清空）。
- **暂停电锯轰鸣衰减**：持有期间暂停[电锯轰鸣]因停手造成的连击衰减。

#### 恢复结算 · 灵魂实体专精三级 {#三级恢复结算}

学习[灵魂实体专精]三级后，[闪萤]**自然到期**或**层数溢出**时结算恢复（荒尹沐及其衍生物自带满级效果）：

<div class="imprint-recovery">
<section aria-labelledby="imprint-soul-recovery">
<p id="imprint-soul-recovery" class="imprint-label">有灵魂值的单位 → 恢复灵魂值</p>
<p class="imprint-equation">单次刻印消耗 × 结算层数</p>

| 结算层数 | 额外恢复 |
| :--- | :--- |
| 5～9 层 | 最大灵魂值的 **+5%** |
| ≥ 10 层 | 最大灵魂值的 **+10%** |

</section>
<section aria-labelledby="imprint-health-recovery">
<p id="imprint-health-recovery" class="imprint-label">没有灵魂值的单位 → 恢复生命值</p>
<p class="imprint-equation">生命上限 × 结算层数 × 0.5%</p>

| 结算层数 | 额外恢复 |
| :--- | :--- |
| 5～9 层 | 生命上限的 **+3%** |
| ≥ 10 层 | 生命上限的 **+5%** |

<p class="archive-table-note">敌对荒尹沐本体结算回血折算为 <strong>0.5 倍</strong>；魂魄棋手形态下的随从结算回血折算为 <strong>0.25 倍</strong>。</p>

</section>
</div>

#### 彼世的光芒与分身联动 {#彼世的光芒与分身}

- **受击获得闪萤与照明**：激活[彼世的光芒]后，受击随机获 **1～5 层**[闪萤]（骑乘时由坐骑代承的伤害、被格挡转移的伤害与查理夜袭不触发），持有任意层数时身边绕飞的**环绕萤火**会更明亮并提供照明；成功闪避查理夜袭额外获 **1 层**。
- **闪避时给攻击者挂刻印**：[彼世的光芒]下通过[闪萤]成功闪避时，消耗的层数会转为攻击者身上的[魂魄刻印]。
- **分身合并**：上述效果同样作用于[分头行动]／[身体力行]分身；接头或分身消失时，剩余层数合并回本体，专精三级的恢复也反馈至本体。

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
- **层数衰减**：停手 1 秒后按每秒 1、2、3……层递增衰减，受击层数减半；持有[闪萤]期间暂停时间衰减。

三项升级及其组合见[核心装备：电锯惊魂](/mechanics/equipment#dreadsaw)。

</section>

## 死亡与复活 {#死亡与复活}

<div class="section-lead">

普通死亡留下[灵魂震荡]与[灵魂裂痕]；[灵魂出窍]不新增震荡但仍计裂痕；[死亡回归]复活可清除震荡并获得[再一次的机会]。

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂震荡]灵魂震荡

<MediaCard position="right" manual src="/videos/soul-shock-shadow-heart-cure.webm" caption="使用暗影心房解除灵魂震荡" width="220px" :intrinsic-width="640" :intrinsic-height="704" />

<p class="archive-rule-summary"><span>生命 · 理智 · 灵魂上限</span><span>单次新增 <strong>125%</strong></span><span>累计最高 <strong>225%</strong></span><span>每项保底 <strong>25%</strong></span></p>

<div class="archive-rules">

- **触发与累计** 普通死亡（非[灵魂出窍]）复活时，三维上限共降低 125 个百分点（随机分摊到生命、理智与灵魂上限，每项最低留 25%）；未恢复的残余带入下一次复活，合计最高 225%。[死亡回归]与[芒芒的坟墓]复活均视同获得[再一次的机会]，不仅不新增震荡，还会清空历史震荡。
- **期间惩罚** 移速、攻击与作业效率各 **−20%**；禁止恢复[灵魂值]且拒收新的溢出治疗，**已在[灵魂池]内的存量不会暂停，而是继续按原速率流失蒸发**（既不转化为灵魂值，也不修补[灵魂裂痕]），同时禁用脱战回血与制作栏生命／灵魂兑换。
- **自动恢复** 每 5 秒三项各自恢复最多 2.5 个百分点；觉醒[魂墙(技能)]后恢复翻倍至每 5 秒 5 个百分点（与旧版不同，不免疫震荡）。
- **即时解除** 食用`告密的心`清除震荡；`暗影心房`与`附身暗影心房`额外回满当前可用上限内的生命与理智（不恢复饱食度），先补[灵魂值]缺额再额外直加 60／120 点（[分头行动]期间两笔正向回魂各自减半，缺额不大时仍可能回满）并向[灵魂池]完整注入 60／120 点（均不直接清除[灵魂裂痕]）。

</div>

</section>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#灵魂裂痕]灵魂裂痕

<p class="archive-rule-summary"><span>灵魂上限损失</span><span>每次死亡 <strong>10% / 15% / 25%</strong></span><span>死亡累计上限 <strong>75%</strong> · 制尸可达 <strong>90%</strong></span></p>

<div class="archive-rules">

- **触发** 每次死亡（含[灵魂出窍]）按[开服配置：死亡灵魂裂痕](/mechanics/settings#death-penalties)增加灵魂上限损失——休闲 **10%**、普通 **15%**、默认 **25%**；**死亡新增裂痕累计上限为 75%**（以灵魂上限制作[芒芒的尸体]可进一步叠至最高 **90%**，且已有 > 75% 的裂痕不会因再次死亡回落至 75%）。
- **修补与免疫** [灵魂池]优先 1∶1 修补，强心针也可修复；觉醒[魂墙(技能)]仅免疫死亡与复活产生的裂痕，不免疫制作[芒芒的尸体]消耗的灵魂上限。

</div>

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#完美复活][#再一次的机会]再一次的机会

[死亡回归]窗口内复活获得（持续 **30.0 秒**，前 10 秒强光、后 20 秒柔光），清除历史[灵魂震荡]并使[最低三维比例] **+25%**。

- **前 10 秒**：被敌人察觉范围缩至 **5 码**（可叠加[捕猎姿态]），每秒自动拾取并尝试穿戴附近掉落物（背包优先）。
- **全程 30 秒**：移动速度 **+30%**、自带照明、低理智[嘲讽]失效；死亡即提前结束。

</section>

## 食物与阵营 {#食物与阵营}

<div class="section-lead">

[兽化]进食特定食物会判定[食物中毒]；五道料理的增益时长如下；[本源协调]的阵营协同通过右键切换、常驻生效。

</div>

<section class="status-entry" data-cat="debuff" data-ui="debuff">

### [#食物中毒]食物中毒

<MediaCard position="right" manual src="/videos/food-poisoning-filter.webm" caption="食物中毒的视野滤镜" width="280px" :intrinsic-width="640" :intrinsic-height="360" />

**唯一触发源**：仅芒伊木处于[兽化]状态下食用非豁免食物时判定——生／熟蘑菇 **20%** 概率、任一三维带负值的食物 **10%** 概率（按食物原始属性判定，因此原带负三维的[热心肠血冻]与[星期四特惠套餐]同样有 **10%** 概率触发）。

- **持续与症状（3 选 1）**：持续 **10.0 秒**，每秒结算其一——<DST icon="sanity">理智 −1/s</DST>、<DST icon="health">生命 −0.5/s</DST>（真实伤害）或 <DST icon="hunger">饱食 −1/s</DST>（结束时 20% 概率原地留下粪肥）。
- **昏沉与滤镜**：施加最大昏沉（结束时不额外清空原有昏沉值），并随机触发 **5 选 1** 中毒视野滤镜；再次触发刷新时长。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#体温恒定]体温恒定

食用[热心肠血冻]获得，持续 **300 秒（5 分钟）**，将体温锁定在 **20° ～ 50°** 安全区间内。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#理智反转]理智反转

<span id="def-暗影臣民" class="dst-anchor"></span>

食用[凉拌脑花]获得，持续 **300 秒（5 分钟）**：

- **持续扣理智**：每秒 **−1 理智值（−60／分钟）**，属于[理智值修正]，不受蜂王冠反转光环影响。
- **理智判定反转**：按**双阈值**反转理智判定方向（界面显示的理智数值不变）：① **影怪与嘲讽**（仅在普通疯狂模式且未被强制疯狂／启蒙时生效）：真实理智 **≥ 50%** 开始刷新原版理智影怪（**< 50%** 消散），而芒伊木的[潜伏恐惧]生成与同轮低理智[嘲讽]要求真实理智 **> 50%** （**≤ 50%** 消散且不嘲讽）；② **疯狂／清明滞回**：常规模式下真实理智 **≥ 85%** 进入疯狂、回落至 **≤ 82.5%** 恢复清明（启蒙模式下反转为真实理智 **≤ 15%** 进入启蒙、回升至 **≥ 17.5%** 脱离启蒙）。
- **刷新与边界**：再次食用刷新 300 秒倒计时（与旧版不同，不提供暗影中立或[暗影观察者]免疫）。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#强壮搬运]强壮搬运 · [#工作高效]工作高效

- **[强壮搬运]**：食用[星期四特惠套餐]获得，持续 **480 秒（1 天）**，背负重物时不减速。
- **[工作高效]**：食用[红烧芒肘]获得，效果同原版的工作效率增益（无额外负面效果）。

</section>

<section class="status-entry" data-cat="buff" data-ui="buff">

### [#暗影协同]暗影协同 · [#虚影协同]虚影协同

学习[本源协调]且未死亡的玩家在背包或地面**右键不消耗**`绝望石`或`纯粹辉煌`即可切换，持续时间为**常驻（`∞`）**：

- **[暗影协同]**（`绝望石`）：获得暗影阵营，来自暗影阵营的伤害 **−10%（0.9×）**，对月亮阵营造成的伤害 **+10%（1.1×）**。
- **[虚影协同]**（`纯粹辉煌`）：获得月亮阵营，来自月亮阵营的伤害 **−10%（0.9×）**，对暗影阵营造成的伤害 **+10%（1.1×）**。
- **切换、解除与随从同步**：再次右键同种结晶解除，右键对立结晶无缝切换。自动覆盖所有随从与子随从（新加入或换主实时重算），主人死亡、洗点或随从离队时自动剥离；自带敌对阵营的随从不获得相反阵营协同。解除或剥离时，**保留角色或随从原本固有的**暗影／月亮阵营属性，仅移除协同额外施加的阵营加成。

</section>

<section class="status-entry" data-cat="debuff" data-ui="stance">

### [#三个灵魂]三个灵魂

食用旧存档遗留的[被侵蚀的虚影]获得（无新的获取途径），持续 **480 秒（1 天）**（机制为减益，状态栏显示为**紫条**）：

- 同时获得 <DSTIcon icon="moonaligned" />**月亮阵营** 与 <DSTIcon icon="shadowaligned" />**暗影阵营** 标签，并可**穿过墙体、树木、岩石与各类生物**（保留世界边缘与地面碰撞，仍不可跨越海面或虚空）。
- 挂载时在 **10～20 秒**内随机定下触发周期，到点在非忙碌／非攻击／存活时随机触发一次扰动（普通行走期间也会触发）：**25%** 概率说话、**25%** 概率做表情、**20%** 概率短距乱走（其余 30% 无动作；乱走与表情可被玩家操作立即打断）。

</section>

## 形态与随从 {#形态与随从}

<div class="section-lead">

这组条目均为状态栏实时提示（**紫条**），用于查看常驻形态或绑定随从的限时续航。

</div>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#兽化状态]兽化状态 · [#怨灵状态]怨灵状态 {#兽化身躯}

<span id="def-兽化身躯" class="dst-anchor"></span><span id="def-怨灵身躯" class="dst-anchor"></span>

- **兽化状态**：常驻（`∞`），按 <kbd>V</kbd> 进入，默认 65% 减伤与 2.0× 饱食流速，详见[兽化](/mechanics/core#def-兽化)。
- **怨灵状态**：常驻（`∞`），摘除项圈槽中的[封印项圈]进入，随低理智提升攻防倍率，详见[怨灵](/mechanics/core#def-怨灵)。

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#分头行动状态]分头行动

常驻（`∞`），涵盖普通[分头行动]与[身体力行]。默认持续耗魂 0.5／秒且灵魂恢复减半，离体越远理智降越快；接头、距离过远或灵魂耗尽时结束，详见[核心装备：分头行动](/mechanics/equipment#head-out)。

</section>

<section class="status-entry" data-cat="stance" data-ui="stance">

### [#芒伊月：近战模式]芒伊月：近战模式 · [#轨道增援]轨道增援

- [芒伊月：近战模式]：显示绑定[友善的芒伊月]手持近战武器的剩余续航（默认 480 秒，蒙召收起期间冻结暂停），详见[友善随从](/mechanics/followers)。
- [轨道增援]：显示绑定[友善的芒伊月]从走私空投仓获得临时护甲的剩余时间（**240 秒**，状态栏呈**紫条**）。

</section>

## 冷却与封锁 {#冷却与封锁}

<div class="section-lead">

所有个人技能冷却与[位面封锁]均在状态栏中以**蓝条**显示。

</div>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#彼世的光芒冷却]彼世的光芒冷却

- **触发**：[彼世的光芒]成功抵挡黑暗查理夜袭时触发。
- **时长**：**40.0 秒**（个人冷却，存读档、跨洞与洗点不刷新）。冷却期进入完全黑暗会正常承受夜袭伤害。

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#死亡回归冷却]死亡回归冷却 · [#花期未至]花期未至

- **[死亡回归冷却]**：发动[死亡回归]后的个人冷却，默认 **3360 秒（7 天）**，可在开服配置调整；常态或怨灵时按 <kbd>X</kbd> 查询剩余时间。
- **[花期未至]**：通过[落叶归根]从尸体复活成功留下[归途之花]后的个人冷却，固定 **480 秒（1 天）**；未成功留花不耗冷却。

</section>

<section class="status-entry" data-cat="cooldown" data-ui="cooldown">

### [#位面封锁]位面封锁

[位面寄生]的 Boss 生成后触发的世界共享冷却，默认 **10 天**（可在开服配置调整），森林与洞穴独立计时。封锁期间不会触发新的位面寄生，[潜伏恐惧]刷新率降为 **0.2×** 且不刷新位面变异体，详见[位面寄生](/mechanics/enemies#def-位面寄生)。

</section>

<span id="伤害与催眠机制" class="dst-anchor"></span>

## 相关规则说明 {#原版机制}

<div class="section-lead">

下列为《饥荒：联机版》原版基础规则以及本模组常用的相关规则说明。

</div>

另注：[W.A.R.B.I.S.盔甲-过载]为无原版潮湿组件的生物施加的**临时潮湿**不占水墨状态栏位，具体叠加与干燥规则见[芒伊月：启迪强化](/mechanics/yue#启迪强化)。

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#月能灼烧伤害]月能灼烧伤害

原版伤害类型（“月能灼烧伤害”为社区常用译法），位面防御对它的减伤效率仅为普通位面伤害的 1/4：

$$\text{实际伤害} = \max\left(0,\; \text{面板数值} \times \text{月亮阵营减伤} - \frac{\text{位面防御}}{4}\right)$$

本模组的月能灼烧伤害在**洞穴中减半（×0.5）**；持续伤害按每秒伤害代入后再乘结算间隔。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#极限催眠]极限催眠

将目标催眠值推至临近沉睡的边缘，通常表现为显著减速，再受额外催眠即会入睡。[月光灼烧]（结束时清空催眠值）与[食物中毒]（结束时不额外清空原有昏沉）均会施加该效果。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#索敌忽视]索敌忽视

模组效果：在普通敌人例行索敌已经选中你时，按概率令其放弃本次候选（不解除已有仇恨，对 Boss 与史诗级生物无效）：[捕猎姿态] **40%**、[隐藏本能]一级 **50%**、二级 **60%**。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#理智值修正]理智值修正

直接计入角色理智变化的持续修正，没有理智光环的距离衰减，**不会被`蜂王冠`反转**。例如[兽化]（+3／分钟）、[怨灵]（−60／分钟）、[理智反转]（−60／分钟）均属此类。

</section>

<section class="status-entry" data-cat="vanilla" data-ui="vanilla">

### [#暗影等级]暗影等级

部分暗影装备携带的等级数值，与是否降理智分开计算：可强化麦斯威尔的暗影角斗士（每级 +4 基础伤害），也决定[友善的荒尹沐]的装备继承与减伤。[电锯惊魂]基础自带 **1 级**、满配最高具备 **7 级**暗影等级（芒伊木手持豁免其每级 −3／分钟理智消耗）；[恐惧具象·封印项圈]（暗项圈）自带 **3 级**暗影等级。

</section>
