<script setup>
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { getIconComponent } from '@/utils/iconMap'

defineProps({
  section: {
    type: Object,
    required: true,
  },
  pillars: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section
    :id="section.sectionId || 'why-tryvance'"
    class="border-t border-border bg-surface py-16 text-body sm:py-20 lg:py-24"
  >
    <BaseContainer>
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[42fr_58fr] lg:items-start lg:gap-16">
        <!-- Left Column (~42%): Section Header -->
        <div class="lg:sticky lg:top-28">
          <SectionHeader
            :eyebrow="section.eyebrow"
            :title="section.heading"
            :description="section.description"
          />
          <div class="mt-8 h-0.5 w-16 bg-primary" aria-hidden="true" />
        </div>

        <!-- Right Column (~58%): Four Engineering Pillars -->
        <ol class="divide-y divide-border border-y border-border">
          <li
            v-for="pillar in pillars"
            :key="pillar.id"
            class="flex items-start gap-5 py-6 transition-colors duration-[var(--duration-fast)] hover:bg-white/60 sm:px-3"
          >
            <div class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-[var(--shadow-card)]">
              <component
                :is="getIconComponent(pillar.icon)"
                class="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            <div class="min-w-0 flex-1">
              <div class="flex items-baseline gap-2.5">
                <span class="text-xs font-semibold tabular-nums text-primary">
                  {{ pillar.order }}
                </span>
                <h3 class="font-heading text-lg font-bold leading-snug text-heading">
                  {{ pillar.title }}
                </h3>
              </div>
              <p class="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                {{ pillar.description }}
              </p>
            </div>
          </li>
        </ol>
      </div>
    </BaseContainer>
  </section>
</template>
