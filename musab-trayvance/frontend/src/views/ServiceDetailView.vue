<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Check } from '@lucide/vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import RelatedServices from '@/components/services/RelatedServices.vue'
import { setPageMeta } from '@/composables/useSeo'
import { navigation } from '@/data/navigation'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  getCompanySnapshot,
  getServiceBySlug,
  getServices,
} from '@/services/contentService'
import NotFoundView from '@/views/NotFoundView.vue'

const route = useRoute()
const companyData = ref(getCompanySnapshot())
const service = ref(null)
const allServices = ref([])
const isLoading = ref(true)
const error = ref(null)
const isNotFound = ref(false)
let activeRequestId = 0

const categoryTitle = computed(() => {
  if (!service.value) return ''
  const match = navigation.serviceCategories.find(
    (c) => c.id === service.value.categoryId,
  )
  return match ? match.title : ''
})

const breadcrumbs = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: service.value?.title || 'Service' },
])

const relatedServices = computed(() => {
  if (!service.value || !allServices.value.length) return []
  const ids = service.value.relatedServiceIds || []
  const byId = new Map(allServices.value.map((s) => [s.id, s]))
  const explicit = ids
    .map((id) => byId.get(id))
    .filter((item) => item && item.id !== service.value.id)
  if (explicit.length > 0) return explicit.slice(0, 3)

  return allServices.value
    .filter(
      (item) =>
        item.categoryId === service.value.categoryId &&
        item.id !== service.value.id,
    )
    .slice(0, 3)
})

const loadService = async (slug) => {
  const requestId = ++activeRequestId
  isLoading.value = true
  error.value = null
  isNotFound.value = false

  try {
    const [found, list] = await Promise.all([
      getServiceBySlug(slug),
      getServices(),
    ])
    if (requestId !== activeRequestId) return

    allServices.value = Array.isArray(list) ? list : []
    if (!found) {
      service.value = null
      isNotFound.value = true
      setPageMeta({
        title: 'Page Not Found | TryVance Systems',
        description: 'The requested service page could not be found.',
        noindex: true,
      })
      return
    }

    service.value = found
    setPageMeta({
      title: found.seo?.title || `${found.title} | TryVance Systems`,
      description: found.seo?.description || found.shortDescription,
    })
  } catch (err) {
    if (requestId !== activeRequestId) return
    error.value = err instanceof Error ? err.message : 'Unable to load service.'
  } finally {
    if (requestId === activeRequestId) {
      isLoading.value = false
    }
  }
}

watch(
  () => route.params.slug,
  (slug) => {
    loadService(slug)
  },
  { immediate: true },
)
</script>

<template>
  <NotFoundView v-if="isNotFound" />

  <DefaultLayout v-else>
    <PageHero
      v-if="service"
      :breadcrumbs="breadcrumbs"
      :eyebrow="categoryTitle"
      :title="service.title"
      :description="service.shortDescription"
    />

    <section class="bg-white py-16 text-body sm:py-20">
      <BaseContainer>
        <p v-if="isLoading" class="text-sm text-muted">
          Loading service details...
        </p>

        <div
          v-else-if="error"
          role="alert"
          class="rounded-lg border border-error/30 bg-error-bg p-4 text-sm text-error-text"
        >
          {{ error }}
        </div>

        <div v-else-if="service" class="space-y-14">
          <!-- Overview -->
          <div v-if="service.detailedDescription" class="max-w-3xl">
            <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
              Overview
            </h2>
            <p class="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {{ service.detailedDescription }}
            </p>
          </div>

          <!-- Challenges & Capabilities -->
          <div
            v-if="service.businessChallenges?.length || service.capabilities?.length"
            class="grid grid-cols-1 gap-10 border-t border-border pt-12 lg:grid-cols-2"
          >
            <div v-if="service.businessChallenges?.length">
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                Business Challenges Addressed
              </h2>
              <ul class="mt-5 space-y-3">
                <li
                  v-for="challenge in service.businessChallenges"
                  :key="challenge"
                  class="flex items-start gap-3 text-base text-muted"
                >
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{{ challenge }}</span>
                </li>
              </ul>
            </div>

            <div v-if="service.capabilities?.length">
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                Capabilities
              </h2>
              <ul class="mt-5 space-y-3">
                <li
                  v-for="capability in service.capabilities"
                  :key="capability"
                  class="flex items-start gap-3 text-base text-body"
                >
                  <Check class="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{{ capability }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Delivery Approach -->
          <div
            v-if="service.deliveryApproach"
            class="max-w-3xl border-t border-border pt-12"
          >
            <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
              Delivery Approach
            </h2>
            <p class="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {{ service.deliveryApproach }}
            </p>
          </div>
        </div>
      </BaseContainer>
    </section>

    <RelatedServices :services="relatedServices" />
    <ContactCTA
      :section="companyData.contactCtaSection"
      :contact="companyData.contact"
      :service-slug="service?.slug || ''"
    />
  </DefaultLayout>
</template>
