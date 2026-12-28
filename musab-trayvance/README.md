# TryVance Systems - Official Company Website

Official company website for **TryVance Systems** (`Idea. Build. Deploy.`).

## Technology Stack

### Frontend (Installed in Phase 1)
| Package | Declared (`package.json`) | Exact Installed (`package-lock.json`) | Status |
| --- | --- | --- | --- |
| `vue` | `^3.5.48` | `3.5.48` | Installed & Active |
| `vite` | `^8.4.5` | `8.4.6` | Installed & Active |
| `@vitejs/plugin-vue` | `^6.1.2` | `6.1.2` | Installed & Active |
| `vue-router` | `^5.7.7` | `5.7.7` | Installed & Active |
| `tailwindcss` | `^4.3.5` | `4.3.5` | Installed & Active |
| `@tailwindcss/vite` | `^4.3.5` | `4.3.5` | Installed & Active |
| `@lucide/vue` | `^1.96.0` | `1.96.0` | Installed & Active |

### Planned Future Backend (Phase 9)
- FastAPI, Python, PostgreSQL, SQLAlchemy, REST APIs

## Project Status
- **Implemented (Phases 1-6)**: Complete homepage, `/about`, `/services`, `/services/:slug`, `/industries`, `/industries/:slug`, `/careers`, `/contact` (`ContactForm.vue`, `validators.js`, `inquiryService.js`, `apiClient.js`, `.env.example`), dev-only draft `/privacy-policy` & `/terms`, self-hosted `Manrope` & `DM Sans` WOFF2 fonts, and dev-only `/design-system` + `/navigation-preview`.
- **Planned (Phases 7-9)**: SEO/prerendering, regression testing & optimization, and FastAPI + PostgreSQL backend.

## Git Workflow
- No `.git` repository is currently initialized in `D:\TryVance\musab-trayvance`.
- Recommended workflow once initialized: feature branches (`feat/phase-2-design-system`, `fix/...`) with conventional commits (`feat:`, `fix:`, `docs:`, `chore:`). Never initialize nested Git repos or commit/push without explicit permission.

## Setup & Development

1. Navigate to the frontend directory:
   ```powershell
   cd D:\TryVance\musab-trayvance\frontend
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start development server:
   ```powershell
   npm run dev
   ```
4. Build for production:
   ```powershell
   npm run build
   ```
5. Preview production build:
   ```powershell
   npm run preview
   ```

## Documentation

- [AGENTS.md](./AGENTS.md)
- [Research & Audit](./docs/RESEARCH.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Design System](./docs/DESIGN_SYSTEM.md)
- [Roadmap](./docs/ROADMAP.md)
- [Progress Tracker](./docs/PROGRESS.md)
