# Pixel Build

Marketing site for Pixel Build — professional websites for local businesses, built fast.

- **Phone:** (818) 404-8301
- **Email:** mexkor00@gmail.com
- **Hours:** 9AM–5PM, Monday–Sunday
- **Live:** https://pixel-build.vercel.app

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack)
- Tailwind CSS v4
- shadcn/ui (Base UI primitives)
- Framer Motion
- lucide-react icons

## Structure

```
content/            research log (build notes, fallbacks)
src/
  app/              routes: / (home), /services, /contact
                    + sitemap.ts, robots.ts, not-found.tsx
  components/
    ui/             shadcn/Base UI primitives
    sections/       hero, about, services, portfolio, process, faq, contact
    site/           navbar, footer, page header, scroll-reveal helpers
  content/          copy.ts — all site copy in one place
  lib/              site-config.ts (public business info), utils
public/media/       generated hero + accent visuals (webp)
```

All public business info lives in `src/lib/site-config.ts`; all copy in
`src/content/copy.ts`. Import from those — never hardcode.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | *(Optional)* Formspree form ID for the `/contact` form (the part after `/f/`). Without it, the form falls back to opening a prefilled email. |

`.env.local` is git-ignored and never committed.

## Build

```bash
npm run build
```

## Deploy

Deploys via Vercel, connected to this repo's `main` branch.
