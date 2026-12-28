<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# George S. Thomas (`georgesthomas.in`) — Architecture & Standards

## Design Tokens
- **Canvas Background:** `#050507` (deep obsidian near-black)
- **Liquid Glass Surface:** `bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]`
- **Hover Border:** `rgba(255, 255, 255, 0.22)` with cursor-following radial spotlight and max `3deg` 3D tilt (disabled on touch & `prefers-reduced-motion`).
- **Text Hierarchy:** `#F5F5F7` (primary), `#8E8E93` (secondary), `#52525B` (muted/metadata)
- **Accents:** `#38BDF8` (electric cyan) & `#E2E8F0` (specular silver)
- **Typography:** `Geist`, `Geist_Mono`, `Noto_Sans_Malayalam` (`next/font/google`)

## Strict Exclusions
- NO face photo, avatar, or portrait anywhere on the site.
- NO fake desktop OS UI (no macOS traffic lights, dock, or draggable windows).
- NO command palette (`Cmd+K`) or modal search bar clutter.
- NO intrusive cookie banners (cookieless analytics only via `@vercel/analytics` + optional Cloudflare Web Analytics).
- NO gaudy neon/cyberpunk gradients or floating rainbow blobs.

## Bilingual Dictionary Structure (`src/data/site-content.ts`)
- Centralized `SiteContent` dictionary supporting `en` (default SSR) and `ml` (`മലയാളം`), persisted in `localStorage` via `LanguageProvider` (`src/context/LanguageContext.tsx`).
- Covers Navbar, Hero, Ventures & Detail Drawers, Systems, Creative Lab, Now/Changelog, Setup Shelf, Timeline, Principles, Contact Form, Footer, `404`, and `/privacy`.

## Verification Commands
```powershell
npx tsc --noEmit
npm run lint
npm run build
```

---

# THOMU Workspace Charter

This repository is part of the THOMU ecosystem. Follow the global THOMU Engineering Charter (`~/.gemini/AGENTS.md`) and the workspace rules in `.agents/rules/`.

## First Action
Inspect the repository before proposing a stack or making changes. Read manifests, lockfiles, existing architecture, database schema, tests, environment examples, deployment files, Git status, and all applicable instructions.

## Scope & Delivery
- Work only in the folders attached to the current Antigravity Project unless explicitly authorized.
- Preserve unrelated work and existing architecture.
- Define observable acceptance criteria, implement in small increments, verify actual behavior, and report evidence.
- Update documentation when setup, architecture, data model, API, or operations change.
- Never push secrets, alter production billing/DNS, or claim an unconfigured integration is connected.
