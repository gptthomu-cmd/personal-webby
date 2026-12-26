# Deployment & Operations Guide

## 1. GitHub & Vercel Workflow
- **Repository**: `https://github.com/gptthomu-cmd/personal-webby` (`main` branch)
- **Hosting**: Vercel (Framework preset: Next.js, configured via `vercel.json`)
- **Deploy Trigger**: Every push to `main` automatically builds and deploys to Vercel once the GitHub repository is linked in Vercel Project Settings.

## 2. Environment Variables (Vercel Project Settings)
Configure these optional variables in Vercel (`Settings -> Environment Variables`):

- `NEXT_PUBLIC_SITE_URL`: `https://georgesthomas.in`
- `RESEND_API_KEY`: Resend API key for forwarding Contact Form inquiries
- `CONTACT_TO_EMAIL`: `georgesthomasnedumpurath@gmail.com`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY`: Optional Cloudflare Turnstile anti-spam verification
- `NEXT_PUBLIC_CF_BEACON_TOKEN`: Optional cookieless Cloudflare Web Analytics token
- `GEMINI_API_KEY`: Optional Gemini API key for `/api/assistant`
- `ADMIN_PASSCODE` & `ADMIN_SESSION_SECRET`: Optional private `/admin` console lock
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`: Optional Google Search Console meta verification

## 3. Domain & Redirects
- Primary canonical domain: `https://georgesthomas.in`
- Secondary domain (`georgesthomas.com`): Configure a permanent `301` redirect to `https://georgesthomas.in` in Vercel Domains or Cloudflare Bulk Redirects.

## 4. Pre-Deploy Verification
```powershell
npx tsc --noEmit
npm run lint
npm run build
```
