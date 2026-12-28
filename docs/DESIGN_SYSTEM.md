# Design System - TryVance Systems

> **Implementation Status**: Visual tokens and base components (`BaseButton`, `BaseCard`, `BaseContainer`, `SectionHeader`, `DefaultLayout`) are implemented in **Phase 2** (`src/assets/styles/main.css`). Dev-only preview is available at `/design-system` when running `npm run dev`.

## 1. Visual Direction

An original enterprise technology aesthetic combining:
- **TryVance** brand identity (deep navy authority + electric blue/cyan accents).
- **NETSOL** clarity (generous whitespace, crisp light-section typography, restrained motion).
- **Devsinc** structure (modular grids, clear hierarchy, conversion-focused layouts).

---

## 2. Color Palette & Semantic Tokens

| Semantic Token | Hex | Usage |
| --- | --- | --- |
| `--color-primary` | `#2563EB` | Primary CTAs, active states, links on light surfaces |
| `--color-secondary` | `#22D3EE` | Eyebrows, kickers, subtle highlights on dark surfaces only |
| `--color-bg-dark` | `#061326` | Primary dark section background, header/footer |
| `--color-surface-dark` | `#0B1D35` | Elevated dark cards and panels |
| `--color-bg-light` | `#FFFFFF` | Primary light section background |
| `--color-surface-light` | `#F5F7FA` | Alternating light section background |
| `--color-text` | `#0F172A` | Primary headings and body text on light surfaces |
| `--color-text-muted` | `#475569` | Secondary/muted text on `#FFFFFF` and `#F5F7FA` |
| `--color-text-inverse` | `#FFFFFF` | Primary text on dark surfaces |
| `--color-border` | `#E2E8F0` | Subtle 1px card and section dividers |
| `--color-success` | `#15803D` | Success states and confirmations (`bg: #F0FDF4`, `text: #166534`) |
| `--color-warning` | `#B45309` | Warning states (`bg: #FFFBEB`, `text: #92400E`) |
| `--color-error` | `#B91C1C` | Validation errors and failure states (`bg: #FEF2F2`, `text: #991B1B`) |

### Contrast Verification (WCAG AA)
- `#0F172A` on `#FFFFFF` / `#F5F7FA`: **>= 16:1** (AAA)
- `#475569` on `#F5F7FA`: **~7.1:1** (AA/AAA)
- `#FFFFFF` on `#061326` / `#0B1D35`: **>= 14:1** (AAA)
- `#FFFFFF` on `#2563EB`: **~5.1:1** (AA)
- `#22D3EE` on `#061326`: **~10.2:1** (AAA; restricted to dark surfaces)

---

## 3. Typography

- **Headings**: `Manrope` (600, 700, 800), tight letter-spacing (`-0.03em` to `-0.04em`), fluid `clamp()` scale.
- **Body**: `DM Sans` (400, 500, 600), base `16px`, line-height `1.6`.
- **Optional Future Accent**: `DM Mono` (kept optional; only load if needed to minimize font downloads).

---

## 4. Layout, Spacing & Accessibility Rules

- **Container**: `max-w-7xl` (`1280px`), horizontal padding `16px` mobile, `24px` tablet, `32px` desktop.
- **Section Rhythm**: Alternating dark (`#061326`) and light (`#FFFFFF` / `#F5F7FA`) sections.
- **Touch Targets**: Minimum `44px` height for buttons and interactive controls.
- **Breakpoints**: `320px`, `375px`, `425px`, `768px`, `1024px`, `1280px`, `1440px`, `1920px` with zero horizontal overflow.
- **Accessibility**: Visible `focus-visible` outlines, full keyboard navigation, and `prefers-reduced-motion: reduce` support.
- **Section Rhythm (Phase 4A-4G)**: Deep navy `#061326` Hero -> Pure White `#FFFFFF` Company Overview -> Light Gray `#F5F7FA` Services Explorer -> Deep navy `#061326` Industries Showcase -> Pure White `#FFFFFF` How We Work Timeline -> Light Gray `#F5F7FA` Why Choose TryVance -> Pure White `#FFFFFF` Leadership -> Midnight Blue `#0B1D35` Contact CTA -> Deep Navy `#061326` Footer.

## Phase 8B Visual & Motion Refinements
- **Elevated Shadow Token**: Added `--shadow-elevated` (`0 14px 34px -8px rgb(6 19 38 / 0.14)`) for scrolled header separation and active detail panels.
- **Architectural Backdrops**: Added `.bg-enterprise-grid-dark`, `.bg-enterprise-grid-light`, and `.hero-radial-glow` using existing navy, electric blue, and cyan tokens.
- **Entrance Motion**: Added `.hero-enter`, `.hero-enter-delay-1`, and `.hero-enter-delay-2` (`transform` + `opacity`) with full `prefers-reduced-motion: reduce` fallback.

## Hybrid Enterprise Photography Integration
- **Hero**: `src/assets/tryvance-images/hero.webp` (`52.42 kB`) with `fetchpriority="high"` and directional `#061326` readability gradient.
- **About**: `src/assets/tryvance-images/about.webp` (`198.06 kB`) in `aspect-[4/3]` editorial frame (`loading="lazy"`).
- **Industries**: WebP photography (`healthcare.webp`, `agriculture-and-livestock.webp`, `transportation-and-logistics.webp`, `financial-technology.webp`) with `src/assets/images/industries/*.svg` fallbacks.
