import { apiPost, ApiError } from './apiClient.js'

const INQUIRY_ENDPOINT = '/api/v1/inquiries'

/**
 * Determine whether the Contact API is explicitly enabled and configured.
 *
 * @returns {{ enabled: boolean, baseUrl: string }}
 */
export function isContactApiConfigured() {
  const env = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {}
  const enabled = String(env.VITE_CONTACT_API_ENABLED || '').toLowerCase() === 'true'
  const baseUrl = String(env.VITE_API_BASE_URL || '').trim()

  return {
    enabled: enabled && baseUrl.length > 0,
    baseUrl,
  }
}

/**
 * Validate that an inquiry response matches the documented API contract.
 *
 * @param {number} status
 * @param {Record<string, unknown>} data
 * @returns {{ ok: true, reference: string, message: string }}
 */
function validateInquirySuccessResponse(status, data) {
  if (status !== 200 && status !== 201) {
    throw new ApiError('Received an unexpected response status from the server.', {
      status,
      code: 'INVALID_RESPONSE',
    })
  }

  if (
    !data ||
    typeof data !== 'object' ||
    data.ok === false ||
    data.success === false ||
    typeof data.error === 'string'
  ) {
    throw new ApiError('We could not confirm your inquiry submission. Please try again.', {
      status,
      code: 'INVALID_RESPONSE',
    })
  }

  const message = typeof data.message === 'string' ? data.message.trim() : ''
  const reference = typeof data.reference === 'string' ? data.reference.trim() : ''

  if (!message || !reference) {
    throw new ApiError('Received an incomplete confirmation from the server. Please try again.', {
      status,
      code: 'INVALID_RESPONSE',
    })
  }

  return {
    ok: true,
    reference,
    message,
  }
}

/**
 * Submit a project inquiry to the backend API.
 *
 * @param {object} payload
 * @param {string} payload.full_name
 * @param {string} payload.email
 * @param {string|null} [payload.phone]
 * @param {string|null} [payload.company]
 * @param {string|null} [payload.service_slug]
 * @param {string} payload.message
 * @param {object} [options]
 * @param {string} [options.baseUrl] - Optional explicit base URL override (used in tests)
 * @param {boolean} [options.forceEnabled] - Optional explicit enabled override (used in tests)
 * @param {number} [options.timeoutMs] - Optional timeout override
 * @returns {Promise<{ ok: true, reference: string, message: string }>}
 */
export async function submitInquiry(payload, options = {}) {
  const config = isContactApiConfigured()
  const enabled = typeof options.forceEnabled === 'boolean' ? options.forceEnabled : config.enabled
  const baseUrl = typeof options.baseUrl === 'string' ? options.baseUrl : config.baseUrl

  if (!enabled || !baseUrl) {
    throw new ApiError('Online inquiry submission is not enabled yet.', {
      status: 0,
      code: 'API_DISABLED',
    })
  }

  const { status, data } = await apiPost(INQUIRY_ENDPOINT, payload, {
    baseUrl,
    timeoutMs: options.timeoutMs,
  })

  return validateInquirySuccessResponse(status, data)
}
