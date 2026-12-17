export const SKILL_NODES = {
  "mem_skill_soul_fire_1": {
    "id": "mem_skill_soul_fire_1",
    "x": -103,
    "y": 115,
    "connects": [
      "mem_skill_soul_fire_2"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_FIRE_1",
    "title": "灵魂实体专精一级",
    "desc": "你发射的[鬼火]首次命中后可额外弹射10次；\n每次弹射使下一次飞行速度和索敌范围按初始值+10%。\n（引爆[魂魄刻印]获得同等层数[闪萤]为基础机制，无需学习本技能）",
    "icon": "mem_skill_soul_fire_1"
  },
  "mem_skill_soul_fire_2": {
    "id": "mem_skill_soul_fire_2",
    "x": -103,
    "y": 62,
    "connects": [
      "mem_skill_soul_fire_3"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_FIRE_2",
    "title": "灵魂实体专精二级",
    "desc": "[友善的荒尹沐]发射的[鬼火]额外弹射次数翻倍（常规形态5→10次，[魂魄棋手]形态10→20次，均不含首次命中）；\n[友善的芒伊月]常态远程发射[鬼火]时，额外锁定12码内至多3名其他敌人同步发射。",
    "icon": "mem_skill_soul_fire_2"
  },
  "mem_skill_soul_fire_3": {
    "id": "mem_skill_soul_fire_3",
    "x": -103,
    "y": 10,
    "connects": [
      "mem_skill_soul_lock_3"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_FIRE_3",
    "title": "灵魂实体专精三级",
    "desc": "[闪萤]自然到期或层数溢出时，每消散1层为你恢复3点[灵魂值]（随「电锯刻印消耗」配置变化），达5～9/10层时额外恢复最大[灵魂值]的5%/10%；\n[分头行动]/[身体力行]身体触发的恢复归玩家本体所有；\n跟随你的[友善的荒尹沐]触发时，改为每层恢复0.5%最大生命值（达5～9/10层额外+3%/+5%，[魂魄棋手]形态下为0.25倍）。",
    "icon": "mem_skill_soul_fire_3"
  },
  "mem_skill_soul_hand": {
    "id": "mem_skill_soul_hand",
    "x": -153,
    "y": 62,
    "connects": [
      "mem_skill_soul_melt"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_HAND",
    "title": "顷刻炼化",
    "desc": "空手命中敌人时，恢复造成伤害3%的[灵魂值]。\n对墙、发条生物等无灵魂单位无效。",
    "icon": "mem_skill_soul_hand"
  },
  "mem_skill_soul_melt": {
    "id": "mem_skill_soul_melt",
    "x": -153,
    "y": 10,
    "connects": [
      "mem_skill_soul_lock_1"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_MELT",
    "title": "融魂术",
    "desc": "击杀最大生命值大于150、具有灵魂的目标时，恢复目标最大生命值3%的[灵魂值]。\n对墙、发条生物等无灵魂单位无效。",
    "icon": "mem_skill_soul_melt"
  },
  "mem_skill_soul_rest_1": {
    "id": "mem_skill_soul_rest_1",
    "x": -51,
    "y": 62,
    "connects": [
      "mem_skill_soul_rest_2"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_REST_1",
    "title": "休养死息一级",
    "desc": "溢出治疗、脱战时灵魂转生命、死亡时剩余生命转灵魂的转换率由30%提升至50%；\n制作栏生命/灵魂兑换消耗20点，产出9点（按转换率的90%结算）。",
    "icon": "mem_skill_soul_rest_1"
  },
  "mem_skill_soul_rest_2": {
    "id": "mem_skill_soul_rest_2",
    "x": -51,
    "y": 10,
    "connects": [
      "mem_skill_soul_lock_2",
      "mem_skill_body_lock_spirit"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_REST_2",
    "title": "休养死息二级",
    "desc": "溢出治疗、脱战时灵魂转生命、死亡时剩余生命转灵魂的转换率提升至70%；\n制作栏生命/灵魂兑换消耗20点，产出12.6点（按转换率的90%结算）。",
    "icon": "mem_skill_soul_rest_2"
  },
  "mem_skill_soul_lock_1": {
    "id": "mem_skill_soul_lock_1",
    "x": -153,
    "y": -34,
    "connects": [
      "mem_skill_soul_light"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_SOUL_LOCK_1",
    "title": "觉醒条件",
    "desc": "前置要求：点亮[融魂术]\n【封印】你需要在黑暗中倾听危险的警告，逃回光照以积攒胆识。\n越是极限收益越高，未达标时被夜袭击中，当前进度损失 95%（仅保留 5%）。",
    "icon": "mem_skill_soul_lock_1"
  },
  "mem_skill_soul_light": {
    "id": "mem_skill_soul_light",
    "x": -154,
    "y": -79,
    "connects": [],
    "locks": [
      "mem_skill_soul_lock_1"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_LIGHT",
    "title": "彼世的光芒",
    "desc": "每40秒可抵挡一次查理夜袭（触发[彼世的光芒冷却]）并获得1层[闪萤]；\n持有[闪萤]时身旁萤火可提供照明，由你或随从产生的[鬼火]与[魂魄刻印]同样发光；\n自身或[分头行动]/[身体力行]身体受击时随机获得1～5层[闪萤]；通过[闪萤]成功闪避时，消耗的层数转为攻击者身上的[魂魄刻印]。",
    "icon": "mem_skill_soul_light"
  },
  "mem_skill_soul_lock_3": {
    "id": "mem_skill_soul_lock_3",
    "x": -102,
    "y": -34,
    "connects": [
      "mem_skill_soul_split"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_SOUL_LOCK_3",
    "title": "觉醒条件",
    "desc": "前置要求：点亮[融魂术]、[灵魂实体专精三级]、[休养死息二级]中的任意两个\n【封印】你需要通过大量溢出治疗，让[灵魂池]在某一刻≥150点。",
    "icon": "mem_skill_soul_lock_3"
  },
  "mem_skill_soul_split": {
    "id": "mem_skill_soul_split",
    "x": -102,
    "y": -79,
    "connects": [],
    "locks": [
      "mem_skill_soul_lock_3"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_SPLIT",
    "title": "四象离魂",
    "desc": "按G（默认）召唤4颗环绕自身的索敌[鬼火]：每次碰撞默认造成10点伤害、引爆[魂魄刻印]，并施加10%减速（持续5秒，最多叠4层）；\n需至少5点[灵魂值]开启，启动消耗1点，默认灵魂值每秒消耗 0.5 点，碰撞每次另耗 0.5 点（可在开服配置调整）；\n[分头行动]/[身体力行]时头与身体各环绕4颗，单次伤害与碰撞耗魂减半，每秒耗魂不增加。",
    "icon": "mem_skill_soul_split"
  },
  "mem_skill_soul_lock_2": {
    "id": "mem_skill_soul_lock_2",
    "x": -51,
    "y": -34,
    "connects": [
      "mem_skill_soul_wall"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_SOUL_LOCK_2",
    "title": "觉醒条件",
    "desc": "前置要求：点亮[休养死息二级]\n【封印】你需要承受一次幅度≥126%的[灵魂震荡]。\n只有让躯壳彻底体验过灵魂撕裂的痛苦，你才能学会如何构筑壁垒。",
    "icon": "mem_skill_soul_lock_2"
  },
  "mem_skill_soul_wall": {
    "id": "mem_skill_soul_wall",
    "x": -51,
    "y": -79,
    "connects": [],
    "locks": [
      "mem_skill_soul_lock_2"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_SOUL_WALL",
    "title": "魂墙",
    "desc": "免疫死亡与复活产生的[灵魂裂痕]，且[灵魂震荡]恢复速度+100%（灵魂上限配方制作[芒芒的尸体]仍会扣上限）；\n免疫[怨灵]/[身体力行]产生的[暗影观察者]；\n可消耗1点[灵魂值]制造脆弱但能挡路的[魂墙(物品)]。",
    "icon": "mem_skill_soul_wall"
  },
  "mem_skill_instinct_teleport": {
    "id": "mem_skill_instinct_teleport",
    "x": 2,
    "y": -79,
    "connects": [],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_INSTINCT_TELEPORT",
    "title": "落叶归根",
    "desc": "从[芒芒的坟墓]复活不再破坏坟墓，改为1天冷却；\n在[狐狸的凶宅]休息时正常恢复理智；\n从[芒芒的尸体]复活会留下一朵一次性传送锚点[归途之花]，生成冷却1天。",
    "icon": "mem_skill_instinct_teleport"
  },
  "mem_skill_body_lock_spirit": {
    "id": "mem_skill_body_lock_spirit",
    "x": 0,
    "y": 0,
    "connects": [
      "mem_spirit_link"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_BODY_LOCK_SPIRIT",
    "title": "觉醒条件",
    "desc": "前置要求：点亮[休养死息二级]、[精准度“优化”一级]、[参点防腐剂一级]、[逐渐麻木一级]中的任意两个\n【封印】你需要在5秒内失去等同于你“当前”灵魂上限的灵魂值。\n体验濒临枯竭的绝境来激发潜能，或许……主动压低上限也是一种捷径？",
    "icon": "mem_skill_body_lock_spirit"
  },
  "mem_spirit_link": {
    "id": "mem_spirit_link",
    "x": 0,
    "y": 77,
    "connects": [],
    "locks": [
      "mem_skill_body_lock_spirit"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SPIRIT_LINK",
    "title": "魂魄逸散",
    "desc": "可以对自己执行特殊的[分头行动]：[身体力行]。\n[分头行动]与[身体力行]下的无头身体受击后 1 秒内，后续受到的伤害 -80%（首次受击不减伤，留守头部不适用）。\n累计实际减少 30 点[灵魂值]后，由你亲自操控的角色下一次攻击命中目标时发射一颗[鬼火]。",
    "icon": "mem_spirit_link"
  },
  "mem_skill_body_precision_1": {
    "id": "mem_skill_body_precision_1",
    "x": 52,
    "y": 77,
    "connects": [
      "mem_skill_body_precision_2",
      "mem_skill_body_lock_spirit"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_PRECISION_1",
    "title": "精准度“优化”一级",
    "desc": "[兽化状态]下，采集、收获耗时累计-20%（由1.0秒缩至0.8秒）；\n但爪子不适合精细工作，制作耗时累计+10%（由1.0秒延至1.1秒）；\n兽化空手基础伤害累计+5%。",
    "icon": "mem_skill_body_precision_1"
  },
  "mem_skill_body_precision_2": {
    "id": "mem_skill_body_precision_2",
    "x": 100,
    "y": 77,
    "connects": [
      "mem_skill_body_precision_3"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_PRECISION_2",
    "title": "精准度“优化”二级",
    "desc": "[兽化状态]下，采集、收获耗时累计-40%（由1.0秒缩至0.6秒）；\n制作耗时累计+20%（由1.0秒延至1.2秒）；\n兽化空手基础伤害累计+10%。",
    "icon": "mem_skill_body_precision_2"
  },
  "mem_skill_body_precision_3": {
    "id": "mem_skill_body_precision_3",
    "x": 148,
    "y": 77,
    "connects": [
      "mem_skill_instinct_beastly"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_PRECISION_3",
    "title": "精准度“优化”三级",
    "desc": "[兽化状态]下，采集、收获耗时累计-60%（由1.0秒缩至0.4秒）；\n制作耗时累计+30%（由1.0秒延至1.3秒）；\n兽化空手基础伤害累计+15%。",
    "icon": "mem_skill_body_precision_3"
  },
  "mem_skill_body_preservative_1": {
    "id": "mem_skill_body_preservative_1",
    "x": 52,
    "y": 17,
    "connects": [
      "mem_skill_body_preservative_2",
      "mem_skill_body_lock_spirit"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_PRESERVATIVE_1",
    "title": "参点防腐剂一级",
    "desc": "随身物品腐烂速率降至通常的90%，与保鲜容器原有效果乘算，也作用于挖掘的藏食物坑洞；\n[芒芒的尸体]在普通地面条件下的腐烂时间延长至约7天（受环境影响）。",
    "icon": "mem_skill_body_preservative_1"
  },
  "mem_skill_body_preservative_2": {
    "id": "mem_skill_body_preservative_2",
    "x": 100,
    "y": 17,
    "connects": [
      "mem_skill_body_preservative_3"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_PRESERVATIVE_2",
    "title": "参点防腐剂二级",
    "desc": "随身物品腐烂速率降至通常的80%，与保鲜容器原有效果乘算，也作用于挖掘的藏食物坑洞；\n[芒芒的尸体]在普通地面条件下的腐烂时间延长至约14天（受环境影响）。",
    "icon": "mem_skill_body_preservative_2"
  },
  "mem_skill_body_preservative_3": {
    "id": "mem_skill_body_preservative_3",
    "x": 148,
    "y": 17,
    "connects": [
      "mem_skill_instinct_ghostly"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_PRESERVATIVE_3",
    "title": "参点防腐剂三级",
    "desc": "随身物品腐烂速率降至通常的70%，与保鲜容器原有效果乘算，也作用于挖掘的藏食物坑洞；\n[芒芒的尸体]在普通地面条件下的腐烂时间延长至约20天（受环境影响）。",
    "icon": "mem_skill_body_preservative_3"
  },
  "mem_skill_body_numb_1": {
    "id": "mem_skill_body_numb_1",
    "x": 52,
    "y": -47,
    "connects": [
      "mem_skill_body_numb_2",
      "mem_skill_body_lock_spirit"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_NUMB_1",
    "title": "逐渐麻木一级",
    "desc": "你受到的所有持续性理智波动（包含环境与光环）降低 15%；\n[怨灵状态]下按缺失理智提高攻击与承伤倍率（0 理智最高倍率由 1.5 倍提升至 1.65 倍）",
    "icon": "mem_skill_body_numb_1"
  },
  "mem_skill_body_numb_2": {
    "id": "mem_skill_body_numb_2",
    "x": 100,
    "y": -47,
    "connects": [
      "mem_skill_body_numb_3"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_NUMB_2",
    "title": "逐渐麻木二级",
    "desc": "你受到的所有持续性理智波动（包含环境与光环）降低 30%；\n[怨灵状态]下按缺失理智提高攻击与承伤倍率（0 理智最高倍率由 1.5 倍提升至 1.8 倍）",
    "icon": "mem_skill_body_numb_2"
  },
  "mem_skill_body_numb_3": {
    "id": "mem_skill_body_numb_3",
    "x": 146,
    "y": -47,
    "connects": [
      "mem_skill_instinct_ghostly"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_NUMB_3",
    "title": "逐渐麻木三级",
    "desc": "你受到的所有持续性理智波动（包含环境与光环）降低 45%；\n[怨灵状态]下按缺失理智提高攻击与承伤倍率（0 理智最高倍率由 1.5 倍提升至 1.95 倍）",
    "icon": "mem_skill_body_numb_3"
  },
  "mem_skill_instinct_beastly": {
    "id": "mem_skill_instinct_beastly",
    "x": 196,
    "y": 37,
    "connects": [
      "mem_skill_body_lock_exp"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_INSTINCT_BEASTLY",
    "title": "野兽体质",
    "desc": "[兽化]时可空手工作（砍伐/开采/敲击约 4.3 次/秒，单次进度为常规工具的40%，成功工作消耗饱食度）；\n处于[兽化]且[分头行动]时可以指挥身体工作；\n[兽化]跳跃滞空时间缩短40%；\n[藏食物]挖出的坑洞持续时间翻倍",
    "icon": "mem_skill_instinct_beastly"
  },
  "mem_skill_instinct_ghostly": {
    "id": "mem_skill_instinct_ghostly",
    "x": 196,
    "y": -14,
    "connects": [
      "mem_skill_body_lock_exp"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_INSTINCT_GHOSTLY",
    "title": "幽灵体质",
    "desc": "敌人对你的最大察觉距离缩至8码，[分头行动]/[身体力行]期间缩至5码（[捕猎姿态]下再乘60%）；自身[嘲讽]范围由20码缩至8码，分头期间减半为4码；\n发动分头瞬间，30码内正锁定你的恐惧类、梦魇类影怪与[潜伏恐惧]会丢失仇恨并恐慌逃离5秒；\n击杀恐惧类影怪与[潜伏恐惧]获得的理智恢复+50%。",
    "icon": "mem_skill_instinct_ghostly"
  },
  "mem_skill_body_lock_exp": {
    "id": "mem_skill_body_lock_exp",
    "x": 194,
    "y": -53,
    "connects": [
      "mem_explosive_body"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_BODY_LOCK_EXP",
    "title": "觉醒条件",
    "desc": "前置要求：同时拥有[幽灵体质]与[野兽体质]\n【封印】你需要切身体验一次粉身碎骨的瞬间（因爆炸而死亡1次）。\n唯有直面毁灭的冲击，这具躯壳才能学会如何将残存的能量化作绚丽的余烬。",
    "icon": "mem_skill_body_lock_exp"
  },
  "mem_explosive_body": {
    "id": "mem_explosive_body",
    "x": 196,
    "y": -90,
    "connects": [],
    "locks": [
      "mem_skill_body_lock_exp"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_EXPLOSIVE_BODY",
    "title": "易燃易爆",
    "desc": "技能生效期间新产生的[芒芒的尸体]点燃可引爆（500伤害，已有普通尸体仍烧成灰），[芒芒的肢体]可投掷爆炸（80伤害）。\n每次肢体爆炸有25%概率返还小肉；四组基础技能每学1级+5个百分点，最高85%。\n完整尸体独立判定6次返肉，另有25%概率返还骨头碎片；返还小肉新鲜度随机10%～33%。",
    "icon": "mem_explosive_body"
  },
  "mem_skill_body_medicine": {
    "id": "mem_skill_body_medicine",
    "x": 251,
    "y": 113,
    "connects": [],
    "locks": [
      "mem_skill_body_lock_medicine"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_BODY_MEDICINE",
    "title": "本源协调",
    "desc": "你和[友善的荒尹沐]的[鬼火]如果有弹射次数，可在符合条件的友军和玩家之间弹射（不造成伤害，不要求属于自己）；\n[位面实体降格]的负面效果对[友善的芒伊月]无效；你的随从不再因阵营对立互相攻击，且自身范围技能免伤友军（不包括[天基激光]与[月能激光]）；\n可对绝望石或纯粹辉煌右键使用（不消耗物品），让你和随从常驻获得[暗影协同]或[虚影协同]（再点同种解除）：\n受到对应阵营（暗影／月亮）的伤害-10%，对另一方阵营造成的伤害+10%。",
    "icon": "mem_skill_body_medicine"
  },
  "mem_skill_body_lock_medicine": {
    "id": "mem_skill_body_lock_medicine",
    "x": 251,
    "y": 73,
    "connects": [
      "mem_skill_body_medicine"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_BODY_LOCK_MEDICINE",
    "title": "觉醒条件",
    "desc": "前置要求：点亮[隐藏本能二级]\n【封印】让10种不同的生灵折服于你并奉你为主。\n唯有深刻体悟不同躯壳的差异与共性，才能随心所欲地调配它们的本源。",
    "icon": "mem_skill_body_lock_medicine"
  },
  "mem_skill_instinct_hide_1": {
    "id": "mem_skill_instinct_hide_1",
    "x": 251,
    "y": -16,
    "connects": [
      "mem_skill_instinct_hide_2",
      "mem_skill_body_lock_corpse"
    ],
    "locks": [],
    "root": true,
    "isLock": false,
    "stringKey": "MEM_SKILL_INSTINCT_HIDE_1",
    "title": "隐藏本能一级",
    "desc": "非[怨灵]状态下的[兽化]不再被猪人等中立生物视作怪物而敌视；\n捕猎成功率累计+10个百分点，[捕猎姿态]移速由兽化常态的40%提升至60%；\n姿态下从目标背后180°半圆捕猎，成功率另+30个百分点；姿态下未锁定你的普通敌人索敌忽视概率由40%提高至50%。",
    "icon": "mem_skill_instinct_hide_1"
  },
  "mem_skill_instinct_hide_2": {
    "id": "mem_skill_instinct_hide_2",
    "x": 251,
    "y": 35,
    "connects": [
      "mem_skill_body_lock_medicine"
    ],
    "locks": [],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_SKILL_INSTINCT_HIDE_2",
    "title": "隐藏本能二级",
    "desc": "非[怨灵]状态下的[兽化]不会惊扰小动物；\n捕猎成功率累计+20个百分点，[捕猎姿态]移速由兽化常态的40%提升至80%；\n姿态下从目标背后180°半圆捕猎，成功率另+30个百分点；姿态下未锁定你的普通敌人索敌忽视概率由40%提高至60%。\n姿态下跳跃安全落地时，自动对3码内最近的可捕获目标发起一次捕获。",
    "icon": "mem_skill_instinct_hide_2"
  },
  "mem_skill_body_lock_corpse": {
    "id": "mem_skill_body_lock_corpse",
    "x": 251,
    "y": -55,
    "connects": [
      "mem_corpse_mastery"
    ],
    "locks": [],
    "root": false,
    "isLock": true,
    "stringKey": "MEM_SKILL_BODY_LOCK_CORPSE",
    "title": "觉醒条件",
    "desc": "前置要求：学习[幽灵体质]，并在[参点防腐剂三级]、[野兽体质]中任选一个\n【封印】亲手缝制66种不同的随身装备，或击杀6种因位面能量复生的生物（13种原版月亮变异与附身形态、2种友善随从本体或真正被暗影寄生复活的面具生物，不含[替身面具]替身生物、亮茄与明眼青蛙）。\n借由不断编织外物与剖析复生者的躯壳，你终将参透重塑死体的奥秘。",
    "icon": "mem_skill_body_lock_corpse"
  },
  "mem_corpse_mastery": {
    "id": "mem_corpse_mastery",
    "x": 251,
    "y": -92,
    "connects": [],
    "locks": [
      "mem_skill_body_lock_corpse"
    ],
    "root": false,
    "isLock": false,
    "stringKey": "MEM_CORPSE_MASTERY",
    "title": "死体精通",
    "desc": "允许由尸体复活的随从穿戴改变定位的[战术装备]（启迪之冠与贤者面具）；\n解锁[尸体防腐核心]制作配方，可改造坟墓、尸体、芒伊木与友善随从；\n改造后尸体保鲜更久、免疫位面寄生，且尸体撒盐回鲜与随从受治疗效果提升。",
    "icon": "mem_corpse_mastery"
  }
};
