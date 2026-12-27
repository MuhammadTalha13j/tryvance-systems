<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import IndustryCard from '@/components/sections/home/IndustryCard.vue'
import {
  scrollElementIntoView,
  useSectionNavigation,
} from '@/composables/useSectionNavigation'
import { navigation } from '@/data/navigation'
import { getIndustries } from '@/services/contentService'

const props = defineProps({
  section: {
    type: Object,
    required: true,
  },
})

const route = useRoute()
const { selectionSignal } = useSectionNavigation()
const industries = ref([])
const highlightedIndustryId = ref(null)
const isLoading = ref(true)
const error = ref(null)

const industriesDetailEnabled = computed(() =>
  Boolean(navigation.primary.find((item) => item.id === 'industries')?.detailPageEnabled),
)

const syncFromQuery = (slug) => {
  if (!slug || !industries.value.length) {
    highlightedIndustryId.value = null
    return null
  }
  const match = industries.value.find((item) => item.slug === slug) || null
  highlightedIndustryId.value = match ? match.id : null
  return match
}

watch(
  () => selectionSignal.value.tick,
  () => {
    if (selectionSignal.value.type !== 'industry') return
    const match = industries.value.find((item) => item.slug === selectionSignal.value.slug)
    if (!match) return
    highlightedIndustryId.value = match.id
    scrollElementIntoView(`industry-card-${match.id}`)
  },
)

watch(
  () => route.query.industry,
  (slug) => {
    syncFromQuery(slug)
  },
)

onMounted(async () => {
  try {
    const data = await getIndustries()
    industries.value = Array.isArray(data) ? data : []
    const matched = syncFromQuery(route.query.industry)
    if (route.query.industry) {
      if (matched) {
        scrollElementIntoView(`industry-card-${matched.id}`)
      } else {
        scrollElementIntoView(props.section.sectionId || 'industries')
      }
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load industries.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <section
    :id="section.sectionId || 'industries'"
    class="bg-bg-dark py-16 text-white sm:py-20 lg:py-24"
  >
    <BaseContainer>
      <SectionHeader
        :eyebrow="section.eyebrow"
        :title="section.heading"
        :description="section.description"
        surface="dark"
      />

      <p v-if="isLoading" class="mt-10 text-sm text-slate-300">
        Loading industries...
      </p>

      <div
        v-else-if="error"
        role="alert"
        class="mt-10 rounded-lg border border-error/40 bg-error/10 p-4 text-sm text-red-200"
      >
        {{ error }}
      </div>

      <p v-else-if="industries.length === 0" class="mt-10 text-sm text-slate-300">
        No industries are currently available.
      </p>

      <div
        v-else
        class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"
      >
        <IndustryCard
          v-for="industry in industries"
          :key="industry.id"
          :industry="industry"
          :is-highlighted="highlightedIndustryId === industry.id"
          :detail-page-enabled="industriesDetailEnabled"
        />
      </div>
    </BaseContainer>
  </section>
</template>
