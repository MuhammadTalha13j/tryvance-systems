<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  member: {
    type: Object,
    required: true,
  },
})

const hasImageError = ref(false)

const initials = computed(() => {
  const parts = String(props.member.name || '').trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
})
</script>

<template>
  <article class="group flex flex-col">
    <div class="relative aspect-[4/4.2] w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface sm:aspect-[4/5]">
      <img
        v-if="member.image && !hasImageError"
        :src="member.image"
        :alt="member.imageAlt || `${member.name}, ${member.role}`"
        width="480"
        height="600"
        loading="lazy"
        :style="{
          objectPosition: member.imagePosition || '50% 15%',
          transform: `scale(${member.imageScale || 1})`,
        }"
        class="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-standard)] group-hover:scale-[1.03] motion-reduce:transform-none"
        @error="hasImageError = true"
      />
      <div
        v-else
        class="flex h-full w-full items-center justify-center bg-brand-navy font-heading text-2xl font-bold tracking-wider text-secondary"
        aria-hidden="true"
      >
        {{ initials }}
      </div>
    </div>

    <div class="mt-5 flex flex-1 flex-col border-t border-border pt-4">
      <h3 class="font-heading text-lg font-bold leading-snug text-heading">
        {{ member.name }}
      </h3>
      <p class="mt-1 text-sm font-semibold text-primary">
        {{ member.role }}
      </p>
      <p class="mt-3 text-sm leading-relaxed text-muted">
        {{ member.bio }}
      </p>

      <div v-if="member.social?.url" class="mt-4">
        <a
          :href="member.social.url"
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm font-medium text-primary hover:text-primary-hover"
        >
          {{ member.social.label || 'Profile' }}
        </a>
      </div>
    </div>
  </article>
</template>
