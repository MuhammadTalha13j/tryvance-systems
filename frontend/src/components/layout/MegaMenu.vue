<script setup>
import { RouterLink, useRoute } from 'vue-router'
import BaseContainer from '@/components/common/BaseContainer.vue'
import {
  buildIndustryLocation,
  buildServiceLocation,
  useSectionNavigation,
} from '@/composables/useSectionNavigation'
import { getIconComponent } from '@/utils/iconMap'

defineProps({
  type: {
    type: String,
    required: true,
    validator: (value) => ['services', 'industries'].includes(value),
  },
  serviceGroups: {
    type: Array,
    default: () => [],
  },
  industries: {
    type: Array,
    default: () => [],
  },
  previewMode: {
    type: Boolean,
    default: false,
  },
  servicesDetailEnabled: {
    type: Boolean,
    default: false,
  },
  industriesDetailEnabled: {
    type: Boolean,
    default: false,
  },
  panelId: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['close', 'pointerenter', 'pointerleave'])
const route = useRoute()
const { triggerServiceSelection, triggerIndustrySelection } = useSectionNavigation()

const handleServiceClick = (slug) => {
  triggerServiceSelection(slug)
  emit('close')
}

const handleIndustryClick = (slug) => {
  triggerIndustrySelection(slug)
  emit('close')
}
</script>

<template>
  <div
    :id="panelId"
    class="absolute left-0 right-0 top-[calc(100%-1px)] z-40"
    @pointerenter="emit('pointerenter', $event)"
    @pointerleave="emit('pointerleave', $event)"
  >
    <section
      aria-label="Submenu"
      class="max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-border-dark bg-surface-dark text-white shadow-xl"
    >
    <BaseContainer class="py-8">
      <!-- Services 3-Column Mega Menu -->
      <div v-if="type === 'services'">
        <div class="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div v-for="group in serviceGroups" :key="group.id">
            <h3 class="text-xs font-semibold uppercase tracking-[0.08em] text-secondary">
              {{ group.title }}
            </h3>
            <ul class="mt-4 space-y-1.5">
              <li v-for="service in group.items" :key="service.id">
                <RouterLink
                  v-if="!previewMode || servicesDetailEnabled"
                  :to="servicesDetailEnabled ? `/services/${service.slug}` : buildServiceLocation(service.slug, route.query)"
                  class="group flex items-start gap-3 rounded-lg p-2.5 transition-colors duration-[var(--duration-fast)] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  @click="handleServiceClick(service.slug)"
                >
                  <component
                    :is="getIconComponent(service.icon)"
                    class="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span class="text-sm font-medium text-slate-100 group-hover:text-white">
                    {{ service.title }}
                  </span>
                </RouterLink>
                <div
                  v-else
                  aria-disabled="true"
                  class="flex items-start justify-between gap-2 rounded-lg p-2.5 text-slate-200"
                >
                  <div class="flex items-start gap-3">
                    <component
                      :is="getIconComponent(service.icon)"
                      class="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span class="text-sm font-medium text-slate-100">
                      {{ service.title }}
                    </span>
                  </div>
                  <span class="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-300">
                    Planned
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div v-if="servicesDetailEnabled" class="mt-6 flex justify-end border-t border-border-dark pt-5">
          <RouterLink
            to="/services"
            class="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-secondary transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            @click="emit('close')"
          >
            View All Services &rarr;
          </RouterLink>
        </div>
      </div>

      <!-- Industries 2-Column Mega Menu -->
      <div v-else-if="type === 'industries'">
        <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div v-for="industry in industries" :key="industry.id">
            <RouterLink
              v-if="!previewMode || industriesDetailEnabled"
              :to="industriesDetailEnabled ? `/industries/${industry.slug}` : buildIndustryLocation(industry.slug, route.query)"
              class="group flex items-start gap-3.5 rounded-lg border border-transparent p-3.5 transition-colors duration-[var(--duration-fast)] hover:border-border-dark hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              @click="handleIndustryClick(industry.slug)"
            >
              <component
                :is="getIconComponent(industry.icon)"
                class="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                aria-hidden="true"
              />
              <div>
                <p class="text-sm font-semibold text-white">
                  {{ industry.title }}
                </p>
                <p class="mt-1 text-xs leading-relaxed text-slate-300">
                  {{ industry.shortDescription }}
                </p>
              </div>
            </RouterLink>
            <div
              v-else
              aria-disabled="true"
              class="flex items-start justify-between gap-3 rounded-lg border border-border-dark/60 bg-white/[0.02] p-3.5"
            >
              <div class="flex items-start gap-3.5">
                <component
                  :is="getIconComponent(industry.icon)"
                  class="mt-0.5 h-5 w-5 shrink-0 text-secondary"
                  aria-hidden="true"
                />
                <div>
                  <p class="text-sm font-semibold text-white">
                    {{ industry.title }}
                  </p>
                  <p class="mt-1 text-xs leading-relaxed text-slate-300">
                    {{ industry.shortDescription }}
                  </p>
                </div>
              </div>
              <span class="shrink-0 rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-300">
                Planned
              </span>
            </div>
          </div>
        </div>

        <div v-if="industriesDetailEnabled" class="mt-6 flex justify-end border-t border-border-dark pt-5">
          <RouterLink
            to="/industries"
            class="inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold text-secondary transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
            @click="emit('close')"
          >
            View All Industries &rarr;
          </RouterLink>
        </div>
      </div>
    </BaseContainer>
    </section>
  </div>
</template>
