# Lighthouse Performance & Readiness Report (Phase 8C)

> **Note**: These are **Lighthouse laboratory measurements** against the local production preview (`vite preview`), not real-user Core Web Vitals (CrUX).

## 1. Audited Routes (Mobile & Desktop)

| Route | Form Factor | Performance | Accessibility | Best Practices | SEO | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Mobile | 86 | 100 | 100 | 92 | 0.8 s | 3.2 s | 330 ms | 0 | 1.5 s |
| `/` | Desktop | 99 | 100 | 100 | 92 | 0.2 s | 0.9 s | 70 ms | 0 | 0.8 s |
| `/about` | Mobile | 93 | 100 | 100 | 100 | 0.8 s | 0.8 s | 330 ms | 0.015 | 1.3 s |
| `/about` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.2 s | 40 ms | 0.001 | 0.6 s |
| `/services` | Mobile | 79 | 100 | 100 | 92 | 0.8 s | 0.8 s | 960 ms | 0 | 1.6 s |
| `/services` | Desktop | 100 | 100 | 100 | 92 | 0.2 s | 0.2 s | 40 ms | 0 | 0.4 s |
| `/services/custom-software-development` | Mobile | 85 | 100 | 100 | 92 | 0.8 s | 0.8 s | 580 ms | 0 | 1.3 s |
| `/services/custom-software-development` | Desktop | 100 | 100 | 100 | 92 | 0.2 s | 0.2 s | 30 ms | 0.013 | 0.5 s |
| `/industries` | Mobile | 91 | 100 | 100 | 100 | 0.8 s | 2.7 s | 260 ms | 0 | 1.5 s |
| `/industries` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.7 s | 20 ms | 0 | 0.5 s |
| `/industries/healthcare` | Mobile | 94 | 100 | 100 | 92 | 0.8 s | 2.3 s | 230 ms | 0 | 1.3 s |
| `/industries/healthcare` | Desktop | 100 | 100 | 100 | 92 | 0.2 s | 0.5 s | 20 ms | 0.001 | 0.6 s |
| `/careers` | Mobile | 85 | 100 | 100 | 100 | 0.8 s | 0.8 s | 590 ms | 0 | 1.4 s |
| `/careers` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.2 s | 20 ms | 0.024 | 0.5 s |
| `/contact` | Mobile | 87 | 100 | 100 | 100 | 0.8 s | 0.8 s | 520 ms | 0 | 1.3 s |
| `/contact` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0.2 s | 80 ms | 0.006 | 0.5 s |

## 2. Summary & Remaining Limitations
- **Accessibility**: `100` across all 16 audits.
- **Best Practices**: `100` across all 16 audits.
- **CLS**: `0` to `0.024` across all 16 audits (well within `<= 0.1` target).
- **Desktop Performance**: `99` on `/`, `100` on all 7 other routes.
- **Mobile Performance**: `79` to `94` under simulated Moto G4 4x CPU throttling (TBT `230ms`-`960ms`, `/` LCP `3.2s`).
- **SEO**: `100` on `/about`, `/industries`, `/careers`, `/contact`; `92` on `/`, `/services`, `/services/custom-software-development`, `/industries/healthcare` (generic link text such as "Learn More").

## 3. Production Launch Blockers (Non-Frontend)
- Configure `VITE_SITE_URL` in hosting environment so `sitemap.xml` and canonical URLs emit the approved production domain.
- Complete Phase 9 FastAPI + PostgreSQL backend and set `VITE_API_BASE_URL` + `VITE_CONTACT_API_ENABLED=true`.
- Approve legal pages (`/privacy-policy`, `/terms`) and verified company contact details.
