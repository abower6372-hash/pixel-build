/**
 * Single source of truth for all public Pixel Build business information.
 * Import from here everywhere — never hardcode phone/email/hours in components.
 * Secrets (API keys, Formspree IDs) live in .env.local, NOT here.
 */

const phoneDigits = "8184048301";

export const siteConfig = {
  name: "Pixel Build",
  shortDescription:
    "Professional websites for local businesses — built fast, delivered autonomously.",
  url: "https://pixel-build.vercel.app",

  phone: {
    display: "(818) 404-8301",
    href: `tel:+1${phoneDigits}`,
  },

  email: {
    display: "mexkor00@gmail.com",
    href: "mailto:mexkor00@gmail.com",
  },

  hours: {
    display: "9AM – 5PM, Monday – Sunday",
    // Schema.org openingHours shorthand: all week
    schema: "Mo-Su 09:00-17:00",
  },

  // Remote studio — intentionally no physical address or map.
  location: "Remote studio · Los Angeles, CA",

  portfolio: [
    {
      name: "Jesse Barber Shop",
      href: "https://jesse-barber-shop.vercel.app",
      blurb:
        "A booking-focused site for a neighborhood barbershop — bold, editorial, and built to turn visitors into appointments.",
    },
    {
      name: "Craft Car Concepts",
      href: "https://craft-car-concepts.lovable.app",
      blurb:
        "A moody, premium showcase for an automotive customization studio, built to let the work speak for itself.",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
