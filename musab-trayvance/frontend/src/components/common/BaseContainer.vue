<script setup>
import { computed } from 'vue'

const props = defineProps({
  size: {
    type: String,
    default: 'default',
    validator: (value) => ['narrow', 'default', 'wide'].includes(value),
  },
  as: {
    type: String,
    default: 'div',
  },
})

const widthClass = computed(() => {
  if (props.size === 'narrow') return 'max-w-[var(--container-narrow)]'
  if (props.size === 'wide') return 'max-w-[var(--container-wide)]'
  return 'max-w-[var(--container-site)]'
})
</script>

<template>
  <component
    :is="as"
    class="mx-auto w-full px-4 sm:px-6 lg:px-8"
    :class="widthClass"
  >
    <slot />
  </component>
</template>
