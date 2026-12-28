<script setup>
import { ArrowRight } from '@lucide/vue'
import aboutImg from '@/assets/tryvance-images/about.webp'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'

defineProps({
  overview: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section
    :id="overview.sectionId || 'about'"
    class="border-b border-border bg-white py-16 text-body sm:py-20 lg:py-24"
  >
    <BaseContainer>
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <!-- Left Column: Editorial Content -->
        <div class="lg:col-span-6">
          <p class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-primary">
            <span class="h-px w-5 bg-primary" aria-hidden="true" />
            <span>{{ overview.eyebrow }}</span>
          </p>
          <h2 class="mt-4 font-heading text-[length:var(--text-h2)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
            {{ overview.heading }}
          </h2>

          <div class="mt-6 space-y-4">
            <p
              v-for="(paragraph, index) in overview.paragraphs"
              :key="index"
              class="text-base leading-relaxed text-muted sm:text-lg"
            >
              {{ paragraph }}
            </p>
          </div>

          <div v-if="overview.cta?.enabled" class="mt-8">
            <BaseButton :to="overview.cta.to" variant="outline" size="md">
              {{ overview.cta.label }}
              <template #trailing>
                <ArrowRight class="h-4 w-4" aria-hidden="true" />
              </template>
            </BaseButton>
          </div>
        </div>

        <!-- Right Column: Framed Editorial Visual -->
        <div class="lg:col-span-6">
          <div class="overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface shadow-[var(--shadow-card)]">
            <img
              :src="aboutImg"
              alt="Software engineering collaboration session sketching application architecture wireframes"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
              class="aspect-[4/3] h-full w-full object-cover object-top transition-transform duration-500 ease-[var(--ease-standard)] hover:scale-[1.02] motion-reduce:transform-none"
            />
          </div>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>
