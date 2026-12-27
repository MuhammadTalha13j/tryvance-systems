# Testing Strategy and Verification

## 1. ESLint (`npm run lint`)
- Flat configuration (`frontend/eslint.config.js`) using `@eslint/js` and `eslint-plugin-vue`.
- **Status**: **Pass** (0 errors, 0 warnings).

## 2. Automated API Validation Tests (`npm run test:api`)
- Zero-dependency Node.js test suite (`frontend/tests/inquiryApi.test.mjs`) verifying `submitInquiry` and `apiPost` against `docs/API_CONTRACT.md`.
- **Status**: **Pass** (14/14 cases).

## 3. Data-Driven SEO & Sitemap Tests (`npm run test:seo`)
- Zero-dependency Node.js test suite (`frontend/tests/seoSitemap.test.mjs`) verifying `getPublicRoutePaths()` (20 unique routes), `generateSitemapXml()`, `escapeXml()`, and `generateRobotsTxt()`.
- **Status**: **Pass** (8/8 cases).

## 4. Playwright E2E Browser Tests (`npm run test:e2e` & `npm run test:e2e:api`)
- Main suite (`frontend/e2e/site.spec.mjs`) across `desktop` (`1440x900`), `tablet` (`768x1024`), and `mobile` (`375x812`):
  - **Result**: 78 passed, 6 intentionally skipped, 0 failed.
- Isolated API-enabled suite (`frontend/e2e/contactApi.spec.mjs`) with intercepted `POST /api/v1/inquiries` requests:
  - **Result**: 3/3 passed.

## 5. Production Build (`npm run build`)
- **Status**: **Pass** (`2.25s`, `index.css`: `45.44 kB` / `8.89 kB` gzip; `index.js`: `215.48 kB` / `70.25 kB` gzip).

## 6. Lighthouse Performance Audits (`npm run audit:lighthouse`)
- **Status**: **Pass** (16/16 audits completed across 8 routes on Mobile & Desktop; see [PERFORMANCE_REPORT.md](./PERFORMANCE_REPORT.md)).
