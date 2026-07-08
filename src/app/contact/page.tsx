import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import ContactForm from "@/components/sections/contact-form";
import Reveal from "@/components/site/reveal";
import { siteConfig } from "@/lib/site-config";
import { contactPage } from "@/content/copy";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pixel Build — call (818) 404-8301, email mexkor00@gmail.com, or send a message. Open 9AM–5PM, Monday–Sunday.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={contactPage.title}
        body={contactPage.intro}
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr] md:py-32">
        <Reveal>
          <h2 className="font-heading text-2xl font-semibold">Get in touch</h2>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            <li className="flex items-center gap-3">
              <Phone className="size-5 text-accent" aria-hidden="true" />
              <a href={siteConfig.phone.href} className="hover:text-foreground">
                {siteConfig.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 text-accent" aria-hidden="true" />
              <a href={siteConfig.email.href} className="hover:text-foreground">
                {siteConfig.email.display}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-5 text-accent" aria-hidden="true" />
              {siteConfig.hours.display}
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="size-5 text-accent" aria-hidden="true" />
              {siteConfig.location}
            </li>
          </ul>

          <div className="glass-card mt-8 p-5 text-sm text-muted-foreground">
            Prefer to talk? Calling is the fastest way to get started — most
            projects go from first call to live site in days.
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </>
  );
}
