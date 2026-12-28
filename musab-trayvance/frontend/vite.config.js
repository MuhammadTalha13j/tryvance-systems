import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'
import { generateRobotsTxt, generateSitemapXml } from './scripts/seoAssets.mjs'

function tryvanceSeoAssets(siteUrl) {
  return {
    name: 'tryvance-seo-assets',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: generateRobotsTxt(siteUrl),
      })

      const sitemapXml = generateSitemapXml(siteUrl)
      if (sitemapXml) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: sitemapXml,
        })
      } else {
        this.warn(
          'VITE_SITE_URL is not configured; skipping sitemap.xml generation to avoid emitting a misleading production sitemap.',
        )
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL || process.env.VITE_SITE_URL || ''

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [vue(), tailwindcss(), tryvanceSeoAssets(siteUrl)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
