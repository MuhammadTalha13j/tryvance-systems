<script setup>
import { onMounted, ref } from 'vue'
import CompanyOverview from '@/components/sections/home/CompanyOverview.vue'
import ContactCTA from '@/components/sections/home/ContactCTA.vue'
import HeroSection from '@/components/sections/home/HeroSection.vue'
import HowWeWork from '@/components/sections/home/HowWeWork.vue'
import IndustriesSection from '@/components/sections/home/IndustriesSection.vue'
import LeadershipSection from '@/components/sections/home/LeadershipSection.vue'
import ServicesSection from '@/components/sections/home/ServicesSection.vue'
import WhyChooseUs from '@/components/sections/home/WhyChooseUs.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { getCompany, getCompanySnapshot } from '@/services/contentService'

const companyData = ref(getCompanySnapshot())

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
    <HeroSection :hero="companyData.hero" :contact="companyData.contact" />
    <CompanyOverview :overview="companyData.overview" />
    <ServicesSection :section="companyData.servicesSection" />
    <IndustriesSection :section="companyData.industriesSection" />
    <HowWeWork :section="companyData.howWeWorkSection" :steps="companyData.processSteps" />
    <WhyChooseUs :section="companyData.whyChooseSection" :pillars="companyData.whyPillars" />
    <LeadershipSection :section="companyData.leadershipSection" />
    <ContactCTA :section="companyData.contactCtaSection" :contact="companyData.contact" />
  </DefaultLayout>
</template>
