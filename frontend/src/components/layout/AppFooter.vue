<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronDown } from '@lucide/vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import {
  buildIndustryLocation,
  buildServiceLocation,
  getContactDestination,
  useSectionNavigation,
} from '@/composables/useSectionNavigation'
import { navigation } from '@/data/navigation'
import { getCompany, getIndustries, getServices } from '@/services/contentService'

const props = defineProps({
  previewMode: {
    type: Boolean,
    default: false,
  },
})

const route = useRoute()
const { triggerServiceSelection, triggerIndustrySelection } = useSectionNavigation()
const company = ref(null)
const services = ref([])
const industries = ref([])
const openAccordion = ref(null)

const currentYear = new Date().getFullYear()

const servicesEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'services')?.enabled),
)

const servicesDetailEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'services')?.detailPageEnabled),
)

const industriesEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'industries')?.enabled),
)

const industriesDetailEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'industries')?.detailPageEnabled),
)

const dispatchServiceSelect = (slug) => {
  triggerServiceSelection(slug)
}

const dispatchIndustrySelect = (slug) => {
  triggerIndustrySelection(slug)
}

const contactDestination = computed(() =>
  getContactDestination(company.value?.contact),
)

const companyLinks = computed(() => {
  const all = [...navigation.primary, ...(navigation.footerOnly || [])]
  const list = props.previewMode ? all : all.filter((item) => item.enabled)
  if (contactDestination.value.enabled) {
    list.push({
      id: 'contact',
      label: contactDestination.value.label,
      to: contactDestination.value.to,
      href: contactDestination.value.href,
      type: contactDestination.value.type,
      enabled: true,
    })
  } else if (props.previewMode) {
    list.push({
      id: 'contact',
      label: contactDestination.value.label,
      to: '/contact',
      enabled: false,
    })
  }
  return list
})

const legalLinks = computed(() =>
  props.previewMode
    ? navigation.legal
    : navigation.legal.filter((item) => item.enabled),
)

const toggleAccordion = (key) => {
  openAccordion.value = openAccordion.value === key ? null : key
}

onMounted(async () => {
  try {
    const [companyData, servicesData, industriesData] = await Promise.all([
      getCompany(),
      getServices(),
      getIndustries(),
    ])
    company.value = companyData
    services.value = servicesData
    industries.value = industriesData
  } catch {
    company.value = null
    services.value = []
    industries.value = []
  }
})
</script>

<template>
  <footer class="border-t border-border-dark bg-brand-navy text-white">
    <BaseContainer class="py-12 lg:py-16">
      <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        <!-- Column 1: Brand -->
        <div>
          <RouterLink
            to="/"
            class="inline-flex flex-col rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span class="font-heading text-base font-bold tracking-[0.08em] text-white">
              TRYVANCE
            </span>
            <span class="text-[9px] font-semibold tracking-[0.18em] text-secondary">
              SYSTEMS
            </span>
          </RouterLink>
          <p class="mt-4 text-sm font-medium text-white">
            {{ company?.tagline || 'Idea. Build. Deploy.' }}
          </p>
          <p class="mt-2 text-sm leading-relaxed text-slate-300">
            {{ company?.footerTagline || 'Intelligent products. Thoughtful engineering.' }}
          </p>
        </div>

        <!-- Column 2: Services -->
        <div>
          <button
            type="button"
            class="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.08em] text-secondary md:hidden"
            :aria-expanded="openAccordion === 'services' ? 'true' : 'false'"
            @click="toggleAccordion('services')"
          >
            <span>Services</span>
            <ChevronDown
              class="h-4 w-4 transition-transform"
              :class="openAccordion === 'services' ? 'rotate-180' : ''"
              aria-hidden="true"
            />
          </button>
          <h3 class="hidden text-xs font-semibold uppercase tracking-[0.08em] text-secondary md:block">
            Services
          </h3>
          <ul
            class="mt-3 space-y-2 text-sm text-slate-300"
            :class="openAccordion === 'services' ? 'block' : 'hidden md:block'"
          >
            <li v-for="service in services" :key="service.id">
              <RouterLink
                v-if="servicesEnabled && !previewMode"
                :to="servicesDetailEnabled ? `/services/${service.slug}` : buildServiceLocation(service.slug, route.query)"
                class="hover:text-white"
                @click="!servicesDetailEnabled && dispatchServiceSelect(service.slug)"
              >
                {{ service.title }}
              </RouterLink>
              <span v-else class="text-slate-300">{{ service.title }}</span>
            </li>
          </ul>
        </div>

        <!-- Column 3: Industries -->
        <div>
          <button
            type="button"
            class="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.08em] text-secondary md:hidden"
            :aria-expanded="openAccordion === 'industries' ? 'true' : 'false'"
            @click="toggleAccordion('industries')"
          >
            <span>Industries</span>
            <ChevronDown
              class="h-4 w-4 transition-transform"
              :class="openAccordion === 'industries' ? 'rotate-180' : ''"
              aria-hidden="true"
            />
          </button>
          <h3 class="hidden text-xs font-semibold uppercase tracking-[0.08em] text-secondary md:block">
            Industries
          </h3>
          <ul
            class="mt-3 space-y-2 text-sm text-slate-300"
            :class="openAccordion === 'industries' ? 'block' : 'hidden md:block'"
          >
            <li v-for="industry in industries" :key="industry.id">
              <RouterLink
                v-if="industriesEnabled && !previewMode"
                :to="industriesDetailEnabled ? `/industries/${industry.slug}` : buildIndustryLocation(industry.slug, route.query)"
                class="hover:text-white"
                @click="!industriesDetailEnabled && dispatchIndustrySelect(industry.slug)"
              >
                {{ industry.title }}
              </RouterLink>
              <span v-else class="text-slate-300">{{ industry.title }}</span>
            </li>
          </ul>
        </div>

        <!-- Column 4: Company -->
        <div>
          <button
            type="button"
            class="flex min-h-[44px] w-full items-center justify-between text-left text-xs font-semibold uppercase tracking-[0.08em] text-secondary md:hidden"
            :aria-expanded="openAccordion === 'company' ? 'true' : 'false'"
            @click="toggleAccordion('company')"
          >
            <span>Company</span>
            <ChevronDown
              class="h-4 w-4 transition-transform"
              :class="openAccordion === 'company' ? 'rotate-180' : ''"
              aria-hidden="true"
            />
          </button>
          <h3 class="hidden text-xs font-semibold uppercase tracking-[0.08em] text-secondary md:block">
            Company
          </h3>
          <ul
            class="mt-3 space-y-2 text-sm text-slate-300"
            :class="openAccordion === 'company' ? 'block' : 'hidden md:block'"
          >
            <li v-for="item in companyLinks" :key="item.id">
              <a
                v-if="item.enabled && item.type === 'email' && item.href"
                :href="item.href"
                class="hover:text-white"
              >
                {{ item.label }}
              </a>
              <RouterLink
                v-else-if="item.enabled && item.to"
                :to="item.to"
                class="hover:text-white"
              >
                {{ item.label }}
              </RouterLink>
              <span v-else class="inline-flex items-center gap-1.5 text-slate-400">
                <span>{{ item.label }}</span>
                <span class="rounded bg-white/10 px-1 py-0.5 text-[10px] uppercase text-slate-300">
                  Planned
                </span>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom Legal Bar -->
      <div class="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border-dark pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
        <p>
          &copy; {{ currentYear }} {{ company?.legalName || 'Tryvance Systems (Private) Limited' }}. All rights reserved.
        </p>
        <div v-if="legalLinks.length" class="flex flex-wrap items-center gap-4">
          <template v-for="link in legalLinks" :key="link.id">
            <RouterLink v-if="link.enabled" :to="link.to" class="hover:text-white">
              {{ link.label }}
            </RouterLink>
            <span v-else class="text-slate-400">
              {{ link.label }} (Planned)
            </span>
          </template>
        </div>
      </div>
    </BaseContainer>
  </footer>
</template>
