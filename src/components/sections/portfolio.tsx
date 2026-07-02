"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";

const projects = [
  {
    name: "Jesse Barber Shop",
    blurb: "Local barbershop site with booking-focused layout and a bold, editorial feel.",
    href: "https://jesse-barber-shop.vercel.app",
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Craft Car Concepts",
    blurb: "Automotive customization studio site showcasing builds with a moody, premium look.",
    href: "https://craft-car-concepts.lovable.app",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function Portfolio() {
  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Recent work
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
          Sites we&apos;ve shipped for local businesses.
        </h2>
      </Reveal>

      <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <RevealItem key={p.name}>
            <motion.a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial="rest"
              whileHover="hover"
              animate="rest"
              className="glass-card block overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <motion.div
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                  transition={{ type: "spring", stiffness: 250, damping: 25 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={p.image}
                    alt={`${p.name} project cover`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              </div>
              <div className="flex items-center justify-between p-6">
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {p.blurb}
                  </p>
                </div>
                <motion.div
                  variants={{
                    rest: { x: 0, y: 0 },
                    hover: { x: 3, y: -3 },
                  }}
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
    </div>
  );
}
