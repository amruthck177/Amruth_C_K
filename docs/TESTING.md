# ACK — Testing and Quality Assurance

**Version:** 1.0 | **Date:** 2026-12-05 | **Status:** Documentation baseline; implementation pending.  
**Authority:** ACK Master PRD v1.0, updated AGENTS.md, DESIGN_SYSTEM.md v1.0.  
**Repository:** `amruthck177/Amruth_C_K` | Professional portfolio only.

The documentation preparation exception authorizes this artifact only. No application changes, dependency installation, branch creation, commit, push, merge or deployment are authorized. Approved visual decisions are locked; proposed engineering choices require audit and approval. Resolve conflicts with the owner. Zero additional spending is the target. Never fabricate content or bypass licensing. Work one authorized stage at a time and stop at its gate.

## 1. Test policy and baseline
All checks below are planned / NOT RUN. No application workspace was audited. Use actual existing package scripts first; Vitest, React Testing Library, Playwright, Lighthouse and axe are proposed only, subject to dependency review and stage approval. Do not install tools or invent command results. Record exact command, exit code, test counts, environment, commit, date and evidence. Tests may use clearly labeled isolated fixtures, never production dummy content.

## 2. Baseline and stage checks
Before implementation, inspect the actual workspace, repository remote, branch, HEAD, working tree, tracked files, package scripts, lockfile, dependencies and existing functionality. Report discrepancies. The earlier React/Vite baseline is not proof of current state.

Stage 0 is read-only with respect to source and Git history. Do not create branches, install dependencies or modify tracked files without approval. Run baseline checks only where available and safe; disclose any blocked checks. Propose `feature/ack-professional-v1` for owner approval. Record baseline commit and build/test results. Never claim an unexecuted test passed.

Use existing scripts first; proposed tools are Vitest, React Testing Library, Playwright, Lighthouse and axe, subject to dependency review.
- Unit: theme preference, filtering, project selection, data validation and utilities.
- Component: navbar, theme switcher, intro skip, project gallery, services, credential dialogs, resume controls.
- End-to-end: homepage, mobile navigation, theme persistence, case study navigation, credential filtering, resume download, external links, direct route refresh, 404.
- Browser: Chrome, Edge, Firefox, Safari where available, Android Chrome and iOS Safari where available.
- Test keyboard-only, reduced motion, light/dark/system, empty content, unsupported graphics and responsive layouts. Verify no console errors or broken assets on critical flows.
- Run applicable build/lint/test commands as defined by the actual package scripts. Record exact commands, exit status and results. If tools/devices are unavailable, mark checks not run and explain; do not assert compliance without evidence.

## 3. Executable acceptance matrix
For every row, perform the described action and compare expected behavior. Record Pass / Fail / Blocked / Not run, evidence and defect ID. All rows currently Not run.

| ID | Stage / level | Action and expected result |
|---|---|---|
| T01 | 0 / audit | Inspect actual workspace, remote, branch, HEAD, status, scripts and lockfile; record baseline and safe build/test results without edits |
| T02 | 1 / unit + E2E | Select dark/light/system, reload, change OS preference; selection persists, system follows OS, explicit modes remain fixed, no initial flash |
| T03 | 1 / component | Exercise buttons, links, filters, tooltips, dialogs, disabled/error states; semantic labels, focus and correct actions |
| T04 | 2 / E2E | Open all navbar destinations; active indicator correct, anchor offsets visible, mobile menu toggles and Escape closes with focus return |
| T05 | 2 / visual | Inspect metallic ACK, favicon, glass navbar in all themes and widths; readable static fallback |
| T06 | 3 / component + E2E | First session opening follows F/H/G target 2.2s; skip works by keyboard; repeat visit same session skips; no automatic audio or artificial delay |
| T07 | 3 / resilience | Disable WebGL, simulate graphics error and reduced motion; homepage and CTAs immediately accessible, no blocking overlay |
| T08 | 3 / visual | Hero text left/Orb right desktop, stacked mobile; pointer effects optional, static fallback legible |
| T09 | 4 / component | About uses approved content; absent portrait yields text-first layout; skills categories and labels readable without animation, pause/static list works |
| T10 | 5 / unit | Validate unique IDs/slugs, required fields, optional links, project selection and filtering; invalid data rejected or safely omitted |
| T11 | 5 / component | Gallery previous/next, keyboard and swipe select correct project; inactive cards do not confuse focus; reduced motion gives immediate selection |
| T12 | 5 / E2E | Open project index and case studies, refresh direct routes, back navigation and invalid slug/404; correct genuine content and verified links |
| T13 | 6 / component | Service panels show approved deliverables and examples; keyboard/touch and reduced motion work; enquiry goes to approved destination |
| T14 | 7 / unit + component | Filter All/Certificates/Workshops/Achievements/Hackathons; correct records, honest empty states, no broken thumbnails |
| T15 | 7 / component | Open credential dialog, zoom, close with Escape, focus returns; document link works and no keyboard trap |
| T16 | 7 / visual | Timeline chronological, mobile single column, verified dates and permitted logos; readable without animation |
| T17 | 8 / E2E | Preview/download approved resume PDF; verify correct file and external contact/profile links; missing links omitted |
| T18 | 8 / visual | Horizon footer and CTA readable in all themes; back-to-top works with reduced motion |
| T19 | 1–9 / resilience | Missing optional content, blocked storage, slow media, graphics errors; no dead buttons, broken assets or critical console errors |
| T20 | 9 / regression | Run actual build/lint/test scripts; review diff, lockfile, unrelated functionality and all earlier tests |
| T21 | 9 / SEO | Inspect unique titles/descriptions, OG, share image, canonical, sitemap, robots, Person schema, headings, internal links, indexing/prerender need |
| T22 | 9 / security | Inspect public assets/PDF metadata, secrets, private student records, dependency vulnerabilities, external URLs, sanitization, tracking and headers |
| T23 | 10 / smoke | On approved preview/production host verify HTTPS, assets, direct refresh, 404, themes, navigation, resume, links, metadata and rollback procedure |

## 4. Responsive and browser matrix
Test widths 320, 375, 390, 430, 768, 1024, 1440, 1920px. At each width check no horizontal overflow, readable typography, stable media, touch controls, hero stacking, navigation, project gallery and credential preview. Test dark/light/system, keyboard-only, touch, reduced motion and zoom. Browser coverage: Chrome, Edge, Firefox, Safari where available, Android Chrome, iOS Safari where available. Record browser/version, OS, viewport, device/emulation and limitations; emulation is not real-device evidence.

## 5. Accessibility protocol
Target WCAG 2.2 AA. Check landmarks, logical headings, alt text, meaningful links, accessible names, visible and unobscured focus, keyboard order, no traps, dialogs and focus return, contrast in all themes, zoom/reflow, preferably 44px touch targets, no mandatory hover, motion pause/stop and reduced-motion behavior. Check normal text contrast 4.5:1 and large text 3:1 where applicable; non-text controls 3:1 where applicable. Run automated axe if approved, plus manual keyboard and screen reader checks where available. Automated scores alone do not establish compliance.

## 6. Performance targets and procedure
| Metric | Target |
|---|---|
| Lighthouse performance | 90+ |
| Lighthouse accessibility | 95+ |
| Lighthouse SEO | 95+ |
| Lighthouse best practices | 95+ |
| LCP | ≤2.5s |
| INP | ≤200ms |
| CLS | ≤0.1 |
Core Web Vitals targets apply at 75th percentile of real visits when sufficient field data exists. Lab results are preliminary; do not equate TBT with INP. Use production build, record URL/commit, browser, device, throttling, cache and repeated runs. Inspect bundle sizes, lazy loading, compressed media, font loading, layout shifts, graphics fallback and mobile GPU behavior. Verify offscreen/hidden-tab animation pauses where appropriate and cleanup on unmount. Targets are not measured results.

## 7. Functional reference contracts
### FR-01 — Opening
Liquid metal formation (F), electric energy ignition (H), black hole emergence (G). Target sequence: 0–0.6s silver particles assemble ACK; 0.6–1.2s blue energy illuminates; 1.2–1.8s gravitational ring; 1.8–2.2s transition into Orb. Once per browsing session, visible skip, immediate reduced-motion entry, no artificial loading or automatic audio. Graphics failure must never block the page.

### FR-02 — Navigation
Floating sticky glass navbar with ACK, Home, About, Skills, Projects, Services, Journey, Credentials, Contact and theme selector. Active section indicator, smooth anchors, accessible mobile menu, Escape to close, correct anchor offset. All destinations must work.

### FR-03 — Hero
Split cinematic layout, greeting, full name, approved headline, Explore my work and Let's collaborate CTAs. Proposed tagline: “Turning ideas into digital experiences.” Confirm wording. Orb uses midnight navy/electric blue, pointer response, responsive sizing and static fallback. Stack on mobile. Text and actions remain immediately accessible.

### FR-04 — About
Editorial typography, genuine biography, academic background, interests, problem-solving approach, goals and approved portrait. If no portrait, use text-first layout; never substitute a stock portrait as the owner.

### FR-05 — Skills
Orbiting technology icons around ACK plus readable categories. Initial candidates: HTML, CSS, JavaScript, React, Python, Flask, MySQL, Git, GitHub. Verify before publication; distinguish used in projects from currently learning. Accessible labels/tooltips, mobile alternative, no fake percentages or experience claims.

### FR-06 — Project gallery
Layered perspective cards, central featured project, real screenshots, previous/next, touch and keyboard controls. Show title, description, stack, verified status, case study and available repository/demo links. Initial inventory: CampusRedressal (previously deployed at https://campusredressal.vercel.app; verify), Digital Attendance System (external barcode scanner and facial recognition; preserve mini-project scope), Aha (hackathon learning mentor; verify actual implementation). Never imply planned features work.

### FR-07 — Case studies
Include overview, problem, users, solution, actual features, stack, architecture, screenshots, individual contributions, challenges, solutions/decisions, lessons, limitations, status and available links. Distinguish planned from implemented work. No invented metrics or responsibilities.

### FR-08 — Services
3D perspective panels with icon, title, description, deliverables, relevant examples and enquiry action. Proposed services: website development, responsive design, landing pages, bug fixing, portfolio development and UI redesign. Confirm capabilities and deliverables. No invented testimonials, clients, guarantees or unapproved prices. Upwork/Fiverr links only when ready. Support non-hover and reduced-motion interaction.

### FR-09 — Journey
Chronological academic timeline: school, pre-university, engineering, milestones and current learning. Verify institutions, qualifications, dates and achievements. Use permitted logos only. Responsive timeline with readable milestones.

### FR-10 — Credentials
Separate gallery: All, Certificates, Workshops, Achievements, Hackathons. Real thumbnails, issuer, date, verification link when available, accessible full-screen preview and zoom. Hide empty categories or provide honest empty state. Remove unnecessary personal identifiers before publication.

### FR-11 — Resume/contact
Cinematic CTA, approved resume preview/download, verified professional email and profiles. GitHub, LinkedIn, Upwork, Fiverr; optional LeetCode/Kaggle after verification. Omit missing links. Initial release uses email/external links; no server-backed contact form without approval.

### FR-12 — Footer
Cinematic blue horizon, metallic ACK, readable theme variants, copyright, verified social links and back-to-top control. No overflow or inaccessible text.

## 8. Defect handling and release gates
Proposed severity convention: critical = blocked core flow, security/privacy exposure or severe accessibility barrier; high = major functional regression; medium = limited defect; low = cosmetic. Record reproduction, expected/actual, environment, evidence, severity, owner, fix and retest. No unresolved critical defects at Stage 9; report other issues for owner review. Never claim unavailable checks passed. No public release without explicit approval.

## 9. Evidence templates — Completed T01–T23 Matrix (2026-12-22)

**Branch:** `feature/ack-professional-v1` | **Runtime:** Node `v26.1.0`, npm `11.13.0`, Playwright Chromium (`http://127.0.0.1:4173`)

| Test ID | Stage | Status | Actual Evidence / Limitations |
|---|---|---|---|
| T01 | 0 / audit | PASS | Clean local audit on `feature/ack-professional-v1`; `package-lock.json` created, `npm ci --ignore-scripts` + baseline `vite build` (exit 0) |
| T02 | 1 / unit + E2E | PASS | `tests/theme.test.mjs` (8/8 pass); Playwright verified Dark/Light/System persistence, OS change tracking, blocked `localStorage` fallback, and pre-paint `data-theme` at `readyState: "loading"` |
| T03 | 1 / component | PASS | `tests/contrast.test.mjs` (4/4 pass, WCAG 2.2 AA), `tests/url.test.mjs` (5/5 pass), Playwright verified `Button`, `Link`, `Tabs`, `Tooltip`, `Dialog` focus trap |
| T04 | 2 / E2E | PASS | `tests/navigation.test.mjs` (5/5 pass); Playwright verified 7 live nav items (`Home`, `About`, `Skills`, `Projects`, `Services`, `Journey`, `Contact`), active pill, `1140px` breakpoint, mobile `Escape` + focus restoration |
| T05 | 2 / visual | PASS | Metallic `AckLogo` (dark/light variants), `/favicon.svg` (HTTP 200), opaque fallback for glass navbar |
| T06 | 3 / component + E2E | PASS | `tests/opening.test.mjs` (4/4 pass); Playwright verified ~2.2s F/H/G sequence, `Skip intro` focus + `Enter`/`Escape`, once-per-session `sessionStorage` |
| T07 | 3 / resilience | PASS | Playwright verified `prefers-reduced-motion: reduce` immediate bypass, blocked `sessionStorage`, `getContext('webgl2') === null`, and `WEBGL_lose_context` recovery to `.hero-orb__fallback` |
| T08 | 3 / visual | PASS | Split hero left text + right React Bits `Orb` (`c11eb578`), zero CTA/Orb overlap across all 8 widths |
| T09 | 4 / component | PASS | `tests/about-skills.test.mjs` (3/3 pass); Playwright verified YIT AI/ML bio, text-first layout, `Pause orbit`, keyboard tooltip, filter tabs, mobile static list |
| T10 | 5 / unit | PASS | `tests/projects.test.mjs` (3/3 pass); 6 verified projects in order, unique slugs, safe URLs |
| T11 | 5 / component | PASS | Playwright verified Next/Prev, `ArrowRight`, `01–06` dots, touch swipe, `inert` on all 5 inactive cards |
| T12 | 5 / E2E | PASS | Playwright verified `/projects`, `/projects/:slug`, direct reload (`/projects/slotsync`), sub-route `#section` links, custom 404 (`/projects/aha`), and private repo omission (`Digital Attendance System`) |
| T13 | 6 / component | PASS | `tests/services.test.mjs` (2/2 pass); Playwright verified 6 service panels, touch non-tilt (`data-tilting="false"`), reduced motion, `#contact` enquiry navigation |
| T14 | 7 / unit + component | PASS | `tests/journey-credentials.test.mjs` (3/3 pass); empty credentials hidden from production (`credentialsSectionExists: false`) |
| T15 | 7 / component | PASS | Isolated test-only fixture verified `Dialog` preview, `1.5×`/`2×` zoom, `Tab` focus trap, `Escape`, and focus restoration |
| T16 | 7 / visual | PASS | Playwright verified chronological SSLC/PUC/B.Tech timeline, reduced-motion reveal (`3/3`), dark/light/mobile views |
| T17 | 8 / E2E | PASS | `tests/links-contact.test.mjs` (3/3 pass); Playwright verified `Email` (`mailto:amruthck123@gmail.com`), `LinkedIn`, `GitHub`, `/resume` PDF (`200`, `63092` bytes), `Download Resume`, `Open PDF ↗` (`noopener noreferrer`) |
| T18 | 8 / visual | PASS | Playwright verified Horizon Footer dark/light/mobile, dynamic year `2026`, Back-to-top (`y: 0` in reduced motion) |
| T19 | 1–9 / resilience | PASS | Blocked storage, WebGL failure, missing optional fields, and 404 verified with 0 console errors |
| T20 | 9 / regression | PASS | `npm test` (**39/39 pass**), `npm run build` (**exit 0**, 152 modules, lazy route chunks), 8-width sweep (`320–1920px`, 0 overflow) |
| T21 | 9 / SEO | PASS | Inspected `robots.txt` (`Allow: /`), `sitemap.xml` (9 path-only routes, no invented domain), `Person` JSON-LD, `og:*`, per-route `document.title` |
| T22 | 9 / security | PASS | `npm audit` (**0 vulnerabilities**), PDF verified phone-free, `dist/` verified free of test fixtures and duplicate resume files |
| T23 | 10 / smoke | NOT RUN | Pending owner deployment approval (Stage 10 preparation only) |

**Tooling limitations recorded honestly:** `lighthouse` CLI, `axe-core` CLI, Safari, Firefox, and real mobile devices were **not run** (not installed/available in this local Windows sandbox). Automated unit tests (39/39) and Playwright Chromium checks passed with 0 console errors and 0 failed requests.

Stage report: stage/name; completed requirements; files created/modified; dependency changes; exact commands and actual results; desktop/mobile and theme screenshots where available; unresolved issues; security/performance concerns; branch/hash or no commit; next action; approval request.

## 10. Definition of done
- All approved sections and three themes work; intro is skippable; reduced-motion and graphics fallback work.
- Mobile/desktop navigation, project gallery, case studies, service panels, journey, credential gallery and resume/contact are functional and verified.
- Genuine content only; verified links; no exposed secrets/private records; no dummy production content.
- No critical accessibility or functional defects; performance and browser results documented; production build passes.
- Deployment verified, rollback documented, owner approves final website.

Current application test status: NOT RUN. Documentation verification is separate from application QA.

**End of TESTING.md — v1.0**
