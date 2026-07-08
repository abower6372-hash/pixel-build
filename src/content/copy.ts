/**
 * All final site copy lives here — write once, import everywhere.
 * Rule: nothing invented. No fake client counts, years in business, awards,
 * or testimonials. Pixel Build is new; we sell on speed, autonomy, and two
 * real shipped builds.
 */

export const hero = {
  eyebrow: "Web studio for local business",
  title: "Websites that go live fast.",
  titleWords: ["Websites", "that", "go", "live", "fast."],
  subtitle:
    "Pixel Build designs and ships professional websites for local businesses — built fast, delivered autonomously. No agency runaround, no months of waiting.",
  primaryCta: "Call (818) 404-8301",
  secondaryCta: "See the work",
} as const;

export const about = {
  eyebrow: "Who we are",
  title: "A studio built for speed.",
  paragraphs: [
    "Pixel Build is a remote web studio focused on one thing: getting local businesses a website they're proud of, without the drawn-out timelines and bloated quotes. We handle design, build, and launch end to end.",
    "We work fast because our process is automated where it counts and hands-on where it matters. You describe your business; we turn it into a fast, mobile-ready site that's live and working for you — usually in days, not months.",
  ],
} as const;

export const services = {
  eyebrow: "What we do",
  title: "Everything you need to get online.",
  subtitle:
    "One studio for the whole build — from first pixel to a live, searchable site.",
  items: [
    {
      title: "Website Design & Build",
      description:
        "A custom, mobile-responsive site designed around your business and built to load fast on every device.",
    },
    {
      title: "Domain & Hosting Setup",
      description:
        "We handle the technical side — connecting your domain, configuring hosting, and getting everything deployed and secure.",
    },
    {
      title: "Launch-Ready SEO Basics",
      description:
        "Every site ships with the fundamentals search engines look for: clean metadata, fast load times, and a proper sitemap.",
    },
    {
      title: "Updates & Edits After Launch",
      description:
        "Need to change hours, add a service, or swap a photo? We keep your site current after it goes live.",
    },
  ],
} as const;

export const process = {
  eyebrow: "How it works",
  title: "Three steps to live.",
  steps: [
    {
      number: "01",
      title: "Call",
      description:
        "Tell us about your business, your services, and what you want your site to do. That's all we need to start.",
    },
    {
      number: "02",
      title: "Build",
      description:
        "We design and build your site fast — copy, layout, images, and the technical setup, handled for you.",
    },
    {
      number: "03",
      title: "Live",
      description:
        "We deploy it, connect your domain, and hand you a fast, mobile-ready site that's ready for customers.",
    },
  ],
} as const;

export const faq = {
  eyebrow: "Questions",
  title: "Good to know.",
  items: [
    {
      q: "How much does a website cost?",
      a: "It depends on the size and scope of your site. We keep pricing straightforward and quote you up front after a quick call — no surprises, no hidden fees.",
    },
    {
      q: "How fast can my site be live?",
      a: "Most local-business sites go live in a matter of days, not weeks or months. Timeline depends on how quickly you can share your business details and any photos.",
    },
    {
      q: "What do you need from me?",
      a: "Your business name, what you offer, your contact details, and any photos or branding you already have. If you don't have images, we'll sort out visuals as part of the build.",
    },
    {
      q: "Can I make edits after launch?",
      a: "Yes. We offer updates and edits after your site is live — hours, services, photos, new pages. Your site stays current as your business changes.",
    },
    {
      q: "Who owns the website?",
      a: "You do. It's your site, your domain, and your content. We build it for you and hand it over — you're never locked in.",
    },
  ],
} as const;

export const contactCta = {
  eyebrow: "Ready when you are",
  title: "Let's get your business online.",
  subtitle:
    "Call or email and we'll get started. Most projects go from first call to live site in days.",
} as const;

export const servicesPage = {
  title: "Services",
  intro:
    "Everything it takes to get your business a fast, professional website — handled by one studio, start to finish.",
} as const;

export const contactPage = {
  title: "Contact",
  intro:
    "The fastest way to start is a call. Prefer to write? Use the form or email us directly — we read every message.",
} as const;
