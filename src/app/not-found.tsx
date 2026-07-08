import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-24 text-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--primary),transparent_78%),transparent_65%)] blur-2xl"
      />
      <div className="relative">
        <p className="text-gradient font-heading text-7xl font-bold md:text-8xl">
          404
        </p>
        <h1 className="mt-4 font-heading text-2xl font-semibold md:text-3xl">
          This page went off the grid.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            render={<Link href="/" />}
            nativeButton={false}
            size="lg"
            className="h-12 gap-2 px-6 text-base"
          >
            <Home className="size-4" aria-hidden="true" />
            Back home
          </Button>
          <Button
            variant="outline"
            render={<a href={siteConfig.phone.href} />}
            nativeButton={false}
            size="lg"
            className="h-12 gap-2 px-6 text-base"
          >
            <Phone className="size-4" aria-hidden="true" />
            {siteConfig.phone.display}
          </Button>
        </div>
      </div>
    </section>
  );
}
