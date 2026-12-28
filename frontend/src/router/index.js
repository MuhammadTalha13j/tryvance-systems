import { createRouter, createWebHistory } from 'vue-router'
import { getHeaderScrollOffset } from '@/composables/useSectionNavigation'
import { setPageMeta } from '@/composables/useSeo'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'TryVance Systems',
      description:
        'TryVance Systems builds custom software, AI-powered applications, and cloud infrastructure from idea to deployment.',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: 'About Us | TryVance Systems',
      description:
        'Learn about TryVance Systems, our engineering philosophy, delivery process, and leadership team.',
    },
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('@/views/ServicesView.vue'),
    meta: {
      title: 'Services | TryVance Systems',
      description:
        'Explore TryVance Systems engineering services across AI, custom software, cloud infrastructure, and quality assurance.',
    },
  },
  {
    path: '/services/:slug',
    name: 'service-detail',
    component: () => import('@/views/ServiceDetailView.vue'),
    meta: {
      title: 'Service Details | TryVance Systems',
    },
  },
  {
    path: '/industries',
    name: 'industries',
    component: () => import('@/views/IndustriesView.vue'),
    meta: {
      title: 'Industries | TryVance Systems',
      description:
        'Explore the industries TryVance Systems serves across healthcare, agriculture, logistics, and financial technology.',
    },
  },
  {
    path: '/industries/:slug',
    name: 'industry-detail',
    component: () => import('@/views/IndustryDetailView.vue'),
    meta: {
      title: 'Industry Details | TryVance Systems',
    },
  },
  {
    path: '/careers',
    name: 'careers',
    component: () => import('@/views/CareersView.vue'),
    meta: {
      title: 'Careers | TryVance Systems',
      description:
        'Explore engineering culture, recruitment process, and career opportunities at TryVance Systems.',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: {
      title: 'Contact Us | TryVance Systems',
      description:
        'Start a conversation with TryVance Systems about custom software, AI, and cloud engineering.',
    },
  },
]

if (import.meta.env.DEV) {
  routes.push(
    {
      path: '/design-system',
      name: 'design-system-preview',
      component: () => import('@/views/DesignSystemPreviewView.vue'),
      meta: {
        title: 'Design System Preview (Dev Only) | TryVance Systems',
      },
    },
    {
      path: '/navigation-preview',
      name: 'navigation-preview',
      component: () => import('@/views/NavigationPreviewView.vue'),
      meta: {
        title: 'Navigation Preview (Dev Only) | TryVance Systems',
      },
    },
    {
      path: '/privacy-policy',
      name: 'privacy-policy-draft',
      component: () => import('@/views/PrivacyPolicyView.vue'),
      meta: {
        title: 'Privacy Policy (Draft) | TryVance Systems',
      },
    },
    {
      path: '/terms',
      name: 'terms-draft',
      component: () => import('@/views/TermsView.vue'),
      meta: {
        title: 'Terms and Conditions (Draft) | TryVance Systems',
      },
    },
  )
}

routes.push({
  path: '/:pathMatch(.*)*',
  name: 'not-found',
  component: () => import('@/views/NotFoundView.vue'),
  meta: {
    title: 'Page Not Found | TryVance Systems',
  },
})

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (typeof window !== 'undefined' && window.history.state?.preserveScroll) {
      return false
    }
    if (
      !from.name &&
      to.path === '/' &&
      ((to.hash === '#services' && to.query.service) ||
        (to.hash === '#industries' && to.query.industry))
    ) {
      return false
    }
    if (to.hash) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return {
        el: to.hash,
        top: getHeaderScrollOffset(),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      }
    }
    return { top: 0 }
  },
})

router.afterEach((to, from) => {
  const isNoindex =
    to.name === 'not-found' ||
    to.name === 'design-system' ||
    to.name === 'navigation-preview' ||
    to.name === 'privacy-policy' ||
    to.name === 'terms'

  setPageMeta({
    title: to.meta?.title,
    description: to.meta?.description,
    path: to.path,
    noindex: isNoindex,
  })

  if (typeof document !== 'undefined' && from.name && to.path !== from.path && !to.hash) {
    requestAnimationFrame(() => {
      const main = document.getElementById('main-content')
      if (main) {
        main.setAttribute('tabindex', '-1')
        main.focus({ preventScroll: true })
      }
    })
  }
})

export default router
