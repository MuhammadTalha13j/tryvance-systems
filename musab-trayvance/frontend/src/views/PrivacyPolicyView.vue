<script setup>
import LegalPageLayout from '@/components/legal/LegalPageLayout.vue'
import { legal } from '@/data/legal'
</script>

<template>
  <LegalPageLayout :document="legal.privacyPolicy" />
</template>
