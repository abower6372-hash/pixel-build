"use client";

import { Zap, Bot, KeyRound } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";
import { about } from "@/content/copy";

const points = [
  {
    icon: Zap,
    title: "Live in days",
    body: "Not months. We move fast without cutting the corners that matter.",
  },
  {
    icon: Bot,
    title: "Built autonomously",
    body: "An automated build process means less back-and-forth and a faster launch.",
  },
  {
    icon: KeyRound,
    title: "You own it",
    body: "Your site, your domain, your content — handed over, never locked in.",
  },
];

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            {about.eyebrow}
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
            {about.title}
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <RevealGroup className="flex flex-col justify-center gap-4">
          {points.map(({ icon: Icon, title, body }) => (
            <RevealItem key={title}>
              <div className="glass-card flex gap-4 p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{body}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
