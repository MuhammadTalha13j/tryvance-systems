<script setup>
import { onMounted, ref } from 'vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import IndustryCard from '@/components/sections/home/IndustryCard.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  getCompany,
  getCompanySnapshot,
  getIndustries,
} from '@/services/contentService'

const companyData = ref(getCompanySnapshot())
const industries = ref([])
const isLoading = ref(true)
const error = ref(null)

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Industries' },
]

onMounted(async () => {
  try {
    const [freshCompany, industriesData] = await Promise.all([
      getCompany(),
      getIndustries(),
    ])
    if (freshCompany) companyData.value = freshCompany
    industries.value = Array.isArray(industriesData) ? industriesData : []
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Unable to load industries.'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <DefaultLayout>
    <PageHero
      :breadcrumbs="breadcrumbs"
      :eyebrow="companyData.industriesPage.eyebrow"
      :title="companyData.industriesPage.heading"
      :description="companyData.industriesPage.description"
    />

    <section class="bg-bg-dark py-16 text-white sm:py-20">
      <BaseContainer>
        <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-white">
          Sectors We Support
        </h2>

        <p v-if="isLoading" class="mt-8 text-sm text-slate-300">
          Loading industries...
        </p>

        <div
          v-else-if="error"
          role="alert"
          class="mt-8 rounded-lg border border-error/40 bg-error/10 p-4 text-sm text-red-200"
        >
          {{ error }}
        </div>

        <div
          v-else
          class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <IndustryCard
            v-for="industry in industries"
            :key="industry.id"
            :industry="industry"
            :detail-page-enabled="true"
          />
        </div>
      </BaseContainer>
    </section>

    <ContactCTA :section="companyData.contactCtaSection" :contact="companyData.contact" />
  </DefaultLayout>
</template>
