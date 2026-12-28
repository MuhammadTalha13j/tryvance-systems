# Reference Website Research & Audit

All findings below are based on live browser inspections on desktop (`1440x900`) and mobile (`375x812`) viewports.

---

## 1. Current Website: `https://tryvance-systems.vercel.app/`

### Verified Technical & Brand Facts
- **Stack**: Next.js App Router on Vercel, custom CSS (`~10.7 KB`), Google Fonts (`Manrope` and `DM Sans`), `lucide-react`.
- **Legal Entity**: `Tryvance Systems (Private) Limited`.
- **Taglines**: `Idea. Build. Deploy.`, `Engineering Intelligent Digital Solutions`, `Intelligent products. Thoughtful engineering.`
- **Wordmark**: Text-only `TRYVANCE SYSTEMS` (no SVG logo icon).
- **Color Tokens**: `--navy: #061326`, `--deep: #030914`, `--blue: #1769ff`, `--cyan: #45c8ff`, `--ink: #102238`, `--muted: #66758a`, `--light: #eef7ff`, `--line: #d9e2ec`.
- **Services (10)**: Artificial Intelligence & Machine Learning, Custom Software Development, Web & Mobile Application Development, AI Agents & Business Automation, Cloud Engineering & DevOps, Data Engineering & Analytics, Cybersecurity & Secure Architecture, UI/UX & Product Design, Enterprise Software Modernization, Quality Assurance & Testing.
- **Industries (4)**: Healthcare, Agriculture & Livestock, Transportation & Logistics, Financial Technology.
- **Leadership (4, with real `.webp` portraits)**:
  - Muhammad Talha, Founder & CEO
  - Hammad, Co-Founder & COO
  - Musab, Director of Technology
  - Abdul Ahad, Director of Marketing
- **Projects / Case Studies**: None (explicitly avoids fabricating unverified case studies).
- **Existing Frontend Inquiry Integration (Observed)**: `POST ${NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/v1/inquiries` using `FormData` (`name`, `email`, `company`, `service`, `description`), expecting `{ message, reference }` or `{ error }`.
- **Production Backend Availability**: **Unverified.** Because `NEXT_PUBLIC_API_URL` is unset in the production bundle, it falls back to `http://localhost:8000`. Do not assume the existing backend framework or submit real inquiries. This existing integration is separate from the proposed future FastAPI + PostgreSQL backend planned for Phase 9.

### Strengths
- Clean dark/light visual hierarchy and restrained palette.
- Strong typography pairing (`Manrope` + `DM Sans`).
- Zero horizontal overflow at `375px` mobile with a working mobile drawer.
- Authentic leadership photography and honest positioning.

### Weaknesses & Gaps
- **Broken/stubbed navigation**: All 6 main nav links (`About Us`, `How We Work`, `What We Do`, `Industries`, `Our Work`, `Insights`) point to `#capabilities`. `/leadership` exists (`200`) but is unlinked; `/about`, `/services`, `/contact`, `/privacy`, `/terms`, `/work`, `/insights` return `404`.
- **Non-functional production form**: `NEXT_PUBLIC_API_URL` is unset in the production bundle, so submissions fall back to `http://localhost:8000/api/v1/inquiries`.
- **Missing contact & legal details**: No email, phone, office address, social links, or Privacy Policy / Terms pages (even though the form has a required privacy consent checkbox).
- **Service dropdown mismatch**: Inquiry `<select>` only lists 3 services instead of all 10.
- **SEO gaps**: Missing Open Graph, Twitter Card, canonical URL, and favicon; meta description mentions "graph intelligence" which does not appear on the page.
- **Header UX**: `position: absolute` header disappears when scrolling down a long page.

---

## 2. Design Reference: `https://netsoltech.com/`

### Verified Observations
- **Stack**: Nuxt, Tailwind CSS, Swiper, `Poppins` font, `#1d81f2` primary blue on `#ffffff` light surfaces, dark charcoal footer (`#3a3a3a` to `#181818`).
- **Useful Patterns to Adopt**:
  - Structured mega-menu with left category rail, right 2-3 column link grid, and a bottom-right CTA bar.
  - Clean 2-column hero split with focused copy, clear primary CTA, and subtle micro-interactions.
  - Generous whitespace and crisp light-surface readability.
  - `prefers-reduced-motion: reduce` support.
  - Multi-column enterprise footer with a clean bottom legal strip.
- **Pitfalls to Avoid**:
  - Hiding a sticky header without reliable scroll-up reveal.
  - Putting `<h1>` on a tiny 10px eyebrow instead of the main hero display headline.
  - Skipping heading levels (`h3` to `h5`).

---

## 3. Structure & Architecture Reference: `https://devsinc.com/`

### Verified Observations
- **Stack**: Astro, Tailwind CSS v4.3.3 on Vercel, self-hosted `Hikasami` + `DM Sans` + `DM Mono`, `#051824` dark ink + `#18bcb7` teal accent.
- **Useful Patterns to Adopt**:
  - Clean hierarchical routes (`/services/:slug`, `/case-studies/:slug`, `/blog/:slug`).
  - Header mega-menus mirrored in the footer sitemap.
  - Deep, structured Service Detail template (hero, challenges, deliverables, process, tech stack, industries cross-links, FAQs, inline contact CTA).
  - Faceted filtering for Case Studies and Insights archives.
  - Sticky `On this page` table of contents on long detail pages.
  - Split `/contact` layout with grouped service `<select>` and clear consent checkboxes.
  - Accessible `44px-48px` mobile touch targets and accordion footer at `375px`.
- **Pitfalls to Avoid**:
  - Using CSS `zoom` scaling on desktop (`>=1440px`).
  - Returning `404` on `/industries` when target industries are a core offering.

---

## 4. Missing Company Information & Assets

Before populating final production content, the following verified items are needed:
1. Official SVG logo mark and favicon.
2. Official contact email, phone number, office address, and social media URLs.
3. Local copies of the 4 leadership `.webp` portraits inside `frontend/src/assets/images/leadership/`.
4. Original or licensed hero, service, and industry imagery.
5. Verified list of company technologies/tools.
6. Real completed projects / case studies (section stays hidden until provided).
7. Real client testimonials (section stays hidden until provided).
8. Initial Insights articles and Careers openings (sections/lists stay hidden or show honest empty states until provided).
9. Approved Privacy Policy and Terms & Conditions legal text.
10. Confirmed production FastAPI base URL (`VITE_API_BASE_URL`) and exact `/api/v1/inquiries` payload contract (`FormData` vs JSON).
