"use client";

import { motion } from "framer-motion";
import { Layout, Globe, Search, RefreshCw, type LucideIcon } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";
import { services } from "@/content/copy";

const icons: LucideIcon[] = [Layout, Globe, Search, RefreshCw];

export default function ServicesGrid({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      {showHeading && (
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            {services.eyebrow}
          </p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl font-bold tracking-tight md:text-4xl">
            {services.title}
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            {services.subtitle}
          </p>
        </Reveal>
      )}

      <RevealGroup
        className={`grid gap-6 sm:grid-cols-2 ${showHeading ? "mt-12" : ""}`}
      >
        {services.items.map((service, i) => {
          const Icon = icons[i % icons.length];
          return (
            <RevealItem key={service.title}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass-card h-full p-7"
              >
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
