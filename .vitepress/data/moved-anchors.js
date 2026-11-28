// Generalized moved-anchor registry for Mem-Wiki (Plan B · 16 pages).
// Supports cross-page deep-link forwarding for any `/mechanics/<page>` (and `/en/mechanics/<page>`)
// as well as same-page anchor renames (e.g. `statuses#def-闪耀刻印` -> `statuses#def-闪萤`).
// Entries with `fallback` resolve directly to `page` once that split page exists, and safely
// land on `fallback` while Phase 2 splits are still in progress (never 2-hop, never 404).

export const movedAnchorsByPage = {
  enemies: {
    '-2': { page: 'yue-pet', fallback: 'followers' },
    '-3': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-三个灵魂': 'shadowmem',
    'def-三连击': 'yue',
    'def-位面实体降格': 'yue',
    'def-先驱意志': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-光辉意志': { page: 'yue-pet', fallback: 'followers' },
    'def-冲刺': 'shadowmem',
    'def-劈砍': 'shadowmem',
    'def-友善的沐尹荒': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-友善的芒伊月': { page: 'yue-pet', fallback: 'followers' },
    'def-友善的荒尹沐': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-友善随从': 'followers',
    'def-启迪强化': 'yue',
    'def-启迪陷阱空袭': 'yue',
    'def-启迪陷阱阵列': { page: 'yue', anchor: 'def-启迪袭击阵列' },
    'def-天基激光': 'yue',
    'def-工作命令': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-战斗': { page: 'yue-pet', fallback: 'followers' },
    'def-战斗(友善的荒尹沐)': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-收回': { page: 'yue-pet', anchor: 'def-蒙召', fallback: 'followers' },
    'def-敌意虚影·启迪': { page: 'yue', anchor: 'def-常规型敌意虚影-耀斑' },
    'def-暗影位面寄生': 'shadowmem',
    'def-暗影负载': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-月亮位面寄生': 'yue',
    'def-月亮装备': { page: 'yue-pet', fallback: 'followers' },
    'def-月光灼烧': 'yue',
    'def-月能激光': 'yue',
    'def-月能灼烧伤害': 'yue',
    'def-极限催眠': 'yue',
    'def-横扫': 'shadowmem',
    'def-沐尹荒': 'shadowmem',
    'def-注能消耗': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-编织梦魇': 'shadowmem',
    'def-芒伊月': 'yue',
    'def-荒尹沐': 'shadowmem',
    'def-虚影侵蚀区': 'yue',
    'def-虚影轰炸区': 'yue',
    'def-被侵蚀的虚影': 'shadowmem',
    'def-被囚禁的虚影': 'yue',
    'def-解散': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-跳劈': 'yue',
    'def-身体(友善的荒尹沐)': { page: 'shadowmem-pet', fallback: 'followers' },
    'def-近战反击': 'yue',
    'def-闪耀刻印': { page: 'statuses', anchor: 'def-闪萤', fallback: 'shadowmem' },
    'follower-lifecycle': 'followers',
    'moon-attributes': 'yue',
    'moon-common-rules': 'yue',
    'moon-health-settings': 'yue',
    'moon-order-66': 'yue',
    'moon-p1-1': 'yue',
    'moon-p1-2': 'yue',
    'moon-p1-3': 'yue',
    'moon-p1-4': 'yue',
    'moon-p2-1': 'yue',
    'moon-p2-2': 'yue',
    'moon-p2-3': 'yue',
    'moon-scorched-earth': 'yue',
    'moon-settings': 'yue',
    'moon-total-war': 'yue',
    'moon-transition': 'yue',
    'p1-阶段-同步率100': 'shadowmem',
    'p1-阶段-轰炸信标': { page: 'yue', anchor: 'p1-虚影侵蚀区' },
    'p2-阶段-女王馈赠': 'shadowmem',
    'p2-阶段-背叛月光': 'yue',
    'shadow-attributes': 'shadowmem',
    'shadow-p1-1': 'shadowmem',
    'shadow-p1-2': 'shadowmem',
    'shadow-p2-roles': 'shadowmem',
    'shadow-pet-attributes': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-body-behavior': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-care': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-combat': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-costs': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-empower': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-feedback': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-minion-behavior': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-roles': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-settings': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-summon': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-pet-upgrades': { page: 'shadowmem-pet', fallback: 'followers' },
    'shadow-settings': 'shadowmem',
    'shadow-soul-echo': 'shadowmem',
    'shadow-transition': 'shadowmem',
    'yue-pet-attributes': { page: 'yue-pet', fallback: 'followers' },
    'yue-pet-care': { page: 'yue-pet', fallback: 'followers' },
    'yue-pet-combat': { page: 'yue-pet', fallback: 'followers' },
    'yue-pet-orbital': { page: 'yue-pet', fallback: 'followers' },
    'yue-pet-settings': { page: 'yue-pet', fallback: 'followers' },
    'yue-pet-supply': { page: 'yue-pet', fallback: 'followers' },
    'yue-pet-upgrades': { page: 'yue-pet', fallback: 'followers' },
    '不死暗影': 'yue',
    '人偶武装': { page: 'yue-pet', fallback: 'followers' },
    '人偶武装·收集': { page: 'shadowmem-pet', fallback: 'followers' },
    '位面实体涟漪': { page: 'yue-pet', fallback: 'followers' },
    '先驱意志': { page: 'shadowmem-pet', fallback: 'followers' },
    '光辉意志': { page: 'yue-pet', fallback: 'followers' },
    '其他机制': 'shadowmem',
    '利用月光的野兽': 'yue',
    '友善的沐尹荒': { page: 'shadowmem-pet', fallback: 'followers' },
    '友善的芒伊月': { page: 'yue-pet', fallback: 'followers' },
    '友善的荒尹沐': { page: 'shadowmem-pet', fallback: 'followers' },
    '合围与补充影子': 'shadowmem',
    '同源继承': { page: 'yue-pet', fallback: 'followers' },
    '同源继承-1': { page: 'shadowmem-pet', fallback: 'followers' },
    '启迪强化': 'yue',
    '启迪陷阱阵列': 'yue',
    '尸骸修复': { page: 'yue-pet', fallback: 'followers' },
    '尸骸修复-1': { page: 'shadowmem-pet', fallback: 'followers' },
    '恢复与接头': 'shadowmem',
    '摸鱼-默认状态': { page: 'shadowmem-pet', fallback: 'followers' },
    '敌意虚影·启迪': 'yue',
    '明哲保身·强化': { page: 'yue-pet', fallback: 'followers' },
    '月光注能-近战转换': { page: 'yue-pet', fallback: 'followers' },
    '死亡': { page: 'yue-pet', fallback: 'followers' },
    '死亡-1': { page: 'shadowmem-pet', fallback: 'followers' },
    '死亡掉落': 'yue',
    '沐尹荒': 'shadowmem',
    '灵魂掌握': { page: 'shadowmem-pet', fallback: 'followers' },
    '特殊机制-战时补给': 'yue',
    '特殊机制-灵魂驾驭': 'shadowmem',
    '特殊机制-编织生命': 'shadowmem',
    '编织梦魇': 'shadowmem',
    '芒伊月': 'yue',
    '芒伊月衍生': 'yue',
    '荒尹沐': 'shadowmem',
    '荒尹沐-死亡': 'shadowmem',
    '荒尹沐衍生': 'shadowmem',
    '虚弱状态-·-10-秒': 'yue',
    '被侵蚀的虚影': 'shadowmem',
    '被囚禁的虚影': 'yue',
    '身体-友善的荒尹沐': { page: 'shadowmem-pet', fallback: 'followers' },
    '轮盘菜单': { page: 'yue-pet', fallback: 'followers' },
    '轮盘菜单-1': { page: 'shadowmem-pet', fallback: 'followers' },
    '远程攻击模式-默认': { page: 'yue-pet', fallback: 'followers' },
    '随从-友善随从': 'followers',
    '随从工作模式': { page: 'shadowmem-pet', fallback: 'followers' },
    '面具生物': { page: 'shadowmem-pet', fallback: 'followers' },
    '鬼火传递': 'shadowmem',
  },

  // Anchors moving out of /mechanics/followers into yue-pet & shadowmem-pet (Phase 2-C).
  followers: {
    '-2': 'yue-pet',
    '-3': 'shadowmem-pet',
    'yue-pet-attributes': 'yue-pet',
    'yue-pet-care': 'yue-pet',
    'yue-pet-combat': 'yue-pet',
    'yue-pet-orbital': 'yue-pet',
    'yue-pet-settings': 'yue-pet',
    'yue-pet-supply': 'yue-pet',
    'yue-pet-upgrades': 'yue-pet',
    '光辉意志': 'yue-pet',
    'def-光辉意志': 'yue-pet',
    'def-友善的芒伊月': 'yue-pet',
    '友善的芒伊月': 'yue-pet',
    'def-收回': { page: 'yue-pet', anchor: 'def-蒙召' },
    'def-战斗': 'yue-pet',
    'def-月亮装备': 'yue-pet',
    'def-注能消耗': 'shadowmem-pet',
    '人偶武装': 'yue-pet',
    '位面实体涟漪': 'yue-pet',
    '同源继承': 'yue-pet',
    '尸骸修复': 'yue-pet',
    '明哲保身·强化': 'yue-pet',
    '月光注能-近战转换': 'yue-pet',
    '死亡': 'yue-pet',
    '轮盘菜单': 'yue-pet',
    '远程攻击模式-默认': 'yue-pet',
    'shadow-pet-attributes': 'shadowmem-pet',
    'shadow-pet-body-behavior': 'shadowmem-pet',
    'shadow-pet-care': 'shadowmem-pet',
    'shadow-pet-combat': 'shadowmem-pet',
    'shadow-pet-costs': 'shadowmem-pet',
    'shadow-pet-empower': 'shadowmem-pet',
    'shadow-pet-feedback': 'shadowmem-pet',
    'shadow-pet-minion-behavior': 'shadowmem-pet',
    'shadow-pet-roles': 'shadowmem-pet',
    'shadow-pet-settings': 'shadowmem-pet',
    'shadow-pet-summon': 'shadowmem-pet',
    'shadow-pet-upgrades': 'shadowmem-pet',
    '先驱意志': 'shadowmem-pet',
    'def-先驱意志': 'shadowmem-pet',
    'def-友善的荒尹沐': 'shadowmem-pet',
    '友善的荒尹沐': 'shadowmem-pet',
    'def-友善的沐尹荒': 'shadowmem-pet',
    '友善的沐尹荒': 'shadowmem-pet',
    'def-身体(友善的荒尹沐)': 'shadowmem-pet',
    '身体-友善的荒尹沐': 'shadowmem-pet',
    'def-工作命令': 'shadowmem-pet',
    'def-战斗(友善的荒尹沐)': 'shadowmem-pet',
    'def-解散': 'shadowmem-pet',
    'def-暗影负载': 'shadowmem-pet',
    '随从工作模式': 'shadowmem-pet',
    '人偶武装·收集': 'shadowmem-pet',
    '同源继承-1': 'shadowmem-pet',
    '尸骸修复-1': 'shadowmem-pet',
    '摸鱼-默认状态': 'shadowmem-pet',
    '灵魂掌握': 'shadowmem-pet',
    '死亡-1': 'shadowmem-pet',
    '轮盘菜单-1': 'shadowmem-pet',
    '面具生物': 'shadowmem-pet',
  },

  // Anchors moving out of /mechanics/items into /mechanics/equipment (Phase 2-B).
  items: {
    '_3-装备': 'equipment',
    '封印项圈': 'equipment',
    'def-封印项圈': 'equipment',
    'def-封印项圈lv1': { page: 'equipment', anchor: 'def-封印项圈' },
    'def-封印项圈lv2': { page: 'equipment', anchor: 'def-封印项圈' },
    'def-封印项圈lv3': { page: 'equipment', anchor: 'def-封印项圈' },
    'def-封印项圈lv3·暗': { page: 'equipment', anchor: 'def-恐惧具象·封印项圈' },
    'def-封印项圈lv4·暗': { page: 'equipment', anchor: 'def-恐惧具象·封印项圈' },
    'def-封印项圈lv3·月': { page: 'equipment', anchor: 'def-封印项圈-凝神' },
    'def-封印项圈lv4·月': { page: 'equipment', anchor: 'def-封印项圈-凝神' },
    'def-暗项圈': { page: 'equipment', anchor: 'def-恐惧具象·封印项圈' },
    'def-月项圈': { page: 'equipment', anchor: 'def-封印项圈-凝神' },
    '物品栏与装备继承': 'equipment',
    'lv4-暗项圈与月项圈': 'equipment',
    '电锯惊魂': 'equipment',
    'def-电锯惊魂': 'equipment',
    '电锯升级': 'equipment',
    '特殊工作模式': 'equipment',
    'def-刻印形态': 'equipment',
    'def-电锯轰鸣': 'equipment',
    '分头行动': 'equipment',
    'def-分头行动': 'equipment',
    'def-别捣鼓了，回来！': 'equipment',
    'def-芒式·修补': { page: 'items', anchor: 'def-芒式修补' },
    'def-芒式修补工具': { page: 'items', anchor: 'def-芒式修补' },
  },

  equipment: {
    'def-月项圈': { page: 'equipment', anchor: 'def-封印项圈-凝神' },
    'def-封印项圈lv3·月': { page: 'equipment', anchor: 'def-封印项圈-凝神' },
    'def-封印项圈lv4·月': { page: 'equipment', anchor: 'def-封印项圈-凝神' },
    'def-暗项圈': { page: 'equipment', anchor: 'def-恐惧具象·封印项圈' },
    'def-封印项圈lv3·暗': { page: 'equipment', anchor: 'def-恐惧具象·封印项圈' },
    'def-封印项圈lv4·暗': { page: 'equipment', anchor: 'def-恐惧具象·封印项圈' },
  },

  // Anchors moving out of /mechanics/settings into /mechanics/interface (Phase 2-D).
  settings: {
    '界面显示与音效': 'interface',
    '跳跃操作与保护': 'interface',
  },

  // Same-page term renames on /mechanics/statuses (Phase 2-B).
  statuses: {
    'def-闪耀刻印': { page: 'statuses', anchor: 'def-闪萤' },
    '闪耀刻印': { page: 'statuses', anchor: 'def-闪萤' },
    'def-暗影臣民': { page: 'statuses', anchor: 'def-理智反转' },
    '暗影臣民': { page: 'statuses', anchor: 'def-理智反转' },
    'def-兽化身躯': { page: 'statuses', anchor: 'def-兽化状态' },
    'def-怨灵身躯': { page: 'statuses', anchor: 'def-怨灵状态' },
    'def-芒伊月近战模式': { page: 'statuses', anchor: 'def-芒伊月：近战模式' },
  },

  core: {
    'def-怨灵魂火环': { page: 'core', anchor: 'def-怨灵光轮' },
  },

  skilltree: {
    'def-技能觉醒': { page: 'skilltree', anchor: 'def-技能局内觉醒' },
  },

  yue: {
    'p1-阶段-轰炸信标': { page: 'yue', anchor: 'p1-虚影侵蚀区' },
    'def-启迪陷阱阵列': { page: 'yue', anchor: 'def-启迪袭击阵列' },
    'def-W.A.R.B.I.S.盔甲·过载': { page: 'yue', anchor: 'def-W.A.R.B.I.S.盔甲-过载' },
    'def-W.A.R.B.I.S.盔甲·启迪': { page: 'yue', anchor: 'def-W.A.R.B.I.S.盔甲-过载' },
    'def-月光龙鳞甲·碎晶': { page: 'yue', anchor: 'def-月光龙鳞甲-碎晶' },
    'def-月光龙鳞甲·启迪': { page: 'yue', anchor: 'def-月光龙鳞甲-碎晶' },
    'def-常规型敌意虚影·耀斑': { page: 'yue', anchor: 'def-常规型敌意虚影-耀斑' },
    'def-敌意虚影·启迪': { page: 'yue', anchor: 'def-常规型敌意虚影-耀斑' },
  },

  'yue-pet': {
    'def-收回': { page: 'yue-pet', anchor: 'def-蒙召' },
    'def-增援型敌意虚影·耀斑': { page: 'yue-pet', anchor: 'def-增援型敌意虚影-耀斑' },
    'def-W.A.R.B.I.S.盔甲·加速': { page: 'yue-pet', anchor: 'def-W.A.R.B.I.S.盔甲-加速' },
    'def-亮茄盔甲·侵袭': { page: 'yue-pet', anchor: 'def-亮茄盔甲-侵袭' },
  },
}

// Backward-compatible flat map for legacy callers.
export const enemiesMovedAnchors = Object.fromEntries(
  Object.entries(movedAnchorsByPage.enemies).map(([anchor, target]) => [
    anchor,
    typeof target === 'string' ? target : target.page,
  ])
)

/**
 * Resolve a moved or renamed anchor for any `/mechanics/<page>` (or `/en/mechanics/<page>`).
 * Returns the destination URL path+hash (e.g. `/mechanics/yue-pet#def-光辉意志`), or `null`
 * if no redirect applies.
 *
 * @param {string} pathname Current URL pathname
 * @param {string} hash Current URL hash (including leading `#`)
 * @param {{ hasElement?: (id: string) => boolean, availablePages?: Set<string> | null }} [options]
 */
export function resolveMovedAnchor(pathname, hash, options = {}) {
  if (!pathname || !hash || !hash.startsWith('#')) return null
  const match = pathname.match(/^(.*\/mechanics\/)([^/]+?)(\.html)?$/)
  if (!match) return null

  const [, prefix, currentPage, suffix = ''] = match
  const pageTable = movedAnchorsByPage[currentPage]
  if (!pageTable) return null

  let anchor
  try {
    anchor = decodeURIComponent(hash.slice(1))
  } catch {
    return null
  }
  if (!anchor || !Object.hasOwn(pageTable, anchor)) return null

  const { hasElement, availablePages = null } = options
  if (typeof hasElement === 'function' && hasElement(anchor)) return null

  const entry = pageTable[anchor]
  let destPage = typeof entry === 'string' ? entry : entry.page
  let destAnchor = typeof entry === 'string' ? anchor : (entry.anchor || anchor)

  if (availablePages && !availablePages.has(destPage)) {
    if (typeof entry === 'object' && entry.fallback && availablePages.has(entry.fallback)) {
      destPage = entry.fallback
      destAnchor = anchor
    } else {
      return null
    }
  }

  // Avoid redirecting to the exact same page and anchor.
  if (destPage === currentPage && destAnchor === anchor) return null

  // For same-page renames, only redirect if the new anchor is actually present when checked.
  if (destPage === currentPage && typeof hasElement === 'function' && !hasElement(destAnchor)) {
    return null
  }

  const encodedHash = destAnchor === anchor ? hash : `#${encodeURIComponent(destAnchor)}`
  return `${prefix}${destPage}${suffix}${encodedHash}`
}
