<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import BaseButton from '@/components/common/BaseButton.vue'
import { ApiError } from '@/services/apiClient'
import { getServices } from '@/services/contentService'
import { isContactApiConfigured, submitInquiry } from '@/services/inquiryService'
import { validateInquiry } from '@/utils/validators'

const props = defineProps({
  initialServiceSlug: {
    type: String,
    default: '',
  },
  contact: {
    type: Object,
    default: () => ({}),
  },
})

const services = ref([])
const form = reactive({
  full_name: '',
  email: '',
  phone: '',
  company: '',
  service_slug: '',
  message: '',
})

const fieldErrors = ref({})
const isSubmitting = ref(false)
const submitStatus = ref(null) // { type: 'success' | 'error' | 'disabled', message: string, reference?: string }
const apiAvailable = computed(() => isContactApiConfigured().enabled)

const validServiceSlugs = computed(() => services.value.map((s) => s.slug))

const applyInitialService = (slug) => {
  if (!slug || !services.value.length) return
  const exists = services.value.some((s) => s.slug === slug)
  if (exists) {
    form.service_slug = slug
  }
}

watch(
  () => props.initialServiceSlug,
  (slug) => {
    applyInitialService(slug)
  },
)

onMounted(async () => {
  try {
    const data = await getServices()
    services.value = Array.isArray(data) ? data : []
    applyInitialService(props.initialServiceSlug)
  } catch {
    services.value = []
  }
})

const resetForm = () => {
  form.full_name = ''
  form.email = ''
  form.phone = ''
  form.company = ''
  form.service_slug = ''
  form.message = ''
}

const focusFirstError = (errors) => {
  const firstKey = Object.keys(errors)[0]
  if (!firstKey || typeof document === 'undefined') return
  const el = document.getElementById(`contact-${firstKey}`)
  el?.focus()
}

const handleSubmit = async () => {
  if (isSubmitting.value) return

  submitStatus.value = null
  const { valid, errors, payload } = validateInquiry(form, validServiceSlugs.value)
  fieldErrors.value = errors

  if (!valid) {
    focusFirstError(errors)
    return
  }

  if (!apiAvailable.value) {
    submitStatus.value = {
      type: 'disabled',
      message:
        'Online inquiry submission is currently unavailable. Your form entries have been preserved.',
    }
    return
  }

  isSubmitting.value = true
  try {
    const res = await submitInquiry(payload)
    if (!res.ok) {
      submitStatus.value = {
        type: 'disabled',
        message: res.message,
      }
      return
    }
    submitStatus.value = {
      type: 'success',
      message: res.message,
      reference: res.reference,
    }
    resetForm()
    fieldErrors.value = {}
  } catch (err) {
    if (err instanceof ApiError && err.fieldErrors && Object.keys(err.fieldErrors).length) {
      fieldErrors.value = { ...fieldErrors.value, ...err.fieldErrors }
      focusFirstError(fieldErrors.value)
    }
    submitStatus.value = {
      type: 'error',
      message:
        err instanceof Error
          ? err.message
          : 'We could not submit your inquiry right now. Please try again later.',
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    novalidate
    class="rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-[var(--shadow-card)] sm:p-8"
    @submit.prevent="handleSubmit"
  >
    <h2 class="font-heading text-[length:var(--text-h3)] font-bold text-heading">
      Tell us what you are building.
    </h2>
    <p class="mt-2 text-sm text-muted">
      Fields marked with <span class="text-error">*</span> are required.
    </p>

    <!-- API Availability Notice -->
    <div
      v-if="!apiAvailable"
      role="status"
      class="mt-6 rounded-lg border border-warning/40 bg-warning-bg p-4 text-sm text-warning-text"
    >
      <p class="font-semibold">Online submission is currently disabled.</p>
      <p class="mt-1">
        You can still validate your inquiry details here.
        <template v-if="contact?.email">
          Or email us directly at
          <a :href="`mailto:${contact.email}`" class="font-semibold underline">
            {{ contact.email }}
          </a>.
        </template>
      </p>
    </div>

    <div class="mt-6 space-y-5">
      <!-- Full Name -->
      <div>
        <label for="contact-full_name" class="block text-sm font-medium text-heading">
          Full Name <span class="text-error" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-full_name"
          v-model="form.full_name"
          type="text"
          name="full_name"
          autocomplete="name"
          required
          maxlength="120"
          :aria-invalid="fieldErrors.full_name ? 'true' : 'false'"
          :aria-describedby="fieldErrors.full_name ? 'error-full_name' : undefined"
          class="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-body focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary"
          placeholder="Your full name"
        />
        <p
          v-if="fieldErrors.full_name"
          id="error-full_name"
          role="alert"
          class="mt-1.5 text-xs font-medium text-error-text"
        >
          {{ fieldErrors.full_name }}
        </p>
      </div>

      <!-- Work Email -->
      <div>
        <label for="contact-email" class="block text-sm font-medium text-heading">
          Work Email <span class="text-error" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          v-model="form.email"
          type="email"
          name="email"
          autocomplete="email"
          required
          maxlength="254"
          :aria-invalid="fieldErrors.email ? 'true' : 'false'"
          :aria-describedby="fieldErrors.email ? 'error-email' : undefined"
          class="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-body focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary"
          placeholder="you@company.com"
        />
        <p
          v-if="fieldErrors.email"
          id="error-email"
          role="alert"
          class="mt-1.5 text-xs font-medium text-error-text"
        >
          {{ fieldErrors.email }}
        </p>
      </div>

      <!-- Phone & Company -->
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label for="contact-phone" class="block text-sm font-medium text-heading">
            Phone Number <span class="text-xs text-muted">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            v-model="form.phone"
            type="tel"
            name="phone"
            autocomplete="tel"
            maxlength="40"
            :aria-invalid="fieldErrors.phone ? 'true' : 'false'"
            :aria-describedby="fieldErrors.phone ? 'error-phone' : undefined"
            class="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-body focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary"
            placeholder="+1 555 010 0000"
          />
          <p
            v-if="fieldErrors.phone"
            id="error-phone"
            role="alert"
            class="mt-1.5 text-xs font-medium text-error-text"
          >
            {{ fieldErrors.phone }}
          </p>
        </div>

        <div>
          <label for="contact-company" class="block text-sm font-medium text-heading">
            Company Name <span class="text-xs text-muted">(Optional)</span>
          </label>
          <input
            id="contact-company"
            v-model="form.company"
            type="text"
            name="company"
            autocomplete="organization"
            maxlength="120"
            :aria-invalid="fieldErrors.company ? 'true' : 'false'"
            :aria-describedby="fieldErrors.company ? 'error-company' : undefined"
            class="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-body focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary"
            placeholder="Company or organization"
          />
          <p
            v-if="fieldErrors.company"
            id="error-company"
            role="alert"
            class="mt-1.5 text-xs font-medium text-error-text"
          >
            {{ fieldErrors.company }}
          </p>
        </div>
      </div>

      <!-- Service of Interest -->
      <div>
        <label for="contact-service_slug" class="block text-sm font-medium text-heading">
          Service of Interest <span class="text-xs text-muted">(Optional)</span>
        </label>
        <select
          id="contact-service_slug"
          v-model="form.service_slug"
          name="service_slug"
          class="mt-1.5 block min-h-[44px] w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-body focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary"
        >
          <option value="">Select a service</option>
          <option
            v-for="service in services"
            :key="service.id"
            :value="service.slug"
          >
            {{ service.title }}
          </option>
        </select>
      </div>

      <!-- Project Message -->
      <div>
        <label for="contact-message" class="block text-sm font-medium text-heading">
          Project Message <span class="text-error" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          v-model="form.message"
          name="message"
          rows="4"
          required
          maxlength="3000"
          :aria-invalid="fieldErrors.message ? 'true' : 'false'"
          :aria-describedby="fieldErrors.message ? 'error-message' : undefined"
          class="mt-1.5 block w-full rounded-lg border border-border bg-white px-3.5 py-2.5 text-sm text-body focus:border-primary focus:outline-2 focus:outline-offset-0 focus:outline-primary"
          placeholder="Share your goals, scope, or technical challenges (minimum 20 characters)"
        />
        <p
          v-if="fieldErrors.message"
          id="error-message"
          role="alert"
          class="mt-1.5 text-xs font-medium text-error-text"
        >
          {{ fieldErrors.message }}
        </p>
      </div>

      <!-- Submission Feedback -->
      <div
        v-if="submitStatus"
        role="alert"
        aria-live="polite"
        class="rounded-lg border p-4 text-sm"
        :class="
          submitStatus.type === 'success'
            ? 'border-success/40 bg-success-bg text-success-text'
            : submitStatus.type === 'disabled'
              ? 'border-warning/40 bg-warning-bg text-warning-text'
              : 'border-error/40 bg-error-bg text-error-text'
        "
      >
        <p class="font-medium">{{ submitStatus.message }}</p>
        <p v-if="submitStatus.reference" class="mt-1 text-xs">
          Reference: {{ submitStatus.reference }}
        </p>
      </div>

      <BaseButton
        type="submit"
        variant="primary"
        size="lg"
        :loading="isSubmitting"
        :disabled="isSubmitting"
        class="w-full"
      >
        {{ isSubmitting ? 'Submitting...' : 'Submit Inquiry' }}
      </BaseButton>
    </div>
  </form>
</template>
