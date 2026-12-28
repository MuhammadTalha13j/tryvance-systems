<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Check } from '@lucide/vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import IndustryCard from '@/components/sections/home/IndustryCard.vue'
import RelatedServices from '@/components/services/RelatedServices.vue'
import { setPageMeta } from '@/composables/useSeo'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  getCompanySnapshot,
  getIndustries,
  getIndustryBySlug,
  getServices,
} from '@/services/contentService'
import NotFoundView from '@/views/NotFoundView.vue'

const route = useRoute()
const companyData = ref(getCompanySnapshot())
const industry = ref(null)
const allServices = ref([])
const allIndustries = ref([])
const isLoading = ref(true)
const error = ref(null)
const isNotFound = ref(false)
const hasImageError = ref(false)
let activeRequestId = 0

const breadcrumbs = computed(() => [
  { label: 'Home', to: '/' },
  { label: 'Industries', to: '/industries' },
  { label: industry.value?.title || 'Industry' },
])

const relatedServices = computed(() => {
  if (!industry.value || !allServices.value.length) return []
  const byId = new Map(allServices.value.map((s) => [s.id, s]))
  return (industry.value.relatedServiceIds || [])
    .map((id) => byId.get(id))
    .filter(Boolean)
    .slice(0, 3)
})

const relatedIndustries = computed(() => {
  if (!industry.value || !allIndustries.value.length) return []
  const byId = new Map(allIndustries.value.map((i) => [i.id, i]))
  const explicit = (industry.value.relatedIndustryIds || [])
    .map((id) => byId.get(id))
    .filter((item) => item && item.id !== industry.value.id)
  if (explicit.length > 0) return explicit.slice(0, 2)
  return allIndustries.value.filter((i) => i.id !== industry.value.id).slice(0, 2)
})

const loadIndustry = async (slug) => {
  const requestId = ++activeRequestId
  isLoading.value = true
  error.value = null
  isNotFound.value = false
  hasImageError.value = false

  try {
    const [found, servicesList, industriesList] = await Promise.all([
      getIndustryBySlug(slug),
      getServices(),
      getIndustries(),
    ])
    if (requestId !== activeRequestId) return

    allServices.value = Array.isArray(servicesList) ? servicesList : []
    allIndustries.value = Array.isArray(industriesList) ? industriesList : []

    if (!found) {
      industry.value = null
      isNotFound.value = true
      setPageMeta({
        title: 'Page Not Found | TryVance Systems',
        description: 'The requested industry page could not be found.',
        noindex: true,
      })
      return
    }

    industry.value = found
    setPageMeta({
      title: found.seo?.title || `${found.title} | TryVance Systems`,
      description: found.seo?.description || found.shortDescription,
    })
  } catch (err) {
    if (requestId !== activeRequestId) return
    error.value = err instanceof Error ? err.message : 'Unable to load industry.'
  } finally {
    if (requestId === activeRequestId) {
      isLoading.value = false
    }
  }
}

watch(
  () => route.params.slug,
  (slug) => {
    loadIndustry(slug)
  },
  { immediate: true },
)
</script>

<template>
  <NotFoundView v-if="isNotFound" />

  <DefaultLayout v-else>
    <PageHero
      v-if="industry"
      :breadcrumbs="breadcrumbs"
      eyebrow="Industry Focus"
      :title="industry.title"
      :description="industry.shortDescription"
    />

    <section class="bg-white py-16 text-body sm:py-20">
      <BaseContainer>
        <p v-if="isLoading" class="text-sm text-muted">
          Loading industry details...
        </p>

        <div
          v-else-if="error"
          role="alert"
          class="rounded-lg border border-error/30 bg-error-bg p-4 text-sm text-error-text"
        >
          {{ error }}
        </div>

        <div v-else-if="industry" class="space-y-14">
          <div
            v-if="industry.detailedDescription"
            class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            <div class="lg:col-span-7">
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                Overview
              </h2>
              <p class="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                {{ industry.detailedDescription }}
              </p>
            </div>
            <div
              v-if="industry.image || industry.fallbackImage"
              class="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-card)] lg:col-span-5"
            >
              <img
                :src="hasImageError ? industry.fallbackImage : (industry.image || industry.fallbackImage)"
                :alt="industry.imageAlt || industry.title"
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
                :style="{ objectPosition: industry.imagePosition || '50% 30%' }"
                class="aspect-[4/3] h-full w-full object-cover"
                @error="hasImageError = true"
              />
            </div>
          </div>

          <div
            v-if="industry.challenges?.length || industry.solutions?.length"
            class="grid grid-cols-1 gap-10 border-t border-border pt-12 lg:grid-cols-2"
          >
            <div v-if="industry.challenges?.length">
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                Industry Challenges
              </h2>
              <ul class="mt-5 space-y-3">
                <li
                  v-for="challenge in industry.challenges"
                  :key="challenge"
                  class="flex items-start gap-3 text-base text-muted"
                >
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  <span>{{ challenge }}</span>
                </li>
              </ul>
            </div>

            <div v-if="industry.solutions?.length">
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                Technology Solutions
              </h2>
              <ul class="mt-5 space-y-3">
                <li
                  v-for="solution in industry.solutions"
                  :key="solution"
                  class="flex items-start gap-3 text-base text-body"
                >
                  <Check class="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{{ solution }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div
            v-if="industry.capabilities?.length"
            class="border-t border-border pt-12"
          >
            <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
              Relevant Capabilities
            </h2>
            <ul class="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <li
                v-for="cap in industry.capabilities"
                :key="cap"
                class="rounded-lg border border-border bg-surface px-4 py-3 text-sm font-medium text-heading"
              >
                {{ cap }}
              </li>
            </ul>
          </div>
        </div>
      </BaseContainer>
    </section>

    <RelatedServices :services="relatedServices" />

    <section
      v-if="relatedIndustries.length"
      class="bg-bg-dark py-16 text-white sm:py-20"
    >
      <BaseContainer>
        <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-white">
          Other Industries
        </h2>
        <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          <IndustryCard
            v-for="item in relatedIndustries"
            :key="item.id"
            :industry="item"
            :detail-page-enabled="true"
          />
        </div>
      </BaseContainer>
    </section>

    <ContactCTA :section="companyData.contactCtaSection" :contact="companyData.contact" />
  </DefaultLayout>
</template>
