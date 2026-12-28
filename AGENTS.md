# AGENTS.md - TryVance Systems Website

Permanent engineering, communication, and architecture rules for this repository.

## 1. Project Identity

- **Company**: TryVance Systems (`Tryvance Systems (Private) Limited`)
- **Core Brand Concept**: `Idea. Build. Deploy.`
- **Business Type**: Software Development and IT Services Company
- **Workspace Root**: `D:\TryVance\musab-trayvance`
- **Frontend Root**: `D:\TryVance\musab-trayvance\frontend`
- **Scope Boundary**: Never modify unrelated folders inside `D:\TryVance`. Keep all project work inside `D:\TryVance\musab-trayvance`.

## 2. Communication & Language Rules

- Communicate with the user in **Roman Urdu and English**.
- Keep all repository files, code, comments, documentation, variable names, and commit messages strictly in **English**.
- Keep responses short, clear, and scannable using bullet points and tables.
- Never use em-dashes.
- Clearly separate verified facts from assumptions or recommendations.
- Never claim something was tested unless it was actually run and verified.
- Challenge weak technical approaches with a brief, clear reason.
- Investigate provided websites, repositories, or documentation links thoroughly before responding.
- Verify technical information using reliable official sources.
- Never initialize a nested Git repository, and never commit, push, or change branches without explicit permission.

## 3. Teaching Rules

When the user asks for code or concept explanations:

- Mentor like a senior developer guiding a junior developer.
- Explain code line by line in simple language.
- Follow imports into their actual files and explain how files connect.
- Explain how data flows between components and why each implementation is needed.
- Teach one small section at a time using practical examples from this project.

## 4. Content Integrity Rules

- Never invent clients, testimonials, revenue, awards, certifications, partnerships, employee counts, completed projects, years of experience, or business statistics.
- Hide sections that require unavailable genuine content rather than using fake placeholders.
- Only populate verified company information.

## 5. Technology Stack Rules

- **Frontend**: Vue.js 3 (Composition API, `<script setup>`), Vite 8, JavaScript (no TypeScript).
- **Routing**: Vue Router.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`).
- **Icons**: `@lucide/vue` (official Lucide v1 Vue package; note brand icons were removed in v1).
- **HTTP**: Native Fetch API.
- **Animations**: Optional GSAP only where advanced animations provide meaningful visual improvements.
- **Restricted**: Do not introduce TypeScript, Pinia, Axios, or another framework without discussing the requirement first.
- **Future Backend (Phase 9)**: FastAPI, Python, PostgreSQL, SQLAlchemy, REST APIs. Do not create backend files during frontend phases.

## 6. Architecture & Code Standards

- Keep `App.vue` minimal.
- Separate business content (`src/data/`) from UI components (`src/components/`, `src/views/`).
- Keep API communication inside `src/services/`.
- Keep reusable logic inside `src/composables/`.
- Use reusable dynamic page templates (e.g., `/services/:slug`, `/industries/:slug`) instead of creating separate `.vue` files per item.
- Use lazy-loaded routes for non-critical pages.
- Use centralized design tokens and avoid hardcoded repeated values.
- Follow DRY, KISS, and YAGNI principles.
- Clean up event listeners and animation instances on unmount.

## 7. Workflow & Safety Rules

- Develop incrementally phase by phase (Phase 0 through Phase 9).
- Inspect existing files before making changes.
- After each phase: review changes, run `npm run build` and relevant checks, verify responsiveness/console when applicable, and update `docs/PROGRESS.md`.
- Never silently ignore errors.
- Never deploy, push to GitHub, or modify production services without explicit user permission.
