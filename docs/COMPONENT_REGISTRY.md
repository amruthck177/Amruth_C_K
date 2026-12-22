# ACK — Component Registry

**Version:** 1.1 | **Date:** 2026-12-22 | **Status:** Stages 1–2 implemented and verified; Stage 3 Orb license audited.  
**Authority:** ACK Master PRD v1.0, updated AGENTS.md, DESIGN_SYSTEM.md v1.0.  
**Repository:** `amruthck177/Amruth_C_K` | Professional portfolio only.

The documentation preparation exception authorizes this artifact only. No application changes, dependency installation, branch creation, commit, push, merge or deployment are authorized. Approved visual decisions are locked; proposed engineering choices require audit and approval. Resolve conflicts with the owner. Zero additional spending is the target. Never fabricate content or bypass licensing. Work one authorized stage at a time and stop at its gate.

## 1. Registry policy
All entries are planned, not installed or license-cleared. Source names are approved for evaluation only; exact upstream paths, versions, licenses and transitive dependencies remain unverified. React Bits Orb is the locked hero choice; if lawful integration is blocked, report and obtain owner approval for a visually equivalent original fallback rather than silently substituting it.

## 2. Approved visual baseline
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

## 3. Source catalog
| Source | Official discovery URL | Candidate usage | License status |
|---|---|---|---|
| React Bits | https://reactbits.dev | Orb, animated typography | Pending exact variant review |
| Aceternity UI | https://ui.aceternity.com | Floating navbar, timeline, 3D/expandable cards | Pending free/pro distinction and commercial rights |
| Magic UI | https://magicui.design | Orbiting circles, supporting effects | Pending exact component review |
| 21st.dev | https://21st.dev | Discovery only; trace each author and upstream source | Pending per-item review |
| shadcn/ui | https://ui.shadcn.com | Dialogs, controls, primitives | Pending component and underlying dependency review |
| Original implementation | Local repository | Brand, layouts, content, fallback effects | Confirm ownership and asset rights |

## 4. Component inventory
Names below are proposed local identifiers, not claims about existing files. All external dependencies are candidates only. Original CSS/native HTML alternatives avoid additional library cost; verify rights for all assets.

| ID / component | Stage / requirement | Source candidate | Dependency candidates | Free alternative / failure fallback |
|---|---|---|---|---|
| C01 ThemeProvider, ThemeSwitcher | 1 | Original / shadcn | React, CSS variables | Native controls; system preference if storage unavailable |
| C02 Container, Section, Button, Link, IconButton | 1 | Original / shadcn | React, CSS, Tailwind optional, Lucide optional | Semantic HTML and CSS |
| C03 Card, Badge, Tabs, Filter, Tooltip, Dialog, EmptyState | 1 | shadcn / original | Inspect primitive-specific dependencies | Native controls/dialog with focus management |
| C04 ACKLogo, Favicon | 2 | Original SVG | CSS, licensed serif font | Static high-contrast wordmark |
| C05 FloatingNavbar, MobileMenu | 2 / FR-02 | Aceternity / original | React, Motion optional | Sticky CSS glass or opaque surface; native menu |
| C06 OpeningSequence, SkipControl | 3 / FR-01 | Original, React Bits evaluation | CSS/SVG, Motion optional, graphics only if justified | Immediate page entry, static ACK |
| C07 HeroOrb | 3 / FR-03 | React Bits Orb | Exact shader/runtime imports to inspect; WebGL only as needed | Static navy/blue Orb; original CSS/SVG with approval if source blocked |
| C08 HeroText, HeroCTA | 3 / FR-03 | Original / React Bits typography | React, CSS, Motion optional | Immediately visible text and native links |
| C09 AboutEditorial | 4 / FR-04 | Original | CSS, optional Motion | Text-first layout without portrait |
| C10 SkillsOrbit, SkillCategories | 4 / FR-05 | Magic UI orbiting circles / original | CSS, optional Motion, licensed icons | Static labeled list, pause control |
| C11 ProjectStack, ProjectCard, GalleryControls | 5 / FR-06 | Aceternity 3D cards / original | React, CSS perspective, optional Motion | Flat cards and previous/next buttons |
| C12 ProjectIndex, CaseStudy, ProjectMedia | 5 / FR-07 | Original | React Router proposed, CSS | Semantic article and responsive images |
| C13 ServicePanel, EnquiryLink | 6 / FR-08 | Aceternity / original | CSS transforms, optional Lucide | Flat cards and approved contact link |
| C14 JourneyTimeline | 7 / FR-09 | Aceternity timeline / original | CSS, optional Motion | Chronological ordered list |
| C15 CredentialGallery, CredentialFilter | 7 / FR-10 | Original / shadcn | React, CSS | Native filter and honest empty state |
| C16 CredentialPreview, ZoomControls | 7 / FR-10 | shadcn dialog / original | Dialog primitives, browser PDF/image support | Accessible document link and native zoom |
| C17 ResumePreview, DownloadLink, ContactCTA | 8 / FR-11 | Original | Browser PDF support, CSS | Direct approved PDF and email links |
| C18 HorizonFooter, BackToTop | 8 / FR-12 | Original | CSS/SVG | Static horizon, native anchor |
| C19 RouteShell, NotFound, Metadata | 5–9 as authorized | Original | React Router proposed | Semantic navigation and correct host routing |

## 5. Functional integration contracts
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

## 6. Dependency and license approval checklist
- Audit actual package scripts, lockfile, React/Vite versions and existing libraries before selection. Prefer existing dependencies; no duplicate animation engines or UI systems.
- For each candidate inspect source and imports, exact variant, upstream repository, author, version/tag/commit, license text and commercial-use permission (including freelancing), redistribution/modification terms, attribution, asset/font licenses, paid restrictions and transitive dependencies. Public source is not automatically free to reuse.
- Record license identifier and evidence URL, review date, required notices, copied files, modifications, dependency versions, compatibility, bundle impact, vulnerabilities, fallback and owner approval. Unknown or incompatible rights block integration. Do not copy paid code or remove notices.
- Proposed stack: React/Vite, CSS variables, Tailwind, Motion, React Router, Lucide React, shadcn primitives; Three.js/WebGL only if justified. Space Grotesk, Inter, JetBrains Mono and suitable serif require font license verification and system fallbacks. No versions selected yet.
- Validate keyboard, touch, all themes, reduced motion, unsupported graphics, cleanup, responsive layout and actual bundle impact before acceptance. Preserve approved appearance; no generic template replacement.

### Per-component evidence record (repeat for each adopted item)
| Field | Value |
|---|---|
| Component ID / stage | Pending |
| Exact upstream URL / author / version / commit | Pending |
| License / commercial use / evidence / review date | Pending |
| Notices / attribution / asset rights | Pending |
| Direct and transitive dependencies / versions | Pending |
| Compatibility / security / bundle evidence | Pending |
| Local files / modifications / fallback | Pending |
| Owner approval / test evidence / status | Pending |

## 7. Design-system integration
| Primitive | Requirements |
|---|---|
| Primary button | Solid accent, readable label, visible focus, optional restrained glow |
| Secondary button | Outlined or neutral surface, clear contrast |
| Text link | Distinguishable from body text, meaningful destination |
| Icon button | Accessible name, preferably 44px touch target |
| Card | Consistent padding/radius, semantic heading, clear action |
| Badge | Genuine status only; text plus color, no invented metrics |
| Tabs/filter | Selected state, keyboard support, no hover dependency |
| Tooltip | Supplementary information; available on focus, not essential-only |
| Dialog | Accessible title, focus management, Escape, close control, focus return |
| Empty state | Honest explanation; omit unavailable links or content |

All interactive components must define default, hover (where supported), focus-visible, active and disabled states; loading/error/success states where applicable. Never simulate a working action with a dead button. Disable repeated submissions if asynchronous actions are later approved. Prefer native semantics and accessible primitives. Do not add a backend contact form without approval.

The opening timing is defined above. Other timings below are proposed tuning defaults: micro-interaction 120–180ms, button/card transition 180–250ms, section reveal 300–500ms, gallery transition 350–550ms, theme transition 150–250ms. Use ease-out for entry and ease-in-out for state changes. Avoid animating layout-heavy properties. Prefer transform and opacity; do not animate every element simultaneously.

| Area | Behavior | Reduced-motion alternative |
|---|---|---|
| Navbar | Active indicator/glass transition | Immediate state |
| Hero | Text reveal, pointer Orb | Static text and Orb |
| About | Editorial reveal | Visible content |
| Skills | Orbit | Static icons/list |
| Projects | Perspective stack transition | Immediate selection |
| Services | Tilt and lighting | Flat cards |
| Journey | Milestone reveal | Full timeline |
| Credentials | Expand/zoom | Immediate dialog; user-controlled zoom |
| Theme | Color transition | Immediate change |
| Footer | Horizon glow | Static horizon |

Respect prefers-reduced-motion and provide pause/stop controls for applicable persistent motion. No scroll hijacking, rapid flashing, excessive parallax or blocked content. Stop offscreen render loops, pause when appropriate on hidden tabs, and clean up timers/listeners/graphics resources. No mandatory hover or motion to reveal essential information.

## 8. Registry gate — Adopted & Verified Records

### Adopted Fonts (Stage 1)
| Package | Version | License | Transitive deps | Evidence |
|---|---|---|---|---|
| `@fontsource-variable/space-grotesk` | `5.3.1` | `OFL-1.1` | 0 | Self-hosted WOFF2 loaded in Chromium (`document.fonts`) |
| `@fontsource-variable/inter` | `5.3.2` | `OFL-1.1` | 0 | Self-hosted WOFF2 loaded in Chromium (`document.fonts`) |
| `@fontsource-variable/jetbrains-mono` | `5.3.1` | `OFL-1.1` | 0 | Self-hosted WOFF2 loaded in Chromium (`document.fonts`) |
| `@fontsource-variable/cormorant-garamond` | `5.3.1` | `OFL-1.1` | 0 | Self-hosted WOFF2 loaded in Chromium (`document.fonts`) |

### C01 — ThemeProvider & ThemeSwitcher (Stage 1)
- **Origin:** Original implementation (`src/components/theme/ThemeProvider.jsx`, `src/components/theme/ThemeSwitcher.jsx`, `src/utils/theme.js`, pre-paint script in `index.html`).
- **License / Dependencies:** Repository original; React `^19.0.0` (`19.3.1` locked). Zero external UI/icon packages.
- **Fallback & Verification:** System preference fallback when `localStorage` throws `SecurityError` or `matchMedia` is absent; pre-paint script prevents initial theme flash; `tests/theme.test.mjs` (8/8 pass), `tests/contrast.test.mjs` (4/4 pass), Playwright verified.

### C02 / C03 — UI Primitives (Stage 1)
- **Origin:** Original accessible primitives (`src/components/ui/`, `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/primitives.css`, `src/utils/url.js`).
- **License / Dependencies:** Repository original; zero external dependencies.
- **Fallback & Verification:** Native `<dialog>` and semantic HTML controls; URL allow-list rejects `javascript:`, `data:`, `vbscript:`, protocol-relative `//`, `/\`, `\\`, malformed schemes, and embedded userinfo (`tests/url.test.mjs` 4/4 pass).

### C04 — AckLogo & Favicon (Stage 2)
- **Origin:** Original scalable SVG (`src/components/branding/AckLogo.jsx`, `public/favicon.svg`).
- **License / Dependencies:** Repository original using self-hosted `Cormorant Garamond Variable` (`OFL-1.1`) with `Georgia, serif` fallback.
- **Fallback & Verification:** Theme-aware dark (brushed silver) and light (platinum-slate) variants; hover sheen disabled under `prefers-reduced-motion: reduce`; `/favicon.svg` HTTP 200 in preview.

### C05 — FloatingNavbar & Mobile Menu (Stage 2)
- **Origin:** Original implementation inspired by Aceternity UI Resizable Navbar (`src/components/layout/FloatingNavbar.jsx`, `src/styles/branding-nav.css`, `src/utils/navigation.js`).
- **License / Dependencies:** Repository original; zero external animation/UI dependencies.
- **Fallback & Verification:** Opaque fallback when `backdrop-filter` is unsupported; live section destinations only (`home`, `about`, `skills`, `projects`, `services`, `contact`); `tests/navigation.test.mjs` (5/5 pass); Playwright verified 979/980/982px breakpoint, 8-width zero-overflow sweep (`320–1920px`), `Escape`-to-close, focus trap, and focus restoration.

### C06 — Signature Hybrid Opening Sequence (Stage 3)
- **Origin:** Original implementation (`src/sections/Opening/OpeningSequence.jsx`, `src/utils/opening.js`, `src/styles/opening-hero.css`).
- **License / Dependencies:** Repository original; zero external dependencies.
- **Fallback & Verification:** Immediate bypass under `prefers-reduced-motion: reduce`, `sessionStorage` once-per-session flag with `SecurityError` fallback, visible keyboard-focused `Skip intro` + `Escape` dismissal, `tests/opening.test.mjs` (4/4 pass).

### C07 — React Bits Orb (Stage 3)
- **Upstream Source:** `https://github.com/DavidHDev/react-bits/blob/c11eb578ae1c50f0cc04116554a4f23d58ccb24f/src/content/Backgrounds/Orb/Orb.jsx` (`https://reactbits.dev/backgrounds/orb`, commit `c11eb578ae1c50f0cc04116554a4f23d58ccb24f`).
- **License & Permitted Use:** `MIT + Commons Clause License Condition v1.0` (Copyright © 2026 David Haz) — permits commercial & portfolio website use as part of an application/website; prohibits reselling/redistributing the component standalone.
- **Dependencies:** None (uses native WebGL2 directly; 0 external dependencies).
- **Fallback & Verification:** Static midnight-navy/electric-blue radial gradient CSS orb (`.hero-orb__fallback`) on unsupported WebGL2, `OrbErrorBoundary` error, or `webglcontextlost`. Playwright verified offscreen rAF pause (`onScreenDelta: 37`, `offScreenDelta: 0`), `WEBGL_lose_context` recovery, `prefers-reduced-motion`, and `0` console errors.

### C09 / C10 — AboutEditorial & SkillsOrbit (Stage 4)
- **Origin:** Repository original (`src/sections/About/AboutSection.jsx`, `src/sections/Skills/SkillsSection.jsx`, `src/components/icons/TechIcons.jsx`, `src/data/profile.js`, `src/data/skills.js`, `src/styles/about-skills.css`).
- **License / Dependencies:** Repository original; all 15 technology icons are original inline SVGs (0 external icon dependencies).
- **Fallback & Verification:** Text-first editorial About (`portrait: null`); Skills Orbit pauses automatically on `prefers-reduced-motion: reduce` and offscreen (`IntersectionObserver`), includes a manual `Pause orbit / Resume orbit` control, and provides a full categorized list fallback on mobile (`< 640px`). Classifications verified against public repositories (`Agent_Gaurd`, `SlotSync`, `CampusRedressal`, `LinkGaurd`, `AI_resume_analzier`). `tests/about-skills.test.mjs` (3/3 pass).

### C11 / C12 / C19 — 3D Stacked Project Gallery, Index & Case Studies (Stage 5)
- **Origin:** Repository original (`src/sections/Projects/ProjectsSection.jsx`, `src/pages/ProjectsPage.jsx`, `src/pages/ProjectDetailPage.jsx`, `src/pages/NotFoundPage.jsx`, `src/data/projects.js`, `src/styles/projects.css`).
- **License / Dependencies:** `react-router@8.5.5` (`MIT` license; dependencies: `cookie-es`, `@remix-run/route-pattern`; 0 vulnerabilities). Gallery and case studies use native CSS 3D transforms and React state.
- **Fallback & Verification:** `inert` + `aria-hidden` on non-active stacked cards, keyboard `ArrowLeft`/`ArrowRight`/`Home`/`End`, touch swipe, `prefers-reduced-motion` static transition, text-first previews without fake screenshots, private repository protection on Digital Attendance System, and custom 404 for unknown routes/slugs. `tests/projects.test.mjs` (3/3 pass).

### C13 — 3D Service Panels & Icons (Stage 6)
- **Origin:** Repository original (`src/sections/Services/ServicesSection.jsx`, `src/components/icons/ServiceIcons.jsx`, `src/data/services.js`, `src/styles/services.css`).
- **License / Dependencies:** Repository original; all 6 service icons are original inline SVGs (0 external dependencies).
- **Fallback & Verification:** Restrained desktop pointer-tracked perspective tilt (`±4deg`) with automatic flat fallback on `(hover: none)` touch devices and `prefers-reduced-motion: reduce`. All deliverables, technical project examples, and `#contact` enquiry actions are readable without hovering; zero fabricated pricing, testimonials, or unverified Upwork/Fiverr links. `tests/services.test.mjs` (2/2 pass).

### C14 / C15 / C16 — JourneyTimeline & CredentialGallery (Stage 7)
- **Origin:** Repository original (`src/sections/Journey/JourneySection.jsx`, `src/sections/Credentials/CredentialsSection.jsx`, `src/data/journey.js`, `src/data/credentials.js`, `src/styles/journey-credentials.css`).
- **License / Dependencies:** Repository original; zero external dependencies.
- **Fallback & Verification:** Chronological `<ol>` timeline with `IntersectionObserver` reveal and immediate visibility under `prefers-reduced-motion: reduce`; neutral `Engineering — Artificial Intelligence and Machine Learning` designation pending official B.E./B.Tech title confirmation; `CREDENTIALS` kept empty (`[]`) with honest `EmptyState` until genuine redacted files are supplied; `Dialog` preview, zoom (`1×–2×`), keyboard navigation, focus trap, `Escape`-to-close, and focus restoration verified via isolated test-only fixture excluded from production. `tests/journey-credentials.test.mjs` (3/3 pass).

### C17 / C18 — ContactSection, ResumePage & HorizonFooter (Stage 8)
- **Origin:** Repository original (`src/sections/Contact/ContactSection.jsx`, `src/pages/ResumePage.jsx`, `src/components/layout/HorizonFooter.jsx`, `src/data/links.js`, `src/styles/contact-footer.css`).
- **License / Dependencies:** Repository original; zero external dependencies.
- **Fallback & Verification:** Approved resume PDF (`public/assets/resume/amruth-ck-resume.pdf`, verified phone-free) integrated with `/resume` inline `<object>` viewer, new-tab open, download attribute, and `<EmptyState>` fallback when inline PDF rendering is unsupported. Contact & Horizon Footer render verified `mailto:amruthck123@gmail.com`, LinkedIn (`linkedin.com/in/amruthck22`), GitHub (`github.com/amruthck177`), metallic `ACK`, dynamic copyright year, and reduced-motion-safe Back-to-top. Empty `CredentialsSection` is hidden from production (`return null` when `items.length === 0`) while preserving reusable components. `tests/links-contact.test.mjs` (3/3 pass).

**End of COMPONENT_REGISTRY.md — v1.1**
