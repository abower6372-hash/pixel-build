import Link from "next/link";
import { Mail, Phone, Clock, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <span className="font-heading text-lg font-bold tracking-tight">
              Pixel<span className="text-gradient">Build</span>
            </span>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {siteConfig.shortDescription}
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="size-3.5 text-accent" aria-hidden="true" />
              {siteConfig.location}
            </p>
          </div>

          <div className="text-sm">
            <h3 className="font-heading font-semibold">Contact</h3>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <Phone className="size-4 text-accent" aria-hidden="true" />
                <a href={siteConfig.phone.href} className="hover:text-foreground">
                  {siteConfig.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 text-accent" aria-hidden="true" />
                <a href={siteConfig.email.href} className="hover:text-foreground">
                  {siteConfig.email.display}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="size-4 text-accent" aria-hidden="true" />
                {siteConfig.hours.display}
              </li>
            </ul>
          </div>

          <div className="text-sm">
            <h3 className="font-heading font-semibold">Site</h3>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-foreground">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
