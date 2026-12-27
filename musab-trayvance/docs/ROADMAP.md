# Development Roadmap

| Phase | Name | Key Deliverables & Incremental Verification | Status |
| --- | --- | --- | --- |
| **Phase 0** | Research & Requirement Analysis | Workspace audit, 3-site inspection, architecture/design plan, initial docs | Approved |
| **Phase 1** | Project Setup & Architecture | Install `vue-router`, `tailwindcss`, `@tailwindcss/vite`, `@lucide/vue`; clean starter; configure Tailwind + Router; create `src/data/` + `contentService.js`; verify build + preview + 404 | Approved |
| **Phase 2** | Design System & Base Components | Tailwind `@theme` tokens, `Manrope`/`DM Sans`, `BaseButton`, `BaseCard`, `BaseContainer`, `SectionHeader`, `DefaultLayout`, dev-only `/design-system`; verify build + 8 viewports | Approved |
| **Phase 3** | Navigation & Footer | Sticky `AppHeader`, desktop mega-menus, accessible mobile drawer, `AppFooter`, dev-only `/navigation-preview`; verify desktop/mobile nav + keyboard | Approved |
| **Phase 4A** | Hero Section | `HeroSection.vue`, `HeroVisual.vue` (Idea-Build-Deploy SVG), `HomeView.vue` integration, Phase 3 corrections | Approved |
| **Phase 4B** | Company Overview & Services | `CompanyOverview.vue` (`#about`), `ServicesSection.vue` (`#services` explorer + mobile accordion), `ServiceDetailsPanel.vue`, anchor/query nav | Approved |
| **Phase 4C** | Industries | `IndustriesSection.vue`, `IndustryCard.vue`, 4 local industry visuals, Phase 4B corrections (URL sync, active nav, `v-show` accordion) | Approved |
| **Phase 4D** | How We Work | `HowWeWork.vue` (`#how-we-work`), `useSectionNavigation.js` composable, Phase 4C corrections (direct URL scroll, query cleanup, active mega-menu) | Approved |
| **Phase 4E** | Why Choose TryVance | `WhyChooseUs.vue` (`#why-tryvance`), extended `whyPillars`, `footerOnly` nav, Phase 4D corrections (per-step timeline segments, mobile active nav, desktop service URL offset) | Approved |
| **Phase 4F** | Leadership | `LeadershipSection.vue`, `LeadershipCard.vue` (`#leadership`), local `.webp` portraits, `footerOnly` nav | Approved |
| **Phase 4G** | Contact CTA | `ContactCTA.vue` (`#contact`), shared contact destination resolution, dev-preview gating | UI Approved (Prod contact pending Phase 6) |
| **Phase 4H** | Homepage Integration & Testing | Self-hosted WOFF2 fonts, `getContactDestination()`, skip link, leadership framing, `HomeView` cleanup, `HOMEPAGE_REVIEW.md` | Approved |
| **Phase 5A** | About, Services & Service Details | `/about`, `/services`, `/services/:slug`, `PageHero`, `Breadcrumbs`, `ServiceCard`, `RelatedServices`, `useSeo`, genuine `Manrope` WOFF2 | Approved |
| **Phase 5B** | Industries & Industry Details | `/industries`, `/industries/:slug`, `IndustryDetailView.vue`, Phase 5A fixes (`MobileNavigation`, `ServiceCard`, `AppFooter`, `ServicesSection`) | Approved |
| **Phase 5C** | Careers & Draft Legal Pages | `/careers`, `careers.js`, `getCareers()`, `LegalPageLayout.vue`, dev-only draft `/privacy-policy` & `/terms` | Approved |
| **Phase 6** | Contact Form & API Integration | `ContactView.vue`, `ContactForm.vue`, `validators.js`, `apiClient.js`, `inquiryService.js`, `.env.example`, `API_CONTRACT.md` | Approved |
| **Phase 7** | Responsive, A11y & SEO | 320px-1920px audit, keyboard/focus checks, `useSeo.js`, build-time `sitemap.xml` & `robots.txt`, `vercel.json` | Completed |
| **Phase 8** | Regression Testing & Optimization | ESLint, API regression tests (`14/14`), SEO tests (`8/8`), Playwright E2E (`78/78` + `3/3` API), Lighthouse (16/16 audits), final `npm run build` | Completed |
| **Phase 9** | Future Backend & Admin | FastAPI, Python, PostgreSQL, SQLAlchemy, REST APIs, admin panel | Future |

## Testing Strategy Evaluation (For Future Phases)

- **Vitest**: Recommended for unit testing `contentService.js`, `validators.js`, and Vue component logic in later phases (fast native Vite integration).
- **Playwright**: Recommended for E2E route navigation, form submission flows, and `320px-1920px` responsive regression checks in Phase 8.
- *Note*: No testing packages are installed yet.
