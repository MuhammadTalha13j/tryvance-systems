/**
 * Centralized HTTP API client for TryVance Systems frontend.
 *
 * Uses native Fetch API with strict response validation, timeout handling
 * (covering both request and body parsing), and no automatic POST retries.
 * Never logs personal information.
 */

export class ApiError extends Error {
  /**
   * @param {string} message - User-safe error message
   * @param {object} options
   * @param {number} [options.status=0] - HTTP status code (0 for network/timeout/parse)
   * @param {string} [options.code='UNKNOWN_ERROR'] - Machine-readable error code
   * @param {Record<string, string>} [options.fieldErrors={}] - Field-level validation errors
   */
  constructor(message, { status = 0, code = 'UNKNOWN_ERROR', fieldErrors = {} } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fieldErrors = fieldErrors
  }
}

/**
 * Parse FastAPI-style 422 validation error payloads into a field-error map.
 * Supports: { detail: [ { loc: ['body', 'field_name'], msg: '...', type: '...' } ] }
 *
 * @param {unknown} data
 * @returns {Record<string, string>}
 */
export function parseFastApiValidationErrors(data) {
  const fieldErrors = {}
  if (!data || typeof data !== 'object') {
    return fieldErrors
  }

  const detail = data.detail
  if (Array.isArray(detail)) {
    for (const item of detail) {
      if (item && typeof item === 'object' && Array.isArray(item.loc) && typeof item.msg === 'string') {
        const fieldName = item.loc[item.loc.length - 1]
        if (typeof fieldName === 'string' && fieldName.length > 0 && !fieldErrors[fieldName]) {
          fieldErrors[fieldName] = item.msg
        }
      }
    }
  }

  return fieldErrors
}

/**
 * Send a POST request with JSON body and strict JSON response validation.
 * No automatic retries are performed for POST requests.
 *
 * @param {string} path - Relative API path (e.g. '/api/v1/inquiries')
 * @param {unknown} body - Serializable request payload
 * @param {object} [options]
 * @param {string} [options.baseUrl=''] - Optional API base URL
 * @param {number} [options.timeoutMs=12000] - Request + body read timeout in milliseconds
 * @returns {Promise<{ status: number, data: Record<string, unknown> }>}
 */
export async function apiPost(path, body, { baseUrl = '', timeoutMs = 12000 } = {}) {
  const normalizedBase = baseUrl.replace(/\/+$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const url = `${normalizedBase}${normalizedPath}`

  const controller = new AbortController()
  const timerId = setTimeout(() => controller.abort(), timeoutMs)

  let response
  let rawText

  try {
    response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    })

    rawText = await response.text()
  } catch (err) {
    clearTimeout(timerId)
    if (err && err.name === 'AbortError') {
      throw new ApiError('The request timed out. Please try again.', {
        status: 0,
        code: 'TIMEOUT',
      })
    }
    throw new ApiError('Unable to reach the server. Please check your connection and try again.', {
      status: 0,
      code: 'NETWORK_ERROR',
    })
  }

  clearTimeout(timerId)

  const contentType = (response.headers.get('content-type') || '').toLowerCase()
  const isJsonContentType = contentType.includes('application/json')

  let parsedData = null
  if (rawText.trim().length > 0) {
    try {
      parsedData = JSON.parse(rawText)
    } catch {
      parsedData = null
    }
  }

  if (!response.ok) {
    const status = response.status
    if (status === 422) {
      const fieldErrors = parseFastApiValidationErrors(parsedData)
      throw new ApiError('Please review the highlighted fields and try again.', {
        status,
        code: 'VALIDATION_ERROR',
        fieldErrors,
      })
    }
    if (status === 400) {
      throw new ApiError('Your request could not be processed. Please check your input.', {
        status,
        code: 'BAD_REQUEST',
      })
    }
    if (status === 429) {
      throw new ApiError('Too many requests. Please wait a moment before trying again.', {
        status,
        code: 'RATE_LIMITED',
      })
    }
    throw new ApiError('We could not process your request right now. Please try again later.', {
      status,
      code: 'SERVER_ERROR',
    })
  }

  // Strict 2xx validation: reject 204, non-JSON Content-Type, empty body, null, or non-object JSON
  if (response.status === 204 || !isJsonContentType || rawText.trim().length === 0) {
    throw new ApiError('Received an invalid response from the server. Please try again later.', {
      status: response.status,
      code: 'INVALID_RESPONSE',
    })
  }

  if (!parsedData || typeof parsedData !== 'object' || Array.isArray(parsedData)) {
    throw new ApiError('Received an invalid response from the server. Please try again later.', {
      status: response.status,
      code: 'INVALID_RESPONSE',
    })
  }

  return {
    status: response.status,
    data: parsedData,
  }
}
