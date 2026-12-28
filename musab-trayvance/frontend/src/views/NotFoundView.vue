<script setup>
import BaseButton from '@/components/common/BaseButton.vue'
import BaseContainer from '@/components/common/BaseContainer.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
</script>

<template>
  <DefaultLayout>
    <section class="flex min-h-screen items-center justify-center bg-bg-dark py-20 text-white">
      <BaseContainer size="narrow" class="text-center">
        <p class="text-sm font-semibold uppercase tracking-[0.08em] text-secondary">
          404
        </p>
        <h1 class="mt-3 text-[length:var(--text-h1)] font-bold leading-tight">
          Page Not Found
        </h1>
        <p class="mx-auto mt-4 max-w-md text-base text-slate-300">
          The page you are looking for does not exist or has been moved.
        </p>
        <div class="mt-8">
          <BaseButton to="/" variant="primary" size="md">
            Back to Home
          </BaseButton>
        </div>
      </BaseContainer>
    </section>
  </DefaultLayout>
</template>
