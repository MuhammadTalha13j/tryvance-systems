<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'
import { getIconComponent } from '@/utils/iconMap'

const hasImageError = ref(false)

defineProps({
  industry: {
    type: Object,
    required: true,
  },
  isHighlighted: {
    type: Boolean,
    default: false,
  },
  detailPageEnabled: {
    type: Boolean,
    default: false,
  },
  headingLevel: {
    type: String,
    default: 'h3',
    validator: (value) => ['h2', 'h3'].includes(value),
  },
})
</script>

<template>
  <article
    :id="`industry-card-${industry.id}`"
    class="group relative flex flex-col overflow-hidden rounded-[var(--radius-card)] border bg-surface-dark transition-colors duration-[var(--duration-base)] hover:border-secondary/60"
    :class="isHighlighted ? 'border-secondary' : 'border-border-dark'"
  >
    <!-- Visual Container -->
    <div class="relative aspect-[4/3] w-full overflow-hidden bg-bg-dark">
      <img
        v-if="industry.image || industry.fallbackImage"
        :src="hasImageError ? industry.fallbackImage : (industry.image || industry.fallbackImage)"
        :alt="industry.imageAlt || industry.title"
        width="1200"
        height="900"
        loading="lazy"
        decoding="async"
        :style="{ objectPosition: industry.imagePosition || '50% 30%' }"
        class="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-standard)] group-hover:scale-105 motion-reduce:transform-none"
        @error="hasImageError = true"
      />
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/25 to-transparent"
        aria-hidden="true"
      />
      <div class="absolute bottom-3 left-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-dark bg-bg-dark/90 text-secondary">
        <component
          :is="getIconComponent(industry.icon)"
          class="h-5 w-5"
          aria-hidden="true"
        />
      </div>
    </div>

    <!-- Content -->
    <div class="flex flex-1 flex-col p-5 sm:p-6">
      <component
        :is="headingLevel"
        class="font-heading text-lg font-bold leading-snug text-white"
      >
        {{ industry.title }}
      </component>
      <p class="mt-2 flex-1 text-sm leading-relaxed text-slate-300">
        {{ industry.shortDescription }}
      </p>

      <div v-if="detailPageEnabled" class="mt-5 border-t border-border-dark pt-4">
        <RouterLink
          :to="`/industries/${industry.slug}`"
          class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <span>Explore Industry</span>
          <ArrowRight class="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </article>
</template>
