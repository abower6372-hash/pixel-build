import type { Metadata } from "next";
import { Phone, Mail, Clock } from "lucide-react";
import PageHeader from "@/components/site/page-header";
import ContactForm from "@/components/sections/contact-form";
import Reveal from "@/components/site/reveal";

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
        title="Let's build your site."
        body="Reach out and we'll get back to you fast — usually the same day."
        imageSrc="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1920&auto=format&fit=crop"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_1.4fr] md:py-32">
        <Reveal>
          <h2 className="font-heading text-2xl font-semibold">
            Get in touch
          </h2>
          <ul className="mt-6 space-y-4 text-muted-foreground">
            <li className="flex items-center gap-3">
              <Phone className="size-5 text-accent" aria-hidden="true" />
              <a href="tel:+18184048301" className="hover:text-foreground">
                (818) 404-8301
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-5 text-accent" aria-hidden="true" />
              <a
                href="mailto:mexkor00@gmail.com"
                className="hover:text-foreground"
              >
                mexkor00@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="size-5 text-accent" aria-hidden="true" />
              9AM–5PM, Monday–Sunday
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </>
  );
}
