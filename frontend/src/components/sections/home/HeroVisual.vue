<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Pause, Play } from '@lucide/vue'

const containerRef = ref(null)
const isInViewport = ref(true)
const isTabVisible = ref(true)
const isUserPaused = ref(false)
const prefersReducedMotion = ref(false)

let observer = null
let motionMediaQuery = null

const isPaused = computed(
  () =>
    prefersReducedMotion.value ||
    isUserPaused.value ||
    !isInViewport.value ||
    !isTabVisible.value,
)

const toggleMotion = () => {
  isUserPaused.value = !isUserPaused.value
}

const handleVisibilityChange = () => {
  isTabVisible.value = document.visibilityState === 'visible'
}

const handleMotionChange = (event) => {
  prefersReducedMotion.value = event.matches
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    motionMediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = motionMediaQuery.matches
    motionMediaQuery.addEventListener('change', handleMotionChange)
  }

  if (typeof document !== 'undefined') {
    isTabVisible.value = document.visibilityState === 'visible'
    document.addEventListener('visibilitychange', handleVisibilityChange)
  }

  if (typeof IntersectionObserver !== 'undefined' && containerRef.value) {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          isInViewport.value = entry.isIntersecting
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(containerRef.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
  if (typeof document !== 'undefined') {
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  }
  if (motionMediaQuery) {
    motionMediaQuery.removeEventListener('change', handleMotionChange)
  }
})
</script>

<template>
  <div
    ref="containerRef"
    class="relative"
    :class="{ 'is-paused': isPaused }"
  >
    <svg
      viewBox="0 0 560 440"
      class="h-auto w-full"
      aria-hidden="true"
    >
      <!-- Subtle Isometric Base Grid -->
      <g stroke="#334155" stroke-width="1" opacity="0.72">
        <path d="M 280 230 L 490 335 L 280 420 L 70 335 Z" fill="var(--color-surface-dark)" />
        <path d="M 175 282 L 385 377" />
        <path d="M 385 282 L 175 377" />
        <path d="M 280 230 L 280 420" />
      </g>

      <!-- STAGE 3: DEPLOY - Outbound Distributed Pathways & Active Nodes -->
      <g class="stage-deploy">
        <g fill="none" stroke="var(--color-border-dark)" stroke-width="2">
          <path d="M 280 318 L 128 340" />
          <path d="M 280 318 L 280 392" />
          <path d="M 280 318 L 432 340" />
        </g>
        <g
          fill="none"
          stroke="var(--color-secondary)"
          stroke-width="2"
          stroke-dasharray="6 10"
          class="deploy-path"
        >
          <path d="M 280 318 L 128 340" />
          <path d="M 280 318 L 280 392" />
          <path d="M 280 318 L 432 340" />
        </g>

        <!-- Distributed Isometric Nodes -->
        <g class="deploy-node-1">
          <polygon points="128,322 158,337 128,352 98,337" fill="var(--color-bg-dark)" stroke="var(--color-secondary)" stroke-width="1.75" />
          <circle cx="128" cy="337" r="4" fill="var(--color-secondary)" />
        </g>
        <g class="deploy-node-2">
          <polygon points="280,374 310,389 280,404 250,389" fill="var(--color-bg-dark)" stroke="var(--color-primary)" stroke-width="1.75" />
          <circle cx="280" cy="389" r="4" fill="var(--color-primary)" />
        </g>
        <g class="deploy-node-3">
          <polygon points="432,322 462,337 432,352 402,337" fill="var(--color-bg-dark)" stroke="var(--color-secondary)" stroke-width="1.75" />
          <circle cx="432" cy="337" r="4" fill="var(--color-secondary)" />
        </g>
      </g>

      <!-- STAGE 2: BUILD - Stacked Isometric Infrastructure & Application Layers -->
      <g class="stage-build">
        <!-- Bottom Isometric Layer (Cloud & Data Foundation) -->
        <g class="build-layer-1">
          <polygon points="280,214 404,276 280,338 156,276" fill="var(--color-surface-dark)" stroke="var(--color-primary)" stroke-width="1.75" />
          <polygon points="156,276 280,338 280,356 156,294" fill="var(--color-bg-dark)" stroke="#334155" stroke-width="1.75" />
          <polygon points="404,276 280,338 280,356 404,294" fill="var(--color-bg-dark)" stroke="#334155" stroke-width="1.75" />
        </g>

        <!-- Middle Isometric Layer (Modular Services & APIs) -->
        <g class="build-layer-2">
          <polygon points="280,162 384,214 280,266 176,214" fill="var(--color-bg-dark)" stroke="var(--color-secondary)" stroke-width="1.75" />
          <polygon points="176,214 280,266 280,282 176,230" fill="var(--color-surface-dark)" stroke="var(--color-border-dark)" stroke-width="1.5" />
          <polygon points="384,214 280,266 280,282 384,230" fill="var(--color-surface-dark)" stroke="var(--color-border-dark)" stroke-width="1.5" />
          <!-- Internal Module Connectors -->
          <line x1="230" y1="214" x2="280" y2="239" stroke="var(--color-primary)" stroke-width="2" />
          <line x1="330" y1="214" x2="280" y2="239" stroke="var(--color-secondary)" stroke-width="2" />
        </g>

        <!-- Top Isometric Core (Application & AI Engine) -->
        <g class="build-layer-3">
          <polygon points="280,114 352,150 280,186 208,150" fill="var(--color-surface-dark)" stroke="var(--color-brand-white)" stroke-width="1.5" />
          <polygon points="208,150 280,186 280,200 208,164" fill="var(--color-bg-dark)" stroke="var(--color-primary)" stroke-width="1.5" />
          <polygon points="352,150 280,186 280,200 352,164" fill="var(--color-bg-dark)" stroke="var(--color-primary)" stroke-width="1.5" />
          <circle cx="280" cy="150" r="6" fill="var(--color-secondary)" />
        </g>
      </g>

      <!-- STAGE 1: IDEA - Discovery Points Converging Into Core -->
      <g class="stage-idea">
        <g fill="none" stroke="var(--color-secondary)" stroke-width="1.75" stroke-dasharray="4 6" class="idea-path">
          <path d="M 190 64 L 280 150" />
          <path d="M 280 38 L 280 150" />
          <path d="M 370 64 L 280 150" />
        </g>
        <circle cx="190" cy="64" r="7" fill="var(--color-bg-dark)" stroke="var(--color-secondary)" stroke-width="2" class="idea-node-1" />
        <circle cx="280" cy="38" r="8" fill="var(--color-bg-dark)" stroke="var(--color-primary)" stroke-width="2" class="idea-node-2" />
        <circle cx="370" cy="64" r="7" fill="var(--color-bg-dark)" stroke="var(--color-secondary)" stroke-width="2" class="idea-node-3" />
      </g>
    </svg>

    <!-- Responsive HTML Stage Indicators + Accessible Motion Control -->
    <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-[0.08em] text-slate-300">
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
          01 Idea
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          02 Build
        </span>
        <span class="inline-flex items-center gap-1.5">
          <span class="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
          03 Deploy
        </span>
      </div>

      <button
        v-if="!prefersReducedMotion"
        type="button"
        :aria-pressed="isUserPaused ? 'true' : 'false'"
        class="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-border-dark bg-surface-dark/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        @click="toggleMotion"
      >
        <Play v-if="isUserPaused" class="h-3.5 w-3.5" aria-hidden="true" />
        <Pause v-else class="h-3.5 w-3.5" aria-hidden="true" />
        <span>{{ isUserPaused ? 'Play animation' : 'Pause animation' }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
/* Permanently applied 12s 3-stage cycle; paused via animation-play-state */
.idea-path {
  animation: idea-signal 12s ease-in-out infinite;
}

.idea-node-1,
.idea-node-2,
.idea-node-3 {
  animation: idea-pulse 12s ease-in-out infinite;
}

.build-layer-1 {
  animation: build-layer-1 12s ease-in-out infinite;
}

.build-layer-2 {
  animation: build-layer-2 12s ease-in-out infinite;
}

.build-layer-3 {
  animation: build-layer-3 12s ease-in-out infinite;
}

.deploy-path {
  animation: deploy-flow 12s linear infinite;
}

.deploy-node-1,
.deploy-node-2,
.deploy-node-3 {
  animation: deploy-activate 12s ease-in-out infinite;
}

.is-paused * {
  animation-play-state: paused !important;
}

@keyframes idea-signal {
  0%, 100% { stroke-dashoffset: 20; opacity: 0.45; }
  12%, 28% { stroke-dashoffset: 0; opacity: 1; }
  45%, 85% { opacity: 0.5; }
}

@keyframes idea-pulse {
  0%, 100% { opacity: 0.65; }
  10%, 25% { opacity: 1; }
  50% { opacity: 0.75; }
}

@keyframes build-layer-1 {
  0%, 22% { opacity: 0.75; transform: translateY(3px); }
  35%, 65% { opacity: 1; transform: translateY(0); }
  85%, 100% { opacity: 0.85; transform: translateY(0); }
}

@keyframes build-layer-2 {
  0%, 28% { opacity: 0.7; transform: translateY(4px); }
  42%, 68% { opacity: 1; transform: translateY(0); }
  88%, 100% { opacity: 0.85; transform: translateY(0); }
}

@keyframes build-layer-3 {
  0%, 34% { opacity: 0.75; transform: translateY(4px); }
  48%, 72% { opacity: 1; transform: translateY(0); }
  90%, 100% { opacity: 0.9; transform: translateY(0); }
}

@keyframes deploy-flow {
  0%, 55% { stroke-dashoffset: 32; opacity: 0.35; }
  65%, 92% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: -16; opacity: 0.4; }
}

@keyframes deploy-activate {
  0%, 58% { opacity: 0.6; }
  68%, 92% { opacity: 1; }
  100% { opacity: 0.65; }
}

@media (prefers-reduced-motion: reduce) {
  .idea-path,
  .idea-node-1,
  .idea-node-2,
  .idea-node-3,
  .build-layer-1,
  .build-layer-2,
  .build-layer-3,
  .deploy-path,
  .deploy-node-1,
  .deploy-node-2,
  .deploy-node-3 {
    animation: none !important;
  }
}
</style>
