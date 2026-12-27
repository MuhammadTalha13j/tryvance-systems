<script setup>
import { onMounted, ref } from 'vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import HowWeWork from '@/components/sections/home/HowWeWork.vue'
import LeadershipSection from '@/components/sections/home/LeadershipSection.vue'
import WhyChooseUs from '@/components/sections/home/WhyChooseUs.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { getCompany, getCompanySnapshot } from '@/services/contentService'

const companyData = ref(getCompanySnapshot())

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'About Us' },
]

onMounted(async () => {
  try {
    const fresh = await getCompany()
    if (fresh) {
      companyData.value = fresh
    }
  } catch {
    // Keep synchronous snapshot fallback
  }
})
</script>

<template>
  <DefaultLayout>
    <PageHero
      :breadcrumbs="breadcrumbs"
      :eyebrow="companyData.aboutPage.eyebrow"
      :title="companyData.aboutPage.heading"
      :description="companyData.aboutPage.description"
    />

    <!-- Company Narrative & Philosophy -->
    <section class="bg-white py-16 text-body sm:py-20">
      <BaseContainer>
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div class="lg:col-span-5">
            <h2 class="font-heading text-[length:var(--text-h2)] font-bold leading-[1.15] text-heading">
              {{ companyData.aboutPage.narrativeHeading }}
            </h2>
          </div>
          <div class="space-y-5 lg:col-span-7">
            <p
              v-for="(paragraph, index) in companyData.aboutPage.narrativeParagraphs"
              :key="index"
              class="text-base leading-relaxed text-muted sm:text-lg"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>
      </BaseContainer>
    </section>

    <HowWeWork :section="companyData.howWeWorkSection" :steps="companyData.processSteps" />
    <WhyChooseUs :section="companyData.whyChooseSection" :pillars="companyData.whyPillars" />
    <LeadershipSection :section="companyData.leadershipSection" />
    <ContactCTA :section="companyData.contactCtaSection" :contact="companyData.contact" />
  </DefaultLayout>
</template>
