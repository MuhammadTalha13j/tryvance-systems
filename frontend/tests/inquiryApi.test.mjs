import test from 'node:test'
import assert from 'node:assert/strict'
import { submitInquiry } from '../src/services/inquiryService.js'
import { ApiError } from '../src/services/apiClient.js'

const samplePayload = {
  full_name: 'Musab Test',
  email: 'musab@example.com',
  phone: null,
  company: null,
  service_slug: 'custom-software-development',
  message: 'Testing inquiry API response validation.',
}

const originalFetch = globalThis.fetch

function mockFetch(handler) {
  globalThis.fetch = handler
}

test.afterEach(() => {
  globalThis.fetch = originalFetch
})

test('1. Valid HTTP 200 JSON success resolves with reference and message', async () => {
  mockFetch(async () => new Response(JSON.stringify({
    reference: 'INQ-2026-0001',
    message: 'Thank you. Your inquiry has been received.',
  }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  }))

  const res = await submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true })
  assert.equal(res.ok, true)
  assert.equal(res.reference, 'INQ-2026-0001')
  assert.equal(res.message, 'Thank you. Your inquiry has been received.')
})

test('2. Valid HTTP 201 JSON success resolves with reference and message', async () => {
  mockFetch(async () => new Response(JSON.stringify({
    reference: 'INQ-2026-0002',
    message: 'Inquiry created.',
  }), {
    status: 201,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  }))

  const res = await submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true })
  assert.equal(res.ok, true)
  assert.equal(res.reference, 'INQ-2026-0002')
})

test('3. HTTP 200 with HTML response is rejected', async () => {
  mockFetch(async () => new Response('<!doctype html><html><body>OK</body></html>', {
    status: 200,
    headers: { 'Content-Type': 'text/html' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'INVALID_RESPONSE'
  )
})

test('4. HTTP 200 with invalid JSON is rejected', async () => {
  mockFetch(async () => new Response('{invalid-json', {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'INVALID_RESPONSE'
  )
})

test('5. HTTP 200 with empty body is rejected', async () => {
  mockFetch(async () => new Response('', {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'INVALID_RESPONSE'
  )
})

test('6. HTTP 200 with {"ok":false} is rejected', async () => {
  mockFetch(async () => new Response(JSON.stringify({ ok: false, message: 'Failed' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'INVALID_RESPONSE'
  )
})

test('7. HTTP 200 with unexpected object (missing reference/message) is rejected', async () => {
  mockFetch(async () => new Response(JSON.stringify({ status: 'received' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'INVALID_RESPONSE'
  )
})

test('8. HTTP 204 No Content is rejected', async () => {
  mockFetch(async () => new Response(null, { status: 204 }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'INVALID_RESPONSE'
  )
})

test('9. HTTP 400 Bad Request is rejected with BAD_REQUEST', async () => {
  mockFetch(async () => new Response(JSON.stringify({ detail: 'Bad request' }), {
    status: 400,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.status === 400 && err.code === 'BAD_REQUEST'
  )
})

test('10. HTTP 422 Validation Error parses FastAPI fieldErrors', async () => {
  mockFetch(async () => new Response(JSON.stringify({
    detail: [{ loc: ['body', 'email'], msg: 'value is not a valid email address', type: 'value_error' }],
  }), {
    status: 422,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) =>
      err instanceof ApiError &&
      err.status === 422 &&
      err.code === 'VALIDATION_ERROR' &&
      err.fieldErrors.email === 'value is not a valid email address'
  )
})

test('11. HTTP 429 Rate Limited is rejected with RATE_LIMITED', async () => {
  mockFetch(async () => new Response(JSON.stringify({ detail: 'Too many requests' }), {
    status: 429,
    headers: { 'Content-Type': 'application/json' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.status === 429 && err.code === 'RATE_LIMITED'
  )
})

test('12. HTTP 500 Server Error is rejected with SERVER_ERROR', async () => {
  mockFetch(async () => new Response('Internal Server Error', {
    status: 500,
    headers: { 'Content-Type': 'text/plain' },
  }))

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.status === 500 && err.code === 'SERVER_ERROR'
  )
})

test('13. Network failure is rejected with NETWORK_ERROR', async () => {
  mockFetch(async () => {
    throw new TypeError('Failed to fetch')
  })

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true }),
    (err) => err instanceof ApiError && err.code === 'NETWORK_ERROR'
  )
})

test('14. Timeout is rejected with TIMEOUT', async () => {
  mockFetch(async (_url, init) => {
    return new Promise((_resolve, reject) => {
      init.signal.addEventListener('abort', () => {
        const abortErr = new Error('Aborted')
        abortErr.name = 'AbortError'
        reject(abortErr)
      })
    })
  })

  await assert.rejects(
    () => submitInquiry(samplePayload, { baseUrl: 'https://api.example.com', forceEnabled: true, timeoutMs: 25 }),
    (err) => err instanceof ApiError && err.code === 'TIMEOUT'
  )
})
