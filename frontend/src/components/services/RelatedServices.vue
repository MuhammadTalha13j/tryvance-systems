<script setup>
import BaseContainer from '@/components/common/BaseContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import ServiceCard from '@/components/services/ServiceCard.vue'

defineProps({
  services: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <section
    v-if="services.length > 0"
    class="border-t border-border bg-surface py-16 text-body sm:py-20"
  >
    <BaseContainer>
      <SectionHeader
        eyebrow="Related Capabilities"
        title="Explore Related Services"
      />
      <div class="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ServiceCard
          v-for="service in services"
          :key="service.id"
          :service="service"
        />
      </div>
    </BaseContainer>
  </section>
</template>
