"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Clock } from "lucide-react";
import Reveal from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { contactCta } from "@/content/copy";

export default function ContactCta() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <div className="glass-card relative overflow-hidden p-8 md:p-14">
          {/* Ambient glow accent (Higgsfield) */}
          <Image
            src="/media/accent-orb.webp"
            alt=""
            width={520}
            height={520}
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 w-[420px] max-w-none opacity-60 md:opacity-80"
          />

          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-widest text-accent">
                {contactCta.eyebrow}
              </p>
              <h2 className="mt-3 max-w-md font-heading text-3xl font-bold tracking-tight md:text-4xl">
                {contactCta.title}
              </h2>
              <p className="mt-3 max-w-md text-muted-foreground">
                {contactCta.subtitle}
              </p>

              <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="size-4 text-accent" aria-hidden="true" />
                  <a
                    href={siteConfig.phone.href}
                    className="hover:text-foreground"
                  >
                    {siteConfig.phone.display}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="size-4 text-accent" aria-hidden="true" />
                  <a
                    href={siteConfig.email.href}
                    className="hover:text-foreground"
                  >
                    {siteConfig.email.display}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="size-4 text-accent" aria-hidden="true" />
                  {siteConfig.hours.display}
                </li>
              </ul>
            </div>

            <Button
              render={<Link href="/contact" />}
              nativeButton={false}
              size="lg"
              className="h-12 w-full shrink-0 px-6 text-base md:w-auto"
            >
              Start Your Project
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
