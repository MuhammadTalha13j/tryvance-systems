<script setup>
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ChevronDown } from '@lucide/vue'
import MegaMenu from '@/components/layout/MegaMenu.vue'
import { isNavItemActive } from '@/composables/useSectionNavigation'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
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
})

const route = useRoute()
const navRef = ref(null)
const triggerRefs = ref({})
const activeMenu = ref(null)
const isPinned = ref(false)
let closeTimer = null

const visibleItems = computed(() =>
  props.previewMode ? props.items : props.items.filter((item) => item.enabled),
)

const clearCloseTimer = () => {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

const openMenuOnHover = (menuKey, event) => {
  if (event?.pointerType && event.pointerType !== 'mouse') return
  clearCloseTimer()
  if (activeMenu.value !== menuKey) {
    isPinned.value = false
    activeMenu.value = menuKey
  }
}

const scheduleCloseOnLeave = (event) => {
  if (event?.pointerType && event.pointerType !== 'mouse') return
  if (isPinned.value) return
  clearCloseTimer()
  closeTimer = setTimeout(() => {
    activeMenu.value = null
    isPinned.value = false
  }, 180)
}

const closeMenu = (restoreFocus = false) => {
  clearCloseTimer()
  const previous = activeMenu.value
  activeMenu.value = null
  isPinned.value = false
  if (restoreFocus && previous && triggerRefs.value[previous]) {
    triggerRefs.value[previous].focus()
  }
}

const handleTriggerClick = (menuKey, event) => {
  clearCloseTimer()
  const isPointerClick = event.detail > 0

  if (activeMenu.value === menuKey) {
    if (isPointerClick && !isPinned.value) {
      isPinned.value = true
      return
    }
    closeMenu(false)
    return
  }

  activeMenu.value = menuKey
  isPinned.value = true
}

const handleKeydown = (event) => {
  if (event.key === 'Escape' && activeMenu.value) {
    event.preventDefault()
    closeMenu(true)
  }
}

const handleOutsideClick = (event) => {
  if (activeMenu.value && navRef.value && !navRef.value.contains(event.target)) {
    closeMenu(false)
  }
}

const handleFocusOut = (event) => {
  if (!activeMenu.value || !navRef.value) return
  const nextTarget = event.relatedTarget
  if (nextTarget && !navRef.value.contains(nextTarget)) {
    closeMenu(false)
  }
}

const handleResize = () => {
  if (activeMenu.value && window.innerWidth < 1280) {
    closeMenu(false)
  }
}

watch(
  () => route.fullPath,
  () => {
    closeMenu(false)
  },
)

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
  document.addEventListener('click', handleOutsideClick)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  clearCloseTimer()
  document.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('click', handleOutsideClick)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <nav
    ref="navRef"
    aria-label="Primary navigation"
    class="hidden xl:flex xl:items-center"
    @focusout="handleFocusOut"
  >
    <ul class="flex items-center gap-1">
      <li
        v-for="item in visibleItems"
        :key="item.id"
        class="flex h-[76px] items-center"
        @pointerenter="item.megaMenu ? openMenuOnHover(item.megaMenu, $event) : undefined"
        @pointerleave="item.megaMenu ? scheduleCloseOnLeave($event) : undefined"
      >
        <!-- Mega Menu Trigger -->
        <button
          v-if="item.megaMenu"
          :ref="(el) => { if (el) triggerRefs[item.megaMenu] = el }"
          type="button"
          :aria-expanded="activeMenu === item.megaMenu ? 'true' : 'false'"
          :aria-controls="`mega-menu-${item.megaMenu}`"
          :aria-current="isNavItemActive(item, route) ? 'true' : undefined"
          class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          :class="
            activeMenu === item.megaMenu
              ? 'bg-white/10 text-white'
              : isNavItemActive(item, route)
                ? 'bg-white/10 text-secondary'
                : 'text-slate-200 hover:bg-white/5 hover:text-white'
          "
          @click="handleTriggerClick(item.megaMenu, $event)"
        >
          <span>{{ item.label }}</span>
          <ChevronDown
            class="h-4 w-4 transition-transform duration-[var(--duration-fast)]"
            :class="activeMenu === item.megaMenu ? 'rotate-180' : ''"
            aria-hidden="true"
          />
        </button>

        <!-- Enabled Route Link -->
        <RouterLink
          v-else-if="item.enabled"
          :to="item.to"
          active-class=""
          exact-active-class=""
          :aria-current="isNavItemActive(item, route) ? 'page' : undefined"
          class="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          :class="
            isNavItemActive(item, route)
              ? 'bg-white/10 text-secondary'
              : 'text-slate-200 hover:bg-white/5 hover:text-white'
          "
        >
          {{ item.label }}
        </RouterLink>

        <!-- Planned Route in Dev Preview Only -->
        <span
          v-else
          aria-disabled="true"
          title="Planned route (not yet available)"
          class="inline-flex min-h-[44px] cursor-not-allowed items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-slate-400"
        >
          <span>{{ item.label }}</span>
          <span class="rounded bg-white/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-slate-300">
            Planned
          </span>
        </span>
      </li>
    </ul>

    <MegaMenu
      v-if="activeMenu"
      :type="activeMenu"
      :panel-id="`mega-menu-${activeMenu}`"
      :service-groups="serviceGroups"
      :industries="industries"
      :services-detail-enabled="servicesDetailEnabled"
      :industries-detail-enabled="industriesDetailEnabled"
      :preview-mode="previewMode"
      @pointerenter="clearCloseTimer"
      @pointerleave="scheduleCloseOnLeave($event)"
      @close="closeMenu(false)"
    />
  </nav>
</template>
