# Frontend Deployment Guide

## 1. Build Configuration
- **Root Directory**: `frontend`
- **Install Command**: `npm ci`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

## 2. Environment Variables
Configure the following variables in your hosting provider (see `frontend/.env.example`):

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Backend API base URL (empty until Phase 9) | `https://api.tryvance.example` |
| `VITE_CONTACT_API_ENABLED` | Enable live contact form submission | `false` |
| `VITE_SITE_URL` | Public canonical site URL | `https://tryvance.example` |

## 3. Vercel SPA Routing (`frontend/vercel.json`)
`frontend/vercel.json` configures:
- SPA fallback rewrite to `/index.html` for client-side routes, excluding `/api/*`, `/assets/*`, `/favicon.svg`, `/robots.txt`, and `/sitemap.xml`.
- Long-term immutable caching (`Cache-Control: public, max-age=31536000, immutable`) for `/assets/*`.

## 4. Client-Side SEO Note
This application is a Vue 3 SPA. Dynamic `<title>`, `<meta name="description">`, canonical URLs, Open Graph, Twitter Card, `robots`, and JSON-LD are updated client-side via `useSeo.js`. If server-rendered HTML crawlers or social unfurlers require static HTML per route in the future, build-time prerendering can be evaluated without changing the Vue Router architecture.
