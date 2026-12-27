<script setup>
import BaseButton from '@/components/common/BaseButton.vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
</script>

<template>
  <DefaultLayout :preview-mode="true">
    <section class="bg-bg-dark py-20 text-white">
      <BaseContainer>
        <SectionHeader
          eyebrow="Development-Only Preview"
          title="Navigation & Footer Architecture"
          description="Demonstrates the complete planned desktop navigation, Services & Industries mega menus, accessible mobile drawer, and multi-column footer. Unavailable destinations are clearly marked Planned."
          surface="dark"
          heading-level="h1"
        />
        <div class="mt-8 flex flex-wrap gap-3">
          <BaseButton to="/design-system" variant="outline" surface="dark">
            View Design System
          </BaseButton>
          <BaseButton to="/" variant="primary" surface="dark">
            Back to Home
          </BaseButton>
        </div>
      </BaseContainer>
    </section>

    <section class="bg-white py-20">
      <BaseContainer>
        <SectionHeader
          eyebrow="Light Surface Contrast"
          title="Sticky Header Scroll Check"
          description="Scroll down to verify the sticky deep navy header remains accessible over light content sections without layout shift."
        />
        <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <BaseCard>
            <h3 class="text-lg font-bold text-heading">Services Mega Menu</h3>
            <p class="mt-2 text-sm text-muted">
              Organizes all 10 verified services into AI & Data, Software Engineering, and Cloud & Quality via contentService.
            </p>
          </BaseCard>
          <BaseCard>
            <h3 class="text-lg font-bold text-heading">Industries Mega Menu</h3>
            <p class="mt-2 text-sm text-muted">
              Displays the 4 verified industries with Lucide icons and verified short descriptions.
            </p>
          </BaseCard>
        </div>
      </BaseContainer>
    </section>

    <section class="bg-surface py-24">
      <BaseContainer>
        <SectionHeader
          eyebrow="Scroll Spacing"
          title="Footer & Mobile Drawer Preview"
          description="Resize to 320px-425px to test the mobile drawer, body scroll lock, and collapsible footer accordions."
        />
      </BaseContainer>
    </section>
  </DefaultLayout>
</template>
