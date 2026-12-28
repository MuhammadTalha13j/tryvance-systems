import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { chromium } from '@playwright/test'

const PREVIEW_URL = 'http://127.0.0.1:4178'
const SCREENSHOTS_DIR =
  'C:\\Users\\MUSAB\\.gemini\\antigravity\\brain\\f9bf4359-4c31-4f16-a90a-cb7bef679c7b\\screenshots'

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url)
      if (res.ok) return
    } catch {
      // keep polling
    }
    await new Promise((r) => setTimeout(r, 300))
  }
  throw new Error(`Preview server did not start within ${timeoutMs}ms`)
}

async function checkViewports(browser) {
  const widths = [320, 375, 768, 1024, 1440, 1920]
  const results = []
  for (const width of widths) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    await page.goto(`${PREVIEW_URL}/`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(250)
    const audit = await page.evaluate(() => {
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 1
      const imgs = [...document.querySelectorAll('img')]
      const broken = imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'))
      return { overflow, imgCount: imgs.length, broken }
    })
    results.push({ width, ...audit })
    await page.close()
  }
  console.table(results)
  const failed = results.filter((r) => r.overflow || r.broken.length > 0)
  if (failed.length > 0) {
    throw new Error(`Viewport audit failed: ${JSON.stringify(failed)}`)
  }
}

async function main() {
  const mode = process.argv[2] || 'hybrid'
  await fs.mkdir(SCREENSHOTS_DIR, { recursive: true })

  const server = spawn(
    'npx',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', '4178', '--strictPort'],
    {
      cwd: process.cwd(),
      shell: true,
      stdio: 'ignore',
    },
  )

  let browser
  try {
    await waitForServer(PREVIEW_URL)
    browser = await chromium.launch({ channel: 'chrome', headless: true })

    if (mode === 'hybrid') {
      await checkViewports(browser)
    }

    // Desktop 1440x900
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await desktop.goto(`${PREVIEW_URL}/`, { waitUntil: 'networkidle' })
    await desktop.waitForTimeout(400)
    await desktop.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-desktop-hero.png`),
      fullPage: false,
    })
    await desktop.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-desktop-home-full.png`),
      fullPage: true,
    })

    await desktop.locator('#about').scrollIntoViewIfNeeded()
    await desktop.waitForTimeout(300)
    await desktop.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-desktop-about-section.png`),
      fullPage: false,
    })

    await desktop.locator('#industries').scrollIntoViewIfNeeded()
    await desktop.waitForTimeout(300)
    await desktop.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-desktop-industries.png`),
      fullPage: false,
    })

    await desktop.goto(`${PREVIEW_URL}/industries/healthcare`, { waitUntil: 'networkidle' })
    await desktop.waitForTimeout(300)
    await desktop.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-desktop-industry-detail.png`),
      fullPage: false,
    })
    await desktop.close()

    // Mobile 375x812
    const mobile = await browser.newPage({ viewport: { width: 375, height: 812 } })
    await mobile.goto(`${PREVIEW_URL}/`, { waitUntil: 'networkidle' })
    await mobile.waitForTimeout(400)
    await mobile.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-mobile-hero.png`),
      fullPage: false,
    })
    await mobile.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-mobile-home-full.png`),
      fullPage: true,
    })

    await mobile.locator('#about').scrollIntoViewIfNeeded()
    await mobile.waitForTimeout(300)
    await mobile.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-mobile-about-section.png`),
      fullPage: false,
    })

    await mobile.locator('#industries').scrollIntoViewIfNeeded()
    await mobile.waitForTimeout(300)
    await mobile.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-mobile-industries.png`),
      fullPage: false,
    })

    await mobile.goto(`${PREVIEW_URL}/industries/healthcare`, { waitUntil: 'networkidle' })
    await mobile.waitForTimeout(300)
    await mobile.screenshot({
      path: path.join(SCREENSHOTS_DIR, `${mode}-mobile-industry-detail.png`),
      fullPage: false,
    })
    await mobile.close()

    console.log(`Captured ${mode} screenshots successfully.`)
  } finally {
    if (browser) await browser.close()
    server.kill()
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
