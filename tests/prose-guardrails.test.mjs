import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('..', import.meta.url))

function walkFiles(dir, predicate) {
  const results = []
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry)
    const stat = statSync(fullPath)
    if (stat.isDirectory()) {
      results.push(...walkFiles(fullPath, predicate))
    } else if (predicate(fullPath)) {
      results.push(fullPath)
    }
  }
  return results
}

const zhMarkdownFiles = walkFiles(path.join(rootDir, 'mechanics'), f => f.endsWith('.md'))
const componentFiles = walkFiles(path.join(rootDir, '.vitepress', 'theme', 'components'), f => f.endsWith('.vue'))
const copyDataFiles = [
  'skilltree.js',
  'skill-presentation.js',
  'term-previews.js',
  'ui-en.js',
].map(name => path.join(rootDir, '.vitepress', 'data', name))

function collectViolations(files, patterns) {
  const hits = []
  for (const file of files) {
    const rel = path.relative(rootDir, file).replace(/\\/g, '/')
    const lines = readFileSync(file, 'utf8').split(/\r?\n/)
    for (let i = 0; i < lines.length; i++) {
      for (const { label, regex } of patterns) {
        if (regex.test(lines[i])) {
          hits.push(`${rel}:${i + 1} [${label}] ${lines[i].trim().slice(0, 120)}`)
        }
      }
    }
  }
  return hits
}

test('non-changelog Wiki prose and components avoid changelog phrasing', () => {
  const targets = [
    ...zhMarkdownFiles.filter(f => !f.endsWith(`${path.sep}whats-new.md`)),
    ...componentFiles,
    ...copyDataFiles.filter(f => !f.endsWith(`${path.sep}ui-en.js`)),
  ]
  const patterns = [
    { label: 'changelog-wording', regex: /(?:取消|取代|移除|替换)旧版|改为按.*触发/ },
  ]
  const hits = collectViolations(targets, patterns)
  assert.deepEqual(hits, [], `Changelog phrasing found outside whats-new.md:\n${hits.join('\n')}`)
})

test('player-facing prose, hover previews, and component labels avoid coined telegraphic abbreviations', () => {
  const targets = [
    ...zhMarkdownFiles,
    ...componentFiles,
    ...copyDataFiles,
  ]
  const patterns = [
    { label: 'telegraphic-abbrev', regex: /省魂|返魂|减魂耗|满减\s*CD|天赐满权|(?<!改)造尸(?!体)|(?<!保|遗)留尸(?!体)|摘圈|换圈|(?<!吸)引仇(?!恨)|(?<!损)伤船(?!体|只)|退血|老档|切态|分头转伤|避鸟过滤|信号弹续时|补叫新仓|拉距|耗怒(?!气)|停刷(?!新)|双激光|充能倍速|满\s*5\s*珠皇冠|\d+(?:\.\d+)?\s*倍\*{0,2}\s*(?:速|砍树|挖矿)/ },
  ]
  const hits = collectViolations(targets, patterns)
  assert.deepEqual(hits, [], `Coined telegraphic abbreviations found:\n${hits.join('\n')}`)
})

test('player-facing prose, hover previews, and component labels avoid coined mechanic labels and spec jargon', () => {
  const targets = [
    ...zhMarkdownFiles,
    ...componentFiles,
    ...copyDataFiles,
  ]
  const patterns = [
    {
      label: 'spec-jargon',
      regex: /双火正交|零对外引燃|零发热|两级过程保护|关键过程保护|防连续冻结|重推滑退|击退后滑|大体型推退|中断站立|近战(?:虚弱)?喘息|近身机会挥击|追击顺手挥砍|停步整备|蹭伤|蹭血|顶墙空转|威胁账本|身份底分|破冰阈值|冰火适配|制作数缩放|锁向预警电轨|肉身拦截|凝聚实付|双轮盘锁定置灰|三维快照|死亡竞态|直击碎裂|临爆碎裂|留场(?:持续)?灼烧|阵营(?:敌对)?边界|刷小虚影|子体|叠层鬼火|自动挂载|常驻顺劈|普通续跳|刻印系数|保层窗口|升降计时|蒙召后台/,
    },
  ]
  const hits = collectViolations(targets, patterns)
  assert.deepEqual(hits, [], `Coined mechanic labels or spec jargon found:\n${hits.join('\n')}`)
})

function stripMarkdownFormatting(line) {
  return line
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/<[^>]+>/g, '')
    .replace(/[*`]/g, '')
    .trim()
}

test('active changelog bullets stay broken into readable paragraphs rather than 300+ char text walls', () => {
  const checks = [
    { rel: 'mechanics/whats-new.md', maxRenderedChars: 260 },
    { rel: 'en/mechanics/whats-new.md', maxRenderedChars: 620 },
  ]
  const hits = []
  for (const { rel, maxRenderedChars } of checks) {
    const lines = readFileSync(path.join(rootDir, rel), 'utf8').split(/\r?\n/)
    for (let i = 0; i < lines.length; i++) {
      if (/^##\s+.*\{#history\}/.test(lines[i])) break
      if (!/^\s*-\s+/.test(lines[i])) continue
      const rendered = stripMarkdownFormatting(lines[i])
      if (rendered.length > maxRenderedChars) {
        hits.push(`${rel}:${i + 1} (${rendered.length} > ${maxRenderedChars} chars) ${rendered.slice(0, 90)}…`)
      }
    }
  }
  assert.deepEqual(hits, [], `Overlong changelog bullets found:\n${hits.join('\n')}`)
})
