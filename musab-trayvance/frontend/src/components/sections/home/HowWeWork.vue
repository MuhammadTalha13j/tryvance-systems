<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { getIconComponent } from '@/utils/iconMap'

defineProps({
  section: {
    type: Object,
    required: true,
  },
  steps: {
    type: Array,
    required: true,
  },
})

const sectionRef = ref(null)
const hasAnimated = ref(false)
let observer = null

onMounted(() => {
  if (typeof window !== 'undefined') {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReducedMotion) {
      hasAnimated.value = true
      return
    }
  }

  if (typeof IntersectionObserver !== 'undefined' && sectionRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry?.isIntersecting) {
          hasAnimated.value = true
          observer?.disconnect()
          observer = null
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(sectionRef.value)
  } else {
    hasAnimated.value = true
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
})
</script>

<template>
  <section
    :id="section.sectionId || 'how-we-work'"
    ref="sectionRef"
    class="bg-white py-16 text-body sm:py-20 lg:py-24"
  >
    <BaseContainer>
      <SectionHeader
        :eyebrow="section.eyebrow"
        :title="section.heading"
        :description="section.description"
      />

      <div class="relative mt-14">
        <!-- Semantic Ordered Process Stages with Exact Per-Step Connecting Segments -->
        <ol class="relative grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
          <li
            v-for="(step, index) in steps"
            :key="step.id"
            class="relative pl-16 lg:pl-0 lg:pt-16"
          >
            <!-- Desktop Horizontal Segment to Next Stage -->
            <div
              v-if="index < steps.length - 1"
              class="pointer-events-none absolute left-12 right-[-2.5rem] top-6 hidden h-0.5 bg-border lg:block"
              aria-hidden="true"
            >
              <div
                class="h-full origin-left bg-primary transition-transform duration-500 ease-[var(--ease-standard)] motion-reduce:transition-none"
                :style="{ transitionDelay: `${index * 180}ms` }"
                :class="hasAnimated ? 'scale-x-100' : 'scale-x-0'"
              />
            </div>

            <!-- Mobile/Tablet Vertical Segment to Next Stage -->
            <div
              v-if="index < steps.length - 1"
              class="pointer-events-none absolute bottom-[-3rem] left-6 top-12 w-0.5 bg-border lg:hidden"
              aria-hidden="true"
            >
              <div
                class="h-full w-full origin-top bg-primary transition-transform duration-500 ease-[var(--ease-standard)] motion-reduce:transition-none"
                :style="{ transitionDelay: `${index * 180}ms` }"
                :class="hasAnimated ? 'scale-y-100' : 'scale-y-0'"
              />
            </div>

            <!-- Stage Node Indicator -->
            <div
              class="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white transition-colors duration-500 motion-reduce:transition-none"
              :style="{ transitionDelay: `${index * 150}ms` }"
              :class="
                hasAnimated
                  ? 'border-primary text-primary'
                  : 'border-border text-muted'
              "
            >
              <component
                :is="getIconComponent(step.icon)"
                class="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            <p class="text-xs font-semibold uppercase tracking-[0.1em] text-primary">
              {{ step.order }}
            </p>
            <h3 class="mt-2 font-heading text-[length:var(--text-h3)] font-bold text-heading">
              {{ step.title }}
            </h3>
            <p class="mt-3 text-base leading-relaxed text-muted">
              {{ step.description }}
            </p>

            <ul class="mt-5 space-y-2 border-t border-border pt-4">
              <li
                v-for="activity in step.activities"
                :key="activity"
                class="flex items-center gap-2.5 text-sm font-medium text-body"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
                <span>{{ activity }}</span>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </BaseContainer>
  </section>
</template>
