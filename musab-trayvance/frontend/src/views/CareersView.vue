<script setup>
import { onMounted, ref } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { getCareers, getCompanySnapshot } from '@/services/contentService'

const companyData = ref(getCompanySnapshot())
const careersData = ref(null)
const isLoading = ref(true)
const error = ref(null)

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Careers' },
]

onMounted(async () => {
  try {
    careersData.value = await getCareers()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load careers.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <DefaultLayout>
    <PageHero
      :breadcrumbs="breadcrumbs"
      :eyebrow="careersData?.eyebrow || 'Careers'"
      :title="careersData?.heading || 'Build thoughtful software with us.'"
      :description="careersData?.description"
    />

    <!-- Culture & Environment -->
    <section v-if="careersData" class="bg-white py-16 text-body sm:py-20">
      <BaseContainer>
        <h2 class="font-heading text-[length:var(--text-h2)] font-bold text-heading">
          {{ careersData.cultureHeading }}
        </h2>
        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <BaseCard v-for="point in careersData.culturePoints" :key="point.id">
            <h3 class="font-heading text-lg font-bold text-heading">
              {{ point.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              {{ point.description }}
            </p>
          </BaseCard>
        </div>
      </BaseContainer>
    </section>

    <!-- Recruitment Process -->
    <section v-if="careersData" class="border-t border-border bg-surface py-16 text-body sm:py-20">
      <BaseContainer>
        <h2 class="font-heading text-[length:var(--text-h2)] font-bold text-heading">
          {{ careersData.processHeading }}
        </h2>
        <ol class="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          <li
            v-for="step in careersData.recruitmentSteps"
            :key="step.id"
            class="border-t-2 border-primary pt-5"
          >
            <p class="text-xs font-semibold uppercase tracking-[0.08em] text-primary">
              {{ step.order }}
            </p>
            <h3 class="mt-2 font-heading text-lg font-bold text-heading">
              {{ step.title }}
            </h3>
            <p class="mt-2 text-sm leading-relaxed text-muted">
              {{ step.description }}
            </p>
          </li>
        </ol>
      </BaseContainer>
    </section>

    <!-- Available Positions -->
    <section class="border-t border-border bg-white py-16 text-body sm:py-20">
      <BaseContainer>
        <h2 class="font-heading text-[length:var(--text-h2)] font-bold text-heading">
          Available Positions
        </h2>

        <p v-if="isLoading" class="mt-6 text-sm text-muted">
          Loading open positions...
        </p>

        <div
          v-else-if="error"
          role="alert"
          class="mt-6 rounded-lg border border-error/30 bg-error-bg p-4 text-sm text-error-text"
        >
          {{ error }}
        </div>

        <div
          v-else-if="!careersData?.openings?.length"
          class="mt-8 rounded-[var(--radius-card)] border border-border bg-surface p-8"
        >
          <h3 class="font-heading text-lg font-bold text-heading">
            No Open Positions Right Now
          </h3>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            We do not have any published openings at the moment. Please check back later as new engineering roles become available.
          </p>
        </div>

        <div v-else class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BaseCard v-for="job in careersData.openings" :key="job.id" interactive>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-primary">
              <span>{{ job.department }}</span>
              <span class="text-muted">{{ job.employmentType }}</span>
            </div>
            <h3 class="mt-3 font-heading text-lg font-bold text-heading">
              {{ job.title }}
            </h3>
            <p v-if="job.location" class="mt-1 text-xs font-medium text-muted">
              {{ job.location }}
            </p>
            <p class="mt-3 text-sm leading-relaxed text-muted">
              {{ job.description }}
            </p>
            <template v-if="job.applyUrl" #footer>
              <BaseButton :href="job.applyUrl" external variant="text" size="sm">
                Apply
              </BaseButton>
            </template>
          </BaseCard>
        </div>
      </BaseContainer>
    </section>

    <ContactCTA :section="companyData.contactCtaSection" :contact="companyData.contact" />
  </DefaultLayout>
</template>
