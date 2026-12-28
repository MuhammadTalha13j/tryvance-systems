<script setup>
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'

defineProps({
  previewMode: {
    type: Boolean,
    default: false,
  },
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-bg text-body">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      Skip to main content
    </a>
    <AppHeader :preview-mode="previewMode" />
    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <AppFooter :preview-mode="previewMode" />
  </div>
</template>
