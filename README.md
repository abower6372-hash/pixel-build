# Pixel Build

Marketing site for Pixel Build — professional websites for local businesses, built fast.

- **Phone:** (818) 404-8301
- **Email:** mexkor00@gmail.com
- **Hours:** 9AM–5PM, Monday–Sunday

## Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS v4
- shadcn/ui (Base UI primitives)
- Framer Motion
- lucide-react icons

## Structure

```
src/
  app/            routes: / (home), /services, /contact
  components/
    ui/           shadcn components + scroll-expansion-hero
    sections/     page sections (about, services, portfolio, contact form, process)
    site/         navbar, footer, page header, scroll-reveal helpers
  lib/            utils
public/           static assets
```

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
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree form endpoint for the `/contact` page form. Sign up at [formspree.io](https://formspree.io), create a form, and paste its endpoint (e.g. `https://formspree.io/f/xyzabc123`). Without it, the contact form shows an error and falls back to phone/email. |

`.env.local` is git-ignored and never committed.

## Build

```bash
npm run build
```

## Deploy

Deploys via Vercel, connected to this repo's `main` branch.
