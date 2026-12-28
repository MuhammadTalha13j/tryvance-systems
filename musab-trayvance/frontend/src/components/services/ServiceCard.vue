<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'
import { navigation } from '@/data/navigation'
import { getIconComponent } from '@/utils/iconMap'

const props = defineProps({
  service: {
    type: Object,
    required: true,
  },
  headingLevel: {
    type: String,
    default: 'h3',
    validator: (value) => ['h2', 'h3'].includes(value),
  },
})

const categoryTitle = computed(() => {
  const category = navigation.serviceCategories.find(
    (c) => c.id === props.service.categoryId,
  )
  return category ? category.title : 'Engineering'
})
</script>

<template>
  <article class="flex h-full flex-col rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-[var(--shadow-card)] transition-all duration-[var(--duration-base)] hover:border-slate-300 hover:shadow-[var(--shadow-card-hover)]">
    <div class="flex items-center justify-between gap-3">
      <div class="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-surface text-primary">
        <component
          :is="getIconComponent(service.icon)"
          class="h-5 w-5"
          aria-hidden="true"
        />
      </div>
      <span class="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
        {{ categoryTitle }}
      </span>
    </div>

    <component
      :is="headingLevel"
      class="mt-5 font-heading text-lg font-bold leading-snug text-heading"
    >
      {{ service.title }}
    </component>

    <p class="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
      {{ service.shortDescription }}
    </p>

    <div class="mt-6 border-t border-border pt-4">
      <RouterLink
        :to="`/services/${service.slug}`"
        class="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span>Learn More</span>
        <ArrowRight class="h-4 w-4" aria-hidden="true" />
      </RouterLink>
    </div>
  </article>
</template>
