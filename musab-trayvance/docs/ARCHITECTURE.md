# System Architecture

## 1. Current Workspace State

- `D:\TryVance\musab-trayvance\frontend` is initialized with **Vue `3.5.48`** and **Vite `8.4.6`** (`@vitejs/plugin-vue` `6.1.2`).
- Verified environment: Node `v26.14.0`, npm `11.21.3`.
- **Git Status**: No `.git` repository is currently initialized in `D:\TryVance\musab-trayvance`. Do not initialize a nested Git repository.

---

## 2. Dependencies (Declared vs Exact Installed)

| Package | Declared (`package.json`) | Exact Installed (`package-lock.json`) | Status |
| --- | --- | --- | --- |
| `vue` | `^3.5.48` | `3.5.48` | Installed |
| `vite` | `^8.4.5` | `8.4.6` | Installed |
| `@vitejs/plugin-vue` | `^6.1.2` | `6.1.2` | Installed |
| `vue-router` | `^5.7.7` | `5.7.7` | Installed (Phase 1) |
| `tailwindcss` | `^4.3.5` | `4.3.5` | Installed (Phase 1) |
| `@tailwindcss/vite` | `^4.3.5` | `4.3.5` | Installed (Phase 1) |
| `lucide-vue-next` | `^1.0.0` | `1.0.0` | Installed (Phase 1) |

- **Optional Future**: `gsap` (Phase 4 only if needed).
- **Excluded**: TypeScript, Pinia, Axios.

---

## 3. Final Sitemap & Hosting Fallback

- **Implemented in Phase 1**: `/` (`HomeView.vue`), `/:pathMatch(.*)*` (lazy-loaded `NotFoundView.vue`).
- **Planned (Phases 4-6)**: `/about`, `/services`, `/services/:slug`, `/industries`, `/industries/:slug`, `/our-work`, `/our-work/:slug`, `/insights`, `/insights/:slug`, `/careers`, `/contact`, `/privacy-policy`, `/terms`.
- **Unknown Dynamic Slugs**: Dynamic detail views (`/services/:slug`, `/industries/:slug`, etc.) will check `contentService` and render `NotFoundView` when `null` is returned.
- **Production Hosting SPA Fallback & HTTP Status**: Because Vue Router uses `createWebHistory()`, unknown routes render the client-side `NotFoundView` (`404` UI) while the server still returns HTTP `200` for `index.html`. Production hosting must rewrite non-file routes to `/index.html` (Vercel `rewrites`, Netlify `_redirects`, or Nginx `try_files`), and proper HTTP `404` status handling for unknown URLs should be verified during deployment/SEO checks.

---

## 4. Data Flow & Single Source of Truth

- `src/data/*.js` (`company.js`, `navigation.js`, `services.js`, `industries.js`, `leadership.js`) -> `src/services/contentService.js` -> Vue views/components.
- **Single Source of Truth**: Service and industry lists live only in `services.js` and `industries.js`. Navigation mega-menus, homepage sections, and contact form `<select>` options will read from `contentService` rather than duplicating arrays.
- **No Premature Abstractions**: Composables (`useSeo.js`, etc.) and API clients (`apiClient.js`, `inquiryService.js`) are created only when their phase requires them.

---

## 5. SEO & Build-Time Prerendering Evaluation

- **CSR Limitation**: Vue + Vite renders in the browser, so social crawlers (LinkedIn, WhatsApp, X) that do not execute JavaScript may not see route-specific Open Graph tags on deep routes.
- **Evaluated Approaches (No packages installed yet; no framework migration)**:
  1. **`vite-ssg` + `@unhead/vue`**: Standard Vue 3 SSG solution. *Trade-off*: Requires `ViteSSG()` entry refactor and `<ClientOnly>` guards around browser-only APIs; Vite 8 compatibility must be verified before adopting in Phase 7.
  2. **Custom Vite SSR Prerender Script (`vite build --ssr` + `vue/server-renderer`)**: Zero third-party SSG lock-in, full control over dynamic slugs (`/services/:slug`, `/industries/:slug`) by reading `src/data/*.js` at build time, outputs static `dist/<route>/index.html` files. *Trade-off*: Requires maintaining a small build script (`scripts/prerender.js`).
  3. **Post-build Headless Browser (Playwright) Snapshotting**: Works with any client app without SSR entrypoints. *Trade-off*: Slower CI builds and requires headless browser binary in build environment.
- **Recommendation**: Keep Vue + Vite. In **Phase 7**, test `vite-ssg` compatibility with Vite 8 first; if incompatible, use a **Custom Vite SSR Prerender Script** for public marketing routes. Static hosts (Vercel/Netlify) serve prerendered `index.html` files directly with zero server runtime cost.

---

## 6. Navigation & Footer Architecture (Phase 3)

- **Layout Integration**: `DefaultLayout.vue` wraps each view (keeping `App.vue` minimal) and renders `AppHeader`, a single `<main>` landmark, and `AppFooter`.
- **Component Responsibilities**:
  - `AppHeader.vue`: Sticky deep navy header (`76px`), official `TRYVANCE SYSTEMS` wordmark, `DesktopNavigation`, `Contact Us` CTA (when enabled), and mobile hamburger trigger.
  - `DesktopNavigation.vue`: Semantic `<nav>` (`hidden xl:flex` at `>=1280px` to prevent `1024px` horizontal overflow), single-open mega-menu state, hover/click/keyboard (`Escape`) support, outside-click & route-change close.
  - `MegaMenu.vue`: `Services` 3-column grid (`AI & Data`, `Software Engineering`, `Cloud & Quality`) and `Industries` 2-column grid, using `src/utils/iconMap.js` for explicit `@lucide/vue` imports.
  - `MobileNavigation.vue`: `<Teleport to="body">` drawer (prevents sticky header `backdrop-blur` from clipping `position: fixed`), body scroll lock/unlock, focus trap, `Escape`/backdrop/route-change/resize close, expandable Services/Industries accordions.
  - `AppFooter.vue`: 4-column desktop footer (Brand, Services, Industries, Company + legal bar) with mobile accordions (`<768px`) and `enabled` route guards so unavailable routes never render broken links.
- **DesktopNavigation (`DesktopNavigation.vue`)**: Uses `pointerenter`/`pointerleave` (`pointerType === 'mouse'`) on the full-height `76px` `<li>` wrapper with `isPinned` state; `MegaMenu.vue` separates the outer `top-[calc(100%-1px)]` positioning container from the inner `overflow-y-auto` `<section>` to eliminate any hover gap; `@focusout` closes when focus leaves `<nav>`; `resize` closes stale desktop menus below `1280px`.
- **Content Flow (`HomeView.vue`)**: Uses `getCompanySnapshot()` from `contentService.js` for immediate hero rendering without importing `src/data/company.js` directly, and syncs via `getCompany()` in `onMounted`.
- **Company Overview (`CompanyOverview.vue`, Phase 4B)**: Editorial 2-column section (`#about`) reading `company.overview` via `contentService`. Future `About Us` CTA stays hidden until `/about` is implemented.
- **Services Section (`ServicesSection.vue` + `ServiceDetailsPanel.vue`, Phase 4B)**: Interactive `#services` explorer reading all 10 services from `contentService.getServices()`. Desktop uses a numbered list + sticky `ServiceDetailsPanel`; mobile uses a single-open accessible accordion sharing the same `selectedServiceId` state synced with `route.query.service`.
- **Shared Section Navigation (`src/composables/useSectionNavigation.js`)**: Centralizes `buildServiceLocation`, `buildIndustryLocation` (stripping obsolete `industry`/`service` params while preserving unrelated params), `isNavItemActive` (used across regular links and mega-menu triggers), `scrollElementIntoView` (reading `--header-scroll-offset` and respecting `prefers-reduced-motion`), and reactive `selectionSignal` for explicit repeated selections.
- **How We Work (`HowWeWork.vue`, Phase 4D)**: Clean white `#how-we-work` process timeline with per-step connecting segments (`index < steps.length - 1`) so horizontal/vertical lines end at the final Deploy indicator without overshooting.
- **Why Choose TryVance (`WhyChooseUs.vue`, Phase 4E)**: Asymmetric 42/58 light gray (`#F5F7FA`) section (`#why-tryvance`) reading `company.whyChooseSection` and extended `company.whyPillars` (`BrainCircuit`, `Network`, `ShieldCheck`, `Layers`). Adding a new pillar only requires adding one object to `company.whyPillars`.
- **Leadership (`LeadershipSection.vue` + `LeadershipCard.vue`, Phase 4F)**: White `#leadership` 4-column grid reading `company.leadershipSection` and `contentService.getLeadership()`, using genuine local `.webp` portraits (`src/assets/images/leadership/*.webp`) with `loading="lazy"`, `aspect-[4/5]`, and initials-based fallback. Added `Leadership` (`/#leadership`) to `navigation.footerOnly`.
- **Dedicated Pages (Phase 5A)**: Lazy-loaded `/about` (`AboutView.vue`), `/services` (`ServicesView.vue` with accessible `?category=` filter), and `/services/:slug` (`ServiceDetailView.vue` with `requestId` stale-response guard, unknown-slug `NotFoundView` fallback, `RelatedServices.vue`, and `setPageMeta()` in `src/composables/useSeo.js`).
- **Reusable Internal Components**: `PageHero.vue`, `Breadcrumbs.vue`, `ServiceCard.vue`, `RelatedServices.vue`.
- **Contact Page & API Layer (Phase 6)**: `/contact` (`ContactView.vue` + `ContactForm.vue`) -> `inquiryService.js` -> `apiClient.js` (`fetch` + `AbortController` timeout, FastAPI `422` `detail` parsing, `400`/`429`/`5xx`/network handling, no auto-retry on POST). Controlled via `VITE_API_BASE_URL` and `VITE_CONTACT_API_ENABLED` in `.env.example`. See [API_CONTRACT.md](./API_CONTRACT.md).
- **Accessibility**: `DefaultLayout.vue` provides a `Skip to main content` link targeting `#main-content` (`tabindex="-1"`).
- **Self-Hosted Fonts**: `Manrope` (600-800) and `DM Sans` (400-600) variable `.woff2` files are served locally from `src/assets/fonts/` with `font-display: swap` and SIL OFL 1.1 attribution (`OFL-LICENSE.txt`).
- **Pending Visual Enhancement (Phase 4H)**: Replace local SVG industry fallbacks (`src/assets/images/industries/*.svg`) with company-approved `.webp` photography.
