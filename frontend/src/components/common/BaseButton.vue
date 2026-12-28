<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Loader2 } from '@lucide/vue'

const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'secondary', 'outline', 'text'].includes(value),
  },
  surface: {
    type: String,
    default: 'light',
    validator: (value) => ['light', 'dark'].includes(value),
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  type: {
    type: String,
    default: 'button',
    validator: (value) => ['button', 'submit', 'reset'].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  to: {
    type: [String, Object],
    default: null,
  },
  href: {
    type: String,
    default: null,
  },
  external: {
    type: Boolean,
    default: false,
  },
})

const isBlocked = computed(() => props.disabled || props.loading)

const sizeClasses = computed(() => {
  if (props.variant === 'text') {
    if (props.size === 'lg') return 'min-h-[48px] px-2 text-base'
    return 'min-h-[44px] px-1.5 text-sm'
  }
  if (props.size === 'sm') return 'min-h-[44px] px-3.5 py-2 text-sm'
  if (props.size === 'lg') return 'min-h-[48px] px-6 py-3 text-base'
  return 'min-h-[44px] px-5 py-2.5 text-sm'
})

const variantClasses = computed(() => {
  if (props.variant === 'primary') {
    return 'bg-primary text-white hover:bg-primary-hover border border-transparent'
  }
  if (props.variant === 'secondary') {
    return props.surface === 'dark'
      ? 'bg-surface-dark text-white border border-border-dark hover:bg-slate-800'
      : 'bg-surface text-heading border border-border hover:bg-slate-200/70'
  }
  if (props.variant === 'outline') {
    return props.surface === 'dark'
      ? 'bg-transparent text-white border border-slate-600 hover:border-white hover:bg-white/5'
      : 'bg-transparent text-heading border border-border hover:border-slate-400 hover:bg-surface'
  }
  return props.surface === 'dark'
    ? 'bg-transparent text-secondary hover:text-white border border-transparent'
    : 'bg-transparent text-primary hover:text-primary-hover border border-transparent'
})

const focusRingClass = computed(() =>
  props.surface === 'dark'
    ? 'focus-visible:outline-secondary'
    : 'focus-visible:outline-primary',
)

const baseClasses = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-medium transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] focus-visible:outline-2 focus-visible:outline-offset-2',
  focusRingClass.value,
  sizeClasses.value,
  variantClasses.value,
  isBlocked.value ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
])

const handleClick = (event) => {
  if (isBlocked.value) {
    event.preventDefault()
    event.stopPropagation()
  }
}
</script>

<template>
  <RouterLink
    v-if="to && !isBlocked"
    :to="to"
    :class="baseClasses"
  >
    <slot name="leading" />
    <span><slot /></span>
    <slot name="trailing" />
  </RouterLink>

  <a
    v-else-if="href && !isBlocked"
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    :class="baseClasses"
  >
    <slot name="leading" />
    <span><slot /></span>
    <slot name="trailing" />
  </a>

  <button
    v-else
    :type="type"
    :disabled="isBlocked"
    :aria-disabled="isBlocked ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    :class="baseClasses"
    @click="handleClick"
  >
    <Loader2
      v-if="loading"
      class="h-4 w-4 shrink-0 animate-spin"
      aria-hidden="true"
    />
    <slot v-else name="leading" />
    <span><slot /></span>
    <slot v-if="!loading" name="trailing" />
  </button>
</template>
