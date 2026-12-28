import { test, expect } from '@playwright/test'

test.describe('Contact form API interception (isolated API-enabled build)', () => {
  test('rejects HTTP 200 HTML response without clearing form data', async ({ page }) => {
    await page.route('**/api/v1/inquiries', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html',
        body: '<!doctype html><html><body>Unexpected HTML</body></html>',
      })
    })

    await page.goto('/contact', { waitUntil: 'networkidle' })
    await page.locator('input#contact-full_name').fill('Musab Test')
    await page.locator('input#contact-email').fill('musab@example.com')
    await page.locator('textarea#contact-message').fill('Testing HTTP 200 HTML rejection in browser.')

    await page.getByRole('button', { name: /^Submit Inquiry$/i }).click()

    await expect(
      page.getByText(/received an invalid response from the server\. please try again later\./i),
    ).toBeVisible()
    await expect(page.locator('input#contact-full_name')).toHaveValue('Musab Test')
    await expect(page.locator('input#contact-email')).toHaveValue('musab@example.com')
    await expect(page.locator('textarea#contact-message')).toHaveValue('Testing HTTP 200 HTML rejection in browser.')
  })

  test('rejects HTTP 200 {"ok":false} without clearing form data', async ({ page }) => {
    await page.route('**/api/v1/inquiries', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: false, message: 'Failed' }),
      })
    })

    await page.goto('/contact', { waitUntil: 'networkidle' })
    await page.locator('input#contact-full_name').fill('Musab Test')
    await page.locator('input#contact-email').fill('musab@example.com')
    await page.locator('textarea#contact-message').fill('Testing HTTP 200 ok:false rejection in browser.')

    await page.getByRole('button', { name: /^Submit Inquiry$/i }).click()

    await expect(
      page.getByText(/we could not confirm your inquiry submission\. please try again\./i),
    ).toBeVisible()
    await expect(page.locator('input#contact-full_name')).toHaveValue('Musab Test')
    await expect(page.locator('input#contact-email')).toHaveValue('musab@example.com')
    await expect(page.locator('textarea#contact-message')).toHaveValue('Testing HTTP 200 ok:false rejection in browser.')
  })

  test('accepts valid HTTP 201 JSON and resets form', async ({ page }) => {
    await page.route('**/api/v1/inquiries', async (route) => {
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({
          reference: 'INQ-2026-0099',
          message: 'Thank you. Your inquiry has been received.',
        }),
      })
    })

    await page.goto('/contact', { waitUntil: 'networkidle' })
    await page.locator('input#contact-full_name').fill('Musab Test')
    await page.locator('input#contact-email').fill('musab@example.com')
    await page.locator('textarea#contact-message').fill('Testing valid HTTP 201 JSON submission in browser.')

    await page.getByRole('button', { name: /^Submit Inquiry$/i }).click()

    await expect(page.getByText(/thank you\. your inquiry has been received\./i)).toBeVisible()
    await expect(page.getByText(/INQ-2026-0099/)).toBeVisible()
    await expect(page.locator('input#contact-full_name')).toHaveValue('')
    await expect(page.locator('input#contact-email')).toHaveValue('')
    await expect(page.locator('textarea#contact-message')).toHaveValue('')
  })
})
