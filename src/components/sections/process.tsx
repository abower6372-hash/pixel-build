"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { PhoneCall, Hammer, Rocket, type LucideIcon } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";
import { process } from "@/content/copy";

const icons: LucideIcon[] = [PhoneCall, Hammer, Rocket];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  // Progress line grows from 0 → full as the section scrolls through view.
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          {process.eyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
          {process.title}
        </h2>
      </Reveal>

      <div ref={ref} className="relative mt-14">
        {/* Connecting track */}
        <div
          className="absolute left-6 top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-white/10 md:block"
          aria-hidden="true"
        >
          <motion.div
            style={{ scaleX: reduce ? 1 : lineScale }}
            className="h-full origin-left bg-gradient-to-r from-primary to-accent"
          />
        </div>

        <RevealGroup className="grid gap-10 md:grid-cols-3 md:gap-8">
          {process.steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <RevealItem key={step.number} className="relative">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-background text-primary shadow-[0_0_0_6px_var(--background)]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-heading text-sm font-semibold text-accent">
                    {step.number}
                  </span>
                  <h3 className="font-heading text-xl font-semibold">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
