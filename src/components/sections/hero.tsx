"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Phone, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero } from "@/content/copy";
import { siteConfig } from "@/lib/site-config";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 200, damping: 22 },
  },
};

const fade: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll-linked parallax: background drifts slower than the page.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92vh] items-center overflow-hidden"
    >
      {/* Generated hero background (Higgsfield) */}
      <motion.div
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/media/hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        {/* Legibility scrim — darkest on the left where the text sits */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </motion.div>

      <motion.div
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        className="mx-auto w-full max-w-6xl px-6 py-24"
      >
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={fade}
            className="text-sm font-medium uppercase tracking-widest text-accent"
          >
            {hero.eyebrow}
          </motion.p>

          <h1 className="mt-5 max-w-3xl font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {hero.titleWords.map((w, i) => (
              <motion.span
                key={i}
                variants={word}
                className="mr-[0.28em] inline-block"
              >
                {i === hero.titleWords.length - 1 ? (
                  <span className="text-gradient">{w}</span>
                ) : (
                  w
                )}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={fade}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            {hero.subtitle}
          </motion.p>

          <motion.div
            variants={fade}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              size="lg"
              render={<a href={siteConfig.phone.href} />}
              nativeButton={false}
              className="h-12 gap-2 px-6 text-base"
            >
              <Phone className="size-4" aria-hidden="true" />
              {hero.primaryCta}
            </Button>
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/#work" />}
              nativeButton={false}
              className="h-12 px-6 text-base"
            >
              {hero.secondaryCta}
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: reduce ? 0 : 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-muted-foreground"
        >
          <ArrowDown className="size-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
