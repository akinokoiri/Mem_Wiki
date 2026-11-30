// Second Person meta guidance data & real in-game lines (synced with mem_plus main/strings.lua & strings_en.lua, 2026-11-22).
// Tone rules (Mem-Lore 设定/第二人与终局Boss.md, updated 2026-11-30):
// - Relaxed "previous Mangem" voice on the player's side: natural player phrasing and light deadpan humor, never pushy or melodramatic.
// - Zero first-person pronouns ("我" / "I" / "me" / "my") and no weak subjective hedges ("感觉" / "认为" / "I think" / "I feel").
// - Never lies about mechanics; selectively omits costs and never defends itself when caught.
// - Display font: ZCOOL QingKe HuangYou (--ink-display), borderless, fade-in/out + warm-white shimmer only.

export const SECOND_PERSON_META = {
  storagePrefix: 'mem_wiki_sp_v1_',
  cues: {
    settings: {
      storageKey: 'cue_settings',
      zh: '并非那个唠唠叨叨的旁白，你不需要一直反着来。',
      en: 'Not one of those chatty narrators -- no need to do the opposite every time.',
    },
    detach: {
      storageKey: 'cue_detach',
      zh: '死前可以试试“紧急脱离”，总比被打得鼻青脸肿、还得满地捡东西强。',
      en: 'Try an "emergency eject" before going down -- beats getting roughed up and picking all your stuff off the ground.',
    },
    yue: {
      storageKey: 'cue_yue',
      zh: '前提是裂隙没开。要是顶着裂隙还帮它活过来……天上那帮“大人物”正盯着呢，它们肯定会做点什么的。',
      en: 'Assuming the rifts are closed. Help it pull through while the rifts are open, though... Those "big shots" up there are watching, and they will definitely try something.',
    },
  },
  table: {
    storageKey: 'table_revealed',
    summary: {
      zh: '展开查看全部 16 条「第二人」引导台词与触发条件',
      en: 'Expand all 16 Second Person guidance lines and triggers',
    },
    summaryNote: {
      zh: '含完整文案剧透',
      en: 'Contains full dialogue spoilers',
    },
    voiceConcealed: {
      zh: '看一遍也记不住的，还是把精力放在更重要的地方更好。',
      en: "You won't remember all this in one read anyway. Better save your energy for what actually matters.",
    },
    voiceRevealed: {
      zh: '买药也没几个人会盯着不良反应看的吧。',
      en: 'Nobody actually reads the side effects on the label anyway, right?',
    },
    revealAll: {
      zh: '展开全部「未明说」',
      en: 'Reveal all unsaid notes',
    },
    revealCellHint: {
      zh: '点击查看',
      en: 'Click to reveal',
    },
    replay: {
      zh: '重演第二人提示',
      en: 'Replay Second Person prompts',
    },
    headers: {
      zh: ['触发时机与条件', '性质', '显示位置', '高亮与聊天留存', '中文引导提示', '未明说'],
      en: ['Trigger Timing & Condition', 'Repeat', 'Position', 'Highlight & Chat Log', 'English Guidance Prompt', 'Left Unsaid'],
    },
    repeatLabel: {
      once: { zh: '一次性', en: 'Once' },
      repeatable: { zh: '可重复', en: 'Repeatable' },
    },
    noneLabel: '—',
  },
}

export const SECOND_PERSON_NODES = [
  {
    id: 'ghost_confirm',
    repeat: false,
    trigger: {
      zh: '按下灵魂出窍键进入 5 秒二次确认窗口',
      en: 'Press Detach key, entering the 5-second confirmation window',
    },
    position: { zh: '按键栏上方', en: 'Above key bar' },
    highlight: { zh: '高亮出窍键；入本地聊天', en: 'Highlights Detach key; logged to local chat' },
    line: {
      zh: '五秒内再按一次【出窍键】，第一次大家都会以为键坏了。',
      en: "Press [Detach key] again within five seconds. Everyone thinks the key's broken the first time.",
    },
    unsaid: {
      zh: '“大家”指的是谁。',
      en: 'Who "everyone" refers to.',
    },
  },
  {
    id: 'first_ghost_detach',
    repeat: false,
    trigger: {
      zh: '首次主动灵魂出窍化为鬼魂',
      en: 'First time becoming a ghost if done via voluntary Out of Body Experience (mutually exclusive with first normal death)',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '鬼魂态限定', en: 'Ghost state only' },
    line: {
      zh: '这次是死亡不掉落，去作祟尸体就能回来，而且复活不会有负面减益的。',
      en: 'Keep-inventory death this time — haunt your corpse to come back, with no revival debuffs.',
    },
    unsaid: {
      zh: '主动出窍仍会留下灵魂裂痕（默认 +25%，按难度预设）。',
      en: "Voluntary detachment still adds Soul Rift on death (+25% on default difficulty, subject to the Soul Wall skill's immunity and the 75% death-rift cap), even though reviving from it adds no new Soul Shock.",
    },
  },
  {
    id: 'first_ghost_normal',
    repeat: false,
    trigger: {
      zh: '首次常规死亡变成鬼魂',
      en: 'First time becoming a ghost if done via normal death (mutually exclusive with first voluntary detachment)',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '鬼魂态限定', en: 'Ghost state only' },
    line: {
      zh: '找一具你的尸体，作祟它，你就能如闪电般归来。',
      en: "Find one of your corpses and haunt it, and you'll be back in a flash.",
    },
    unsaid: {
      zh: '常规死亡复活后会附带灵魂震荡与灵魂裂痕。',
      en: "Normal death adds Soul Rift (subject to the Soul Wall skill's immunity and the 75% death-rift cap), and reviving from it inflicts Soul Shock (Perfect Revival clears Shock, and grave revival adds no new Shock).",
    },
  },
  {
    id: 'revive_offer',
    repeat: false,
    trigger: {
      zh: '变成鬼魂时由服务端发起，有效窗口 13 秒（单次展示上限 6 秒）；若同次变鬼先实际显示了首条鬼魂提示，则在其结束后顺延 0.6 秒出现；需已绑定复活键且尚未启动死亡回归',
      en: 'Offered by the server on becoming a ghost with a 13s validity window (capped at 6s display); delayed 0.6s after the first ghost prompt finishes if that prompt actually displayed; requires a bound Revive key and Death Return not yet started',
    },
    position: { zh: '按键栏上方', en: 'Above key bar' },
    highlight: { zh: '高亮复活键；入本地聊天', en: 'Highlights Revive key; logged to local chat' },
    line: {
      zh: '复活前按【复活键】吧，按下后十秒内复活会有复活增益。',
      en: 'Press [Revive key] before reviving — coming back within ten seconds gives you a revival buff.',
    },
    unsaid: {
      zh: '触发后进入长冷却（默认 7 天）。',
      en: 'Triggers a long cooldown (7 days by default).',
    },
  },
  {
    id: 'revive_started',
    repeat: false,
    trigger: {
      zh: '按下复活键进入 10 秒选点／复活窗口',
      en: 'Press Revive key, entering the 10-second revival window',
    },
    position: { zh: '按键栏上方', en: 'Above key bar' },
    highlight: { zh: '高亮复活键；入本地聊天', en: 'Highlights Revive key; logged to local chat' },
    line: {
      zh: '就是现在，得快点找个机会复活！',
      en: "Now's the time — find a way to revive fast!",
    },
    unsaid: null,
  },
  {
    id: 'first_detach_later',
    repeat: false,
    trigger: {
      zh: '常规死亡过且残留灵魂震荡已恢复后，首次主动灵魂出窍',
      en: 'First voluntary detachment after an earlier normal death, once any lingering Soul Shock has cleared',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '提示主动出窍收益', en: 'Hints at voluntary detachment upside' },
    line: {
      zh: '自己出窍是死亡不掉落，而且复活不会有负面减益的。',
      en: "Detaching yourself keeps your inventory, and coming back won't leave any debuffs.",
    },
    unsaid: {
      zh: '仍会增加灵魂裂痕；且始终不提裂痕可用灵魂池修补。',
      en: 'Still adds Soul Rift on death (unless blocked by the Soul Wall skill or already at the 75% death-rift cap), and never mentions that rifts can be mended via the Soul Pool.',
    },
  },
  {
    id: 'tent_haunt',
    repeat: false,
    trigger: {
      zh: '从第 2 次变鬼起有资格触发，未成功展示前后续变鬼仍会重试',
      en: 'Eligible from the 2nd time becoming a ghost onward; retries on subsequent ghost entries until actually shown',
    },
    position: { zh: '屏幕上中次位', en: 'Upper-center sub' },
    highlight: { zh: '鬼魂态限定；未转化凶宅前配合 40 码房舍微光', en: "Ghost state only; pairs with 40-unit shelter shimmer until a Fox's Murder House is converted" },
    line: {
      zh: '顺带一提，帐篷也能作祟，祟完就能当复活点了。',
      en: 'By the way, tents can be haunted too. Once haunted, they work as a respawn point.',
    },
    unsaid: {
      zh: '帐篷会变为狐狸的凶宅：在里面睡觉会持续掉理智，且对同服其他角色也有影响。',
      en: "Converts the tent into a Fox's Murder House, draining Sanity during sleep and affecting other players as well.",
    },
  },
  {
    id: 'corpse_butchered',
    repeat: false,
    trigger: {
      zh: '首次拆解芒芒的尸体掉落尸块',
      en: "First time dismantling Mangem's Corpse into body parts",
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '高亮电锯物品格；入本地聊天', en: 'Highlights Dreadsaw slot; logged to local chat' },
    line: {
      zh: '电锯也能切别的肉。',
      en: 'The Dreadsaw works on other meat, too.',
    },
    unsaid: {
      zh: '切出来的是小肉（对芒芒肢体同样有效）。',
      en: "Cuts them down into Morsels (including Mangem's body parts).",
    },
  },
  {
    id: 'parasite_confirmed',
    repeat: true,
    trigger: {
      zh: '尸体正式触发月亮／暗影位面寄生转化',
      en: 'Corpse formally triggers Lunar/Shadow Planar Parasitism transformation',
    },
    position: { zh: '固定目标槽 (400, −390)', en: 'Fixed target slot (400, −390)' },
    highlight: { zh: '40 码内目标微光／离屏边缘路标', en: 'Target shimmer (≤40 units) / off-screen edge indicator' },
    line: {
      zh: '尸体被寄生了。拆掉就可以，最好快一点。',
      en: 'Your corpse is infested. Dismantling it will do. Sooner would be better.',
    },
    unsaid: {
      zh: '不及时处理会转化出敌对 Boss；升级后的尸体防腐核心也能驱散寄生。',
      en: 'Shadow parasitism starts a 7-second interruptible countdown (if Planar Lockdown is active when it expires, the corpse is destroyed into Nightmare Fuel, a Morsel, and Bone Shards instead of reviving Mangmire), while on the Lunar path an Incursive Gestalt spawns and can infest the corpse as soon as it arrives (if Planar Lockdown is active on entry, it likewise destroys the corpse into Nightmare Fuel, a Morsel, and Bone Shards instead of spawning Mangelune); dismantle it or use a Corpse Embalming Core on the infested corpse to purge it.',
    },
  },
  {
    id: 'parasite_high_risk',
    repeat: false,
    trigger: {
      zh: '非位面封锁期放置尸体设计图，且环境修正后的月亮与暗影寄生概率之和 ≥ 35%',
      en: "Placing a Mangem's Corpse Blueprint outside Planar Lockdown with adjusted Lunar + Shadow parasitism risk ≥ 35%",
    },
    position: { zh: '屏幕上中次位', en: 'Upper-center sub' },
    highlight: { zh: '40 码内高亮设计图／离屏边缘路标', en: 'Blueprint shimmer (≤40 units) / off-screen edge indicator' },
    line: {
      zh: '这地方风水不太好，尸体很容易被寄生。',
      en: 'Bad feng shui here — a corpse is likely to get infested.',
    },
    unsaid: {
      zh: '寄生后会从尸体中孕育出月亮或暗影 Boss。',
      en: 'Shadow parasitism starts a 7-second interruptible countdown (destroyed into Nightmare Fuel, a Morsel, and Bone Shards if Planar Lockdown is active at expiry) before reviving Mangmire, while on the Lunar path an Incursive Gestalt spawns and can infest the corpse on arrival (likewise destroying it into Nightmare Fuel, a Morsel, and Bone Shards if Planar Lockdown is active on entry) to revive Mangelune; parasitism confirmation or resolution for that same corpse dismisses this warning.',
    },
  },
  {
    id: 'shade_pickup',
    repeat: false,
    trigger: {
      zh: '首次将三种虚影／先驱材料之一拿起至鼠标（成为活动物品）',
      en: 'First time picking up one of the three Gestalt/Herald materials onto the cursor (active item)',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '按物品分 3 变体；入本地聊天', en: '3 item variants; logged to local chat' },
    variants: {
      zh: [
        { label: '被侵蚀的虚影（旧档遗留）', text: '这个可以交给尸体。' },
        { label: '被囚禁的虚影', text: '这个可以交给尸体，或者植物。' },
        { label: '无主的先驱', text: '这个可以交给尸体，或者面具。' },
      ],
      en: [
        { label: 'Corrupted Gestalt (legacy save)', text: 'You can give this to a corpse.' },
        { label: 'Imprisoned Gestalt', text: 'You can give this to a corpse. Or a plant.' },
        { label: 'Hostless Herald', text: 'You can give this to a corpse. Or a mask.' },
      ],
    },
    unsaid: {
      zh: '会复活出对应的 Boss 随从；它刻意不提这些材料也能用来升级电锯惊魂。',
      en: 'Revives a boss follower; deliberately omits that these materials also upgrade the Dreadsaw.',
    },
  },
  {
    id: 'pet_slots_full',
    repeat: false,
    trigger: {
      zh: '随从满编时继续给予复活材料被拒',
      en: 'Giving revival material rejected at full follower cap',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '入本地聊天', en: 'Logged to local chat' },
    line: {
      zh: '随从位满了，拿墓碑多埋一具尸体就能扩编。',
      en: 'Follower slots are full. Bury another corpse under a tombstone to make room.',
    },
    unsaid: null,
  },
  {
    id: 'grave_usage',
    repeat: false,
    trigger: {
      zh: '首次埋出芒芒的坟墓',
      en: "First time you bury a corpse to create Mangem's Grave",
    },
    position: { zh: '屏幕上中次位', en: 'Upper-center sub' },
    highlight: { zh: '高亮坟墓；入本地聊天', en: 'Highlights grave; logged to local chat' },
    line: {
      zh: '一座坟顶一个随从位，变鬼了也能拿它当复活点。',
      en: "Each grave adds a follower slot, and doubles as a respawn point when you're a ghost.",
    },
    unsaid: {
      zh: '未点出落叶归根时，作祟坟墓复活会直接毁掉坟墓；也未提及地图传送。',
      en: 'Without Fallen Leaves Return to Roots, haunting a grave to revive destroys it; map teleporting is also left unmentioned.',
    },
  },
  {
    id: 'understudy_pickup',
    repeat: false,
    trigger: {
      zh: '首次获得替身面具进入物品栏',
      en: "First time obtaining an Understudy's Masque into inventory",
    },
    position: { zh: '屏幕上中次位', en: 'Upper-center sub' },
    highlight: { zh: '高亮替身面具格；入本地聊天', en: "Highlights Understudy's Masque slot; logged to local chat" },
    line: {
      zh: '面具的力量可以平分于其他面具。',
      en: "A mask's power can be shared evenly with other masks.",
    },
    unsaid: null,
  },
  {
    id: 'understudy_full',
    repeat: false,
    trigger: {
      zh: '替身生物已达上限（默认 10 只，随「替身面具：宿主上限」配置）时继续给予面具被拒',
      en: 'Giving a mask rejected at the Understudy cap (default 10, configurable via Understudy: Max Hosts)',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '入本地聊天', en: 'Logged to local chat' },
    line: {
      zh: '最多带十个替身，想换人的话，先从别人脸上摘一张下来。',
      en: 'Ten understudies at most. To swap one out, peel a mask off someone first.',
    },
    unsaid: {
      zh: '主动摘下面具会立刻杀死该替身生物并消耗 1 次耐久。',
      en: 'Removing a mask immediately kills that understudy creature and consumes 1 durability.',
    },
  },
  {
    id: 'understudy_overflow',
    repeat: false,
    trigger: {
      zh: '已有替身生物归队、超出上限（默认 10 只，随「替身面具：宿主上限」配置）时被自动摘下面具并死亡',
      en: 'Returning Understudy creature pushes total past the cap (default 10, configurable via Understudy: Max Hosts) and is unmasked and killed',
    },
    position: { zh: '屏幕上中主位', en: 'Upper-center main' },
    highlight: { zh: '入本地聊天', en: 'Logged to local chat' },
    line: {
      zh: '替身超过十个了，后回来的留不下，面具和命一起丢。',
      en: "Past ten understudies, the last ones back can't stay — they lose their mask and their life.",
    },
    unsaid: null,
  },
]

// Collects every character rendered in the Second Person display face (--ink-display)
// so production font subsetting (scripts/wiki-fonts.mjs) never drops a glyph.
export function secondPersonDisplayText() {
  const { cues, table } = SECOND_PERSON_META
  return [
    cues.settings.zh,
    cues.settings.en,
    cues.detach.zh,
    cues.detach.en,
    cues.yue.zh,
    cues.yue.en,
    table.voiceConcealed.zh,
    table.voiceConcealed.en,
    table.voiceRevealed.zh,
    table.voiceRevealed.en,
  ].join('')
}
