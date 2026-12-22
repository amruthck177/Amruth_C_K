# ACK — Changelog

**Version:** 1.0 | **Date:** 2026-12-05 | **Status:** Documentation baseline; implementation pending.  
**Authority:** ACK Master PRD v1.0, updated AGENTS.md, DESIGN_SYSTEM.md v1.0.  
**Repository:** `amruthck177/Amruth_C_K` | Professional portfolio only.

The documentation preparation exception authorizes this artifact only. No application changes, dependency installation, branch creation, commit, push, merge or deployment are authorized. Approved visual decisions are locked; proposed engineering choices require audit and approval. Resolve conflicts with the owner. Zero additional spending is the target. Never fabricate content or bypass licensing. Work one authorized stage at a time and stop at its gate.

## 1. Change recording policy
Maintain chronological, auditable records of actual authorized changes only. This is a documentation baseline, not a release or evidence of implementation. Use stage-specific entries; distinguish approved design, proposed decisions, implemented work, verified work and pending work. Record files, dependencies, test evidence, blockers, branch/hash and approval. Never invent historical commits or test results.

## 2. [Unreleased] — 2026-12-05
### Documentation added
- COMPONENT_REGISTRY.md — component candidates, source URLs, dependency and license review, free alternatives, fallback behavior and stage mapping.
- IMPLEMENTATION_ROADMAP.md — Stage 0–10 sequence, deliverables, gates, content readiness and risks.
- TESTING.md — functional, responsive, accessibility, performance, SEO, security and release checks.
- CHANGELOG.md — documentation baseline and future stage recording convention.

### Governing baseline (existing source documents, not modified)
- Master PRD v1.0: 39 sections; approved visual design; proposed architecture; pre-development status.
- Updated AGENTS.md: documentation preparation exception, strict stage gates and Git restrictions.
- DESIGN_SYSTEM.md v1.0: approved visual direction; engineering tokens and technical details pending approval.

### Application and repository impact
- Application files changed: none.
- Dependencies added/removed: none.
- Branch creation, commits, pushes, merges, deployments: none.
- Application tests: not run; repository not audited.
- License checks: pending exact component selection and verification.
- Owner review of generated documents: pending.

## 3. Locked design baseline
| Area | Approved design |
|---|---|
| Hero background | React Bits Orb |
| Hero layout | Split cinematic: text left, Orb right |
| Navigation | Floating glass navbar |
| Brand | Luxury metallic ACK, uppercase serif, silver gradient, thin underline |
| Typography | Cinematic hybrid |
| About | Cinematic editorial |
| Skills | Hybrid cinematic ecosystem |
| Projects | 3D stacked project gallery |
| Services | 3D service panels |
| Personal history | Cinematic academic timeline (A) |
| Credentials | Interactive certificate gallery (B) |
| Resume/contact | Cinematic call to action (B) |
| Footer | Cinematic horizon (B) |
| Opening | Signature hybrid F + H + G |

Do not replace these with generic templates. Preserve the professional character; 3D effects must not turn navigation into a game.

## 4. Stage status ledger
| Stage | Name | Status |
|---|---|---|
| 0 | Repository audit & baseline setup | Completed (`feature/ack-professional-v1`, lockfile generated) |
| 1 | Design foundation | Completed & committed (`058ad6a`) |
| 2 | Branding and navigation | Completed & committed (`5e89e40`) |
| 3 | Opening and hero | Completed & committed (`d95b82b`) |
| 4 | About and skills | Completed & committed (`e5df9f7`) |
| 5 | Projects and case studies | Completed & committed (`ce455df`) |
| 6 | Freelancing services | Completed & committed (`96d7a31`) |
| 7 | Journey and credentials | Completed & committed (`d903592`) |
| 8 | Resume, contact and footer | Completed & verified with approved email, LinkedIn, GitHub & resume PDF |
| 9 | Testing and optimization | Completed & verified (T01–T22 PASS; T23 pending release) |
| 10 | Deployment | Release preparation complete; awaiting owner deployment approval |

## 5. Pending decisions and blockers
Final light-theme tuning, exact font weights, serif wordmark font, additional semantic colors, breakpoint implementation, motion tuning, component licenses, dependency versions, routes and graphics technology remain subject to audit and approval. Actual biography, portrait, skills, screenshots, academic records, credentials, resume and contact links require owner verification. No visual contrast audit, browser test, dependency audit or performance measurement has been performed by creating this document. No repository changes are authorized or implied.

## 6. Stage 1 & Stage 2 Actual Entries

### [Unreleased] — 2026-12-22 — Stage 1: Design Foundation
- **Authorization:** Owner approved Stage 1, self-hosted OFL-1.1 fonts, `npm test`, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** 3-mode theme system (`dark`, `light`, `system`) with pre-paint flash prevention, `localStorage`/`matchMedia` fallbacks, WCAG 2.2 AA contrast tokens, self-hosted OFL-1.1 variable WOFF2 fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`, `Cormorant Garamond`), hardened URL validator, and reusable UI primitives (`Container`, `Section`, `Button`, `Link`, `IconButton`, `Card`, `Badge`, `Tabs`, `Tooltip`, `Dialog`, `EmptyState`).
- **Verification:** `npm test` (16/16 pass), `npm run build` (exit 0, 44 modules), Playwright verified pre-paint `data-theme` at `readyState: "loading"`, blocked `localStorage` fallback, and 8-width zero overflow.
- **Commit:** `058ad6aaa4d0957cf59badd566a1b85988f71a66` on `feature/ack-professional-v1` (not pushed).

### [Unreleased] — 2026-12-22 — Stage 2: Branding and Navigation
- **Authorization:** Owner approved Stage 2, registry/changelog updates, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** Metallic `ACK` SVG wordmark (`src/components/branding/AckLogo.jsx`) with dark/light variants, custom `public/favicon.svg`, floating glass navbar (`src/components/layout/FloatingNavbar.jsx`) with active section indicator, integrated 3-mode `ThemeSwitcher`, accessible mobile menu (`role="dialog"`, `aria-modal="true"`, `Escape`-to-close, focus trap, focus restoration), and anchor offset tuning.
- **Verification:** `npm test` (21/21 pass), `npm run build` (exit 0, 47 modules), Playwright verified `979/980/982px` breakpoint, 8-width sweep (`320–1920px`, 0 overflow), `Projects` anchor clearance (`headingTop 231px >= navBottom 75.2px`), `Escape`/backdrop focus restoration, and 0 console/network errors.

### [Unreleased] — 2026-12-22 — Stage 3: Opening and Cinematic Hero
- **Authorization:** Owner approved Stage 3, final verification checks, registry/changelog updates, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** Signature Hybrid opening sequence (`src/sections/Opening/OpeningSequence.jsx`, ~2.2s F/H/G phases, once-per-session `sessionStorage`, `Skip intro` + `Escape`, `prefers-reduced-motion` immediate bypass), Split Cinematic Hero (`src/sections/Hero/HeroSection.jsx`, tagline *"Turning ideas into digital experiences."*), and React Bits WebGL2 `Orb` (`src/components/animations/Orb.jsx`, upstream commit `c11eb578ae1c50f0cc04116554a4f23d58ccb24f`, MIT + Commons Clause v1.0) with `HeroOrb` static fallback and `ErrorBoundary`.
- **Verification:** `npm test` (25/25 pass), `npm run build` (exit 0, 52 modules), `npm audit` (0 vulnerabilities), Playwright verified offscreen rAF pausing, `WEBGL_lose_context` fallback recovery, `Skip intro` focus + `Escape`, blocked `sessionStorage`, and 8-width zero-overflow sweep.

### [Unreleased] — 2026-12-22 — Stage 4: About and Skills
- **Authorization:** Owner approved Stage 4, repository-verified skill classification review, registry/changelog updates, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** Text-first Cinematic Editorial About (`src/sections/About/AboutSection.jsx`, `src/data/profile.js`) with owner-approved Yenepoya Institute of Technology AI/ML biography; Hybrid Cinematic Skills Ecosystem (`src/sections/Skills/SkillsSection.jsx`, `src/data/skills.js`, `src/components/icons/TechIcons.jsx`) with orbiting icons around `ACK`, pause/resume control, `prefers-reduced-motion` and offscreen pause, `All`/`Used in projects`/`Currently learning` filter tabs, and verified classifications across 5 categories (`Frontend`, `Backend`, `Databases`, `AI / ML`, `Developer Tools`).
- **Verification:** `npm test` (28/28 pass), `npm run build` (exit 0, 57 modules), Playwright verified dark/light themes, keyboard tooltip, filter tabs, pause control, reduced-motion static fallback, and 8-width zero-overflow sweep (`320–1920px`).

### [Unreleased] — 2026-12-22 — Stage 5: Projects and Case Studies
- **Authorization:** Owner approved Stage 5, final verification checks, registry/changelog updates, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** 3D stacked project gallery (`src/sections/Projects/ProjectsSection.jsx`), verified 6-project dataset (`src/data/projects.js`: `AgentGuard 2.0`, `Digital Attendance System`, `SlotSync`, `CampusRedressal`, `LinkGuard`, `AI Resume Analyzer`), `react-router@8.5.5` (`MIT`), `/projects` index with category filters, `/projects/:slug` case studies, custom 404, and cross-route anchor navigation in `FloatingNavbar`.
- **Verification:** `npm test` (31/31 pass), `npm run build` (exit 0, 140 modules), Playwright verified touch swipe, keyboard focus (`inert` on inactive cards), case study navigation, sub-route `#section` anchor links, direct route refresh, 404 handling, private project omission, and 8-width zero-overflow sweep (`320–1920px`).

### [Unreleased] — 2026-12-22 — Stage 6: Freelancing Services
- **Authorization:** Owner approved Stage 6, final verification checks, registry/changelog updates, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** Six 3D service panels (`Website Development`, `Landing Page Development`, `Portfolio Website Development`, `Responsive Web Design`, `Website UI Redesign`, `Frontend Bug Fixing`) in `src/sections/Services/ServicesSection.jsx`, `src/data/services.js`, `src/components/icons/ServiceIcons.jsx`, and `src/styles/services.css` with realistic deliverables, technical project case-study examples, and `#contact` enquiry CTAs.
- **Verification:** `npm test` (33/33 pass), `npm run build` (exit 0, 143 modules), Playwright verified keyboard Tab/focus visibility, touch non-tilt fallback, all 6 enquiry links, reduced-motion static fallback, light/dark themes, and 8-width zero-overflow sweep (`320–1920px`).

### [Unreleased] — 2026-12-22 — Stage 7: Journey and Credentials
- **Authorization:** Owner approved Stage 7, isolated fixture dialog verification, registry/changelog updates, and local commit on `feature/ack-professional-v1` (excluding handoff docs).
- **Implemented:** Cinematic Academic Timeline (`src/sections/Journey/JourneySection.jsx`, `src/data/journey.js`) for SSLC (St Joseph High Primary School, 2022 — draft spelling pending confirmation), PUC (Amrutha Institute of Technology, 2024 — draft spelling pending confirmation), and Engineering — Artificial Intelligence and Machine Learning (Yenepoya Institute of Technology, 2024 – Expected 2028); Interactive Credential Gallery (`src/sections/Credentials/CredentialsSection.jsx`, `src/data/credentials.js`) with 5 category filters, honest empty state, and accessible preview/zoom dialog; added `Journey` and `Credentials` to `FloatingNavbar` and adjusted desktop breakpoint to `1140px`.
- **Verification:** `npm test` (36/36 pass), `npm run build` (exit 0, 147 modules), Playwright verified isolated fixture `Dialog` preview, zoom (`1×–2×`), `Escape`-to-close, focus restoration, sub-route `#credentials` anchor jump (`credInView: true`), reduced-motion reveal (`3/3`), and 8-width zero-overflow sweep (`320–1920px`).

### [Unreleased] — 2026-12-22 — Stage 8: Resume, Contact & Horizon Footer
- **Authorization:** Owner approved Stage 8 and supplied `Amruth_CK_Resume_Public.pdf`, copied unmodified to `public/assets/resume/amruth-ck-resume.pdf`.
- **Implemented:** Enabled `RESUME_CONFIG` (`src/data/links.js`), integrated inline PDF preview (`/resume`), **Open PDF ↗**, and **Download Resume** into `ContactSection` and `ResumePage` (removing unavailable messages), verified no personal phone number in the PDF, and implemented `HorizonFooter` (`src/components/layout/HorizonFooter.jsx`) with metallic `ACK`, horizon lighting, dynamic copyright year, verified GitHub link, and Back-to-top control.

### [Unreleased] — 2026-12-22 — Stage 8 & Stage 9 Closure
- **Contact & Education Updates:** Added owner-approved `amruthck123@gmail.com`, `https://www.linkedin.com/in/amruthck22/`, and `https://github.com/amruthck177` to `src/data/links.js`, `ContactSection.jsx`, `HorizonFooter.jsx`, and `index.html` `Person` JSON-LD (personal phone omitted). Updated `src/data/journey.js` Engineering qualification to `B.Tech, Artificial Intelligence and Machine Learning` (retaining official university designation as an owner-confirmation item).
- **Credentials Deferral:** Hid empty `CredentialsSection` (`items.length === 0`) and removed `Credentials` from `NAV_ITEMS` in production while preserving all reusable credential components (`CredentialsSection.jsx`, `src/data/credentials.js`) for future certificate uploads.
- **Stage 9 QA, SEO & Optimization:** Added `React.lazy` route code splitting (`ProjectsPage`, `ProjectDetailPage`, `ResumePage`, `NotFoundPage`), `RouteMetadata` per-route titles, Open Graph tags, `Person` JSON-LD, `public/robots.txt`, and `public/sitemap.xml` (path-only `<loc>` without invented domains). Completed T01–T22 in `docs/TESTING.md` (`npm test` 39/39 pass, `npm run build` exit 0, `npm audit` 0 vulnerabilities, 8-width 0-overflow sweep, `dist/` clean of fixtures/duplicates/phone).
- **Stage 10 Release Preparation:** Added `docs/DEPLOYMENT.md` comparing free static hosts (Cloudflare Pages Free approved by owner over Vercel Hobby due to Vercel's non-commercial restriction on freelancing promotion), added `public/_headers` for HTTPS/CSP security headers, documented SPA routing and rollback procedures, and prepared PR targeting `main`.

### [Unreleased] — 2026-12-22 — PR #1 Independent Audit Remediation
- **Node.js Compatibility:** Added `.nvmrc` (`24`), `package.json` `engines.node` (`>=22.22.0` per React Router 8.5.5), and updated `docs/DEPLOYMENT.md` to specify `NODE_VERSION=24`.
- **Third-Party License Compliance:** Added `THIRD_PARTY_LICENSES.md` and `public/THIRD_PARTY_LICENSES.txt` preserving the verbatim React Bits `LICENSE.md` (`DavidHDev/react-bits` commit `c11eb578ae1c50f0cc04116554a4f23d58ccb24f`, `MIT + Commons Clause v1.0`), `@fontsource-variable/*` `OFL-1.1` notices, and `MIT` notices for `react`, `react-dom`, `scheduler`, `react-router`, `@remix-run/route-pattern`, `cookie-es`, and `vite`.
- **URL Validation Regression:** Hardened `isSafeUrl` in `src/utils/url.js` to catch `URIError` on malformed percent-encoded `mailto:` addresses and reject malformed `https:`/`http:` separators (`https:///`, backslashes); added regression tests in `tests/url.test.mjs`.
- **SEO Improvements:** Removed static path-only `public/sitemap.xml`, added `src/utils/seo.js` and `vite.config.js` build-time sitemap generation (omitted unless `VITE_SITE_URL` is a valid `https://` origin), updated `RouteMetadata` in `src/app/App.jsx` for per-route `title`, `description`, conditional `canonical`, and `noindex, nofollow` on 404 and invalid `/projects/:slug` routes; added `tests/seo.test.mjs`.
- **GitHub CI & Documentation:** Added non-deploying `.github/workflows/ci.yml` (`permissions: { contents: read }`, Node `24`, `npm ci --ignore-scripts`, `npm test` 43/43 pass, `npm run build` exit 0), created `README.md`, and updated `docs/TESTING.md` and `docs/COMPONENT_REGISTRY.md` statuses.

### Future entry template (not an actual change)
### [Unreleased or owner-approved release version] — YYYY-MM-DD
- Stage and explicit authorization:
- Added / Changed / Fixed / Removed / Security:
- Requirements and acceptance criteria:
- Files created / modified:
- Dependencies and license evidence:
- Commands, actual results and visual evidence:
- Remaining issues and risk:
- Branch / commit hash / push status:
- Deployment and rollback (if applicable):
- Gate result and owner approval:
- Next action:

## 7. Release discipline
Do not assign a production release version merely because documents exist. Record actual reviewed commits only; never force-push or merge unfinished work. Public release requires Stage 10 approval and verified deployment. No scope expansion without separate authorization.

Next action: owner reviews documentation and explicitly authorizes Stage 0 read-only audit.

**End of CHANGELOG.md — v1.0**
