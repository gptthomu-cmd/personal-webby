# THOMU Digital Headquarters — System Architecture

## 1. Layer Separation
The THOMU ecosystem enforces strict separation between public and private layers:

- **Public Layer (`georgesthomas.in`)**: Public identity, Nedumpurath Group venture overview (NKT Charge Hub, Nedumpurath Towers, NKT Vessels House, Thomonson Warehouse), project directory, THOMU LAB, AI Ecosystem conceptual blueprint, Journal, Now, and Contact.
- **Personal Systems Layer (Private / Self-Hosted)**: THOMU Life OS, THOMU Second Brain, Apex Creator OS. Never exposed directly to public endpoints.
- **Financial Systems Layer (Private)**: `nkt-fin-os` & THOMU AI CFO (double-entry ledgers, Five Pockets cash-flow architecture). Zero public API access.
- **Business Operations Layer (Private)**: Internal NKT Group dashboards, contracts, and vendor operations.
- **Intelligence Layer (Hybrid / Isolated)**: THOMU AI Core, Ubuntu Server 24.04 LTS homelab (Ollama, Open WebUI, n8n, Tailscale, Cloudflare Tunnels).

## 2. Technology Stack
- **Framework**: Next.js 16.5 (App Router, Turbopack), React 19, TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4 + Liquid Glass design tokens (`#050507`, `#0D0F12`, `#38BDF8`, `#00D9FF`)
- **3D & Motion**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Motion (`motion/react`), Lenis
- **Validation & Security**: `zod`, strict CSP + HSTS + `X-Frame-Options: DENY` headers in `next.config.ts`, honeypot + optional Cloudflare Turnstile + rate limiting

## 3. Future Integration Boundaries
- **THOMU Life OS / Second Brain**: Future read-only public status sync via signed webhook or static build-time snapshot.
- **THOMU AI Core**: Public `/api/assistant` endpoint uses `GEMINI_API_KEY` grounded strictly in verified public files (`src/data/`). Never connects to private financial or personal databases.
- **CMS / Admin**: `/admin` gated behind `ADMIN_PASSCODE` + HMAC `HttpOnly` cookie, ready for optional PostgreSQL persistence when dynamic editing is needed.

## 4. Content Governance & Visibility Classification
Every content model supports `VisibilityLevel = "Public" | "Private" | "Internal" | "Draft" | "Archived"` (defined in `src/types/content.ts`).
- Only `Public` entries are rendered on public routes or indexed in `sitemap.xml` / `llms.txt`.
- Personal family details, private NKT operational records, and private financial data are never published without explicit review.
