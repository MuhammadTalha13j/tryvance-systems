/**
 * Lightweight document metadata, Open Graph, Twitter Card, canonical,
 * robots, and verified JSON-LD helper for TryVance Systems.
 */

const DEFAULT_TITLE = 'TryVance Systems | Idea. Build. Deploy.'
const DEFAULT_DESCRIPTION =
  'Software development and IT services company building AI, custom software, cloud infrastructure, and digital products.'

function getConfiguredSiteUrl() {
  const envUrl =
    typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL
      ? String(import.meta.env.VITE_SITE_URL).trim()
      : ''
  if (envUrl) {
    return envUrl.replace(/\/+$/, '')
  }
  if (typeof window !== 'undefined' && window.location && window.location.origin) {
    return window.location.origin.replace(/\/+$/, '')
  }
  return ''
}

function upsertMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined') return
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!content) {
    if (tag) tag.remove()
    return
  }
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href) {
  if (typeof document === 'undefined') return
  let link = document.querySelector('link[rel="canonical"]')
  if (!href) {
    if (link) link.remove()
    return
  }
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function upsertStructuredData(siteUrl) {
  if (typeof document === 'undefined') return
  const scriptId = 'tryvance-structured-data'
  let script = document.getElementById(scriptId)
  if (!siteUrl) {
    if (script) script.remove()
    return
  }

  const payload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'TryVance Systems',
        url: siteUrl,
      },
      {
        '@type': 'WebSite',
        name: 'TryVance Systems',
        url: siteUrl,
      },
    ],
  }

  if (!script) {
    script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(payload)
}

/**
 * Update document title, meta description, canonical, robots, OG, Twitter, and JSON-LD.
 *
 * @param {object} [options]
 * @param {string} [options.title]
 * @param {string} [options.description]
 * @param {string} [options.path]
 * @param {boolean} [options.noindex=false]
 */
export function setPageMeta({ title, description, path, noindex = false } = {}) {
  if (typeof document === 'undefined') return

  const resolvedTitle = title || DEFAULT_TITLE
  const resolvedDescription = description || DEFAULT_DESCRIPTION
  const siteUrl = getConfiguredSiteUrl()
  const currentPath =
    path || (typeof window !== 'undefined' && window.location ? window.location.pathname : '/')
  const canonicalUrl = siteUrl ? `${siteUrl}${currentPath}` : ''

  document.title = resolvedTitle

  upsertMetaTag('name', 'description', resolvedDescription)
  upsertMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow')

  upsertCanonical(noindex ? '' : canonicalUrl)

  // Open Graph
  upsertMetaTag('property', 'og:type', 'website')
  upsertMetaTag('property', 'og:site_name', 'TryVance Systems')
  upsertMetaTag('property', 'og:title', resolvedTitle)
  upsertMetaTag('property', 'og:description', resolvedDescription)
  upsertMetaTag('property', 'og:url', noindex ? '' : canonicalUrl)

  // Twitter Card
  upsertMetaTag('name', 'twitter:card', 'summary')
  upsertMetaTag('name', 'twitter:title', resolvedTitle)
  upsertMetaTag('name', 'twitter:description', resolvedDescription)

  upsertStructuredData(siteUrl)
}
