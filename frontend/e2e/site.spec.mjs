import { test, expect } from '@playwright/test'
import { getPublicRoutePaths } from '../scripts/seoAssets.mjs'

const PUBLIC_PATHS = getPublicRoutePaths()

test.describe('Public pages, SEO metadata, and responsive layout', () => {
  for (const routePath of PUBLIC_PATHS) {
    test(`renders ${routePath} cleanly with valid SEO and no overflow`, async ({ page }) => {
      const consoleErrors = []
      const pageErrors = []

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text())
        }
      })
      page.on('pageerror', (err) => {
        pageErrors.push(String(err))
      })

      const response = await page.goto(routePath, { waitUntil: 'networkidle' })
      expect(response?.status()).toBe(200)

      await expect(page.locator('h1').first()).toBeVisible()

      const title = await page.title()
      expect(title.trim().length).toBeGreaterThan(0)

      const description = await page.locator('meta[name="description"]').getAttribute('content')
      expect((description || '').trim().length).toBeGreaterThan(0)

      const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content')
      expect((ogTitle || '').trim().length).toBeGreaterThan(0)

      const twitterTitle = await page.locator('meta[name="twitter:title"]').getAttribute('content')
      expect((twitterTitle || '').trim().length).toBeGreaterThan(0)

      const robots = await page.locator('meta[name="robots"]').getAttribute('content')
      expect(robots).toBe('index, follow')

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1
      })
      expect(hasOverflow, `Horizontal overflow detected on ${routePath}`).toBe(false)

      expect(consoleErrors, `Console errors on ${routePath}`).toEqual([])
      expect(pageErrors, `Page errors on ${routePath}`).toEqual([])
    })
  }
})

test.describe('Invalid routes and noindex handling', () => {
  const invalidPaths = [
    '/does-not-exist',
    '/services/nonexistent-service',
    '/industries/nonexistent-industry',
  ]

  for (const badPath of invalidPaths) {
    test(`renders 404 experience with noindex for ${badPath}`, async ({ page }) => {
      await page.goto(badPath, { waitUntil: 'networkidle' })
      await expect(page.locator('h1').first()).toBeVisible()
      const robots = await page.locator('meta[name="robots"]').getAttribute('content')
      expect(robots).toBe('noindex, nofollow')
    })
  }
})

test.describe('Navigation, mega menus, mobile drawer, and keyboard accessibility', () => {
  test('desktop mega menus open, close on Escape, and footer links work', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop-only navigation check')

    await page.goto('/', { waitUntil: 'networkidle' })

    const servicesTrigger = page.getByRole('button', { name: 'Services' }).first()
    await servicesTrigger.hover()
    await expect(page.getByRole('link', { name: 'View All Services' }).first()).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(page.getByRole('link', { name: 'View All Services' }).first()).toBeHidden()

    const footerAbout = page.locator('footer').getByRole('link', { name: 'About Us' }).first()
    await footerAbout.click()
    await expect(page).toHaveURL(/\/about$/)
  })

  test('mobile drawer opens, expands Services accordion, and navigates', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'Mobile-only navigation check')

    await page.goto('/', { waitUntil: 'networkidle' })
    const menuBtn = page.getByRole('button', { name: /open navigation menu/i })
    await menuBtn.click()

    const servicesAccordion = page.getByRole('button', { name: 'Services' }).last()
    await servicesAccordion.click()

    const viewAllServices = page.getByRole('link', { name: 'View All Services' }).last()
    await expect(viewAllServices).toBeVisible()
    await viewAllServices.click()
    await expect(page).toHaveURL(/\/services$/)
  })

  test('skip-to-content link focuses #main-content via keyboard', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'Desktop keyboard check')

    await page.goto('/', { waitUntil: 'networkidle' })
    await page.keyboard.press('Tab')
    const skipLink = page.getByRole('link', { name: /skip to main content/i })
    await expect(skipLink).toBeFocused()
    await page.keyboard.press('Enter')

    const focusedId = await page.evaluate(() => document.activeElement?.id || '')
    expect(focusedId).toBe('main-content')
  })
})

test.describe('Contact page preselection, validation, and API interception', () => {
  test('preselects service from ?service= query and validates required fields', async ({ page }) => {
    await page.goto('/contact?service=custom-software-development', { waitUntil: 'networkidle' })

    const select = page.locator('select#contact-service_slug')
    await expect(select).toHaveValue('custom-software-development')

    const nameInput = page.locator('input#contact-full_name')
    await nameInput.fill('   ')

    const submitBtn = page.getByRole('button', { name: /^Submit Inquiry$/i })
    await submitBtn.click()

    await expect(page.getByText(/please enter your full name/i)).toBeVisible()
  })

  test('shows disabled API notice and preserves form data on submit', async ({ page }) => {
    await page.goto('/contact', { waitUntil: 'networkidle' })

    await expect(page.getByText(/online submission is currently disabled/i)).toBeVisible()

    await page.locator('input#contact-full_name').fill('Musab Test')
    await page.locator('input#contact-email').fill('musab@example.com')
    await page.locator('textarea#contact-message').fill('Testing disabled API form preservation.')

    const submitBtn = page.getByRole('button', { name: /^Submit Inquiry$/i })
    await submitBtn.click()

    await expect(
      page.getByText(/online inquiry submission is currently unavailable\. your form entries have been preserved\./i),
    ).toBeVisible()
    await expect(page.locator('input#contact-full_name')).toHaveValue('Musab Test')
    await expect(page.locator('input#contact-email')).toHaveValue('musab@example.com')
    await expect(page.locator('textarea#contact-message')).toHaveValue('Testing disabled API form preservation.')
  })
})
