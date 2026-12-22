# ACK — Amruth C K Professional Portfolio

A statically deployable React + Vite professional portfolio for **Amruth C K** (B.Tech Artificial Intelligence and Machine Learning student at Yenepoya Institute of Technology).

## Features & Architecture

- **Theme System:** Dark, Light, and System themes with pre-paint flash prevention, `localStorage` persistence, OS preference listener, and graceful fallback when storage is unavailable.
- **Signature Opening & Hero:** 2.2s F+H+G metallic ACK formation with session persistence, keyboard-accessible `Skip intro` (`Enter`/`Escape`), `prefers-reduced-motion` bypass, and split hero with React Bits WebGL `Orb` + static fallback.
- **Floating Glass Navigation:** Responsive glassmorphic navbar with metallic `AckLogo`, active section tracking, mobile drawer with focus trap and `Escape`-to-close.
- **About & Skills Ecosystem:** Text-first editorial biography and interactive orbiting technology ecosystem with category filtering (`Frontend`, `Backend`, `Databases`, `AI/ML`, `Developer Tools`), pause control, and static mobile fallback.
- **3D Stacked Project Gallery & Case Studies:** Interactive gallery featuring 6 verified projects (`AgentGuard 2.0`, `Digital Attendance System` [high-level private case study], `SlotSync`, `CampusRedressal`, `LinkGuard`, `AI Resume Analyzer`) with dedicated `/projects` and `/projects/:slug` routes.
- **Freelancing Services, Academic Journey, Resume & Contact:** 6 restrained 3D service panels, chronological academic timeline, inline PDF resume viewer/download (`/resume`), verified email/LinkedIn/GitHub contact links, and horizon footer.

## Tech Stack

- **UI & Routing:** React 19, React Router 8.5.5
- **Build Tooling:** Vite 6
- **Self-Hosted Typography:** `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`, `@fontsource-variable/jetbrains-mono`, `@fontsource-variable/cormorant-garamond`
- **Testing:** Node.js built-in test runner (`node --test tests/*.test.mjs`)

## Local Setup

- **Node.js:** `24` LTS recommended (`.nvmrc` pinned to `24`; `engines.node >=22.22.0` required by React Router 8.5.5)

```bash
npm ci --ignore-scripts
npm run dev
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` (generates `dist/sitemap.xml` only when `VITE_SITE_URL` is a valid `https://` origin) |
| `npm run preview` | Preview the built `dist/` bundle locally |
| `npm test` | Run unit and utility tests (`node --test tests/*.test.mjs`) |

## Project Structure

```text
src/
  app/            App shell, routing, route metadata, and global styles
  components/     Reusable UI primitives, branding, layout, hero, and section components
  data/           Structured portfolio data (profile, skills, projects, services, journey, links)
  hooks/          Theme, reduced motion, and intersection hooks
  pages/          HomePage, ProjectsPage, ProjectDetailPage, ResumePage, NotFoundPage
  utils/          URL safety validation, SEO metadata/sitemap helpers, contrast helpers
public/
  _headers        Cloudflare Pages security headers
  assets/resume/  Public resume PDF
  THIRD_PARTY_LICENSES.txt
tests/            Automated Node.js test suite
docs/             Architecture, design system, PRD, testing, registry, and deployment docs
```

## Deployment Preparation

Configured for **Cloudflare Pages Free** (static Vite build, `NODE_VERSION=24`, `dist/` output, SPA routing, security headers in `public/_headers`, and optional `VITE_SITE_URL` for canonical URLs and `sitemap.xml`). See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for full configuration and rollback instructions.

## Third-Party Licenses

Complete copyright notices and license texts (including React Bits `MIT + Commons Clause v1.0`, self-hosted `OFL-1.1` fonts, and `MIT` dependencies) are preserved in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) and distributed at `/THIRD_PARTY_LICENSES.txt`.
