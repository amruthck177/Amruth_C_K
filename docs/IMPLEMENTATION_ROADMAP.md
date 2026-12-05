# ACK — Implementation Roadmap

**Version:** 1.0 | **Date:** 2026-12-05 | **Status:** Documentation baseline; implementation pending.  
**Authority:** ACK Master PRD v1.0, updated AGENTS.md, DESIGN_SYSTEM.md v1.0.  
**Repository:** `amruthck177/Amruth_C_K` | Professional portfolio only.

The documentation preparation exception authorizes this artifact only. No application changes, dependency installation, branch creation, commit, push, merge or deployment are authorized. Approved visual decisions are locked; proposed engineering choices require audit and approval. Resolve conflicts with the owner. Zero additional spending is the target. Never fabricate content or bypass licensing. Work one authorized stage at a time and stop at its gate.

## 1. Current baseline and boundaries
Visual direction approved; technical architecture proposed; content unverified; implementation, testing and deployment pending. Stage 0 requires explicit owner approval. No stage has been completed by this documentation task.

## 2. Locked design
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

## 3. Mandatory workflow
1. Verify actual repository, branch, HEAD and working tree before each stage.
2. Use the owner-approved development branch; do not work directly on main for redesign unless authorized.
3. Inspect existing code and identify the smallest relevant change set.
4. Implement only the approved stage. Preserve unrelated files and user edits.
5. Run applicable tests and inspect the diff, including generated files and lockfile.
6. Fix regressions within scope; report remaining blockers.
7. Commit only reviewed stage changes when authorized, using descriptive stage-specific messages. Record hash. Push only to the approved remote/branch with authorization.
8. Stop and request approval for the next stage. Never force-push, discard user work, rewrite history or merge/deploy unfinished code.

Before implementation, inspect the actual workspace, repository remote, branch, HEAD, working tree, tracked files, package scripts, lockfile, dependencies and existing functionality. Report discrepancies. The earlier React/Vite baseline is not proof of current state.

Stage 0 is read-only with respect to source and Git history. Do not create branches, install dependencies or modify tracked files without approval. Run baseline checks only where available and safe; disclose any blocked checks. Propose `feature/ack-professional-v1` for owner approval. Record baseline commit and build/test results. Never claim an unexecuted test passed.

## 4. Sequential stages and original PRD gates

### Stage 0 — Repository audit
 Deliverables:
- Repository structure report.
- Branch and commit verification.
- Dependency inventory.
- Existing functionality inventory.
- Baseline build results.
- Risk and blocker report.
 Gate: Owner approves implementation setup.
### Stage 1 — Design foundation
 Deliverables:
- Theme tokens.
- Typography.
- Responsive container system.
- Reusable UI primitives.
- Theme persistence.
- Accessibility foundation.
 Gate: All three theme modes work.
### Stage 2 — Branding and navigation
 Deliverables:
- Metallic ACK logo.
- SVG variants.
- Favicon.
- Floating glass navbar.
- Mobile menu.
 Gate: Navigation and branding pass responsive tests.
### Stage 3 — Opening and hero
 Deliverables:
- Signature hybrid opening.
- Skip behavior.
- Interactive Orb.
- Cinematic typography.
- Hero calls to action.
 Gate: Animation failure cannot block homepage access.
### Stage 4 — About and skills
 Deliverables:
- Cinematic editorial section.
- Skills orbit.
- Skill categories.
- Accessible fallback.
 Gate: Content remains readable without animations.
### Stage 5 — Projects and case studies
 Deliverables:
- 3D stacked gallery.
- Project data model.
- Individual case study routes.
- Screenshot integration.
 Gate: All published project links and navigation work.
### Stage 6 — Freelancing services
 Deliverables:
- 3D service panels.
- Approved service descriptions.
- Enquiry actions.
 Gate: Service information is accurate and accessible.
### Stage 7 — Journey and credentials
 Deliverables:
- Cinematic timeline.
- Separate credential gallery.
- Filters.
- Document preview and zoom.
 Gate: Verified records display correctly.
### Stage 8 — Resume, contact and footer
 Deliverables:
- Cinematic CTA.
- Resume preview and download.
- Verified professional links.
- Horizon footer.
 Gate: Contact and resume functionality passes testing.
### Stage 9 — Testing and optimization
 Deliverables:
- Responsive test report.
- Accessibility audit.
- Performance report.
- SEO review.
- Browser compatibility report.
- Bug fixes.
 Gate: No unresolved critical defects.
### Stage 10 — Deployment
 Deliverables:
- Production build.
- Approved GitHub merge.
- Vercel deployment.
- Production smoke tests.
- Deployment documentation.
- Rollback instructions.
 Gate: Owner approves public release.

## 5. Stage execution and verification matrix
| Stage | Prerequisite / scope | Evidence required before gate |
|---|---|---|
| 0 | Explicit audit authorization; no source or history edits | Remote, HEAD, branch, status, tracked files, scripts, lockfile, dependency/function inventory, safe baseline checks and blockers |
| 1 | Approved setup and branch | Dark/light/system persistence, OS changes, no flash, token contrast, typography, responsive primitives |
| 2 | Stage 1 accepted | SVG/favicon, all anchors, active section, mobile menu, Escape/focus return |
| 3 | Stage 2 accepted | Session intro, skip, reduced motion, graphics failure, hero CTA and mobile layout |
| 4 | Stage 3 accepted | Verified biography/skills, static list, keyboard and no-motion evidence |
| 5 | Stage 4 accepted | Real screenshots, data validation, gallery controls, routes, refresh, 404, verified links |
| 6 | Stage 5 accepted | Approved deliverables, non-hover cards, valid enquiry destination |
| 7 | Stage 6 accepted | Verified timeline, filters, dialog, zoom, privacy review |
| 8 | Stage 7 accepted | Approved resume preview/download, verified contact, footer and back-to-top |
| 9 | Stage 8 accepted | Full TESTING.md matrix, actual performance, accessibility, SEO, security and browser reports |
| 10 | Stage 9 accepted and release actions authorized | Hosting terms, preview, reproducible build, approved merge/deploy, HTTPS, smoke tests and rollback; explicit public release approval |

## 6. Requirements and scope traceability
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

## 7. Architecture and pending decisions
- Frontend-first, statically deployable React/Vite application. Proposed stack: Tailwind CSS, CSS variables, Motion, React Router, Lucide React, shadcn/ui primitives; Three.js/WebGL only where justified. Verify versions, compatibility and necessity before adding dependencies.
- Proposed routes: `/`, `/projects`, `/projects/:slug`, `/credentials`, `/resume`, custom 404. Services/contact use homepage anchors. Confirm route decisions before implementation; support direct refresh.
- Separate layout, branding, UI, animation and theme components from sections, pages, hooks, styles, utilities and content data. Suggested data modules: profile, skills, projects, services, journey, credentials, links.
- Keep content separate from presentation; handle missing optional fields safely. Stable IDs/slugs for project and credential records. No database, authentication or custom server for initial scope.
- Evaluate React Bits, Aceternity UI, Magic UI, 21st.dev and shadcn/ui. Inspect source, verify commercial-use license, retain attribution, document origin/version/license in `docs/COMPONENT_REGISTRY.md`. Never bypass paywalls or license restrictions. Use permitted free alternatives or original implementations.
- Prefer existing dependencies, avoid duplicate animation/UI libraries, preserve lockfile consistency. Report every dependency change. No paid subscription without owner approval.

## 8. Content readiness
- [ ] Approved portrait, biography, headline and tagline.
- [ ] Verified skills, project descriptions, screenshots, repository and demo links.
- [ ] School, pre-university, engineering and milestones verified.
- [ ] Certificates, workshops, achievements and hackathon records verified and redacted.
- [ ] Approved resume PDF, professional email, LinkedIn, GitHub, Upwork, Fiverr and other approved profiles.
- [ ] Approved service descriptions, deliverables and enquiry destinations.
Missing content must be omitted or honestly represented; never publish fixtures. Missing required content may block a gate.

## 9. Planning estimate (PRD §34)
| Workstream | Hours |
|---|---|
| Foundation and branding | 3–5 |
| Hero and opening | 4–6 |
| About and skills | 2–3 |
| Projects and case studies | 4–6 |
| Services | 2–3 |
| Journey and credentials | 3–4 |
| Contact and footer | 2–3 |
| Testing and deployment | 4–6 |
| Total (PRD estimate) | 24–36 |
Estimate only; audit, graphics, missing content and debugging may extend effort.

## 10. Risk register
Heavy graphics → lazy loading/static fallback; mobile GPU → reduced complexity; incompatible components → audit; paid restrictions → lawful free alternatives; missing content → conditional rendering; inaccurate claims → owner verification; accessibility → keyboard/manual/automated checks; broken routes → host configuration; regressions → separate branch and reviewed stage commits; hosting restrictions → verify terms and alternatives; time overrun → essential functionality first without skipping gates.

## 11. Release and completion
Vercel is proposed, not guaranteed. Verify hosting eligibility, free-tier limits and commercial-use terms before choosing it for a freelancing portfolio. Free subdomain acceptable; paid domain requires approval. Use preview deployments, reproducible build, correct routing, HTTPS, metadata, valid asset URLs, smoke tests and documented rollback. Public release requires explicit owner approval. No unapproved analytics or backend contact system.

## 14. Definition of done
- All approved sections and three themes work; intro is skippable; reduced-motion and graphics fallback work.
- Mobile/desktop navigation, project gallery, case studies, service panels, journey, credential gallery and resume/contact are functional and verified.
- Genuine content only; verified links; no exposed secrets/private records; no dummy production content.
- No critical accessibility or functional defects; performance and browser results documented; production build passes.
- Deployment verified, rollback documented, owner approves final website.

## 12. Stage report and approval
Provide: stage number/name; completed requirements and acceptance criteria; files created/modified; dependencies added/removed; commands and actual test results; screenshots or visual evidence when available; unresolved issues and blockers; security/performance concerns; branch and commit hash (or explicitly no commit); recommended next action; approval request. Distinguish implemented, verified, pending and not tested. Stop after the report.

## 16. Exclusions
No immersive 3D world, game navigation, authentication, database-backed admin dashboard, payments, e-commerce, AI chatbot, paid component subscriptions, automated certificate scraping, fabricated testimonials, unapproved analytics or backend contact system. New features require separate approval.

Next action: request explicit Stage 0 read-only audit approval. No branch or commit exists as a result of this task.

**End of IMPLEMENTATION_ROADMAP.md — v1.0**
