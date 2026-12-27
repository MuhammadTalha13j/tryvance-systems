<script setup>
import BaseContainer from '@/components/common/BaseContainer.vue'
import Breadcrumbs from '@/components/common/Breadcrumbs.vue'

defineProps({
  breadcrumbs: {
    type: Array,
    default: () => [],
  },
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
})
</script>

<template>
  <section class="relative overflow-hidden border-b border-border-dark bg-bg-dark bg-enterprise-grid-dark py-12 text-white sm:py-16 lg:py-20">
    <div
      class="pointer-events-none absolute inset-0 hero-radial-glow opacity-75"
      aria-hidden="true"
    />
    <BaseContainer class="relative z-10">
      <Breadcrumbs v-if="breadcrumbs.length" :items="breadcrumbs" surface="dark" />

      <div class="mt-6 max-w-3xl">
        <p
          v-if="eyebrow"
          class="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-secondary"
        >
          <span class="h-px w-5 bg-secondary" aria-hidden="true" />
          <span>{{ eyebrow }}</span>
        </p>
        <h1 class="mt-3 font-heading text-[length:var(--text-h1)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
          {{ title }}
        </h1>
        <p
          v-if="description"
          class="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {{ description }}
        </p>
      </div>

      <div v-if="$slots.actions" class="mt-8 flex flex-wrap items-center gap-4">
        <slot name="actions" />
      </div>
    </BaseContainer>
  </section>
</template>
