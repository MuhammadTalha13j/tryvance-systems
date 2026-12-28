<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronDown, X } from '@lucide/vue'
import BaseButton from '@/components/common/BaseButton.vue'
import {
  buildIndustryLocation,
  buildServiceLocation,
  isNavItemActive,
  useSectionNavigation,
} from '@/composables/useSectionNavigation'
import { getIconComponent } from '@/utils/iconMap'

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
  items: {
    type: Array,
    default: () => [],
  },
  contactDestination: {
    type: Object,
    default: () => ({ enabled: false, type: 'none', to: null, href: null, label: 'Contact Us' }),
  },
  serviceGroups: {
    type: Array,
    default: () => [],
  },
  industries: {
    type: Array,
    default: () => [],
  },
  servicesDetailEnabled: {
    type: Boolean,
    default: false,
  },
  industriesDetailEnabled: {
    type: Boolean,
    default: false,
  },
  previewMode: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['close'])

const route = useRoute()
const { triggerServiceSelection, triggerIndustrySelection } = useSectionNavigation()
const drawerRef = ref(null)
const closeButtonRef = ref(null)
const expandedSection = ref(null)

const visibleItems = computed(() =>
  props.previewMode ? props.items : props.items.filter((item) => item.enabled),
)

const toggleSection = (key) => {
  expandedSection.value = expandedSection.value === key ? null : key
}

const handleMobileServiceClick = (slug) => {
  emit('close')
  triggerServiceSelection(slug)
}

const handleMobileIndustryClick = (slug) => {
  emit('close')
  triggerIndustrySelection(slug)
}

const lockScroll = (locked) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = locked ? 'hidden' : ''
  }
}

const handleKeydown = (event) => {
  if (!props.isOpen) return

  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }

  if (event.key === 'Tab' && drawerRef.value) {
    const focusable = drawerRef.value.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }
}

const handleResize = () => {
  if (props.isOpen && window.innerWidth >= 1280) {
    emit('close')
  }
}

const onAfterEnter = async () => {
  await nextTick()
  closeButtonRef.value?.focus()
}

watch(
  () => props.isOpen,
  (open) => {
    lockScroll(open)
    if (!open) {
      expandedSection.value = null
    }
  },
)

watch(
  () => route.fullPath,
  () => {
    if (props.isOpen) emit('close')
  },
)

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  lockScroll(false)
  document.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer-fade" @after-enter="onAfterEnter">
      <div
        v-if="isOpen"
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        class="fixed inset-0 z-50 flex justify-end xl:hidden"
      >
        <!-- Backdrop -->
        <div
          class="drawer-backdrop fixed inset-0 bg-brand-navy/75"
          aria-hidden="true"
          @click="emit('close')"
        />

        <!-- Drawer Panel -->
        <div
          ref="drawerRef"
          class="drawer-panel relative z-10 flex h-full w-full max-w-sm flex-col overflow-y-auto border-l border-border-dark bg-brand-navy p-6 text-white shadow-2xl"
        >
          <div class="flex items-center justify-between border-b border-border-dark pb-4">
            <span class="font-heading text-sm font-bold tracking-[0.08em] text-white">
              TRYVANCE SYSTEMS
            </span>
            <button
              ref="closeButtonRef"
              type="button"
              aria-label="Close navigation menu"
              class="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              @click="emit('close')"
            >
              <X class="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" class="mt-6 flex-1">
            <ul class="space-y-1">
              <li v-for="item in visibleItems" :key="item.id">
                <!-- Expandable Mega Menu Group -->
                <div v-if="item.megaMenu">
                  <button
                    type="button"
                    :aria-expanded="expandedSection === item.megaMenu ? 'true' : 'false'"
                    :aria-current="isNavItemActive(item, route) ? 'true' : undefined"
                    class="flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                    :class="
                      isNavItemActive(item, route)
                        ? 'bg-white/10 text-secondary'
                        : expandedSection === item.megaMenu
                          ? 'bg-white/5 text-white'
                          : 'text-slate-100 hover:bg-white/5'
                    "
                    @click="toggleSection(item.megaMenu)"
                  >
                    <span>{{ item.label }}</span>
                    <ChevronDown
                      class="h-4 w-4 transition-transform duration-[var(--duration-fast)]"
                      :class="expandedSection === item.megaMenu ? 'rotate-180' : ''"
                      aria-hidden="true"
                    />
                  </button>

                  <!-- Expanded Services -->
                  <div
                    v-if="item.megaMenu === 'services' && expandedSection === 'services'"
                    class="mt-1 space-y-4 border-l border-border-dark pl-4"
                  >
                    <div v-for="group in serviceGroups" :key="group.id">
                      <p class="py-1 text-xs font-semibold uppercase tracking-[0.08em] text-secondary">
                        {{ group.title }}
                      </p>
                      <ul class="space-y-1">
                        <li v-for="service in group.items" :key="service.id">
                          <RouterLink
                            v-if="!previewMode || servicesDetailEnabled"
                            :to="servicesDetailEnabled ? `/services/${service.slug}` : buildServiceLocation(service.slug, route.query)"
                            class="flex min-h-[44px] items-center gap-2.5 rounded-md px-2 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
                            @click="servicesDetailEnabled ? emit('close') : handleMobileServiceClick(service.slug)"
                          >
                            <component
                              :is="getIconComponent(service.icon)"
                              class="h-4 w-4 shrink-0 text-secondary"
                              aria-hidden="true"
                            />
                            <span>{{ service.title }}</span>
                          </RouterLink>
                          <div
                            v-else
                            aria-disabled="true"
                            class="flex min-h-[44px] items-center justify-between gap-2 rounded-md px-2 py-2 text-sm text-slate-300"
                          >
                            <div class="flex items-center gap-2.5">
                              <component
                                :is="getIconComponent(service.icon)"
                                class="h-4 w-4 shrink-0 text-secondary"
                                aria-hidden="true"
                              />
                              <span>{{ service.title }}</span>
                            </div>
                            <span class="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase text-slate-300">
                              Planned
                            </span>
                          </div>
                        </li>
                      </ul>
                    </div>

                    <div v-if="servicesDetailEnabled" class="pt-1">
                      <RouterLink
                        to="/services"
                        class="flex min-h-[44px] items-center rounded-md px-2 py-2 text-sm font-semibold text-secondary hover:bg-white/5 hover:text-white"
                        @click="emit('close')"
                      >
                        View All Services &rarr;
                      </RouterLink>
                    </div>
                  </div>

                  <!-- Expanded Industries -->
                  <div
                    v-else-if="item.megaMenu === 'industries' && expandedSection === 'industries'"
                    class="mt-1 space-y-1 border-l border-border-dark pl-4"
                  >
                    <div v-for="industry in industries" :key="industry.id">
                      <RouterLink
                        v-if="!previewMode || industriesDetailEnabled"
                        :to="industriesDetailEnabled ? `/industries/${industry.slug}` : buildIndustryLocation(industry.slug, route.query)"
                        class="flex min-h-[44px] items-center gap-2.5 rounded-md px-2 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
                        @click="industriesDetailEnabled ? emit('close') : handleMobileIndustryClick(industry.slug)"
                      >
                        <component
                          :is="getIconComponent(industry.icon)"
                          class="h-4 w-4 shrink-0 text-secondary"
                          aria-hidden="true"
                        />
                        <span>{{ industry.title }}</span>
                      </RouterLink>
                      <div
                        v-else
                        aria-disabled="true"
                        class="flex min-h-[44px] items-center justify-between gap-2 rounded-md px-2 py-2 text-sm text-slate-300"
                      >
                        <div class="flex items-center gap-2.5">
                          <component
                            :is="getIconComponent(industry.icon)"
                            class="h-4 w-4 shrink-0 text-secondary"
                            aria-hidden="true"
                          />
                          <span>{{ industry.title }}</span>
                        </div>
                        <span class="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase text-slate-300">
                          Planned
                        </span>
                      </div>
                    </div>

                    <div v-if="industriesDetailEnabled" class="pt-1">
                      <RouterLink
                        to="/industries"
                        class="flex min-h-[44px] items-center rounded-md px-2 py-2 text-sm font-semibold text-secondary hover:bg-white/5 hover:text-white"
                        @click="emit('close')"
                      >
                        View All Industries &rarr;
                      </RouterLink>
                    </div>
                  </div>
                </div>

                <!-- Enabled Link -->
                <RouterLink
                  v-else-if="item.enabled"
                  :to="item.to"
                  active-class=""
                  exact-active-class=""
                  :aria-current="isNavItemActive(item, route) ? 'page' : undefined"
                  class="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  :class="isNavItemActive(item, route) ? 'bg-white/10 text-secondary' : 'text-slate-100 hover:bg-white/5'"
                  @click="emit('close')"
                >
                  {{ item.label }}
                </RouterLink>

                <!-- Planned Link in Preview -->
                <div
                  v-else
                  aria-disabled="true"
                  class="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium text-slate-400"
                >
                  <span>{{ item.label }}</span>
                  <span class="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-slate-300">
                    Planned
                  </span>
                </div>
              </li>
            </ul>
          </nav>

          <div v-if="contactDestination.enabled || previewMode" class="mt-6 border-t border-border-dark pt-5">
            <BaseButton
              v-if="contactDestination.enabled"
              :to="contactDestination.type === 'route' ? contactDestination.to : null"
              :href="contactDestination.type === 'email' ? contactDestination.href : null"
              variant="primary"
              surface="dark"
              class="w-full"
            >
              {{ contactDestination.label }}
            </BaseButton>
            <BaseButton
              v-else
              variant="primary"
              surface="dark"
              disabled
              class="w-full"
            >
              {{ contactDestination.label }} (Planned)
            </BaseButton>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
