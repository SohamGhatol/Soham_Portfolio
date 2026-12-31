# Soham Nilesh Ghatol — Portfolio

Personal developer portfolio built with **Next.js 14 (App Router)**, **React 18**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis**.

## Local Development & Verification

```bash
# Install dependencies
npm install

# Run development server (hot reload)
npm run dev

# Build production bundle & start production server
npm run build
npm run start

# Run full verification (ESLint + Production Build + Playwright E2E)
npm run check
```

## Environment Variables

Copy `.env.example` to `.env.local` for local testing, or configure in your hosting dashboard:

- `NEXT_PUBLIC_SITE_URL`: Canonical site URL (e.g. `https://sohamghatol.dev`)
- `RESEND_API_KEY`: Optional server-side Resend API key for `/api/contact` email delivery
- `CONTACT_TO_EMAIL`: Destination email address for contact form submissions
- `CONTACT_FROM_EMAIL`: Verified sender address for Resend

## Deployment (Recommended: Vercel)

1. Push the repository to GitHub (excluding `.env*`, `node_modules`, `.next`).
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) under **Project Settings → Environment Variables**.
4. Deploy — [vercel.json](vercel.json) automatically applies security headers (CSP, HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) and static asset caching.

### Custom Domain & DNS Setup

1. In Vercel: **Project Settings → Domains → Add** your domain (e.g. `sohamghatol.dev` and `www.sohamghatol.dev`).
2. At your DNS registrar:
   - Apex domain (`@`): add an `A` record pointing to `76.76.21.21`.
   - `www` subdomain: add a `CNAME` record pointing to `cname.vercel-dns.com`.
3. Wait for SSL certificate provisioning (automatic via Let's Encrypt).

## Post-Deploy Checklist

- [ ] Verify security headers at https://securityheaders.com
- [ ] Verify TLS/SSL grade at https://www.ssllabs.com/ssltest/
- [ ] Run Mobile & Desktop audits at https://pagespeed.web.dev/
- [ ] Test `/api/contact` submission, PDF resume download, and navigation on a physical mobile device
