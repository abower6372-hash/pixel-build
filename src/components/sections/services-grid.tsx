"use client";

import { motion } from "framer-motion";
import { Layout, Search, Gauge, Smartphone, PenTool, LifeBuoy } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";

export const services = [
  {
    icon: Layout,
    title: "Website Design & Build",
    body: "A custom, professional site built around your business — not a generic template.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Responsive",
    body: "Every site is built and tested to look and work great on phones, tablets, and desktop.",
  },
  {
    icon: Gauge,
    title: "Speed & Performance",
    body: "Optimized images and fast-loading pages, so customers don't bounce before they see you.",
  },
  {
    icon: Search,
    title: "SEO Foundations",
    body: "Meta tags, semantic structure, and clean markup so search engines can find you.",
  },
  {
    icon: PenTool,
    title: "On-Brand Copy & Design",
    body: "Content and visuals matched to your industry and tone — professional, not off-the-shelf.",
  },
  {
    icon: LifeBuoy,
    title: "Fast Turnaround Support",
    body: "Quick iteration and responsive communication from first call to launch.",
  },
];

export default function ServicesGrid({ full = false }: { full?: boolean }) {
  const items = full ? services : services.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          What we do
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
          Everything your business site needs — nothing it doesn&apos;t.
        </h2>
      </Reveal>

      <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((service) => (
          <RevealItem key={service.title}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass-card h-full p-6"
            >
              <service.icon className="size-8 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-heading text-lg font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {service.body}
              </p>
            </motion.div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
