import { Zap, Bot, ShieldCheck } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";

const stats = [
  {
    icon: Zap,
    title: "Live in days, not months",
    body: "Our build pipeline gets a professional site in front of customers fast — no months-long agency timelines.",
  },
  {
    icon: Bot,
    title: "Built autonomously",
    body: "From design system to deployment, Pixel Build runs a streamlined, largely automated process end to end.",
  },
  {
    icon: ShieldCheck,
    title: "Professional, every time",
    body: "Mobile-responsive, fast-loading, SEO-ready sites — the fundamentals done right on every project.",
  },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          Who we are
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
          Local businesses deserve a website that works as hard as they do.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Pixel Build exists for the local business without a website — or
          with one that&apos;s holding them back. We design and ship fast,
          professional, mobile-ready sites, built with speed and precision.
        </p>
      </Reveal>

      <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
        {stats.map((s) => (
          <RevealItem key={s.title} className="glass-card p-6">
            <s.icon className="size-8 text-accent" aria-hidden="true" />
            <h3 className="mt-4 font-heading text-lg font-semibold">
              {s.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
