# THOMU — Official Personal Website

The official digital headquarters for **THOMU (George S. Thomas)** — entrepreneur, technology builder, AI orchestrator, and digital creator based in Kerala, India.

> "Dream in mind → Work in silence → Build with purpose → Leave a legacy."

---

## Architecture & Tech Stack

- **Framework:** Next.js (App Router) + React + TypeScript
- **Styling:** Tailwind CSS v4 with a custom Dark Premium Futuristic design system (`#0D0F12` deep black, `#11161D` secondary, `#151C24` surface, `#00D9FF` cyan, `#14B8A6` teal, `#D6B36A` gold)
- **3D & Motion:** Lazy-loaded Three.js WebGL 3D network visualization (`src/components/home/ThreeNetwork.tsx` with automatic SVG fallback when WebGL is unavailable), `framer-motion` (`Reveal`, `MagneticButton`, `BorderTrail`, `SpotlightCard`), and `lucide-react` icons (all respecting `prefers-reduced-motion`)
- **Content Architecture:** Strongly typed modular schemas in `src/types/content.ts` backed by structured local data in `src/data/` — designed for seamless future migration to PostgreSQL / CMS / private admin panel.

## Routes Implemented

- `/` — Home (Cinematic hero with interactive 3D wireframe canvas, particles, mouse spotlight, featured projects, My World preview, philosophy, Now preview, contact CTA)
- `/about` — Complete 7-section biography
- `/my-world` — Interactive explorer for all 12 personal & professional domains
- `/projects` & `/projects/[slug]` — Filterable portfolio of 9 initial projects with dedicated detail pages
- `/ventures` — Public overview of Nedumpurath Group / NKT Group, NKT Vessels House, Nedumpurath Towers, and NKT Charge Hub
- `/technology` — Technology & AI focus areas, separating actively used tools from learning & researching
- `/creator` — Filterable Creator Portfolio with video/design/system slots and channel links
- `/gaming` — Gaming identity, platforms, hardware interests, and future setup wishlist
- `/investing` — Financial discipline, Indian capital markets, and fintech research interests
- `/ideas` — Ideas & Innovation archive with expandable development notes
- `/journey` — Interactive timeline of verified milestones and future goals
- `/learning` — Lifelong learning platforms and development roadmap
- `/now` — Current focus, active projects, interests, exploring tech, and learning priorities
- `/insights` & `/insights/[slug]` + `/rss.xml` — Editorial publishing platform & RSS feed
- `/resources` — Curated public resource library
- `/search` — Global search results page
- `/contact` — Validated contact form backed by `/api/contact` (input sanitization, honeypot spam protection, IP rate limiting, optional webhook forwarding)
- `/privacy` — Public/private boundary and privacy policy
- `/admin` — Protected private admin foundation (disabled until `ADMIN_PASSCODE` is set)
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image` — Full SEO & social metadata

---

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Content Maintenance

All website content is cleanly separated from UI components in `src/data/`:

- `src/data/site.ts` — Identity, philosophy, navigation, social links (configure YouTube/GitHub/X URLs here when ready)
- `src/data/projects.ts` — Add, edit, or archive projects
- `src/data/world.ts` — Update the 12 My World domains
- `src/data/ventures.ts` — Public venture overviews
- `src/data/technology.ts` — Actively used vs. exploring technologies
- `src/data/creator.ts` — Creator portfolio items
- `src/data/ideas.ts` — Ideas laboratory entries
- `src/data/journey.ts` — Timeline milestones
- `src/data/now.ts` — Update your `/now` snapshot anytime

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Configure environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://thomu.in`)
   - `CONTACT_WEBHOOK_URL` (optional, server-side only)
4. Deploy. Vercel automatically detects Next.js via `vercel.json`.

---

## Future Expansion Roadmap

The codebase is structured to support:
- Private admin dashboard (protected behind auth) writing to PostgreSQL
- Integration with self-hosted Ubuntu services (THOMU Life OS, My_AI_OS, THOMU Second Brain, THOMU AI CFO, Apex Creator OS, THOMU LAB, NKT Group OS)
- AI-powered website assistant via private API routes
