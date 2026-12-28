<script setup>
import { computed } from 'vue'
import { ArrowRight, Check } from '@lucide/vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { navigation } from '@/data/navigation'
import { getIconComponent } from '@/utils/iconMap'

const props = defineProps({
  service: {
    type: Object,
    required: true,
  },
  indexLabel: {
    type: String,
    required: true,
  },
  detailPageEnabled: {
    type: Boolean,
    default: false,
  },
})

const categoryTitle = computed(() => {
  const category = navigation.serviceCategories.find(
    (c) => c.id === props.service.categoryId,
  )
  return category ? category.title : 'Engineering Service'
})
</script>

<template>
  <Transition name="service-panel" mode="out-in">
    <article
      :key="service.id"
      class="rounded-[var(--radius-card)] border border-border border-t-2 border-t-primary bg-white p-6 shadow-[var(--shadow-elevated)] sm:p-8 lg:p-10"
    >
      <div class="flex items-center justify-between gap-4 border-b border-border pb-6">
        <div class="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-primary/15 bg-surface text-primary">
          <component
            :is="getIconComponent(service.icon)"
            class="h-6 w-6"
            aria-hidden="true"
          />
        </div>
        <span class="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
          {{ indexLabel }} / {{ categoryTitle }}
        </span>
      </div>

      <h3 class="mt-6 font-heading text-[length:var(--text-h3)] font-bold leading-[1.2] text-heading">
        {{ service.title }}
      </h3>

      <p class="mt-4 text-base leading-relaxed text-muted sm:text-lg">
        {{ service.shortDescription }}
      </p>

      <!-- Render Verified Capabilities When Available -->
      <ul
        v-if="service.capabilities && service.capabilities.length > 0"
        class="mt-6 grid grid-cols-1 gap-2.5 border-t border-border pt-6 sm:grid-cols-2"
      >
        <li
          v-for="capability in service.capabilities.slice(0, 4)"
          :key="capability"
          class="flex items-start gap-2.5 text-sm text-body"
        >
          <Check class="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>{{ capability }}</span>
        </li>
      </ul>

      <!-- Dedicated Service Page CTA -->
      <div v-if="detailPageEnabled" class="mt-8 border-t border-border pt-6">
        <BaseButton :to="`/services/${service.slug}`" variant="outline" size="md">
          Learn More
          <template #trailing>
            <ArrowRight class="h-4 w-4" aria-hidden="true" />
          </template>
        </BaseButton>
      </div>
    </article>
  </Transition>
</template>
