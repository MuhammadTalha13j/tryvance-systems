# Production Launch Checklist

## Technical Readiness (Frontend)
- [x] `npm run test:api` passes (14/14 cases)
- [x] `npm run build` succeeds cleanly
- [x] `frontend/vercel.json` configured for SPA routing and asset caching
- [x] `frontend/public/robots.txt` excludes dev/draft routes
- [x] `frontend/public/sitemap.xml` includes only verified public routes
- [x] `404` and draft/dev routes emit `noindex, nofollow`

## Pending Business & Backend Items (Before Public Launch)
- [ ] Set `VITE_SITE_URL` to the approved production domain
- [ ] Update `sitemap.xml` URLs with the full production domain if required
- [ ] Complete Phase 9 FastAPI + PostgreSQL backend and set `VITE_API_BASE_URL` + `VITE_CONTACT_API_ENABLED=true`
- [ ] Approve and publish legal content (`/privacy-policy`, `/terms`)
- [ ] Provide verified company email, phone, and office address if applicable
- [ ] Replace SVG industry fallbacks with approved photography (optional enhancement)
