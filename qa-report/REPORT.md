# Portfolio Production Readiness QA Report

**Project:** Soham Nilesh Ghatol — Personal Portfolio  
**Stack:** Next.js `14.2.35` (App Router), React `18.3.1`, TypeScript `5.6.3`, Tailwind CSS `3.4.14`, Framer Motion `11.11.11`, Lenis `1.1.18`  
**Recommended Host:** Vercel (`vercel.json` configured)

---

## 1. Issues Found & Fixed

| Severity | Area | Issue Found | Fix Implemented | Status |
|---|---|---|---|---|
| **High** | Security / Contact | Contact form was simulated client-side only with no server validation, rate limiting, or bot protection. | Added `POST /api/contact` (`src/app/api/contact/route.ts`) with input validation, HTML/control-char sanitization, honeypot (`website`), IP rate limiting (5 req / 15 min), and optional `RESEND_API_KEY` delivery. | Fixed |
| **High** | Security / Dependencies | `npm audit` reported 18 vulnerabilities (2 critical, 8 high, 8 moderate). | Ran non-breaking `npm audit fix`, reducing to 7 advisories (remaining 7 are tied to `next@14.2.x` / `eslint-config-next@14.2.x`, which require a major Next.js `16.x` upgrade). | Partially Fixed (See Risks) |
| **Medium** | Security / Headers | Production CSP included `'unsafe-eval'`; no `vercel.json` host config or `security.txt`. | Added `vercel.json` with strict CSP (no `'unsafe-eval'`), HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control`; added `public/.well-known/security.txt`. | Fixed |
| **Medium** | Security / Links & Logs | `window.open(..., '_blank')` in `BentoProjectCard.tsx` and `CommandPalette.tsx` lacked `noopener,noreferrer`; `SecurityProvider.tsx` logged to `console.log`. | Added `'noopener,noreferrer'` to all `window.open` calls and removed `console.log` from `SecurityProvider.tsx`. | Fixed |
| **Medium** | Performance | Below-the-fold sections loaded eagerly; `MouseSpotlight` re-rendered on every `mousemove`; `globals.css` had duplicate render-blocking Google Fonts `@import`. | Added `next/dynamic` lazy-loading in `src/app/page.tsx` (`/` JS reduced from `70.3 kB` to `26.7 kB`), `optimizePackageImports`, paused `AmbientCanvas` when hidden/reduced-motion, and removed duplicate `@import`. | Fixed |
| **Medium** | Responsiveness / Modals | `BentoProjectDetailModal` and `SkillDetailsDrawer` were trapped in `z-10` section stacking contexts; sections overflowed single laptop windows. | Portaled modals/drawers to `document.body` (`z-[70]`), fitted Hero/About/Skills/Projects/Contact to single-window laptop views, and added mobile-only Hero layout + Grid Matrix mobile default. | Fixed |
| **Low** | Accessibility | Missing `@media (prefers-reduced-motion: reduce)` CSS fallback. | Added `prefers-reduced-motion` media query in `src/styles/globals.css` and reduced-motion check in `AmbientCanvas.tsx`. | Fixed |

---

## 2. Verification Evidence

- **`npm run lint`:** Passed (`✔ No ESLint warnings or errors`).
- **`npm run build`:** Passed (`8/8` static/dynamic routes compiled; `/` route `26.7 kB`, `153 kB` First Load JS).
- **Security Headers & Endpoints (`http://localhost:3000`):**
  - `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` verified `200 OK`.
  - `/.well-known/security.txt` (`200`), `/robots.txt` (`200`), `/sitemap.xml` (`200`), `/non-existent-route` (`404`).
  - `/api/contact`: invalid payload -> `400`, honeypot -> silent `200`, valid + XSS payload -> sanitized `200`.
- **Playwright Cross-Viewport & E2E Suite (`tests/portfolio.spec.ts`):**
  - Tested `360x640`, `390x844`, `844x390` (landscape), `768x1024`, `820x1180`, `1280x800`, `1440x900`, `1920x1080`.
  - `0` horizontal overflow across all 8 viewports; `0` console errors; `0` broken images; mobile hamburger menu, About tabs/Terminal, Skills drawer, Projects modal, Resume ATS/PDF, Contact form, AI Assistant, and Theme toggle verified.
  - Screenshots saved in `qa-report/screenshots/`.

---

## 3. Remaining Risks & Manual Action Items

1. **Remaining `npm audit` Advisories (7):** Upgrading `next` and `eslint-config-next` from `14.2.x` to `16.x` is a major breaking change; schedule a dedicated Next.js major upgrade when ready.
2. **Serverless Rate Limiting:** `/api/contact` uses in-memory per-instance rate limiting (`5 req / 15 min`). For multi-region high traffic, back it with Upstash Redis.
3. **Manual Steps Before/After Hosting:**
   - Set `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel Environment Variables.
   - Configure custom domain DNS (`A` -> `76.76.21.21`, `CNAME` -> `cname.vercel-dns.com`).
   - Run post-deploy checks on `securityheaders.com`, SSL Labs, and PageSpeed Insights (Lighthouse Mobile & Desktop scores could not be run locally against `localhost` without Chrome remote debugging enabled; run PageSpeed Insights on the live Vercel URL).

---

## Ready to Host: **YES**

All production build, linting, security header, API validation/sanitization, and cross-viewport Playwright E2E checks pass cleanly with zero console or layout errors.
