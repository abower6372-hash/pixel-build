# Pixel Build — Build Research Log

## Step 1 — Portfolio capture

Chrome/Agent Browser was **not connected** this session, so live screenshots
could not be captured. Per the Step 1 fallback, portfolio cards use framed
browser-window mockups (CSS chrome + real site name/URL), with the live links
kept intact. Both URLs were verified live via HTTP before shipping.

| Project | URL | Status | Card treatment |
|---|---|---|---|
| Jesse Barber Shop | https://jesse-barber-shop.vercel.app | HTTP 200 ✓ | Browser-mockup frame, live link (new tab) |
| Craft Car Concepts | https://craft-car-concepts.lovable.app | HTTP 200 ✓ | Browser-mockup frame, live link (new tab) |

**Honest one-liners**
- Jesse Barber Shop — a booking-focused site for a neighborhood barbershop.
- Craft Car Concepts — a premium showcase for an automotive customization studio.

## Step 3 — Visuals (Higgsfield)

Generated with `nano_banana_pro`, keyed to the Step 2 palette (near-black base,
electric indigo `#5b5bff`, cyan `#4fd6e0`). Converted to webp via sharp.

| Asset | Use | Size |
|---|---|---|
| `hero.webp` | Homepage hero background | 60 KB |
| `accent-orb.webp` | Contact CTA glow | 8 KB |
| `accent-grid.webp` | Subtle section texture | 24 KB |

## Fallbacks used
- **Browser capture (Step 1):** unavailable → portfolio uses browser-mockup frames, live links intact.
- **Python (Step 2):** not installed → design system derived manually from the ui-ux-pro-max in-context rules instead of the search script.
