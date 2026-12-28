import test from 'node:test'
import assert from 'node:assert/strict'
import {
  EXCLUDED_ROUTES,
  escapeXml,
  generateRobotsTxt,
  generateSitemapXml,
  getPublicRoutePaths,
  normalizeSiteUrl,
} from '../scripts/seoAssets.mjs'
import { services } from '../src/data/services.js'
import { industriesData } from '../src/data/industriesData.js'

test('1. getPublicRoutePaths includes all 20 unique public routes', () => {
  const paths = getPublicRoutePaths()
  assert.equal(paths.length, 20)
  assert.equal(new Set(paths).size, 20)
})

test('2. Every service slug in services.js is included in public routes', () => {
  const paths = new Set(getPublicRoutePaths())
  for (const service of services) {
    assert.ok(paths.has(`/services/${service.slug}`), `Missing service route: ${service.slug}`)
  }
})

test('3. Every industry slug in industriesData.js is included in public routes', () => {
  const paths = new Set(getPublicRoutePaths())
  for (const industry of industriesData) {
    assert.ok(paths.has(`/industries/${industry.slug}`), `Missing industry route: ${industry.slug}`)
  }
})

test('4. Excluded dev, draft, and disabled routes are never in public routes', () => {
  const paths = new Set(getPublicRoutePaths())
  for (const excluded of EXCLUDED_ROUTES) {
    assert.ok(!paths.has(excluded), `Excluded route leaked into sitemap: ${excluded}`)
  }
})

test('5. generateSitemapXml returns null when VITE_SITE_URL is empty or invalid', () => {
  assert.equal(generateSitemapXml(''), null)
  assert.equal(generateSitemapXml('   '), null)
  assert.equal(generateSitemapXml('not-a-url'), null)
  assert.equal(normalizeSiteUrl('ftp://example.com'), '')
})

test('6. generateSitemapXml emits 20 absolute URLs with no trailing slash duplication', () => {
  const xml = generateSitemapXml('https://example.tryvance.test/')
  assert.ok(xml)
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  assert.equal(matches.length, 20)
  assert.equal(new Set(matches).size, 20)
  assert.ok(matches.includes('https://example.tryvance.test/'))
  assert.ok(matches.includes('https://example.tryvance.test/services/custom-software-development'))
  assert.ok(matches.includes('https://example.tryvance.test/industries/financial-technology'))
})

test('7. escapeXml escapes XML reserved characters', () => {
  assert.equal(escapeXml('a&b<c>d"e\'f'), 'a&amp;b&lt;c&gt;d&quot;e&apos;f')
})

test('8. generateRobotsTxt omits Sitemap when siteUrl is unset and includes it when set', () => {
  const withoutUrl = generateRobotsTxt('')
  assert.ok(!withoutUrl.includes('Sitemap:'))
  assert.ok(withoutUrl.includes('Disallow: /design-system'))

  const withUrl = generateRobotsTxt('https://example.tryvance.test/')
  assert.ok(withUrl.includes('Sitemap: https://example.tryvance.test/sitemap.xml'))
})
