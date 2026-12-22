import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = fileURLToPath(new URL('..', import.meta.url))
const publicDir = path.join(repoRoot, 'public')
const distDir = path.join(repoRoot, '.vitepress', 'dist')
const headersPath = path.join(publicDir, '_headers')

const CLOUDFLARE_MAX_RULES = 100
const CLOUDFLARE_MAX_LINE_LENGTH = 2000

const NON_MEDIA_PUBLIC_FILES = new Set([
  '/_headers',
  '/_redirects',
])

const STANDARD_MEDIA_CC = 'public, max-age=86400, stale-while-revalidate=604800'
const STABLE_MEDIA_CC = 'public, max-age=604800, stale-while-revalidate=2592000'
const IMMUTABLE_ASSET_CC = 'public, max-age=31536000, immutable'

/**
 * Parse a Cloudflare Pages / Netlify `_headers` file into rule objects.
 * Throws on syntax that is invalid or non-portable between the two hosts.
 */
function parseHeadersFile(content) {
  const lines = content.split(/\r?\n/)
  const rules = []
  let current = null

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i]
    const lineNum = i + 1

    assert.ok(
      raw.length <= CLOUDFLARE_MAX_LINE_LENGTH,
      `Line ${lineNum} exceeds Cloudflare Pages ${CLOUDFLARE_MAX_LINE_LENGTH}-char limit`
    )

    if (raw.trim() === '' || raw.trimStart().startsWith('#')) {
      continue
    }

    if (/^\s/.test(raw)) {
      assert.ok(current, `Line ${lineNum}: header line appears before any path rule: ${raw}`)
      const trimmed = raw.trim()
      const colonIndex = trimmed.indexOf(':')
      assert.ok(colonIndex > 0, `Line ${lineNum}: malformed header line (expected Name: Value): ${raw}`)
      const name = trimmed.slice(0, colonIndex).trim()
      const value = trimmed.slice(colonIndex + 1).trim()
      assert.ok(name.length > 0 && value.length > 0, `Line ${lineNum}: empty header name or value: ${raw}`)
      current.headers.push({ name, value, lineNum })
    } else {
      assert.ok(raw.startsWith('/'), `Line ${lineNum}: path rule must start with '/': ${raw}`)
      assert.equal(raw, raw.trim(), `Line ${lineNum}: path rule must not have trailing whitespace: ${raw}`)
      assert.ok(!/\s/.test(raw), `Line ${lineNum}: path rule must not contain whitespace: ${raw}`)
      current = { pattern: raw, lineNum, headers: [] }
      rules.push(current)
    }
  }

  for (const rule of rules) {
    assert.ok(rule.headers.length > 0, `Line ${rule.lineNum}: path rule ${rule.pattern} has no headers`)
  }

  return rules
}

/**
 * Validate that a path pattern uses only exact paths or trailing `/*` prefix
 * splats (supported identically by Cloudflare Pages and Netlify).
 */
function isPortablePattern(pattern) {
  if (!pattern.startsWith('/') || pattern.includes(':')) {
    return false
  }
  if (!pattern.includes('*')) {
    return true
  }
  // Only a single trailing `/*` splat (including global `/*`).
  return pattern.endsWith('/*') && pattern.indexOf('*') === pattern.length - 1
}

function hasCacheControl(rule) {
  return rule.headers.some(h => h.name.toLowerCase() === 'cache-control')
}

function matchesPattern(pattern, urlPath) {
  if (pattern.endsWith('/*')) {
    const prefix = pattern.slice(0, -1) // e.g. '/icons/'
    return urlPath.startsWith(prefix)
  }
  return urlPath === pattern
}

function walkFiles(dir, base = '') {
  const out = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, rel))
    } else {
      out.push(`/${rel}`)
    }
  }
  return out.sort()
}

function isStaticMediaPublicFile(urlPath) {
  if (NON_MEDIA_PUBLIC_FILES.has(urlPath)) {
    return false
  }
  if (/LICENSE\.txt$/i.test(urlPath)) {
    return false
  }
  return true
}

function expandHtmlRouteVariants(htmlPath) {
  const variants = new Set([htmlPath])
  if (htmlPath === '/index.html') {
    variants.add('/')
  } else if (htmlPath.endsWith('/index.html')) {
    const dirPath = htmlPath.slice(0, -'index.html'.length)
    variants.add(dirPath)
    variants.add(dirPath.slice(0, -1))
  } else if (htmlPath.endsWith('.html')) {
    variants.add(htmlPath.slice(0, -'.html'.length))
  }
  return [...variants]
}

function collectSourceHtmlRoutes() {
  const routes = new Set(['/404.html'])
  const rootIndex = path.join(repoRoot, 'index.md')
  if (existsSync(rootIndex)) {
    routes.add('/index.html')
  }

  for (const dirName of ['mechanics', 'items', 'en']) {
    const absDir = path.join(repoRoot, dirName)
    if (!existsSync(absDir)) continue
    for (const filePath of walkFiles(absDir, dirName)) {
      if (!filePath.endsWith('.md')) continue
      routes.add(filePath.replace(/\.md$/, '.html'))
    }
  }

  return [...routes].sort()
}

function assertPublicMediaCoverage(rules, mediaFiles) {
  const cacheRules = rules.filter(hasCacheControl)
  const uncovered = []
  const multiMatched = []
  const badDirectives = []

  for (const file of mediaFiles) {
    const matching = cacheRules.filter(rule => matchesPattern(rule.pattern, file))
    if (matching.length === 0) {
      uncovered.push(file)
      continue
    }
    if (matching.length > 1) {
      multiMatched.push(`${file} -> ${matching.map(r => r.pattern).join(', ')}`)
    }
    const ccHeaders = matching.flatMap(r =>
      r.headers.filter(h => h.name.toLowerCase() === 'cache-control').map(h => h.value)
    )
    if (ccHeaders.length === 0) {
      badDirectives.push(`${file}: missing Cache-Control`)
      continue
    }
    for (const cc of ccHeaders) {
      if (/\bimmutable\b/i.test(cc)) {
        badDirectives.push(`${file}: must not use immutable (${cc})`)
      }
      if (!/\bpublic\b/i.test(cc) || !/\bmax-age=[1-9]\d*\b/i.test(cc) || !/\bstale-while-revalidate=[1-9]\d*\b/i.test(cc)) {
        badDirectives.push(`${file}: must specify public, max-age, and stale-while-revalidate (${cc})`)
      }
    }
  }

  assert.deepEqual(uncovered, [], `Uncovered static media files in public/: ${uncovered.join(', ')}`)
  assert.deepEqual(multiMatched, [], `Static media files matched multiple Cache-Control rules: ${multiMatched.join('; ')}`)
  assert.deepEqual(badDirectives, [], `Invalid Cache-Control directives on public/ media: ${badDirectives.join('; ')}`)
}

function assertNoHtmlCollisions(rules, htmlRoutes) {
  const cacheRules = rules.filter(hasCacheControl)
  const collisions = []
  for (const htmlRoute of htmlRoutes) {
    for (const variant of expandHtmlRouteVariants(htmlRoute)) {
      for (const rule of cacheRules) {
        if (matchesPattern(rule.pattern, variant)) {
          collisions.push(`${variant} matched ${rule.pattern}`)
        }
      }
    }
  }
  assert.deepEqual(collisions, [], `HTML routes must not match any Cache-Control rule in public/_headers: ${collisions.join('; ')}`)
}

test('public/_headers uses portable Cloudflare Pages and Netlify syntax within limits', () => {
  const content = readFileSync(headersPath, 'utf8')
  const rules = parseHeadersFile(content)

  assert.ok(
    rules.length < CLOUDFLARE_MAX_RULES,
    `Rule count (${rules.length}) must stay below Cloudflare Pages limit (${CLOUDFLARE_MAX_RULES})`
  )

  const seenPatterns = new Set()
  for (const rule of rules) {
    assert.ok(
      isPortablePattern(rule.pattern),
      `Pattern ${rule.pattern} (line ${rule.lineNum}) is not portable between Cloudflare Pages and Netlify`
    )
    assert.ok(!seenPatterns.has(rule.pattern), `Duplicate pattern in public/_headers: ${rule.pattern}`)
    seenPatterns.add(rule.pattern)
    assert.notEqual(rule.pattern, '/mechanics/*', 'Blanket /mechanics/* rule is forbidden because mechanics/ contains HTML')
  }

  // Exact-path rules must correspond to existing files under public/
  const allPublicFiles = new Set(walkFiles(publicDir))
  const staleExactRules = rules
    .filter(rule => !rule.pattern.endsWith('/*') && !allPublicFiles.has(rule.pattern))
    .map(rule => rule.pattern)
  assert.deepEqual(staleExactRules, [], `Exact-path rules missing from public/: ${staleExactRules.join(', ')}`)
})

test('public/_headers defines expected tiered Cache-Control values and keeps immutable only on /assets/*', () => {
  const rules = parseHeadersFile(readFileSync(headersPath, 'utf8'))
  const byPattern = new Map(
    rules.map(r => [
      r.pattern,
      r.headers.find(h => h.name.toLowerCase() === 'cache-control')?.value,
    ])
  )

  assert.equal(byPattern.get('/assets/*'), IMMUTABLE_ASSET_CC)

  for (const pattern of ['/icons/*', '/skills/*', '/home/*', '/ui/*', '/favicon.ico']) {
    assert.equal(byPattern.get(pattern), STANDARD_MEDIA_CC, `Expected standard media tier for ${pattern}`)
  }

  for (const pattern of ['/videos/*', '/wheels/*']) {
    assert.equal(byPattern.get(pattern), STABLE_MEDIA_CC, `Expected stable media tier for ${pattern}`)
  }

  for (const rule of rules) {
    if (rule.pattern === '/assets/*') continue
    for (const header of rule.headers) {
      if (header.name.toLowerCase() === 'cache-control') {
        assert.doesNotMatch(
          header.value,
          /\bimmutable\b/i,
          `Unhashed public/ path ${rule.pattern} must not use immutable`
        )
      }
    }
  }
})

test('every static media file in public/ is covered by a non-immutable Cache-Control rule', () => {
  const rules = parseHeadersFile(readFileSync(headersPath, 'utf8'))
  const mediaFiles = walkFiles(publicDir).filter(isStaticMediaPublicFile)
  assert.ok(mediaFiles.length >= 300, `Expected at least 300 static media files in public/, found ${mediaFiles.length}`)
  assertPublicMediaCoverage(rules, mediaFiles)
})

test('zero HTML routes collide with any rule in public/_headers', () => {
  const rules = parseHeadersFile(readFileSync(headersPath, 'utf8'))

  // Always check routes derived from source Markdown pages (works before docs:build in CI).
  const sourceHtmlRoutes = collectSourceHtmlRoutes()
  assert.ok(sourceHtmlRoutes.length > 0, 'Expected source HTML routes')
  assertNoHtmlCollisions(rules, sourceHtmlRoutes)

  // When .vitepress/dist exists, also verify every built HTML file and copied _headers.
  if (existsSync(distDir)) {
    const builtHtmlRoutes = walkFiles(distDir).filter(file => file.endsWith('.html'))
    assert.ok(builtHtmlRoutes.length >= 100, `Expected >= 100 built HTML files in .vitepress/dist, found ${builtHtmlRoutes.length}`)
    assertNoHtmlCollisions(rules, builtHtmlRoutes)

    const distHeadersPath = path.join(distDir, '_headers')
    assert.ok(existsSync(distHeadersPath), '.vitepress/dist/_headers must exist after docs:build')
    assert.equal(
      readFileSync(distHeadersPath, 'utf8'),
      readFileSync(headersPath, 'utf8'),
      '.vitepress/dist/_headers must match public/_headers verbatim'
    )

    const builtIndexHtml = readFileSync(path.join(distDir, 'index.html'), 'utf8')
    assert.doesNotMatch(
      builtIndexHtml,
      /deserializeFunctions|_vp-fn_|new Function\(/,
      '.vitepress/dist/index.html must not require unsafe-eval via VitePress function deserialization'
    )
  }
})

test('public/_headers defines global /* security headers and baseline CSP without Cache-Control', () => {
  const rules = parseHeadersFile(readFileSync(headersPath, 'utf8'))
  const globalRule = rules.find(rule => rule.pattern === '/*')
  assert.ok(globalRule, 'public/_headers must define a global /* security header block')
  assert.equal(hasCacheControl(globalRule), false, 'global /* block must not set Cache-Control')

  const headers = new Map()
  for (const header of globalRule.headers) {
    const key = header.name.toLowerCase()
    assert.ok(!headers.has(key), `Duplicate header ${header.name} in global /* block`)
    headers.set(key, header.value)
  }

  assert.equal(headers.get('x-content-type-options'), 'nosniff')
  assert.equal(headers.get('x-frame-options'), 'DENY')
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin')

  const permissionsPolicy = headers.get('permissions-policy')
  assert.ok(permissionsPolicy, 'global /* block must set Permissions-Policy')
  for (const feature of ['camera=()', 'microphone=()', 'geolocation=()', 'payment=()']) {
    assert.ok(
      permissionsPolicy.includes(feature),
      `Permissions-Policy must disable ${feature} (got: ${permissionsPolicy})`
    )
  }

  const csp = headers.get('content-security-policy')
  assert.ok(csp, 'global /* block must set Content-Security-Policy')
  const directives = new Map(
    csp
      .split(';')
      .map(part => part.trim())
      .filter(Boolean)
      .map(part => {
        const [name, ...values] = part.split(/\s+/)
        return [name.toLowerCase(), values.join(' ')]
      })
  )

  const expectedDirectives = {
    'default-src': "'self'",
    'base-uri': "'self'",
    'form-action': "'self'",
    'frame-ancestors': "'none'",
    'object-src': "'none'",
    'img-src': "'self' data:",
    'font-src': "'self'",
    'media-src': "'self'",
    'style-src': "'self' 'unsafe-inline'",
    'script-src': "'self' 'unsafe-inline'",
  }
  for (const [directive, expectedValue] of Object.entries(expectedDirectives)) {
    assert.equal(
      directives.get(directive),
      expectedValue,
      `CSP directive ${directive} mismatch`
    )
  }
})

test('validation helpers catch uncovered media files, HTML route collisions, and non-portable patterns', () => {
  const rules = parseHeadersFile('/icons/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=604800\n')
  assert.throws(
    () => assertPublicMediaCoverage(rules, ['/icons/icon_soul.webp', '/untracked.webp']),
    /Uncovered static media files/
  )

  const badMechanicsRules = parseHeadersFile('/mechanics/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=604800\n')
  assert.throws(
    () => assertNoHtmlCollisions(badMechanicsRules, ['/mechanics/core.html']),
    /HTML routes must not match/
  )

  const badGlobalCacheRules = parseHeadersFile('/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=604800\n')
  assert.throws(
    () => assertNoHtmlCollisions(badGlobalCacheRules, ['/index.html']),
    /HTML routes must not match/
  )

  assert.equal(isPortablePattern('/*.webp'), false)
  assert.equal(isPortablePattern('/*'), true)
  assert.equal(isPortablePattern('/mechanics/:slug'), false)
  assert.equal(isPortablePattern('/icons/*'), true)
  assert.equal(isPortablePattern('/mechanics/soul-mark-vfx.webp'), true)
})
