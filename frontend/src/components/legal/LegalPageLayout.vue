<script setup>
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'

defineProps({
  document: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <DefaultLayout>
    <PageHero
      :breadcrumbs="[{ label: 'Home', to: '/' }, { label: document.title }]"
      eyebrow="Draft Legal Document"
      :title="document.title"
      :description="document.description"
    />

    <section class="bg-white py-16 text-body sm:py-20">
      <BaseContainer>
        <!-- Draft Notice -->
        <div
          role="note"
          class="mb-10 rounded-lg border border-warning/40 bg-warning-bg p-4 text-sm text-warning-text"
        >
          <strong>Draft Notice:</strong> This document is a structural draft excluded from production builds until formal company legal approval. Last updated: {{ document.lastUpdated }}.
        </div>

        <div class="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <!-- Table of Contents -->
          <aside class="lg:col-span-4">
            <h2 class="font-heading text-sm font-bold uppercase tracking-[0.08em] text-muted">
              Table of Contents
            </h2>
            <nav aria-label="Legal document sections" class="mt-4">
              <ul class="space-y-2 border-l border-border pl-4 text-sm">
                <li v-for="sec in document.sections" :key="sec.id">
                  <a
                    :href="`#${sec.id}`"
                    class="text-muted transition-colors hover:text-primary"
                  >
                    {{ sec.title }}
                  </a>
                </li>
              </ul>
            </nav>
          </aside>

          <!-- Structured Sections -->
          <div class="space-y-10 lg:col-span-8">
            <section
              v-for="sec in document.sections"
              :id="sec.id"
              :key="sec.id"
              class="border-b border-border pb-8 last:border-b-0"
            >
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                {{ sec.title }}
              </h2>
              <p class="mt-3 text-base leading-relaxed text-muted">
                {{ sec.content }}
              </p>
            </section>
          </div>
        </div>
      </BaseContainer>
    </section>
  </DefaultLayout>
</template>
