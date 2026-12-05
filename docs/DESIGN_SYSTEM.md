# ACK — Design System v1.0

**Product:** ACK Professional Portfolio  
**Authority:** Master PRD v1.0 and root `AGENTS.md`  
**Repository:** `amruthck177/Amruth_C_K`  
**Status:** Approved visual direction; proposed engineering tokens pending Stage 1 review.

## 1. Governance

This document translates the approved visual direction into implementation requirements. Read it with the PRD and AGENTS.md. Explicit owner approvals govern; resolve conflicts before editing. This document does not authorize implementation, dependency installation, commits or deployment. The separate immersive 3D portfolio is excluded. Maintain recruiter credibility, freelancing usability and zero additional spending. Do not replace the approved design with a generic template.

## 2. Locked visual decisions

| Area | Approved design |
|---|---|
| Hero background | React Bits Orb |
| Hero composition | Split cinematic, text left and Orb right |
| Navigation | Floating glass navbar |
| Brand | Luxury metallic ACK |
| Typography | Cinematic hybrid |
| About | Cinematic editorial |
| Skills | Hybrid cinematic ecosystem |
| Projects | 3D stacked project gallery |
| Services | 3D service panels |
| Personal history | Cinematic academic timeline (A) |
| Credentials | Interactive certificate gallery (B) |
| Resume/contact | Cinematic CTA (B) |
| Footer | Cinematic horizon (B) |
| Opening | Signature hybrid F + H + G |

## 3. Brand and art direction

Cinematic, professional, intelligent, minimal, trustworthy and human-centered. Use midnight navy surfaces, restrained electric-blue lighting, metallic silver and strong editorial hierarchy. Keep visual effects subordinate to information and actions. Avoid neon saturation everywhere, game-like navigation, excessive glass, stock portraits presented as the owner, and generic dashboard styling.

The ACK wordmark is uppercase serif with a silver metallic gradient and thin underline. Use scalable SVG, theme-specific contrast, a simplified favicon and optional subtle reflective motion. Supply a static version. The accessible name is ACK — Amruth C K. Never depend on the metallic gradient for legibility. The proposed tagline is “Turning ideas into digital experiences.” Confirm final copy with the owner.

## 4. Color and semantic tokens

| Token | Dark | Light (proposed) | Purpose |
|---|---|---|---|
| `--bg` | #030711 | #F8FAFC | Page canvas |
| `--surface` | #0B1426 | #FFFFFF | Cards and panels |
| `--text` | #F1F5F9 | #0F172A | Primary text |
| `--muted` | #94A3B8 | #475569 | Supporting text |
| `--accent` | #2563EB | #1D4ED8 | Primary action |
| `--accent-secondary` | #38BDF8 | #1D4ED8 | Highlights; light mapping proposed |
| `--border` | #23334C (suggested) | #CBD5E1 | Decorative separation |

The dark palette is the established direction. Light values and border are proposals from the PRD. Use semantic tokens rather than hardcoded colors in components. Proposed additional tokens below are engineering defaults, not approved final values.

| Semantic token | Dark candidate | Light candidate |
|---|---|---|
| `--on-accent` | #FFFFFF | #FFFFFF |
| `--link` | #38BDF8 | #1D4ED8 |
| `--focus` | #38BDF8 | #1D4ED8 |
| `--success-text` | #86EFAC | #166534 |
| `--warning-text` | #FDE68A | #92400E |
| `--error-text` | #FCA5A5 | #991B1B |
| `--overlay` | rgba(3,7,17,.72) | rgba(15,23,42,.60) |

Validate actual foreground/background pairs including glass, hover, gradients and disabled states. Normal text needs 4.5:1 contrast; large text and essential non-text controls need 3:1 where WCAG applies. Decorative borders may be subtle; essential control boundaries must remain discernible. Never use color alone to communicate status. Light mode is a designed equivalent, not a filter inversion.

## 5. Theme behavior

Support Dark, Light and System. Persist the selected preference locally; System follows OS changes. Apply resolved theme before first paint to prevent flashes. Suggested root attribute: `data-theme="dark"` or `data-theme="light"`; store the preference separately from the resolved value. Handle unavailable storage gracefully. Provide an accessible selector with explicit labels, selected state and keyboard operation. Update native color-scheme and all surfaces, SVGs, overlays, text and graphics. Reduced motion disables theme animation. No account or server required.

## 6. Typography

| Role | Family | Fallback |
|---|---|---|
| Headings | Space Grotesk | system-ui, sans-serif |
| Body/navigation | Inter | system-ui, sans-serif |
| Technical labels | JetBrains Mono | ui-monospace, monospace |
| ACK wordmark | Suitable licensed serif | Georgia, serif |

Verify licenses before bundling fonts. Prefer optimized WOFF2 and limited weights. Use font-display swap and compatible fallback metrics. Proposed fluid type scale (CSS pixels):

| Role | Size | Line height | Weight |
|---|---|---|---|
| Hero display | clamp(40px, 6vw, 88px) | 1.05 | 700 |
| Section heading | clamp(30px, 4vw, 56px) | 1.12 | 650–700 |
| Card heading | 20–24px | 1.25 | 600 |
| Lead | 18–20px | 1.6 | 400–500 |
| Body | 16px | 1.6 | 400 |
| Supporting | 14px | 1.5 | 400–500 |
| Technical label | 12–14px | 1.5 | 500 |

Use only supported font weights. Keep paragraphs around 60–75 characters per line where practical. One meaningful H1 per page, logical H2/H3 hierarchy. Cinematic hybrid headings may combine solid white and restrained metallic-blue emphasis; preserve readable fallback text. Do not split screen-reader output into individual animated letters.

## 7. Spacing, layout and responsiveness

PRD proposals: 4px base; spacing 8, 12, 16, 24, 32, 48, 64, 96px; card radius 16–24px; button radius 10–14px; fully rounded navbar; desktop content width approximately 1280px.

Suggested implementation: page gutters 16px mobile, 24px tablet, 32–48px desktop; section vertical spacing 48–64px mobile and 80–96px desktop. Use grid/flex with min-width:0, responsive media and intrinsic sizing. Suggested breakpoints: 640, 768, 1024, 1280px; adapt to actual content rather than device names. Test 320, 375, 390, 430, 768, 1024, 1440, 1920px. No horizontal overflow, clipped text or inaccessible controls. Respect safe-area insets and browser zoom. On mobile, stack split layouts and replace complex perspective with readable cards where necessary. Maintain approved section order.

## 8. Surface, depth and icon system

Use opaque surfaces for dense text, selective glass for navbar and overlays, and restrained blue glow for featured elements. Proposed depth levels: flat content, bordered card, raised interactive card, modal overlay. Glass must have an opaque fallback when backdrop-filter is unsupported. Do not use shadows as the only boundary. Keep z-index layers centralized: base, decorative effects, sticky navigation, dialogs, opening overlay. Decorative canvases must not capture input intended for content. Lucide React is proposed for consistent icons; verify dependency and license. Icon-only controls require accessible names; decorative icons are hidden from assistive technology.

## 9. UI primitives and interaction states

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

## 10. Section specifications (FR-01–FR-12)

### FR-01 — Signature opening

F liquid metal formation + H electric energy ignition + G black hole emergence. Target sequence: 0–0.6s silver particles assemble ACK; 0.6–1.2s blue energy illuminates logo; 1.2–1.8s gravitational ring emerges; 1.8–2.2s transition to Orb. Once per browsing session, visible keyboard-accessible skip, no automatic audio or artificial loading delay. Reduced motion enters immediately. Unsupported graphics or errors must reveal content, never leave a blocking overlay. Ensure cleanup on skip, completion and unmount.

### FR-02 — Floating glass navbar

Sticky rounded glass surface, ACK logo, Home, About, Skills, Projects, Services, Journey, Credentials, Contact and theme selector. Active section indicator, anchor offset and smooth navigation unless reduced motion. Compact mobile menu with accessible toggle, Escape close and focus return. Do not hide page headings behind the navbar. All links must work.

### FR-03 — Split cinematic hero

Text left, interactive React Bits Orb right. Greeting, name, approved headline, Explore my work and Let's collaborate CTAs. Midnight navy/electric-blue Orb, pointer response, responsive scaling and static fallback. Stack on mobile; maintain immediate access to text and CTAs. Do not block interaction while graphics load. Availability claims require confirmation.

### FR-04 — Cinematic editorial about

Oversized editorial typography, balanced portrait and biography, academic summary, interests, problem-solving approach and goals. Subtle scroll reveal. Use genuine approved portrait or text-first layout. No stock substitute or fabricated experience. Maintain readable line lengths and logical reading order.

### FR-05 — Hybrid cinematic skills ecosystem

Orbiting technology icons around ACK with readable skill categories beside the animation. Candidates: HTML, CSS, JavaScript, React, Python, Flask, MySQL, Git, GitHub; verify before publishing. Separate used-in-projects from currently-learning skills. Provide accessible labels, focus tooltips, pause/static alternative and mobile list. No fake percentages or proficiency claims.

### FR-06 — 3D stacked project gallery

Central featured card, layered adjacent cards, controlled perspective, real screenshots and clear case study actions. Include title, description, stack, verified status, repository/demo links when available. Previous/next controls, touch swipe and keyboard navigation; never require swipe or hover alone. Ensure inactive cards do not create confusing focus order. Initial projects: CampusRedressal, Digital Attendance System, Aha; verify status and screenshots. Preserve mini-project scope. Use static layout when motion is reduced.

### FR-07 — Case study pages

Editorial long-form layout with project title, status, overview, problem, users, solution, actual features, stack, architecture, screenshots, individual contributions, challenges, decisions, lessons, limitations and verified links. Use readable diagrams and image captions. Distinguish planned from implemented features. Responsive media, accessible headings and back navigation. No invented outcomes.

### FR-08 — 3D service panels

Cards with icon, title, description, deliverables, relevant examples and enquiry action. Proposed services: website development, responsive design, landing pages, bug fixing, portfolio development and UI redesign. Confirm capabilities. Subtle pointer tilt and lighting, static touch/reduced-motion version. No fake testimonials, client counts, guarantees or unapproved pricing. External platform links only when ready.

### FR-09 — Cinematic academic timeline (A)

Chronological school, pre-university, engineering, milestones and current learning. Progress line and restrained reveal; mobile single-column timeline. Verified institution, qualification, dates, description and permitted logos. Do not rely on animated progress to communicate chronology.

### FR-10 — Credential gallery (B)

Separate from journey. Categories: All, Certificates, Workshops, Achievements, Hackathons. Actual thumbnails, title, issuer, date and verification link when available. Accessible full-screen preview with zoom, close and keyboard operation. Hide empty categories or show honest empty state. Remove unnecessary identifiers and review PDF metadata before publication.

### FR-11 — Cinematic resume/contact CTA (B)

Oversized collaboration heading, approved resume preview/download and verified email/social links. Proposed heading: Have an idea? Let's make it happen. GitHub, LinkedIn, Upwork, Fiverr; optional LeetCode/Kaggle after verification. Omit unavailable links. No fake resume or server-backed contact form. Service enquiries lead to approved contact destination.

### FR-12 — Cinematic horizon footer (B)

Atmospheric blue horizon, metallic ACK, copyright, verified social links and back-to-top control. Provide light-theme equivalent. Maintain text contrast, avoid overflow, respect reduced motion. Decorative glow must not obscure links.

## 11. Motion system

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

## 12. Assets and content integrity

Use actual project screenshots, approved portrait, verified credentials and approved resume. Keep aspect ratios stable; use responsive image sizes, optimized WebP/AVIF where appropriate, descriptive alt text and captions. Lazy-load below-fold media; prioritize essential hero content. Do not publish dummy screenshots, private student data, fake credentials, private repository contents or sensitive identifiers. Keep content in separate data modules; optional fields must not break layouts. Record asset origin and permission. No unapproved tracking.

## 13. Component sourcing and architecture

Evaluate React Bits (Orb/typography), Aceternity UI (navbar/timeline/cards), Magic UI (orbiting circles), 21st.dev (discovery) and shadcn/ui (accessible primitives). These are evaluation sources, not confirmation of licensing or installed dependencies. Inspect source, verify commercial-use license and attribution, check compatibility, document in COMPONENT_REGISTRY.md. No paywall bypass or paid subscription without approval. Use permitted free alternatives or original implementations if necessary, preserving approved visual direction.

Proposed stack: React/Vite, CSS variables, Tailwind, Motion, React Router, Lucide, shadcn primitives; Three.js/WebGL only when justified. Audit first. Suggested organization: components/layout, branding, ui, animations, theme; sections; pages; data; hooks; styles; utils. Centralize tokens and reusable primitives. Proposed routes: /, /projects, /projects/:slug, /credentials, /resume and custom 404. Homepage anchors for services/contact. Confirm technical choices before implementation.

## 14. Accessibility and performance gates

Target WCAG 2.2 AA: semantic landmarks, heading hierarchy, keyboard access, visible focus, contrast, meaningful labels, alt text, accessible dialogs, no keyboard traps, preferably 44px touch targets. Test all themes, keyboard-only use, reduced motion, zoom, empty content, unsupported graphics and mobile touch. Ensure focus is not obscured by sticky elements. Test with assistive technology where available; report limitations.

Targets: Lighthouse performance 90+, accessibility/SEO/best practices 95+; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile when sufficient field data exists. Lab results are preliminary. Optimize fonts/images, split bundles, lazy-load graphics, reserve image space, avoid duplicate libraries. Test Chrome, Edge, Firefox, Safari where available, Android Chrome and iOS Safari where available. Record actual measurements and conditions; targets are not achieved results.

## 15. Stage mapping and visual acceptance

| Stage | Design deliverables | Acceptance gate |
|---|---|---|
| 0 | Audit existing code and dependencies | Owner approves setup |
| 1 | Tokens, type, spacing, primitives, themes | All three themes work |
| 2 | ACK SVG/favicon/navbar | Responsive branding and navigation |
| 3 | Opening and hero | Failure never blocks access |
| 4 | About and skills | Readable without motion |
| 5 | Gallery and case studies | Published navigation and links work |
| 6 | Services | Accurate and accessible |
| 7 | Timeline and credentials | Verified records display correctly |
| 8 | Resume/contact/footer | Resume and contact tested |
| 9 | Visual QA and optimization | No unresolved critical defects |
| 10 | Production deployment | Owner approves public release |

For each authorized stage capture desktop/mobile evidence, light/dark variants, relevant interaction states and reduced-motion behavior. Review against the approved prototype direction, not pixel-identical fidelity to a third-party demo. Report differences, actual tests, changed files, blockers and proposed adjustments. Follow AGENTS.md for branch, commit and approval gates.

## 16. Pending decisions and limitations

Final light-theme tuning, exact font weights, serif wordmark font, additional semantic colors, breakpoint implementation, motion tuning, component licenses, dependency versions, routes and graphics technology remain subject to audit and approval. Actual biography, portrait, skills, screenshots, academic records, credentials, resume and contact links require owner verification. No visual contrast audit, browser test, dependency audit or performance measurement has been performed by creating this document. No repository changes are authorized or implied.

**End of DESIGN_SYSTEM.md — v1.0**
