<script setup>
import { ref } from 'vue'
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Cloud,
  Code2,
  ExternalLink,
  ShieldCheck,
} from '@lucide/vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

const demoClicks = ref(0)
const isDemoLoading = ref(false)

const triggerDemoLoading = () => {
  if (isDemoLoading.value) return
  isDemoLoading.value = true
  setTimeout(() => {
    isDemoLoading.value = false
  }, 1200)
}

const colorPalette = [
  { name: 'Deep Navy', hex: '#061326', textClass: 'text-white', bgClass: 'bg-brand-navy' },
  { name: 'Midnight Blue', hex: '#0B1D35', textClass: 'text-white', bgClass: 'bg-brand-midnight' },
  { name: 'Electric Blue', hex: '#2563EB', textClass: 'text-white', bgClass: 'bg-primary' },
  { name: 'Cyan', hex: '#22D3EE', textClass: 'text-ink', bgClass: 'bg-secondary' },
  { name: 'White', hex: '#FFFFFF', textClass: 'text-heading', bgClass: 'bg-white border border-border' },
  { name: 'Light Gray', hex: '#F5F7FA', textClass: 'text-heading', bgClass: 'bg-surface border border-border' },
  { name: 'Ink', hex: '#0F172A', textClass: 'text-white', bgClass: 'bg-heading' },
  { name: 'Muted Text', hex: '#475569', textClass: 'text-white', bgClass: 'bg-muted' },
  { name: 'Success', hex: '#15803D', textClass: 'text-white', bgClass: 'bg-success' },
  { name: 'Warning', hex: '#B45309', textClass: 'text-white', bgClass: 'bg-warning' },
  { name: 'Error', hex: '#B91C1C', textClass: 'text-white', bgClass: 'bg-error' },
]

const icons = [
  { name: 'Brain', component: Brain },
  { name: 'Code2', component: Code2 },
  { name: 'Cloud', component: Cloud },
  { name: 'ShieldCheck', component: ShieldCheck },
  { name: 'CheckCircle2', component: CheckCircle2 },
  { name: 'ArrowRight', component: ArrowRight },
]
</script>

<template>
  <DefaultLayout>
    <!-- Dev Banner -->
    <section class="bg-bg-dark py-16 text-white">
      <BaseContainer>
        <SectionHeader
          eyebrow="Development-Only Preview"
          title="TryVance Design System"
          description="Temporary development route (/design-system) excluded from production builds. Demonstrates tokens, typography, buttons, cards, containers, and accessibility."
          surface="dark"
          heading-level="h1"
        />
        <div class="mt-8 flex flex-wrap gap-3">
          <BaseButton to="/" variant="outline" surface="dark" size="sm">
            Back to Home
          </BaseButton>
        </div>
      </BaseContainer>
    </section>

    <!-- Color Palette -->
    <section class="bg-white py-16">
      <BaseContainer>
        <SectionHeader
          eyebrow="01 / Colors"
          title="Brand & Semantic Palette"
          description="Evaluated for WCAG AA contrast across light and dark enterprise sections."
        />
        <div class="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          <div
            v-for="swatch in colorPalette"
            :key="swatch.name"
            class="overflow-hidden rounded-xl border border-border"
          >
            <div
              class="flex h-20 items-end p-3 text-xs font-semibold"
              :class="[swatch.bgClass, swatch.textClass]"
            >
              {{ swatch.hex }}
            </div>
            <div class="bg-white p-3">
              <p class="text-sm font-semibold text-heading">{{ swatch.name }}</p>
            </div>
          </div>
        </div>
      </BaseContainer>
    </section>

    <!-- Typography Hierarchy -->
    <section class="bg-surface py-16">
      <BaseContainer>
        <SectionHeader
          eyebrow="02 / Typography"
          title="Manrope & DM Sans Hierarchy"
          description="Fluid clamp() headings paired with readable DM Sans body text."
        />
        <div class="mt-10 space-y-5 rounded-xl border border-border bg-white p-6 sm:p-8">
          <p class="font-heading text-[length:var(--text-display)] font-extrabold leading-[1.05] text-heading">
            Display Heading (Demo)
          </p>
          <h1 class="text-[length:var(--text-h1)] font-bold leading-[1.1] text-heading">
            H1 Heading - Enterprise Engineering
          </h1>
          <h2 class="text-[length:var(--text-h2)] font-bold leading-[1.15] text-heading">
            H2 Heading - Core Capabilities
          </h2>
          <h3 class="text-[length:var(--text-h3)] font-semibold leading-[1.2] text-heading">
            H3 Heading - Service Architecture
          </h3>
          <h4 class="text-[length:var(--text-h4)] font-semibold leading-[1.25] text-heading">
            H4 Heading - Card Title
          </h4>
          <h5 class="text-[length:var(--text-h5)] font-semibold text-heading">
            H5 Heading - Sub-section
          </h5>
          <h6 class="text-[length:var(--text-h6)] font-semibold text-heading">
            H6 Heading - Micro-label
          </h6>
          <p class="text-[length:var(--text-body-lg)] leading-relaxed text-body">
            Body Large: Thoughtful product engineering for platforms that need to be durable, clear, and maintainable.
          </p>
          <p class="text-[length:var(--text-body)] leading-relaxed text-body">
            Body Regular: Standard paragraph copy using DM Sans at 16px with 1.6 line height for comfortable reading.
          </p>
          <p class="text-[length:var(--text-body-sm)] text-muted">
            Body Small / Muted (#475569 on #FFFFFF / #F5F7FA): Secondary metadata and supporting descriptions.
          </p>
          <div class="flex flex-wrap gap-6 pt-2">
            <span class="text-[length:var(--text-label)] font-medium text-heading">Label Text</span>
            <span class="text-[length:var(--text-eyebrow)] font-semibold uppercase tracking-[0.08em] text-primary">
              Eyebrow Label
            </span>
            <span class="text-[length:var(--text-caption)] text-muted">Caption Text</span>
          </div>
        </div>
      </BaseContainer>
    </section>

    <!-- Buttons -->
    <section class="bg-white py-16">
      <BaseContainer>
        <SectionHeader
          eyebrow="03 / Buttons"
          title="Button Variants, Sizes & States"
          description="Accessible focus rings, 44px+ touch targets, and blocked disabled/loading states."
        />

        <div class="mt-10 space-y-8">
          <div>
            <p class="mb-3 text-sm font-semibold text-heading">Variants (Light Surface)</p>
            <div class="flex flex-wrap items-center gap-3">
              <BaseButton variant="primary" @click="demoClicks++">
                Primary ({{ demoClicks }})
              </BaseButton>
              <BaseButton variant="secondary">Secondary</BaseButton>
              <BaseButton variant="outline">Outline</BaseButton>
              <BaseButton variant="text">
                Text Link
                <template #trailing>
                  <ArrowRight class="h-4 w-4" aria-hidden="true" />
                </template>
              </BaseButton>
            </div>
          </div>

          <div>
            <p class="mb-3 text-sm font-semibold text-heading">Sizes & Icons</p>
            <div class="flex flex-wrap items-center gap-3">
              <BaseButton size="sm">Small</BaseButton>
              <BaseButton size="md">Medium</BaseButton>
              <BaseButton size="lg">
                <template #leading>
                  <Code2 class="h-4 w-4" aria-hidden="true" />
                </template>
                Large with Icon
              </BaseButton>
              <BaseButton href="https://tryvance-systems.vercel.app/" external variant="outline">
                External Link
                <template #trailing>
                  <ExternalLink class="h-4 w-4" aria-hidden="true" />
                </template>
              </BaseButton>
            </div>
          </div>

          <div>
            <p class="mb-3 text-sm font-semibold text-heading">Interactive States</p>
            <div class="flex flex-wrap items-center gap-3">
              <BaseButton disabled>Disabled</BaseButton>
              <BaseButton :loading="isDemoLoading" @click="triggerDemoLoading">
                {{ isDemoLoading ? 'Processing...' : 'Trigger Loading' }}
              </BaseButton>
            </div>
          </div>

          <div class="rounded-xl bg-bg-dark p-6">
            <p class="mb-3 text-sm font-semibold text-white">Dark Surface Buttons</p>
            <div class="flex flex-wrap items-center gap-3">
              <BaseButton variant="primary" surface="dark">Primary Dark</BaseButton>
              <BaseButton variant="secondary" surface="dark">Secondary Dark</BaseButton>
              <BaseButton variant="outline" surface="dark">Outline Dark</BaseButton>
              <BaseButton variant="text" surface="dark">Text Dark</BaseButton>
            </div>
          </div>
        </div>
      </BaseContainer>
    </section>

    <!-- Cards & Section Headers -->
    <section class="bg-surface py-16">
      <BaseContainer>
        <SectionHeader
          eyebrow="04 / Cards & Headers"
          title="Centered Section Header Example"
          description="Cards support light and dark surfaces, optional header/footer slots, and restrained hover states."
          align="center"
        />

        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BaseCard surface="light" interactive>
            <template #header>
              <p class="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
                Light Surface Card
              </p>
            </template>
            <h3 class="text-lg font-bold text-heading">Interactive Light Card</h3>
            <p class="mt-2 text-sm text-muted">
              Uses a 1px border, modest 12px radius, and subtle hover elevation without glassmorphism.
            </p>
            <template #footer>
              <BaseButton variant="text" size="sm">Learn more</BaseButton>
            </template>
          </BaseCard>

          <BaseCard surface="dark" interactive>
            <template #header>
              <p class="text-xs font-semibold uppercase tracking-[0.08em] text-secondary">
                Dark Surface Card
              </p>
            </template>
            <h3 class="text-lg font-bold text-white">Interactive Dark Card</h3>
            <p class="mt-2 text-sm text-slate-300">
              High-contrast Midnight Blue surface (#0B1D35) with crisp white headings.
            </p>
            <template #footer>
              <BaseButton variant="text" surface="dark" size="sm">Explore</BaseButton>
            </template>
          </BaseCard>
        </div>
      </BaseContainer>
    </section>

    <!-- Containers & Icons -->
    <section class="bg-white py-16">
      <BaseContainer size="narrow">
        <SectionHeader
          eyebrow="05 / Containers & Icons"
          title="Narrow Container & @lucide/vue"
          description="This block uses BaseContainer size='narrow' (max-w-4xl) with @lucide/vue icons."
        />
        <div class="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div
            v-for="item in icons"
            :key="item.name"
            class="flex items-center gap-3 rounded-lg border border-border p-3"
          >
            <component :is="item.component" class="h-5 w-5 text-primary" aria-hidden="true" />
            <span class="text-sm font-medium text-heading">{{ item.name }}</span>
          </div>
        </div>
      </BaseContainer>
    </section>
  </DefaultLayout>
</template>
