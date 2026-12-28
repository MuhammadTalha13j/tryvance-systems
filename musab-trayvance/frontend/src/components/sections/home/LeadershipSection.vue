<script setup>
import { onMounted, ref } from 'vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import LeadershipCard from '@/components/sections/home/LeadershipCard.vue'
import { getLeadership } from '@/services/contentService'

defineProps({
  section: {
    type: Object,
    required: true,
  },
})

const members = ref([])
const isLoading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const data = await getLeadership()
    members.value = Array.isArray(data) ? data : []
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load leadership.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <section
    :id="section.sectionId || 'leadership'"
    class="bg-white py-16 text-body sm:py-20 lg:py-24"
  >
    <BaseContainer>
      <SectionHeader
        :eyebrow="section.eyebrow"
        :title="section.heading"
        :description="section.description"
      />

      <p v-if="isLoading" class="mt-10 text-sm text-muted">
        Loading leadership team...
      </p>

      <div
        v-else-if="error"
        role="alert"
        class="mt-10 rounded-lg border border-error/30 bg-error-bg p-4 text-sm text-error-text"
      >
        {{ error }}
      </div>

      <p v-else-if="members.length === 0" class="mt-10 text-sm text-muted">
        Leadership information is currently unavailable.
      </p>

      <div
        v-else
        class="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        <LeadershipCard
          v-for="member in members"
          :key="member.id"
          :member="member"
        />
      </div>
    </BaseContainer>
  </section>
</template>
