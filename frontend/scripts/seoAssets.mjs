import { services } from '../src/data/services.js'
import { industriesData } from '../src/data/industriesData.js'

export const STATIC_PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/industries',
  '/careers',
  '/contact',
]

export const EXCLUDED_ROUTES = [
  '/design-system',
  '/navigation-preview',
  '/privacy-policy',
  '/terms',
  '/our-work',
  '/insights',
]

/**
 * Normalize and validate a public site URL.
 * Returns empty string if unset or invalid.
 *
 * @param {string} [rawUrl]
 * @returns {string}
 */
export function normalizeSiteUrl(rawUrl = '') {
  const trimmed = String(rawUrl || '').trim()
  if (!trimmed) return ''
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return ''
    }
    return parsed.toString().replace(/\/+$/, '')
  } catch {
    return ''
  }
}

/**
 * Escape special XML characters.
 *
 * @param {string} value
 * @returns {string}
 */
export function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/**
 * Return deduplicated list of all eligible public route paths.
 *
 * @returns {string[]}
 */
export function getPublicRoutePaths() {
  const paths = new Set(STATIC_PUBLIC_ROUTES)

  for (const service of services) {
    if (service && typeof service.slug === 'string' && service.slug.trim()) {
      paths.add(`/services/${service.slug.trim()}`)
    }
  }

  for (const industry of industriesData) {
    if (industry && typeof industry.slug === 'string' && industry.slug.trim()) {
      paths.add(`/industries/${industry.slug.trim()}`)
    }
  }

  return Array.from(paths)
}

/**
 * Generate sitemap.xml content using VITE_SITE_URL.
 * Returns null if siteUrl is missing or invalid.
 *
 * @param {string} [siteUrl]
 * @returns {string|null}
 */
export function generateSitemapXml(siteUrl) {
  const baseUrl = normalizeSiteUrl(siteUrl)
  if (!baseUrl) {
    return null
  }

  const urls = getPublicRoutePaths().map((routePath) => {
    const fullUrl = routePath === '/' ? `${baseUrl}/` : `${baseUrl}${routePath}`
    return `  <url><loc>${escapeXml(fullUrl)}</loc></url>`
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}

/**
 * Generate robots.txt content, including Sitemap only when siteUrl is configured.
 *
 * @param {string} [siteUrl]
 * @returns {string}
 */
export function generateRobotsTxt(siteUrl) {
  const baseUrl = normalizeSiteUrl(siteUrl)
  const lines = [
    'User-agent: *',
    'Allow: /',
    '',
    'Disallow: /design-system',
    'Disallow: /navigation-preview',
    'Disallow: /privacy-policy',
    'Disallow: /terms',
  ]

  if (baseUrl) {
    lines.push('', `Sitemap: ${baseUrl}/sitemap.xml`)
  }

  return `${lines.join('\n')}\n`
}
