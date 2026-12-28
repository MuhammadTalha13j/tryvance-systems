<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import BaseContainer from '@/components/common/BaseContainer.vue'
import PageHero from '@/components/common/PageHero.vue'
import ContactForm from '@/components/contact/ContactForm.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { getCompany, getCompanySnapshot } from '@/services/contentService'

const route = useRoute()
const companyData = ref(getCompanySnapshot())

const initialServiceSlug = computed(() =>
  typeof route.query.service === 'string' ? route.query.service : '',
)

const breadcrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Contact Us' },
]

onMounted(async () => {
  try {
    const fresh = await getCompany()
    if (fresh) companyData.value = fresh
  } catch {
    // Keep synchronous snapshot fallback
  }
})
</script>

<template>
  <DefaultLayout>
    <PageHero
      :breadcrumbs="breadcrumbs"
      :eyebrow="companyData.contactPage.eyebrow"
      :title="companyData.contactPage.heading"
      :description="companyData.contactPage.description"
    />

    <section class="bg-surface py-16 text-body sm:py-20">
      <BaseContainer>
        <div class="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <!-- Left Column: Onboarding Steps & Verified Contact Info -->
          <div class="space-y-8 lg:col-span-5">
            <div>
              <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
                What happens next
              </h2>
              <ol class="mt-6 space-y-5">
                <li
                  v-for="step in companyData.contactPage.onboardingSteps"
                  :key="step.order"
                  class="flex items-start gap-4 border-b border-border pb-5 last:border-b-0"
                >
                  <span class="text-xs font-semibold tabular-nums text-primary">
                    {{ step.order }}
                  </span>
                  <div>
                    <h3 class="font-heading text-base font-bold text-heading">
                      {{ step.title }}
                    </h3>
                    <p class="mt-1 text-sm leading-relaxed text-muted">
                      {{ step.description }}
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <!-- Verified Contact Details (Only Shown When Available) -->
            <div
              v-if="companyData.contact?.email || companyData.contact?.phone || companyData.contact?.address"
              class="rounded-[var(--radius-card)] border border-border bg-white p-6"
            >
              <h2 class="font-heading text-base font-bold text-heading">
                Direct Contact
              </h2>
              <dl class="mt-3 space-y-2 text-sm text-muted">
                <div v-if="companyData.contact?.email">
                  <dt class="font-medium text-heading">Email</dt>
                  <dd>
                    <a :href="`mailto:${companyData.contact.email}`" class="text-primary hover:underline">
                      {{ companyData.contact.email }}
                    </a>
                  </dd>
                </div>
                <div v-if="companyData.contact?.phone">
                  <dt class="font-medium text-heading">Phone</dt>
                  <dd>{{ companyData.contact.phone }}</dd>
                </div>
                <div v-if="companyData.contact?.address">
                  <dt class="font-medium text-heading">Office</dt>
                  <dd>{{ companyData.contact.address }}</dd>
                </div>
              </dl>
            </div>
          </div>

          <!-- Right Column: Contact Form -->
          <div class="lg:col-span-7">
            <ContactForm
              :initial-service-slug="initialServiceSlug"
              :contact="companyData.contact"
            />
          </div>
        </div>
      </BaseContainer>
    </section>
  </DefaultLayout>
</template>
