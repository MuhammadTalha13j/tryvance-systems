<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import HowWeWork from '@/components/sections/home/HowWeWork.vue'
import ServiceCard from '@/components/services/ServiceCard.vue'
import { navigation } from '@/data/navigation'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  getCompany,
  getCompanySnapshot,
  getServices,
} from '@/services/contentService'

const route = useRoute()
const router = useRouter()
const companyData = ref(getCompanySnapshot())
const services = ref([])
const activeCategory = ref('all')
const isLoading = ref(true)
const error = ref(null)

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Services' },
]

const categories = computed(() => [
  { id: 'all', title: 'All Services' },
  ...[...navigation.serviceCategories].sort((a, b) => a.order - b.order),
])

const filteredServices = computed(() => {
  if (activeCategory.value === 'all') return services.value
  return services.value.filter((s) => s.categoryId === activeCategory.value)
})

const selectCategory = async (categoryId) => {
  activeCategory.value = categoryId
  const nextQuery = { ...route.query }
  if (categoryId === 'all') {
    delete nextQuery.category
  } else {
    nextQuery.category = categoryId
  }
  await router.replace({
    path: route.path,
    query: nextQuery,
    state: { preserveScroll: true },
  })
}

watch(
  () => route.query.category,
  (category) => {
    const valid = categories.value.some((c) => c.id === category)
    activeCategory.value = valid ? category : 'all'
  },
)

onMounted(async () => {
  if (route.query.category && categories.value.some((c) => c.id === route.query.category)) {
    activeCategory.value = route.query.category
  }

  try {
    const [freshCompany, servicesData] = await Promise.all([
      getCompany(),
      getServices(),
    ])
    if (freshCompany) companyData.value = freshCompany
    services.value = Array.isArray(servicesData) ? servicesData : []
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load services.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <DefaultLayout>
    <PageHero
      :breadcrumbs="breadcrumbs"
      :eyebrow="companyData.servicesPage.eyebrow"
      :title="companyData.servicesPage.heading"
      :description="companyData.servicesPage.description"
    />

    <section class="bg-surface py-16 text-body sm:py-20">
      <BaseContainer>
        <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
          Explore by Category
        </h2>

        <!-- Category Filters -->
        <div
          role="group"
          aria-label="Filter services by category"
          class="mt-4 flex flex-wrap items-center gap-2"
        >
          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            :aria-pressed="activeCategory === cat.id ? 'true' : 'false'"
            class="min-h-[44px] cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            :class="
              activeCategory === cat.id
                ? 'border-primary bg-primary text-white'
                : 'border-border bg-white text-heading hover:bg-slate-100'
            "
            @click="selectCategory(cat.id)"
          >
            {{ cat.title }}
          </button>
        </div>

        <p v-if="isLoading" class="mt-10 text-sm text-muted">
          Loading services...
        </p>

        <div
          v-else-if="error"
          role="alert"
          class="mt-10 rounded-lg border border-error/30 bg-error-bg p-4 text-sm text-error-text"
        >
          {{ error }}
        </div>

        <div
          v-else
          class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <ServiceCard
            v-for="service in filteredServices"
            :key="service.id"
            :service="service"
          />
        </div>
      </BaseContainer>
    </section>

    <HowWeWork :section="companyData.howWeWorkSection" :steps="companyData.processSteps" />
    <ContactCTA :section="companyData.contactCtaSection" :contact="companyData.contact" />
  </DefaultLayout>
</template>
