// Single source of truth for Mem-Wiki navigation (Plan B · 16 pages, 5 groups, max 2 levels).
// Both Chinese (`root`) and English (`/en/`) nav and sidebar are generated from this table
// so bilingual labels and page links never drift apart.

export const PLAN_B_SIDEBAR_GROUPS = [
  {
    id: 'start',
    zh: '开始',
    en: 'Start Here',
    items: [
      { slug: 'quick-start', zh: '极速上手', en: 'Quick Start' },
      { slug: 'whats-new', zh: '大更新导览', en: "What's New" },
    ],
  },
  {
    id: 'character',
    zh: '角色',
    en: 'Character',
    items: [
      { slug: 'core', zh: '角色机制', en: 'Character Mechanics' },
      { slug: 'equipment', zh: '核心装备', en: 'Equipment' },
      { slug: 'items', zh: '物品与料理', en: 'Items & Food' },
      { slug: 'statuses', zh: '状态效果', en: 'Status Effects' },
      { slug: 'skilltree', zh: '技能树', en: 'Skill Tree' },
    ],
  },
  {
    id: 'bosses',
    zh: 'Boss 与敌人',
    en: 'Bosses & Enemies',
    items: [
      { slug: 'enemies', zh: '位面寄生与敌人', en: 'Parasitism & Enemies' },
      { slug: 'yue', zh: '芒伊月', en: 'Mangelune' },
      { slug: 'shadowmem', zh: '荒尹沐', en: 'Mangmire' },
    ],
  },
  {
    id: 'followers',
    zh: '随从与盟友',
    en: 'Followers & Allies',
    items: [
      { slug: 'followers', zh: '友善随从总览', en: 'Followers Overview' },
      { slug: 'yue-pet', zh: '友善芒伊月与引导信标', en: 'Friendly Mangelune & Guidance Beacon' },
      { slug: 'shadowmem-pet', zh: '友善荒尹沐与魂魄棋手', en: 'Friendly Mangmire & Soul Chessmaster' },
      { slug: 'symbionts', zh: '共生亮茄与替身面具', en: "Symbiotic Brightshade & Understudy's Masque" },
    ],
  },
  {
    id: 'settings',
    zh: '设置',
    en: 'Settings',
    items: [
      { slug: 'interface', zh: '界面、按键与引导', en: 'Interface, Keys & Guide' },
      { slug: 'settings', zh: '开服配置', en: 'Server Settings' },
    ],
  },
]

const linkFor = (slug, english) => `${english ? '/en' : ''}/mechanics/${slug}`

const isAvailable = (slug, existingPages) => !existingPages || existingPages.has(slug)

/**
 * Generate the VitePress sidebar array (5 groups, max 2 levels) from the single Plan B table.
 * When `existingPages` is supplied, pages not yet created on disk are omitted so there are
 * never dead links during phased rollout.
 */
export function buildSidebar({ english = false, existingPages = null } = {}) {
  const key = english ? 'en' : 'zh'
  return PLAN_B_SIDEBAR_GROUPS
    .map(group => ({
      text: group[key],
      items: group.items
        .filter(item => isAvailable(item.slug, existingPages))
        .map(item => ({
          text: item[key],
          link: linkFor(item.slug, english),
        })),
    }))
    .filter(group => group.items.length > 0)
}

/**
 * Generate the VitePress top nav bar (≤5 top-level entries, matching IA Audit R1).
 */
export function buildNav({ english = false, existingPages = null } = {}) {
  const key = english ? 'en' : 'zh'
  const pick = (slugs) => {
    const flat = PLAN_B_SIDEBAR_GROUPS.flatMap(g => g.items)
    return slugs
      .filter(slug => isAvailable(slug, existingPages))
      .map(slug => flat.find(item => item.slug === slug))
      .filter(Boolean)
      .map(item => ({ text: item[key], link: linkFor(item.slug, english) }))
  }

  const startItems = pick(['quick-start', 'whats-new'])
  const characterItems = pick(['core', 'equipment', 'items', 'statuses'])
  const creatureItems = pick(['enemies', 'yue', 'shadowmem', 'followers', 'yue-pet', 'shadowmem-pet', 'symbionts'])
  const settingsItems = pick(['interface', 'settings'])

  const nav = [
    { text: english ? 'Home' : '首页', link: english ? '/en/' : '/' },
  ]

  if (startItems.length === 1) {
    nav.push(startItems[0])
  } else if (startItems.length > 1) {
    nav.push({ text: english ? 'Start' : '上手', items: startItems })
  }

  const referenceGroups = []
  if (characterItems.length) {
    referenceGroups.push({ text: english ? 'Character' : '角色', items: characterItems })
  }
  if (creatureItems.length) {
    referenceGroups.push({ text: english ? 'Creatures' : '生物', items: creatureItems })
  }
  if (referenceGroups.length) {
    nav.push({ text: english ? 'Reference' : '资料', items: referenceGroups })
  }

  if (isAvailable('skilltree', existingPages)) {
    nav.push({
      text: english ? 'Skill Tree' : '技能树',
      link: linkFor('skilltree', english),
    })
  }

  if (settingsItems.length === 1) {
    nav.push(settingsItems[0])
  } else if (settingsItems.length > 1) {
    nav.push({ text: english ? 'Settings' : '设置', items: settingsItems })
  }

  return nav
}
