# AGENTS.md — ACK Professional Portfolio

**Governing specification:** ACK Master PRD v1.0 (39 sections)  
**Repository:** `amruthck177/Amruth_C_K`  
**Scope:** Professional portfolio only. Separate immersive 3D portfolio is out of scope.

## 1. Authority and scope
- Read this file, `docs/PRD.md`, applicable design, roadmap, component registry and testing documentation before editing. If any required document is missing, report it; do not invent its contents.
- Follow the approved PRD and explicit owner instructions. Resolve conflicts with the owner before proceeding. Proposed technical choices are not automatically approved.
- Work on exactly one authorized stage at a time. Stop at its approval gate. Do not treat this file as authorization to implement, commit, push, merge or deploy outside the approved stage.
- Preserve existing working functionality and unrelated user changes. No speculative features or unrelated refactoring.
- Primary goals: recruiter credibility, internships, placements, freelancing and professional networking. Target zero additional spending.


### Documentation preparation exception

Before Stage 0, the agent may create, review, update, validate and export owner-authorized planning documents.

Missing documentation must not block the creation of that documentation.

Read-only implementation restrictions do not prohibit generating standalone Markdown, PDF or other documentation artifacts.

Documentation preparation does not authorize application source-code changes, dependency installation, GitHub pushes, merges or deployment.

## 2. Mandatory Stage 0 audit
Before implementation, inspect the actual workspace, repository remote, branch, HEAD, working tree, tracked files, package scripts, lockfile, dependencies and existing functionality. Report discrepancies. The earlier React/Vite baseline is not proof of current state.

Stage 0 is read-only with respect to source and Git history. Do not create branches, install dependencies or modify tracked files without approval. Run baseline checks only where available and safe; disclose any blocked checks. Propose `feature/ack-professional-v1` for owner approval. Record baseline commit and build/test results. Never claim an unexecuted test passed.

## 3. Locked visual decisions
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

## 4. Design foundation
- Dark palette: background `#030711`, secondary `#0B1426`, accent `#2563EB`, secondary accent `#38BDF8`, text `#F1F5F9`, muted `#94A3B8`; suggested border `#23334C`.
- Proposed light palette: `#F8FAFC`, `#FFFFFF`, `#0F172A`, `#475569`, `#1D4ED8`, `#CBD5E1`. Confirm during foundation stage; do not simply invert dark colors.
- Dark, light and system modes; persist preference locally, respond to OS changes in system mode, prevent initial theme flash.
- Space Grotesk headings, Inter body/navigation, JetBrains Mono technical labels; suitable serif for ACK. Verify font licenses and provide fallbacks.
- Proposed 4px spacing base; 8/12/16/24/32/48/64/96px scale; 16–24px card radii, 10–14px button radii, rounded navbar, approximately 1280px desktop content width. Refine only within approved foundation scope.
- Centralize theme tokens, focus styles, responsive layout and reusable UI primitives. Ensure contrast in every theme.

## 5. Functional requirements (FR-01–FR-12)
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

## 6. Architecture and dependency policy
- Frontend-first, statically deployable React/Vite application. Proposed stack: Tailwind CSS, CSS variables, Motion, React Router, Lucide React, shadcn/ui primitives; Three.js/WebGL only where justified. Verify versions, compatibility and necessity before adding dependencies.
- Proposed routes: `/`, `/projects`, `/projects/:slug`, `/credentials`, `/resume`, custom 404. Services/contact use homepage anchors. Confirm route decisions before implementation; support direct refresh.
- Separate layout, branding, UI, animation and theme components from sections, pages, hooks, styles, utilities and content data. Suggested data modules: profile, skills, projects, services, journey, credentials, links.
- Keep content separate from presentation; handle missing optional fields safely. Stable IDs/slugs for project and credential records. No database, authentication or custom server for initial scope.
- Evaluate React Bits, Aceternity UI, Magic UI, 21st.dev and shadcn/ui. Inspect source, verify commercial-use license, retain attribution, document origin/version/license in `docs/COMPONENT_REGISTRY.md`. Never bypass paywalls or license restrictions. Use permitted free alternatives or original implementations.
- Prefer existing dependencies, avoid duplicate animation/UI libraries, preserve lockfile consistency. Report every dependency change. No paid subscription without owner approval.

## 7. Content integrity and privacy
- No dummy production values, fake screenshots, invented qualifications, employment, testimonials, metrics, experience, project status or links.
- Confirm biography, portrait, skills, screenshots, case studies, academic records, credentials, resume, email and professional profiles before publication. Omit unavailable content or use honest empty states; clearly label temporary development fixtures and keep them out of production.
- Never commit credentials, API keys, private records or unapproved personal identifiers. Review screenshots, PDFs, metadata and public assets for sensitive data. Do not expose private repository contents.
- Validate external URLs; sanitize externally sourced content. Use HTTPS and appropriate security headers. Review dependency vulnerabilities. No unapproved tracking or visitor-data collection.

## 8. Motion, accessibility and responsiveness
- Respect `prefers-reduced-motion` across all effects; no scroll hijacking, rapid flashing, excessive parallax or blocked content. Stop unnecessary offscreen animation and clean up listeners, timers and render loops on unmount. Prefer transform/opacity; provide static graphics fallback.
- Target WCAG 2.2 AA: semantic HTML, logical headings, keyboard navigation, visible focus, sufficient contrast, meaningful link labels, alt text, accessible dialogs and screen-reader controls. No keyboard traps. Prefer touch targets at least 44px.
- Test widths 320, 375, 390, 430, 768, 1024, 1440 and 1920px. No horizontal overflow; readable type, touch controls, responsive menus, mobile project gallery and credential previews. Avoid relying on hover.

## 9. Performance and SEO
Targets (not guarantees): Lighthouse performance 90+, accessibility/SEO/best practices 95+; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at the 75th percentile of real visits when field data exists. Lab measurements are preliminary. Record device, browser and test conditions; distinguish measured results from targets.

Lazy-load below-fold media and heavy graphics, optimize images/fonts, split large bundles, prevent layout shifts, test mobile and graphics fallback. Provide descriptive titles, unique descriptions, Open Graph metadata, sharing image, canonical URLs, sitemap, robots.txt, semantic headings, internal links and accurate Person structured data. Evaluate prerendering if needed for indexing/social previews.

## 10. Stage plan and approval gates
| Stage | Deliverables | Gate |
|---|---|---|
| 0 | Read-only audit, baseline, risks | Owner approves setup |
| 1 | Tokens, typography, layout, primitives, theme persistence | Three themes work |
| 2 | Metallic SVG ACK, favicon, navbar, mobile menu | Responsive navigation/branding |
| 3 | Opening, skip, Orb, hero typography and CTAs | Failure cannot block access |
| 4 | About, skills orbit/categories/fallback | Readable without motion |
| 5 | Stacked gallery, data, case studies, screenshots | Published links/navigation work |
| 6 | Service panels, approved descriptions, enquiries | Accurate and accessible |
| 7 | Timeline, credentials, filters, preview/zoom | Verified records display correctly |
| 8 | CTA, resume, links, horizon footer | Resume/contact tested |
| 9 | Responsive, accessibility, performance, SEO, browser tests, fixes | No unresolved critical defects |
| 10 | Production build, approved merge, deploy, smoke tests, rollback | Owner approves public release |

Do not skip gates or combine stages without explicit authorization. Missing content may block a gate; report it rather than fabricating data. Keep `docs/CHANGELOG.md` current when authorized.

## 11. Git and change management
1. Verify actual repository, branch, HEAD and working tree before each stage.
2. Use the owner-approved development branch; do not work directly on main for redesign unless authorized.
3. Inspect existing code and identify the smallest relevant change set.
4. Implement only the approved stage. Preserve unrelated files and user edits.
5. Run applicable tests and inspect the diff, including generated files and lockfile.
6. Fix regressions within scope; report remaining blockers.
7. Commit only reviewed stage changes when authorized, using descriptive stage-specific messages. Record hash. Push only to the approved remote/branch with authorization.
8. Stop and request approval for the next stage. Never force-push, discard user work, rewrite history or merge/deploy unfinished code.

## 12. Testing requirements
Use existing scripts first; proposed tools are Vitest, React Testing Library, Playwright, Lighthouse and axe, subject to dependency review.
- Unit: theme preference, filtering, project selection, data validation and utilities.
- Component: navbar, theme switcher, intro skip, project gallery, services, credential dialogs, resume controls.
- End-to-end: homepage, mobile navigation, theme persistence, case study navigation, credential filtering, resume download, external links, direct route refresh, 404.
- Browser: Chrome, Edge, Firefox, Safari where available, Android Chrome and iOS Safari where available.
- Test keyboard-only, reduced motion, light/dark/system, empty content, unsupported graphics and responsive layouts. Verify no console errors or broken assets on critical flows.
- Run applicable build/lint/test commands as defined by the actual package scripts. Record exact commands, exit status and results. If tools/devices are unavailable, mark checks not run and explain; do not assert compliance without evidence.

## 13. Deployment and release
Vercel is proposed, not guaranteed. Verify hosting eligibility, free-tier limits and commercial-use terms before choosing it for a freelancing portfolio. Free subdomain acceptable; paid domain requires approval. Use preview deployments, reproducible build, correct routing, HTTPS, metadata, valid asset URLs, smoke tests and documented rollback. Public release requires explicit owner approval. No unapproved analytics or backend contact system.

## 14. Definition of done
- All approved sections and three themes work; intro is skippable; reduced-motion and graphics fallback work.
- Mobile/desktop navigation, project gallery, case studies, service panels, journey, credential gallery and resume/contact are functional and verified.
- Genuine content only; verified links; no exposed secrets/private records; no dummy production content.
- No critical accessibility or functional defects; performance and browser results documented; production build passes.
- Deployment verified, rollback documented, owner approves final website.

## 15. Mandatory stage completion report
Provide: stage number/name; completed requirements and acceptance criteria; files created/modified; dependencies added/removed; commands and actual test results; screenshots or visual evidence when available; unresolved issues and blockers; security/performance concerns; branch and commit hash (or explicitly no commit); recommended next action; approval request. Distinguish implemented, verified, pending and not tested. Stop after the report.

## 16. Exclusions
No immersive 3D world, game navigation, authentication, database-backed admin dashboard, payments, e-commerce, AI chatbot, paid component subscriptions, automated certificate scraping, fabricated testimonials, unapproved analytics or backend contact system. New features require separate approval.

## 17. Documentation status
This file operationalizes Master PRD v1.0; it does not replace it. Proposed routes, branch, light tokens, tooling and architecture remain subject to audit and owner approval. Repository state and personal content have not been independently verified by creation of this file. Next action is the next owner-authorized documentation task or Stage 0 audit; no implementation is authorized merely by this file existing.
