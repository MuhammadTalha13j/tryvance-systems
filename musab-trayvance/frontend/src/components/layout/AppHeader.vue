<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Menu } from '@lucide/vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import DesktopNavigation from '@/components/layout/DesktopNavigation.vue'
import MobileNavigation from '@/components/layout/MobileNavigation.vue'
import { getContactDestination } from '@/composables/useSectionNavigation'
import { navigation } from '@/data/navigation'
import { getCompany, getIndustries, getServices } from '@/services/contentService'

defineProps({
  previewMode: {
    type: Boolean,
    default: false,
  },
})

const services = ref([])
const industries = ref([])
const companyContact = ref(null)
const isMobileOpen = ref(false)
const hamburgerRef = ref(null)

const contactDestination = computed(() => getContactDestination(companyContact.value))
const servicesDetailEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'services')?.detailPageEnabled),
)
const industriesDetailEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'industries')?.detailPageEnabled),
)

const serviceGroups = computed(() => {
  const sortedCategories = [...navigation.serviceCategories].sort(
    (a, b) => a.order - b.order,
  )
  return sortedCategories.map((category) => ({
    id: category.id,
    title: category.title,
    items: services.value.filter((service) => service.categoryId === category.id),
  }))
})

const closeMobile = () => {
  isMobileOpen.value = false
  hamburgerRef.value?.focus()
}

const isScrolled = ref(false)

const handleScroll = () => {
  if (typeof window === 'undefined') return
  isScrolled.value = window.scrollY > 8
}

onMounted(async () => {
  if (typeof window !== 'undefined') {
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
  }
  try {
    const [companyData, servicesData, industriesData] = await Promise.all([
      getCompany(),
      getServices(),
      getIndustries(),
    ])
    companyContact.value = companyData?.contact || null
    services.value = servicesData
    industries.value = industriesData
  } catch {
    companyContact.value = null
    services.value = []
    industries.value = []
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('scroll', handleScroll)
  }
})
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b border-border-dark bg-brand-navy/95 backdrop-blur-sm transition-shadow duration-[var(--duration-base)]"
    :class="isScrolled ? 'shadow-[var(--shadow-elevated)]' : ''"
  >
    <BaseContainer class="flex h-[76px] items-center justify-between gap-4">
      <!-- Official Text Wordmark -->
      <RouterLink
        to="/"
        class="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-md px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
      >
        <span
          class="h-7 w-0.5 rounded-full bg-gradient-to-b from-secondary to-primary"
          aria-hidden="true"
        />
        <span class="flex flex-col justify-center">
          <span class="font-heading text-base font-bold tracking-[0.08em] text-white sm:text-[17px]">
            TRYVANCE
          </span>
          <span class="text-[9px] font-semibold tracking-[0.18em] text-secondary">
            SYSTEMS
          </span>
        </span>
      </RouterLink>

      <!-- Desktop Navigation -->
      <DesktopNavigation
        :items="navigation.primary"
        :service-groups="serviceGroups"
        :industries="industries"
        :services-detail-enabled="servicesDetailEnabled"
        :industries-detail-enabled="industriesDetailEnabled"
        :preview-mode="previewMode"
      />

      <!-- Right Actions -->
      <div class="flex shrink-0 items-center gap-2">
        <div v-if="contactDestination.enabled || previewMode" class="hidden whitespace-nowrap xl:block">
          <BaseButton
            v-if="contactDestination.enabled"
            :to="contactDestination.type === 'route' ? contactDestination.to : null"
            :href="contactDestination.type === 'email' ? contactDestination.href : null"
            variant="primary"
            surface="dark"
            size="sm"
          >
            {{ contactDestination.label }}
          </BaseButton>
          <BaseButton
            v-else
            variant="primary"
            surface="dark"
            size="sm"
            disabled
          >
            {{ contactDestination.label }}
          </BaseButton>
        </div>

        <button
          ref="hamburgerRef"
          type="button"
          aria-label="Open navigation menu"
          :aria-expanded="isMobileOpen ? 'true' : 'false'"
          aria-controls="mobile-nav-drawer"
          class="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary xl:hidden"
          @click="isMobileOpen = true"
        >
          <Menu class="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </BaseContainer>

    <!-- Mobile Navigation Drawer -->
    <MobileNavigation
      :is-open="isMobileOpen"
      :items="navigation.primary"
      :contact-destination="contactDestination"
      :service-groups="serviceGroups"
      :industries="industries"
      :services-detail-enabled="servicesDetailEnabled"
      :industries-detail-enabled="industriesDetailEnabled"
      :preview-mode="previewMode"
      @close="closeMobile"
    />
  </header>
</template>
