const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_REGEX = /^[+\d\s().-]{5,40}$/

export function validateInquiry(form = {}, validServiceSlugs = []) {
  const errors = {}

  const fullName = String(form.full_name || '').trim()
  const email = String(form.email || '').trim()
  const phone = String(form.phone || '').trim()
  const company = String(form.company || '').trim()
  const serviceSlug = String(form.service_slug || '').trim()
  const message = String(form.message || '').trim()

  if (!fullName) {
    errors.full_name = 'Please enter your full name.'
  } else if (fullName.length < 2 || fullName.length > 120) {
    errors.full_name = 'Full name must be between 2 and 120 characters.'
  }

  if (!email) {
    errors.email = 'Please enter your work email.'
  } else if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (company.length > 120) {
    errors.company = 'Company name must be 120 characters or fewer.'
  }

  const normalizedServiceSlug =
    serviceSlug &&
    (validServiceSlugs.length === 0 || validServiceSlugs.includes(serviceSlug))
      ? serviceSlug
      : null

  if (!message) {
    errors.message = 'Please tell us about your project.'
  } else if (message.length < 20) {
    errors.message = 'Project message must be at least 20 characters.'
  } else if (message.length > 3000) {
    errors.message = 'Project message must be 3000 characters or fewer.'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    payload: {
      full_name: fullName,
      email,
      phone: phone || null,
      company: company || null,
      service_slug: normalizedServiceSlug,
      message,
    },
  }
}
