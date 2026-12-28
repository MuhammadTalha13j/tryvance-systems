import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  testMatch: ['**/contactApi.spec.mjs'],
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 10000,
  globalTimeout: 60000,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4177',
    channel: 'chrome',
    trace: 'on-first-retry',
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4177 --strictPort --outDir dist-api-test',
    url: 'http://127.0.0.1:4177',
    reuseExistingServer: false,
    timeout: 30000,
  },
  projects: [
    {
      name: 'desktop',
      use: { viewport: { width: 1440, height: 900 } },
    },
  ],
})
