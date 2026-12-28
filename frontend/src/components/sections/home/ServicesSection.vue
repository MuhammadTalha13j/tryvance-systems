<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown } from '@lucide/vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ServiceDetailsPanel from '@/components/sections/home/ServiceDetailsPanel.vue'
import {
  scrollElementIntoView,
  useSectionNavigation,
} from '@/composables/useSectionNavigation'
import { navigation } from '@/data/navigation'
import { getServices } from '@/services/contentService'
import { getIconComponent } from '@/utils/iconMap'

const props = defineProps({
  section: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const { selectionSignal, syncServiceQuery } = useSectionNavigation()
const services = ref([])
const selectedServiceId = ref(null)
const isLoading = ref(true)
const error = ref(null)
let isSyncingFromQuery = false

const servicesDetailEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'services')?.detailPageEnabled),
)

const formatIndex = (index) => String(index + 1).padStart(2, '0')

const selectedIndex = computed(() =>
  services.value.findIndex((item) => item.id === selectedServiceId.value),
)

const selectedService = computed(() =>
  services.value[selectedIndex.value] || services.value[0] || null,
)

const selectService = (service) => {
  selectedServiceId.value = service.id
  if (!isSyncingFromQuery) {
    syncServiceQuery(service.slug)
  }
}

const toggleMobileAccordion = (service) => {
  if (selectedServiceId.value === service.id) {
    selectedServiceId.value = null
    return
  }
  selectedServiceId.value = service.id
  if (!isSyncingFromQuery) {
    syncServiceQuery(service.slug)
  }
}

const syncFromQuery = (slug) => {
  if (!services.value.length) return null
  isSyncingFromQuery = true
  let matched = null
  if (slug) {
    matched = services.value.find((item) => item.slug === slug) || null
    selectedServiceId.value = matched ? matched.id : services.value[0].id
  }
  isSyncingFromQuery = false
  return matched
}

watch(
  () => selectionSignal.value.tick,
  () => {
    if (selectionSignal.value.type !== 'service') return
    const match = services.value.find((item) => item.slug === selectionSignal.value.slug)
    if (!match) return
    selectedServiceId.value = match.id
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      scrollElementIntoView(`mobile-service-btn-${match.id}`)
    }
  },
)

watch(
  () => route.query.service,
  (slug) => {
    syncFromQuery(slug)
  },
)

onMounted(async () => {
  try {
    const data = await getServices()
    services.value = Array.isArray(data) ? data : []
    if (services.value.length > 0) {
      selectedServiceId.value = services.value[0].id
      const matched = syncFromQuery(route.query.service)
      if (route.query.service && typeof window !== 'undefined') {
        if (window.innerWidth < 1024) {
          const targetId = matched ? matched.id : services.value[0].id
          scrollElementIntoView(`mobile-service-btn-${targetId}`)
        } else {
          scrollElementIntoView(props.section.sectionId || 'services')
        }
      }
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load services.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <section
    :id="section.sectionId || 'services'"
    class="border-t border-border bg-surface py-16 text-body sm:py-20 lg:py-24"
  >
    <BaseContainer>
      <SectionHeader
        :eyebrow="section.eyebrow"
        :title="section.heading"
        :description="section.description"
      />

      <!-- Loading State -->
      <p v-if="isLoading" class="mt-10 text-sm text-muted">
        Loading engineering services...
      </p>

      <!-- Error State -->
      <div
        v-else-if="error"
        role="alert"
        class="mt-10 rounded-lg border border-error/30 bg-error-bg p-4 text-sm text-error-text"
      >
        {{ error }}
      </div>

      <!-- Empty State -->
      <p v-else-if="services.length === 0" class="mt-10 text-sm text-muted">
        No services are currently available.
      </p>

      <!-- Desktop Interactive Service Explorer -->
      <div v-else class="mt-12">
        <div class="hidden lg:grid lg:grid-cols-[44fr_56fr] lg:items-start lg:gap-10">
          <!-- Left: Numbered Service List -->
          <div class="divide-y divide-border border-y border-border">
            <button
              v-for="(service, index) in services"
              :key="service.id"
              type="button"
              :aria-pressed="selectedService?.id === service.id ? 'true' : 'false'"
              class="group flex min-h-[56px] w-full cursor-pointer items-center gap-4 border-l-2 px-4 py-3.5 text-left transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              :class="
                selectedService?.id === service.id
                  ? 'border-l-primary bg-white text-heading'
                  : 'border-l-transparent bg-transparent text-muted hover:bg-white/60 hover:text-heading'
              "
              @click="selectService(service)"
            >
              <span
                class="w-7 shrink-0 text-xs font-semibold tabular-nums"
                :class="selectedService?.id === service.id ? 'text-primary' : 'text-muted'"
              >
                {{ formatIndex(index) }}
              </span>
              <component
                :is="getIconComponent(service.icon)"
                class="h-4 w-4 shrink-0"
                :class="selectedService?.id === service.id ? 'text-primary' : 'text-muted group-hover:text-heading'"
                aria-hidden="true"
              />
              <span class="text-sm font-semibold leading-snug">
                {{ service.title }}
              </span>
            </button>
          </div>

          <!-- Right: Sticky Service Details Panel -->
          <div class="lg:sticky lg:top-24">
            <ServiceDetailsPanel
              v-if="selectedService"
              :service="selectedService"
              :index-label="formatIndex(selectedIndex >= 0 ? selectedIndex : 0)"
              :detail-page-enabled="servicesDetailEnabled"
            />
          </div>
        </div>

        <!-- Mobile Accessible Accordion (All panel IDs kept in DOM via v-show) -->
        <div class="divide-y divide-border border-y border-border lg:hidden">
          <div v-for="(service, index) in services" :key="service.id">
            <button
              :id="`mobile-service-btn-${service.id}`"
              type="button"
              :aria-expanded="selectedServiceId === service.id ? 'true' : 'false'"
              :aria-controls="`mobile-service-panel-${service.id}`"
              class="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              @click="toggleMobileAccordion(service)"
            >
              <div class="flex items-center gap-3">
                <span
                  class="w-6 shrink-0 text-xs font-semibold tabular-nums"
                  :class="selectedServiceId === service.id ? 'text-primary' : 'text-muted'"
                >
                  {{ formatIndex(index) }}
                </span>
                <component
                  :is="getIconComponent(service.icon)"
                  class="h-4 w-4 shrink-0"
                  :class="selectedServiceId === service.id ? 'text-primary' : 'text-muted'"
                  aria-hidden="true"
                />
                <span class="text-sm font-semibold text-heading">
                  {{ service.title }}
                </span>
              </div>
              <ChevronDown
                class="h-4 w-4 shrink-0 text-muted transition-transform duration-[var(--duration-fast)]"
                :class="selectedServiceId === service.id ? 'rotate-180 text-primary' : ''"
                aria-hidden="true"
              />
            </button>

            <div
              v-show="selectedServiceId === service.id"
              :id="`mobile-service-panel-${service.id}`"
              class="pb-5 pl-9 pr-2"
            >
              <p class="text-sm leading-relaxed text-muted">
                {{ service.shortDescription }}
              </p>
              <RouterLink
                v-if="servicesDetailEnabled"
                :to="`/services/${service.slug}`"
                class="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:text-primary-hover"
              >
                Learn More &rarr;
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>
