<script setup>
import { computed } from 'vue'

const props = defineProps({
  surface: {
    type: String,
    default: 'light',
    validator: (value) => ['light', 'dark'].includes(value),
  },
  interactive: {
    type: Boolean,
    default: false,
  },
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  as: {
    type: String,
    default: 'div',
  },
})

const surfaceClasses = computed(() => {
  if (props.surface === 'dark') {
    return props.interactive
      ? 'bg-surface-dark border-border-dark text-white hover:border-slate-600'
      : 'bg-surface-dark border-border-dark text-white'
  }
  return props.interactive
    ? 'bg-white border-border text-body hover:border-slate-300 hover:shadow-[var(--shadow-card-hover)]'
    : 'bg-white border-border text-body'
})

const paddingClasses = computed(() => {
  if (props.padding === 'sm') return 'p-4'
  if (props.padding === 'lg') return 'p-8'
  return 'p-6'
})
</script>

<template>
  <component
    :is="as"
    class="rounded-[var(--radius-card)] border shadow-[var(--shadow-card)] transition-all duration-[var(--duration-base)] ease-[var(--ease-standard)]"
    :class="[surfaceClasses, paddingClasses]"
  >
    <div v-if="$slots.header" class="mb-4">
      <slot name="header" />
    </div>
    <div>
      <slot />
    </div>
    <div
      v-if="$slots.footer"
      class="mt-5 border-t pt-4"
      :class="surface === 'dark' ? 'border-border-dark' : 'border-border'"
    >
      <slot name="footer" />
    </div>
  </component>
</template>
