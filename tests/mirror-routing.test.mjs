import test from 'node:test'
import assert from 'node:assert/strict'
import {
  PRIMARY_ORIGIN,
  FALLBACK_ORIGIN,
  isFallbackHost,
  isPrimaryHost,
  mirrorTargetFor,
  mirrorUi,
} from '../.vitepress/data/mirror-routing.js'

test('mirror routing preserves pathname, query, and encoded skill hash in both directions', () => {
  const path = '/mechanics/skilltree?view=details#mem_spirit_link--%E6%84%8F%E8%AF%86%E8%BD%AC%E7%A7%BB'
  assert.equal(
    mirrorTargetFor(`${PRIMARY_ORIGIN}${path}`),
    `${FALLBACK_ORIGIN}${path}`
  )
  assert.equal(
    mirrorTargetFor(`${FALLBACK_ORIGIN}${path}`),
    `${PRIMARY_ORIGIN}${path}`
  )
  assert.equal(
    mirrorTargetFor(path, 'memwiki.105024.xyz'),
    `${FALLBACK_ORIGIN}${path}`
  )
  assert.equal(
    mirrorTargetFor(path, 'mem-mod-wiki.netlify.app'),
    `${PRIMARY_ORIGIN}${path}`
  )
})

test('host classification recognizes Cloudflare Pages and Netlify domains', () => {
  assert.equal(isPrimaryHost('memwiki.105024.xyz'), true)
  assert.equal(isPrimaryHost('abc123.mem-wiki.pages.dev'), true)
  assert.equal(isFallbackHost('mem-mod-wiki.netlify.app'), true)
  assert.equal(isFallbackHost('deploy-preview-1--mem-mod-wiki.netlify.app'), true)
  assert.equal(isFallbackHost('memwiki.105024.xyz'), false)
})

test('mirror UI labels stay localized with zero Chinese characters on English pages', () => {
  for (const host of ['', 'memwiki.105024.xyz', 'mem-mod-wiki.netlify.app']) {
    const en = mirrorUi(host, true)
    assert.ok(!/\p{Script=Han}/u.test(en.label), `English label must not contain Han chars: ${en.label}`)
    assert.ok(!/\p{Script=Han}/u.test(en.ariaLabel), `English ariaLabel must not contain Han chars: ${en.ariaLabel}`)
    const zh = mirrorUi(host, false)
    assert.ok(zh.label.length > 0 && zh.ariaLabel.length > 0)
  }
})

test('mirror UI accessible labels start with and contain their visible labels across all hosts and locales', () => {
  for (const host of ['', 'memwiki.105024.xyz', 'mem-mod-wiki.netlify.app']) {
    for (const english of [true, false]) {
      const { label, ariaLabel } = mirrorUi(host, english)
      const normalizedLabel = label.toLowerCase()
      const normalizedAria = ariaLabel.toLowerCase()
      assert.ok(
        normalizedAria.includes(normalizedLabel),
        `Expected ariaLabel "${ariaLabel}" to contain visible label "${label}" (host=${host || 'default'}, english=${english})`
      )
      assert.ok(
        normalizedAria.startsWith(normalizedLabel),
        `Expected ariaLabel "${ariaLabel}" to start with visible label "${label}" (host=${host || 'default'}, english=${english})`
      )
    }
  }
})
