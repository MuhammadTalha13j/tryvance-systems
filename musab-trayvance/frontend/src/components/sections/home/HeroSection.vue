<script setup>
import { computed } from 'vue'
import { ArrowRight } from '@lucide/vue'
import heroBg from '@/assets/tryvance-images/hero.webp'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import { getContactDestination } from '@/composables/useSectionNavigation'

const props = defineProps({
  hero: {
    type: Object,
    required: true,
  },
  contact: {
    type: Object,
    default: () => ({}),
  },
})

const isDev = import.meta.env.DEV

const contactDestination = computed(() => getContactDestination(props.contact))
const showPrimaryCta = computed(() => contactDestination.value.enabled || isDev)
const showSecondaryCta = computed(() => props.hero.secondaryCta?.enabled || isDev)
const secondaryCtaVariant = computed(() =>
  !contactDestination.value.enabled && !isDev ? 'primary' : 'outline',
)
</script>

<template>
  <section class="relative overflow-hidden border-b border-border-dark bg-bg-dark py-14 text-white sm:py-20 lg:flex lg:min-h-[calc(88svh-76px)] lg:items-center lg:py-24">
    <!-- Full-Width Cinematic Background Image (Single Download, High Priority) -->
    <img
      :src="heroBg"
      alt=""
      aria-hidden="true"
      fetchpriority="high"
      decoding="async"
      width="1600"
      height="900"
      class="pointer-events-none absolute inset-0 h-full w-full object-cover object-[74%_24%] sm:object-[72%_28%] lg:object-[70%_center]"
    />

    <!-- Directional Navy Overlay for Text Readability -->
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061326]/82 via-[#061326]/68 to-[#061326]/88 lg:bg-gradient-to-r lg:from-[#061326]/92 lg:via-[#061326]/52 lg:to-transparent"
      aria-hidden="true"
    />

    <BaseContainer class="relative z-10">
      <div class="max-w-2xl">
        <p class="hero-enter inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-secondary">
          <span class="h-px w-6 bg-secondary" aria-hidden="true" />
          <span>{{ hero.eyebrow }}</span>
        </p>

        <h1 class="hero-enter-delay-1 mt-5 font-heading text-[length:var(--text-display)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white">
          <span class="block">{{ hero.headingLead }}</span>
          <span class="block text-secondary">{{ hero.headingAccent }}</span>
        </h1>

        <p class="hero-enter-delay-2 mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {{ hero.description }}
        </p>

        <!-- CTAs (Hidden in Production Until Destinations Exist) -->
        <div
          v-if="showPrimaryCta || showSecondaryCta"
          class="mt-8 flex flex-wrap items-center gap-4"
        >
          <BaseButton
            v-if="contactDestination.enabled"
            :to="contactDestination.type === 'route' ? contactDestination.to : null"
            :href="contactDestination.type === 'email' ? contactDestination.href : null"
            variant="primary"
            surface="dark"
            size="lg"
          >
            {{ hero.primaryCta?.label }}
            <template #trailing>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </template>
          </BaseButton>
          <BaseButton
            v-else-if="isDev"
            variant="primary"
            surface="dark"
            size="lg"
            disabled
          >
            {{ hero.primaryCta?.label }} (Preview)
          </BaseButton>

          <BaseButton
            v-if="hero.secondaryCta?.enabled"
            :to="hero.secondaryCta.to"
            :variant="secondaryCtaVariant"
            surface="dark"
            size="lg"
          >
            {{ hero.secondaryCta.label }}
          </BaseButton>
          <BaseButton
            v-else-if="isDev"
            variant="outline"
            surface="dark"
            size="lg"
            disabled
          >
            {{ hero.secondaryCta?.label }} (Preview)
          </BaseButton>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>
