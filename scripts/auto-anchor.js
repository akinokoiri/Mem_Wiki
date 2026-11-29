const { readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } = require('node:fs')
const { randomUUID } = require('node:crypto')
const path = require('node:path')
const { aliasMap, linkMap, nounMap, officialTerms, specialLinks } = require('../.vitepress/theme/components/icons.js')
const { SKILL_NODES } = require('../.vitepress/data/skilltree.js')
const { localizeWikiLink } = require('../.vitepress/data/locale-routing.js')
const { validateLinks } = require('./check-links.mjs')

const root = path.resolve(__dirname, '..')

// An explicit definition in the authoritative article determines ownership.
// Picking the first ordinary mention would move terms to summaries and guides.
function readDefinitions() {
  const definitions = new Map()
  const dir = path.join(root, 'mechanics')
  for (const file of readdirSync(dir).filter(file => file.endsWith('.md'))) {
    const text = readFileSync(path.join(dir, file), 'utf8')
    for (const match of text.matchAll(/\[#([^\]\n]+)\]|\bid=["']def-([^"']+)["']/g)) {
      const term = match[1] ?? match[2]
      if (!definitions.has(term)) definitions.set(term, [])
      definitions.get(term).push(`/mechanics/${file.slice(0, -3)}.html#def-${term}`)
    }
  }
  return definitions
}

function proposedLinks({ nouns, links, aliases, specials, official, definitions }) {
  const additions = Object.create(null)
  for (const [term, icon] of Object.entries(nouns)) {
    if (Object.hasOwn(links, term) || Object.hasOwn(aliases, term) || official.includes(icon)) continue
    const targets = definitions.get(term) || []
    if (targets.length === 1) additions[term] = targets[0]
  }
  for (const [term, target] of Object.entries(specials)) {
    if (!Object.hasOwn(links, term)) additions[term] = target
  }
  for (const [term, canonical] of Object.entries(aliases)) {
    const target = links[canonical] ?? additions[canonical]
    if (target && !Object.hasOwn(links, term)) additions[term] = target
  }
  return additions
}

function run() {
  const args = process.argv.slice(2)
  if (args.length > 1 || (args.length && args[0] !== '--write')) throw new Error('Usage: node scripts/auto-anchor.js [--write]')
  const additions = proposedLinks({ nouns: nounMap, links: linkMap, aliases: aliasMap, specials: specialLinks, official: officialTerms, definitions: readDefinitions() })
  const entries = Object.entries(additions)
  console.log(`Preserving ${Object.keys(linkMap).length} existing targets. ${entries.length} additions.`)
  for (const [term, url] of entries) console.log(`${term} → ${url}`)
  if (!args.includes('--write') || !entries.length) return

  const all = { ...linkMap, ...additions }
  const outDir = path.join(root, '.vitepress/dist')
  const english = Object.fromEntries(Object.entries(all).map(([key, url]) => [key, localizeWikiLink(url, true)]))
  const errors = [...validateLinks(outDir, all, SKILL_NODES), ...validateLinks(outDir, english, SKILL_NODES)]
  if (errors.length) throw new Error(`Check the definitions in both editions and rebuild before applying:\n${errors.join('\n')}`)

  const file = path.join(root, '.vitepress/theme/components/icons.js')
  const before = readFileSync(file, 'utf8')
  const header = /^export const linkMap = \{(\r?\n)/m
  if (!header.test(before)) throw new Error('Cannot locate the linkMap declaration.')
  const after = before.replace(header, (line, eol) => line + entries.map(([term, url]) =>
    `  ${JSON.stringify(term)}: ${JSON.stringify(url)},${eol}`).join(''))
  const temp = `${file}.${randomUUID()}.tmp`
  writeFileSync(temp, after, { flag: 'wx' })
  try { renameSync(temp, file) } catch (error) { unlinkSync(temp); throw error }
}

module.exports = { proposedLinks }
if (require.main === module) run()
