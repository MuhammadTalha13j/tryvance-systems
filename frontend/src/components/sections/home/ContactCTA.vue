<script setup>
import { computed } from 'vue'
import { ArrowRight } from '@lucide/vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { getContactDestination } from '@/composables/useSectionNavigation'

const props = defineProps({
  section: {
    type: Object,
    required: true,
  },
  contact: {
    type: Object,
    default: () => ({}),
  },
  serviceSlug: {
    type: String,
    default: '',
  },
})

const isDev = import.meta.env.DEV
const contactDestination = computed(() => getContactDestination(props.contact))
</script>

<template>
  <section
    v-if="contactDestination.enabled || isDev"
    :id="section.sectionId || 'contact'"
    class="relative overflow-hidden border-t border-border-dark bg-surface-dark bg-enterprise-grid-dark py-20 text-white sm:py-24 lg:py-28"
  >
    <div
      class="pointer-events-none absolute inset-0 hero-radial-glow opacity-60"
      aria-hidden="true"
    />
    <BaseContainer size="narrow" class="relative z-10">
      <SectionHeader
        :eyebrow="section.eyebrow"
        :title="section.heading"
        :description="section.description"
        align="center"
        surface="dark"
      />

      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <BaseButton
          v-if="contactDestination.enabled"
          :to="contactDestination.type === 'route' ? (serviceSlug ? { path: contactDestination.to, query: { service: serviceSlug } } : contactDestination.to) : null"
          :href="contactDestination.type === 'email' ? contactDestination.href : null"
          variant="primary"
          surface="dark"
          size="lg"
        >
          {{ section.ctaLabel }}
          <template #trailing>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </template>
        </BaseButton>

        <BaseButton
          v-else-if="isDev"
          variant="primary"
          surface="dark"
          size="lg"
          disabled
        >
          {{ section.ctaLabel }} (Preview)
        </BaseButton>
      </div>
    </BaseContainer>
  </section>
</template>
