import { nextTick, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { navigation } from '../data/navigation.js'

const selectionSignal = ref({ type: null, slug: null, tick: 0 })

export function getContactDestination(companyContact = null) {
  const cta = navigation.cta
  if (cta?.enabled) {
    return {
      enabled: true,
      type: 'route',
      to: cta.to || '/contact',
      href: null,
      label: cta.label || 'Contact Us',
    }
  }
  if (companyContact?.email) {
    return {
      enabled: true,
      type: 'email',
      to: null,
      href: `mailto:${companyContact.email}`,
      label: cta?.label || 'Contact Us',
    }
  }
  return {
    enabled: false,
    type: 'none',
    to: null,
    href: null,
    label: cta?.label || 'Contact Us',
  }
}

export function getHeaderScrollOffset() {
  if (typeof window === 'undefined') return 84
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    '--header-scroll-offset',
  )
  const parsed = Number.parseInt(raw, 10)
  return Number.isFinite(parsed) ? parsed : 84
}

export async function scrollElementIntoView(elementId) {
  await nextTick()
  if (typeof window === 'undefined') return
  requestAnimationFrame(() => {
    const el = document.getElementById(elementId)
    if (!el) return
    const offset = getHeaderScrollOffset()
    const top = el.getBoundingClientRect().top + window.scrollY - offset
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    })
  })
}

export function buildServiceLocation(slug, currentQuery = {}) {
  const nextQuery = { ...currentQuery, service: slug }
  delete nextQuery.industry
  return {
    path: '/',
    query: nextQuery,
    hash: '#services',
  }
}

export function buildIndustryLocation(slug, currentQuery = {}) {
  const nextQuery = { ...currentQuery, industry: slug }
  delete nextQuery.service
  return {
    path: '/',
    query: nextQuery,
    hash: '#industries',
  }
}

export function isNavItemActive(item, route) {
  if (!item?.enabled || !route) return false
  if (item.to === '/') {
    return (
      route.path === '/' &&
      !route.hash &&
      !route.query?.service &&
      !route.query?.industry
    )
  }

  if (item.to === '/about') {
    return route.path === '/about'
  }
  if (item.to === '/services') {
    return (
      route.path === '/services' ||
      route.path.startsWith('/services/') ||
      (route.path === '/' && (route.hash === '#services' || Boolean(route.query?.service)))
    )
  }
  if (item.to === '/industries') {
    return (
      route.path === '/industries' ||
      route.path.startsWith('/industries/') ||
      (route.path === '/' && (route.hash === '#industries' || Boolean(route.query?.industry)))
    )
  }
  if (item.to === '/careers') {
    return route.path === '/careers'
  }
  if (item.to === '/contact') {
    return route.path === '/contact'
  }

  const hashIndex = item.to.indexOf('#')
  if (hashIndex !== -1) {
    const targetHash = item.to.slice(hashIndex)
    if (
      targetHash === '#services' &&
      route.path === '/' &&
      (route.hash === '#services' || Boolean(route.query?.service))
    ) {
      return true
    }
    if (
      targetHash === '#industries' &&
      route.path === '/' &&
      (route.hash === '#industries' || Boolean(route.query?.industry))
    ) {
      return true
    }
    return route.path === '/' && route.hash === targetHash
  }

  return route.path === item.to
}

export function useSectionNavigation() {
  const route = useRoute()
  const router = useRouter()

  const triggerServiceSelection = (slug) => {
    selectionSignal.value = {
      type: 'service',
      slug,
      tick: selectionSignal.value.tick + 1,
    }
  }

  const triggerIndustrySelection = (slug) => {
    selectionSignal.value = {
      type: 'industry',
      slug,
      tick: selectionSignal.value.tick + 1,
    }
  }

  const syncServiceQuery = async (slug) => {
    if (!slug) return
    if (route.query.service === slug && !route.query.industry && route.hash === '#services') {
      return
    }
    const location = buildServiceLocation(slug, route.query)
    await router.replace({
      ...location,
      state: { preserveScroll: true },
    })
  }

  const syncIndustryQuery = async (slug) => {
    if (!slug) return
    if (route.query.industry === slug && !route.query.service && route.hash === '#industries') {
      return
    }
    const location = buildIndustryLocation(slug, route.query)
    await router.replace({
      ...location,
      state: { preserveScroll: true },
    })
  }

  return {
    selectionSignal,
    triggerServiceSelection,
    triggerIndustrySelection,
    syncServiceQuery,
    syncIndustryQuery,
  }
}
