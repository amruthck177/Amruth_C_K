# ACK Professional Portfolio — Deployment & Release Preparation (Stage 10)

**Status:** Cloudflare Pages Free approved as hosting provider; `public/_headers` added. **Not deployed publicly** — awaiting PR review and explicit public deployment approval.  
**Build Command:** `npm ci --ignore-scripts && npm run build`  
**Output Directory:** `dist/`  
**Budget:** ₹0 / Free tier only

---

## 1. Free Static Hosting Comparison & Commercial Terms

Because the portfolio includes **Stage 6 — Freelancing Services**, the hosting provider's free-tier terms **must** permit promoting freelance/commercial services:

| Provider | Free Tier Cost | Commercial / Freelancing Portfolio Permitted? | SPA Routing Support | Custom Headers (`_headers` / config) | Recommendation |
|---|---|---|---|---|---|
| **Cloudflare Pages (Free)** | **$0** | **Yes** — Cloudflare's Self-Serve Subscription Agreement places no commercial restriction on the Free static plan (unlimited static bandwidth, 25 MiB/asset max). | **Automatic** when no `404.html` exists at root (serves `index.html` for `/projects/*`, `/resume`). | Yes (`public/_headers`) | **Recommended** |
| **GitHub Pages** | **$0** | **Allowed for personal/portfolio**, though GitHub Terms prohibit using Pages solely as a commercial e-commerce/business host; no native SPA rewrite or custom HTTP security headers. | Workaround only (`404.html` copy of `index.html` returns HTTP 404 status to crawlers). | No | Acceptable fallback only |
| **Netlify (Starter)** | **$0** | **Yes** (personal & commercial sites permitted within 100 GB/mo bandwidth / 300 build min). | Yes (`public/_redirects`: `/* /index.html 200`) | Yes (`public/_headers` or `netlify.toml`) | Viable alternative |
| **Vercel (Hobby)** | **$0** | **Restricted** — Vercel Hobby Fair Use Guidelines limit Hobby to **personal, non-commercial use**. Promoting freelancing services risks ToS violation unless upgraded to Pro ($20/mo). | Yes (`vercel.json` rewrites) | Yes (`vercel.json` headers) | **Not recommended** on free tier while Freelancing Services are active |

---

## 2. Required Production Configuration (Cloudflare Pages Recommended)

### A. Build & Environment Settings
- **Framework preset:** Vite
- **Build command:** `npm ci --ignore-scripts && npm run build`
- **Build output directory:** `dist`
- **Node.js version:** `24` LTS (`.nvmrc` pinned to `24`; `package.json` `engines.node` requires `>=22.22.0` per React Router 8.5.5; set `NODE_VERSION=24` in Cloudflare Pages environment variables)
- **Optional environment variable:** `VITE_SITE_URL` — set to the exact production `https://` origin (for example `https://your-site.pages.dev`, without a trailing slash) to enable build-time `dist/sitemap.xml` generation and `<link rel="canonical">` tags. When unset, no placeholder hostname is invented and `sitemap.xml` is omitted.
- **Required secrets / API keys:** **None** (100% static frontend; zero API keys).

### B. SPA Routing
- **Cloudflare Pages:** Automatically serves `/index.html` with HTTP `200` for client-side routes (`/projects`, `/projects/:slug`, `/resume`) as long as no `dist/404.html` file is present.
- **Netlify equivalent (`_redirects`):** `/* /index.html 200`

### C. HTTPS & Security Headers (`_headers` when deploying to Cloudflare Pages / Netlify)
Recommended headers for `/*`:
```text
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; object-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'
```
*(Note: `'unsafe-inline'` in `script-src` supports the small inline no-flash theme boot script in `index.html`; `object-src 'self'` allows the `/resume` inline PDF `<object>`.)*

### D. SEO Post-Deploy Checklist
Once a real production domain is assigned:
1. Configure `VITE_SITE_URL=https://<your-domain>` in Cloudflare Pages build environment variables and trigger a clean rebuild so `dist/sitemap.xml` and route `<link rel="canonical">` tags are generated for that exact origin.
2. Verify HTTPS certificate, `/robots.txt`, `/sitemap.xml`, `/THIRD_PARTY_LICENSES.txt`, `/assets/resume/amruth-ck-resume.pdf`, direct refresh on `/projects/agentguard-2-0` and `/resume`, and `noindex, nofollow` + custom 404 UI on `/non-existent`.

---

## 3. Rollback Instructions
1. **Host-level instant rollback (Cloudflare Pages / Netlify):** Open the project's **Deployments** dashboard, select the previous verified production deployment, and click **Rollback to this deployment** (takes effect immediately without rebuilding).
2. **Git-level rollback:** On `main`, run `git revert <merge-commit-hash>` and push after owner approval to trigger a clean rebuild of the prior known-good state (never force-push `main`).
