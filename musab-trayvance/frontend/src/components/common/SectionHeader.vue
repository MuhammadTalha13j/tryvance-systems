<script setup>
import { computed } from 'vue'

const props = defineProps({
  eyebrow: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  align: {
    type: String,
    default: 'left',
    validator: (value) => ['left', 'center'].includes(value),
  },
  surface: {
    type: String,
    default: 'light',
    validator: (value) => ['light', 'dark'].includes(value),
  },
  headingLevel: {
    type: String,
    default: 'h2',
    validator: (value) => ['h1', 'h2', 'h3'].includes(value),
  },
})

const alignClass = computed(() =>
  props.align === 'center' ? 'mx-auto text-center' : 'text-left',
)

const eyebrowClass = computed(() =>
  props.surface === 'dark' ? 'text-secondary' : 'text-primary',
)

const titleClass = computed(() =>
  props.surface === 'dark' ? 'text-white' : 'text-heading',
)

const descriptionClass = computed(() =>
  props.surface === 'dark' ? 'text-slate-300' : 'text-muted',
)

const headingSizeClass = computed(() => {
  if (props.headingLevel === 'h1') return 'text-[length:var(--text-h1)] leading-[1.1]'
  if (props.headingLevel === 'h3') return 'text-[length:var(--text-h3)] leading-[1.2]'
  return 'text-[length:var(--text-h2)] leading-[1.15]'
})
</script>

<template>
  <div class="max-w-3xl" :class="alignClass">
    <p
      v-if="eyebrow"
      class="text-xs font-semibold uppercase tracking-[0.08em]"
      :class="eyebrowClass"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="headingLevel"
      class="mt-2 font-bold"
      :class="[titleClass, headingSizeClass]"
    >
      {{ title }}
    </component>
    <p
      v-if="description"
      class="mt-4 text-base leading-relaxed sm:text-lg"
      :class="descriptionClass"
    >
      {{ description }}
    </p>
  </div>
</template>
