"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";
import { siteConfig } from "@/lib/site-config";

function hostOf(href: string) {
  try {
    return new URL(href).host;
  } catch {
    return href;
  }
}

export default function Portfolio() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll-linked: heading and cards drift on their own axes as the section passes.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], ["30px", "-30px"]);

  return (
    <section
      id="work"
      ref={ref}
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <motion.div style={reduce ? undefined : { y: headingY }}>
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Recent work
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
            Sites we&apos;ve shipped for local businesses.
          </h2>
        </Reveal>
      </motion.div>

      <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2">
        {siteConfig.portfolio.map((p) => (
          <RevealItem key={p.name}>
            <motion.a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial="rest"
              whileHover="hover"
              whileFocus="hover"
              animate="rest"
              className="glass-card block overflow-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              aria-label={`${p.name} — open live site in a new tab`}
            >
              {/* Browser-window mockup */}
              <div className="border-b border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-3 px-4 py-3">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="size-3 rounded-full bg-white/15" />
                    <span className="size-3 rounded-full bg-white/15" />
                    <span className="size-3 rounded-full bg-white/15" />
                  </div>
                  <div className="flex-1 truncate rounded-md bg-black/40 px-3 py-1 text-center text-xs text-muted-foreground">
                    {hostOf(p.href)}
                  </div>
                </div>
              </div>

              {/* Stylized "screen" — brand plate, not a claimed screenshot */}
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklch,var(--primary),transparent_75%),transparent_55%),radial-gradient(circle_at_80%_90%,color-mix(in_oklch,var(--accent),transparent_80%),transparent_50%)]">
                <motion.span
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
                  transition={{ type: "spring", stiffness: 250, damping: 22 }}
                  className="text-gradient px-6 text-center font-heading text-2xl font-bold md:text-3xl"
                >
                  {p.name}
                </motion.span>
              </div>

              <div className="flex items-start justify-between gap-4 p-6">
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.blurb}
                  </p>
                </div>
                <motion.div
                  variants={{ rest: { x: 0, y: 0 }, hover: { x: 3, y: -3 } }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <ArrowUpRight
                    className="size-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                </motion.div>
              </div>
            </motion.a>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
