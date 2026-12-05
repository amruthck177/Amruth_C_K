# ACK

**MASTER PRODUCT REQUIREMENTS DOCUMENT**

Version 1.0 | Professional Portfolio | Pre-development baseline

Amruth C K

## Table of contents

1. Product vision
2. Approved visual design
3. Brand identity
4. Design system
5. Information architecture
6. Opening animation
7. Floating glass navigation
8. Cinematic hero
9. About me
10. Skills ecosystem
11. Project showcase
12. Dedicated case studies
13. Freelancing services
14. Personal journey
15. Credentials and achievements
16. Resume and contact
17. Cinematic horizon footer
18. Global animation system
19. Technical architecture
20. Component sourcing
21. Proposed repository structure
22. Content and data architecture
23. Responsive design
24. Performance requirements
25. Accessibility requirements
26. SEO requirements
27. Security and privacy
28. Development workflow
29. Implementation stages
30. Testing strategy
31. Deployment strategy
32. Content readiness checklist
33. Risks and mitigation
34. Estimated development effort
35. Definition of done
36. Strict AI development instructions
37. Standard stage completion report
38. Scope exclusions
39. Final product status

## 1. Product vision

Develop a premium, cinematic, interactive professional portfolio that establishes Amruth C K's personal brand, demonstrates technical capabilities and creates opportunities for employment, internships and freelancing.

The website must balance exceptional visual design with professional credibility, accessibility, performance and usability.

It must feel like a carefully engineered personal brand rather than a generic portfolio template.

### 1.1 Primary objectives

- Establish a recognizable ACK personal identity.
- Showcase genuine technical skills and projects.
- Attract recruiters and internship opportunities.
- Generate freelancing enquiries.
- Present academic history and verified credentials.
- Provide convenient access to professional profiles and resume.
- Demonstrate frontend development and interactive design capabilities.

### 1.2 Target audiences

| Audience | Primary requirement |
| --- | --- |
| Recruiters | Skills, projects, resume and education |
| Hiring managers | Technical capabilities and contributions |
| Freelancing clients | Services, work examples and contact |
| Internship providers | Learning potential and practical experience |
| Developers | Architecture, GitHub repositories and case studies |
| Professional network | Personal identity and achievements |

### 1.3 Product boundaries

The professional portfolio and future immersive 3D portfolio must remain separate websites with independent URLs and design systems.

The professional portfolio may contain selective 3D effects, but it must not become a game-like navigation experience.

## 2. Approved visual design

The following design decisions are locked unless explicitly revised by the owner.

| Section | Approved design |
| --- | --- |
| Hero background | React Bits Orb |
| Hero layout | Split cinematic |
| Navigation | Floating glass navbar |
| Logo | Luxury metallic ACK |
| Typography | Cinematic hybrid |
| About | Cinematic editorial |
| Skills | Hybrid cinematic ecosystem |
| Projects | 3D stacked project gallery |
| Services | 3D service panels |
| Personal history | Cinematic timeline |
| Credentials | Interactive certificate gallery |
| Resume and contact | Cinematic call to action |
| Footer | Cinematic horizon |
| Opening | Signature hybrid F + H + G |

All implementation decisions must respect these approvals.

## 3. Brand identity

### 3.1 Brand name

**ACK**

### 3.2 Personal identity

**Amruth C K**

### 3.3 Logo

The logo must use:

- Uppercase ACK lettering.
- Luxury serif typography.
- Silver metallic gradient.
- Subtle reflective lighting.
- Thin metallic underline.
- Scalable SVG implementation.
- Light and dark theme variants.
- Simplified favicon variant.

Avoid excessive glow, unreadable gradients or unnecessary decorative elements.

### 3.4 Proposed tagline

Turning ideas into digital experiences.

Final wording requires owner confirmation.

### 3.5 Brand characteristics

- Cinematic.
- Professional.
- Intelligent.
- Minimal.
- Technologically sophisticated.
- Trustworthy.
- Human-centered.

## 4. Design system

### 4.1 Dark theme palette

| Token | Value |
| --- | --- |
| Primary background | #030711 |
| Secondary background | #0B1426 |
| Primary accent | #2563EB |
| Secondary accent | #38BDF8 |
| Primary text | #F1F5F9 |
| Muted text | #94A3B8 |
| Suggested border | #23334C |

### 4.2 Light theme

Proposed starting tokens:

| Token | Value |
| --- | --- |
| Primary background | #F8FAFC |
| Secondary background | #FFFFFF |
| Primary text | #0F172A |
| Muted text | #475569 |
| Primary accent | #1D4ED8 |
| Border | #CBD5E1 |

Light mode must preserve the premium identity rather than simply invert dark-mode colors.

### 4.3 Theme modes

- Dark.
- Light.
- System default.

Theme preference must persist locally.

System mode must respond to operating system preference changes.

Prevent incorrect-theme flashes during initial rendering.

### 4.4 Typography

- Space Grotesk: headings.
- Inter: body text and navigation.
- JetBrains Mono: technical labels.
- Suitable serif typography: metallic ACK wordmark.

Use responsive typography with fluid sizing.

### 4.5 Proposed spacing and component tokens

- Base spacing unit: 4px.
- Common spacing: 8, 12, 16, 24, 32, 48, 64 and 96px.
- Card radius: 16–24px.
- Button radius: 10–14px.
- Navbar radius: fully rounded.
- Desktop content maximum width: approximately 1280px.
- Consistent focus rings and interaction states.

All values may be refined during design foundation testing.

## 5. Information architecture

### 5.1 Homepage

Display sections in the following order:

1. Opening animation.
2. Floating navigation.
3. Hero.
4. About me.
5. Skills.
6. Projects.
7. Freelancing services.
8. Personal journey.
9. Credentials and achievements.
10. Resume and contact.
11. Footer.

### 5.2 Proposed routes

| Route | Purpose |
| --- | --- |
| / | Main portfolio |
| /projects | All projects |
| /projects/:slug | Individual case study |
| /credentials | Complete credential gallery |
| /resume | Resume preview |
| Unmatched route | Custom 404 page |

Contact and services should initially use homepage section anchors.

Additional routes require approval when they introduce new functionality.

## 6. Opening animation

Requirement FR-01

Implement the approved Signature Hybrid opening animation combining:

- F: Liquid metal formation.
- H: Electric energy ignition.
- G: Black hole emergence.

### 6.1 Animation sequence

| Time | Visual behavior |
| --- | --- |
| 0–0.6s | Silver particles assemble into ACK |
| 0.6–1.2s | Electric-blue energy illuminates the logo |
| 1.2–1.8s | Gravitational ring emerges |
| 1.8–2.2s | Transition into the hero Orb |

### 6.2 Functional requirements

- Target duration approximately 2.2 seconds.
- Play once per browsing session.
- Provide a visible skip control.
- Allow immediate entry under reduced-motion settings.
- Avoid artificial loading delays.
- Never block the website if animation initialization fails.
- Provide a lightweight fallback for unsupported graphics hardware.
- Do not automatically play audio.

### Acceptance criteria

The homepage remains accessible even if the animation is skipped, disabled or fails.

## 7. Floating glass navigation

Requirement FR-02

Use a premium floating navigation inspired by Aceternity UI's Resizable Navbar.

### Navigation content

- ACK logo.
- Home.
- About.
- Skills.
- Projects.
- Services.
- Journey.
- Credentials.
- Contact.
- Theme selector.

### Interaction requirements

- Sticky floating position.
- Glass blur effect.
- Active section indicator.
- Smooth anchor navigation.
- Responsive mobile menu.
- Keyboard-accessible controls.
- Escape-to-close mobile menu.
- No content hidden behind the navbar when navigating to sections.

### Acceptance criteria

Every navigation item must reach its intended section or page on desktop and mobile.

## 8. Cinematic hero

Requirement FR-03

Implement a split cinematic hero with typography on the left and the interactive Orb on the right.

### Content

- Personal greeting.
- Full name.
- Professional introduction.
- Primary CTA: Explore my work.
- Secondary CTA: Let's collaborate.
- Optional professional availability statement, only if confirmed.

### Orb requirements

- React Bits Orb or a permitted equivalent.
- Midnight navy and electric-blue styling.
- Cursor-responsive behavior.
- Subtle motion.
- Responsive scaling.
- Static fallback.
- Reduced-motion compatibility.

The Orb must never obstruct text or buttons.

### Mobile behavior

Stack content vertically, maintaining readable text and accessible calls to action.

### Acceptance criteria

Visitors can immediately understand the owner's identity and access projects or contact information without waiting for decorative effects.

## 9. About me

Requirement FR-04

Implement the approved Cinematic Editorial layout.

### Content

- Professional portrait.
- Personal introduction.
- Academic background summary.
- Development interests.
- Problem-solving approach.
- Professional goals.

### Visual behavior

- Oversized editorial typography.
- Balanced text and portrait arrangement.
- Subtle scroll reveals.
- Premium image treatment.
- Responsive layout.

No fabricated experience, achievements or employment history.

If the portrait is unavailable, use a deliberate text-first layout instead of a stock portrait.

## 10. Skills ecosystem

Requirement FR-05

Implement the approved Hybrid Cinematic Skills Ecosystem.

### Layout

- Interactive orbiting technology icons.
- Metallic ACK identity at the center.
- Organized skill categories beside the animation.
- Readable mobile alternative.

### Proposed skill categories

### Frontend

HTML, CSS, JavaScript and React.

### Backend

Python and Flask.

### Database

MySQL.

### Developer tools

Git and GitHub.

Additional technologies must be verified before publication.

### Skill classification

- Used in projects.
- Currently learning.

Do not invent proficiency percentages or years of experience.

### Interaction

- Technology tooltips.
- Accessible labels.
- Pause decorative motion where appropriate.
- Avoid requiring hover to understand information.

### Acceptance criteria

All skills remain readable when animation is disabled.

## 11. Project showcase

Requirement FR-06

Implement the approved 3D Stacked Project Gallery.

### Visual requirements

- Layered project cards.
- Central featured project.
- Smooth card transitions.
- Subtle perspective and depth.
- Actual application screenshots.
- Previous and next controls.
- Touch and keyboard navigation.
- Clear case study links.

### Initial project inventory

### CampusRedressal

Student grievance management web application.

Live website:

<https://campusredressal.vercel.app>

Status: Previously deployed; current availability must be verified.

### Digital Attendance System

Academic mini project involving external barcode scanning and facial recognition.

Status: Under development according to the latest known project information.

The documented mini-project scope must remain unchanged.

### Aha

Adaptive AI learning mentor developed for the Homingo hackathon.

Planned capabilities include document-based learning, citations, personalized explanations and quizzes.

Implementation and completion status must be verified before publication.

### Project card information

- Project name.
- Short description.
- Actual screenshot.
- Technology stack.
- Development status.
- Case study link.
- GitHub link when publicly accessible.
- Live demo when available.

### Acceptance criteria

All projects can be selected without requiring a mouse. No unavailable links or unfinished features may be presented as working.

## 12. Dedicated case studies

Requirement FR-07

Each published project should have an individual case study containing:

1. Project overview.
2. Problem statement.
3. Target users.
4. Solution.
5. Actual features.
6. Technology stack.
7. Architecture.
8. Application screenshots.
9. Individual contributions.
10. Technical challenges.
11. Solutions and decisions.
12. Lessons learned.
13. Current limitations.
14. Development status.
15. Repository and live demo links.

Clearly distinguish implemented features from planned features.

Do not invent user counts, performance improvements, business outcomes or team responsibilities.

## 13. Freelancing services

Requirement FR-08

Implement the approved 3D Service Panels.

### Proposed service inventory

- Website development.
- Responsive web design.
- Landing page development.
- Website bug fixing.
- Portfolio website development.
- Website UI redesign.

The owner must confirm actual service capabilities and deliverables.

### Card requirements

- Service icon.
- Service name.
- Concise description.
- Deliverables.
- Relevant work examples where available.
- Enquiry action.

### Visual behavior

- Perspective-based hover.
- Subtle lighting.
- Animated borders where appropriate.
- Accessible non-hover interaction.
- Reduced-motion fallback.

### Commercial requirements

- No fabricated testimonials.
- No invented client counts.
- No unsupported delivery guarantees.
- No pricing until approved.
- Upwork and Fiverr links only when profiles are ready.

## 14. Personal journey

Requirement FR-09

Implement the approved Cinematic Academic Timeline, option A.

### Timeline structure

- School education.
- Pre-university education.
- Engineering education.
- Relevant milestones.
- Current learning journey.

### Each milestone may contain

- Institution name.
- Qualification.
- Duration.
- Institution logo, where permitted.
- Description.
- Relevant achievement.

### Visual behavior

- Animated timeline progress line.
- Milestone reveal.
- Clear chronological structure.
- Responsive mobile layout.

All institution names, dates and qualifications must be confirmed by the owner.

## 15. Credentials and achievements

Requirement FR-10

Implement the approved Interactive Certificate Gallery, option B, as a separate section from personal history.

### Categories

- All.
- Certificates.
- Workshops.
- Achievements.
- Hackathons.

### Gallery features

- Category filtering.
- Interactive certificate cards.
- Actual credential thumbnails.
- Full-screen document preview.
- Zoom controls.
- Issuing organization.
- Issue date.
- Verification link where available.
- Accessible dialog controls.

### Privacy requirements

Remove unnecessary personal information from publicly displayed documents.

Do not expose student identification numbers, private credential identifiers or sensitive information without approval.

### Acceptance criteria

Only genuine credentials appear in the production gallery. Empty categories must be hidden or display an appropriate empty state.

## 16. Resume and contact

Requirement FR-11

Implement the approved Cinematic Call to Action, option B.

### Proposed heading

### Have an idea?

Let's make it happen.

### Primary functionality

- Resume download.
- Resume preview.
- Professional email link.
- GitHub profile.
- LinkedIn profile.
- Upwork profile.
- Fiverr profile.
- Optional LeetCode and Kaggle links after verification.

### Contact architecture

The initial release will use verified email and external profile links.

A server-backed contact form is not required by the selected layout and must not be introduced without approval.

### Acceptance criteria

Resume links open the correct approved PDF, and all external profile links work.

Unavailable links must be omitted rather than replaced with dummy URLs.

## 17. Cinematic horizon footer

Requirement FR-12

Implement the approved Cinematic Horizon Footer, option B.

### Visual requirements

- Glowing blue horizon.
- Atmospheric lighting.
- Metallic ACK wordmark.
- Midnight navy background in dark mode.
- Appropriate light-theme equivalent.

### Functional content

- Copyright information.
- Professional social links.
- Back-to-top control.
- Essential navigation links if needed.

The footer must maintain readable contrast and must not cause horizontal overflow.

## 18. Global animation system

| Interaction | Behavior |
| --- | --- |
| Opening | Signature hybrid sequence |
| Navigation | Active indicator and glass transitions |
| Hero text | Cinematic text reveal |
| Orb | Interactive energy motion |
| About | Editorial scroll reveal |
| Skills | Orbiting technology icons |
| Projects | 3D stacked transitions |
| Services | Perspective tilt |
| Timeline | Scroll-linked milestone reveal |
| Credentials | Expand and zoom |
| Theme | Smooth color transition |
| Footer | Subtle horizon lighting |

### Animation constraints

- Respect prefers-reduced-motion.
- Avoid scroll hijacking.
- Avoid excessive parallax.
- Avoid rapid flashing.
- Stop unnecessary offscreen animation.
- Clean up animation loops on unmount.
- Prefer transform and opacity for routine transitions.
- Limit heavy WebGL usage.
- Provide static fallbacks.

Animation must enhance the content rather than delay access to it.

## 19. Technical architecture

### Proposed technology stack

| Technology | Purpose |
| --- | --- |
| React | Component-based frontend |
| Vite | Development and production build |
| Tailwind CSS | Styling and responsive utilities |
| CSS variables | Theme and design tokens |
| Motion | UI animation |
| Three.js / WebGL | Advanced graphics where justified |
| Lucide React | Icons |
| React Router | Page navigation |
| shadcn/ui | Accessible component primitives |
| GitHub | Version control |
| Vercel | Deployment |

Exact dependency versions must be selected after the repository audit.

### Backend strategy

The initial portfolio should be frontend-first and statically deployable.

No database, authentication system or custom server is required for the approved scope.

Introduce backend functionality only if a confirmed requirement justifies it.

## 20. Component sourcing

### Approved sources for evaluation

### React Bits

<https://reactbits.dev>

Potential usage: Orb and animated typography.

### Aceternity UI

<https://ui.aceternity.com>

Potential usage: floating navbar, timeline, 3D cards and expandable cards.

### Magic UI

<https://magicui.design>

Potential usage: orbiting circles and supporting visual effects.

### 21st.dev

<https://21st.dev>

Potential usage: discovery of compatible premium-style components.

### shadcn/ui

<https://ui.shadcn.com>

Potential usage: dialogs, controls and accessible UI primitives.

### Component integration rules

- Inspect source code before installation.
- Verify commercial-use licensing.
- Preserve required attribution.
- Check dependencies and compatibility.
- Avoid unnecessary duplicate libraries.
- Do not bypass paid component restrictions.
- Prefer permitted free components or original implementations.
- Record component origin and license in project documentation.

## 21. Proposed repository structure

```text
Amruth_C_K/
  public/
    assets/
      branding/
      projects/
      credentials/
      resume/
    favicon.svg
    robots.txt
    sitemap.xml

  src/
    app/
      App.jsx
      routes.jsx

    components/
      layout/
      branding/
      ui/
      animations/
      theme/

    sections/
      Opening/
      Hero/
      About/
      Skills/
      Projects/
      Services/
      Journey/
      Credentials/
      Contact/
      Footer/

    pages/
      Home.jsx
      Projects.jsx
      ProjectDetail.jsx
      Credentials.jsx
      Resume.jsx
      NotFound.jsx

    data/
      profile.js
      skills.js
      projects.js
      services.js
      journey.js
      credentials.js
      links.js

    hooks/
    styles/
    utils/
    main.jsx

  tests/
  docs/
    PRD.md
    DESIGN_SYSTEM.md
    COMPONENT_REGISTRY.md
    TESTING.md
    CHANGELOG.md

  AGENTS.md
  README.md
  package.json
  package-lock.json
  vite.config.js
  vercel.json
  .gitignore
```

This is a proposed structure, not an assertion about the current repository.

Preserve existing working files during migration.

## 22. Content and data architecture

Maintain portfolio content separately from visual components.

### Profile record

- Name.
- Professional headline.
- Biography.
- Portrait.
- Resume URL.
- Verified professional links.

### Project record

- Unique ID.
- Slug.
- Title.
- Description.
- Status.
- Technologies.
- Screenshots.
- Features.
- Contributions.
- Challenges.
- Lessons.
- Repository URL.
- Demo URL.

### Credential record

- Unique ID.
- Title.
- Category.
- Issuer.
- Issue date.
- Thumbnail.
- Document URL.
- Verification URL.

### Journey record

- Institution.
- Qualification.
- Start date.
- End date.
- Description.
- Logo.

### Service record

- Unique ID.
- Title.
- Description.
- Deliverables.
- Related projects.
- Enquiry destination.

Missing optional fields must not generate broken UI.

## 23. Responsive design

Test the following representative viewport widths:

- 320px.
- 375px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

### Mobile requirements

- No horizontal overflow.
- Touch-friendly controls.
- Readable typography.
- Responsive navigation.
- Swipeable project gallery.
- Accessible certificate previews.
- Lightweight animation behavior.
- Properly stacked hero content.

### Desktop requirements

- Balanced section spacing.
- Controlled content width.
- Interactive pointer effects.
- Smooth project navigation.
- Readable long-form case studies.

## 24. Performance requirements

### Target quality metrics

| Metric | Target |
| --- | --- |
| Lighthouse performance | 90+ |
| Lighthouse accessibility | 95+ |
| Lighthouse SEO | 95+ |
| Lighthouse best practices | 95+ |
| LCP | At most 2.5 seconds |
| INP | At most 200ms |
| CLS | At most 0.1 |

Core Web Vitals targets apply to the 75th percentile of real-user visits when sufficient field data exists. Laboratory tests are preliminary indicators.

### Optimization strategy

- Lazy-load below-the-fold media.
- Compress screenshots.
- Use WebP or AVIF where appropriate.
- Optimize fonts.
- Split large JavaScript bundles.
- Lazy-load heavy graphics.
- Avoid unnecessary animation libraries.
- Prevent layout shifts.
- Test on mobile hardware.
- Provide graceful WebGL fallback.

Scores are targets, not guaranteed outcomes.

## 25. Accessibility requirements

Target WCAG 2.2 AA compliance.

- Semantic HTML.
- Logical heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Appropriate contrast.
- Descriptive alternative text.
- Accessible dialogs.
- Reduced-motion support.
- Meaningful link labels.
- Screen-reader-compatible controls.
- No keyboard traps.
- Touch targets preferably 44px or larger.

Decorative effects must not interfere with assistive technology.

## 26. SEO requirements

- Descriptive page titles.
- Unique meta descriptions.
- Open Graph metadata.
- Social sharing image.
- Canonical URLs.
- XML sitemap.
- robots.txt.
- Descriptive project URLs.
- Appropriate Person structured data.
- Valid page headings.
- Meaningful internal links.
- Search-indexable project content.

Evaluate static prerendering if the React SPA limits indexing or social previews.

Do not add unsupported claims to structured data.

## 27. Security and privacy

- Never commit secrets or API keys.
- Review public assets for personal information.
- Do not expose private repository contents.
- Avoid publishing sensitive student records.
- Sanitize externally sourced content.
- Validate external links.
- Use HTTPS.
- Apply appropriate security headers.
- Review dependency vulnerabilities.
- Avoid unnecessary tracking scripts.
- Do not collect visitor information without a defined purpose and appropriate disclosure.

Analytics are optional and require approval.

## 28. Development workflow

### Repository

<https://github.com/amruthck177/Amruth_C_K>

The repository was previously initialized with a basic React/Vite website.

Current branch, files and build status must be verified.

### Proposed development branch

### feature/ack-professional-v1

### Mandatory workflow

1. Perform a read-only audit.
2. Verify the existing branch and commit.
3. Check the working tree.
4. Establish a reproducible baseline build.
5. Create the approved development branch.
6. Implement one stage.
7. Run applicable tests.
8. Review changes.
9. Resolve regressions.
10. Commit the completed stage.
11. Obtain approval before proceeding.

Never force-push, overwrite unrelated changes or merge unfinished code without authorization.

## 29. Implementation stages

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

## 30. Testing strategy

### Unit testing

- Theme preference.
- Content filtering.
- Project selection.
- Data validation.
- Utility functions.

### Component testing

- Navbar.
- Theme switcher.
- Opening skip.
- Project gallery.
- Service panels.
- Credential dialogs.
- Resume controls.

### End-to-end testing

- Homepage loading.
- Mobile navigation.
- Theme persistence.
- Project case study navigation.
- Credential filtering.
- Resume download.
- External links.
- Direct route refresh.
- 404 handling.

### Browser testing

- Chrome.
- Edge.
- Firefox.
- Safari where available.
- Android Chrome.
- iOS Safari where available.

### Proposed testing tools

- Vitest.
- React Testing Library.
- Playwright.
- Lighthouse.
- axe accessibility checks.

Tool selection requires dependency review.

## 31. Deployment strategy

### Hosting

Vercel is the proposed hosting provider.

### Deployment requirements

- GitHub integration.
- Preview deployments.
- Reproducible production build.
- Correct SPA routing.
- HTTPS.
- Valid metadata.
- Functional asset URLs.
- Production smoke tests.

A free subdomain is acceptable initially.

A paid custom domain is outside the zero-budget target unless separately approved.

Hosting eligibility, usage limits and applicable commercial-use terms must be verified before deployment.

## 32. Content readiness checklist

- [ ] Professional portrait.
- [ ] Approved biography.
- [ ] Approved headline and tagline.
- [ ] Verified technical skills.
- [ ] Project screenshots.
- [ ] Project descriptions.
- [ ] Repository links.
- [ ] Live demo links.
- [ ] School information.
- [ ] Pre-university information.
- [ ] Engineering information.
- [ ] Certificates.
- [ ] Workshop records.
- [ ] Achievement records.
- [ ] Hackathon details.
- [ ] Updated resume PDF.
- [ ] Professional email.
- [ ] LinkedIn profile.
- [ ] GitHub profile.
- [ ] Upwork profile.
- [ ] Fiverr profile.
- [ ] Other approved professional profiles.

Missing content must be omitted or handled with an honest empty state.

## 33. Risks and mitigation

| Risk | Mitigation |
| --- | --- |
| Heavy animation | Lazy loading and static fallback |
| Mobile GPU limitations | Reduced visual complexity |
| Component incompatibility | Dependency audit |
| Paid component restrictions | Licensed free alternatives |
| Missing portfolio content | Content-driven conditional rendering |
| Incorrect project claims | Owner verification |
| Accessibility failures | Keyboard and automated testing |
| Broken direct routes | Deployment routing configuration |
| Repository regressions | Separate branch and stage commits |
| Hosting restrictions | Verify terms and alternative hosting |
| Excessive development time | Implement essential functionality first |

## 34. Estimated development effort

| Workstream | Hours |
| --- | --- |
| Foundation and branding | 3–5 |
| Hero and opening | 4–6 |
| About and skills | 2–3 |
| Projects and case studies | 4–6 |
| Services | 2–3 |
| Journey and credentials | 3–4 |
| Contact and footer | 2–3 |
| Testing and deployment | 4–6 |
| Total | 24–36 |

This is an initial planning estimate. Repository problems, custom graphics, missing content and debugging may increase the effort.

## 35. Definition of done

The portfolio is complete only when:

- [ ] All approved visual sections are implemented.
- [ ] All three themes function correctly.
- [ ] Opening animation is skippable.
- [ ] Reduced-motion support works.
- [ ] Navigation works on mobile and desktop.
- [ ] Project gallery is fully interactive.
- [ ] Case study pages contain genuine information.
- [ ] Services contain approved deliverables.
- [ ] Journey contains verified academic history.
- [ ] Credentials contain genuine documents.
- [ ] Resume download works.
- [ ] Professional links are verified.
- [ ] No dummy production content remains.
- [ ] No secrets or private records are exposed.
- [ ] No critical accessibility issues remain.
- [ ] Performance results are documented.
- [ ] Production build passes.
- [ ] Deployment is verified.
- [ ] Owner approves the final website.

## 36. Strict AI development instructions

Any AI coding agent working on ACK must:

1. Read the master PRD before modifying code.
2. Respect every approved design decision.
3. Work on one authorized stage at a time.
4. Inspect existing code before implementation.
5. Preserve working functionality.
6. Never fabricate personal information.
7. Never publish dummy achievements or project metrics.
8. Never bypass component licensing.
9. Avoid unnecessary dependencies.
10. Implement accessibility and responsive behavior.
11. Run tests before reporting completion.
12. Report actual results, not assumed success.
13. Document every changed file.
14. Report blockers and unresolved defects.
15. Commit only reviewed stage changes.
16. Stop after completing the authorized stage.
17. Wait for approval before beginning the next stage.

## 37. Standard stage completion report

Every development stage must conclude with:

- Stage number and name.
- Completed requirements.
- Files created.
- Files modified.
- Dependencies added or removed.
- Tests executed.
- Actual test results.
- Screenshots or visual evidence where available.
- Remaining issues.
- Security and performance concerns.
- Git branch and commit hash.
- Recommended next action.
- Approval request.

## 38. Scope exclusions

The following are not part of the initial professional portfolio:

- Full immersive 3D world.
- Game-style portfolio navigation.
- User authentication.
- Database-backed administration dashboard.
- Payment processing.
- E-commerce.
- AI chatbot.
- Paid component subscriptions.
- Automatic certificate scraping.
- Fabricated testimonials.
- Unapproved analytics.
- Unapproved backend contact system.

Future features require separate scope approval.

## 39. Final product status

Visual design: Approved.

Technical architecture: Proposed, pending repository audit.

Content readiness: Pending verification.

Implementation: Not started under this PRD.

Testing: Pending.

Production deployment: Pending.

Next authorized action: Read-only repository audit after explicit owner approval.

### END OF MASTER PRD — VERSION 1.0
