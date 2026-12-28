<script setup>
import { RouterLink } from 'vue-router'
import { ChevronRight } from '@lucide/vue'

defineOptions({
  name: 'AppBreadcrumbs',
})

defineProps({
  items: {
    type: Array,
    required: true,
  },
  surface: {
    type: String,
    default: 'dark',
    validator: (value) => ['light', 'dark'].includes(value),
  },
})
</script>

<template>
  <nav aria-label="Breadcrumb">
    <ol class="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
      <li
        v-for="(item, index) in items"
        :key="item.label"
        class="inline-flex items-center gap-1.5"
      >
        <ChevronRight
          v-if="index > 0"
          class="h-3.5 w-3.5 shrink-0"
          :class="surface === 'dark' ? 'text-slate-500' : 'text-muted'"
          aria-hidden="true"
        />
        <RouterLink
          v-if="item.to && index < items.length - 1"
          :to="item.to"
          class="rounded px-1 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
          :class="
            surface === 'dark'
              ? 'text-slate-300 hover:text-white focus-visible:outline-secondary'
              : 'text-muted hover:text-heading focus-visible:outline-primary'
          "
        >
          {{ item.label }}
        </RouterLink>
        <span
          v-else
          aria-current="page"
          class="px-1 py-0.5 font-medium"
          :class="surface === 'dark' ? 'text-secondary' : 'text-heading'"
        >
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>
