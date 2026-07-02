import Link from "next/link";
import { Phone, Mail, Clock } from "lucide-react";
import Reveal from "@/components/site/reveal";
import { Button } from "@/components/ui/button";

export default function ContactCta() {
  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <div className="glass-card flex flex-col items-start gap-8 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="max-w-md text-3xl font-bold md:text-4xl">
              Ready for a site that&apos;s actually finished?
            </h2>
            <p className="mt-3 max-w-md text-muted-foreground">
              Tell us about your business and we&apos;ll get back to you fast.
            </p>

            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-accent" aria-hidden="true" />
                <a href="tel:+18184048301" className="hover:text-foreground">
                  (818) 404-8301
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-accent" aria-hidden="true" />
                <a
                  href="mailto:mexkor00@gmail.com"
                  className="hover:text-foreground"
                >
                  mexkor00@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-accent" aria-hidden="true" />
                9AM–5PM, Monday–Sunday
              </li>
            </ul>
          </div>

          <Button
            render={<Link href="/contact" />}
            nativeButton={false}
            size="lg"
            className="w-full shrink-0 md:w-auto"
          >
            Start Your Project
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
