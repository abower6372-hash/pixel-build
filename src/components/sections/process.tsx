import { MessageSquare, PenTool, Code2, Rocket } from "lucide-react";
import Reveal, { RevealGroup, RevealItem } from "@/components/site/reveal";

const steps = [
  {
    icon: MessageSquare,
    title: "1. Discovery",
    body: "Tell us about your business, services, and goals — a short call or form is all it takes.",
  },
  {
    icon: PenTool,
    title: "2. Design",
    body: "We pick a design system suited to your industry — colors, type, and layout done right.",
  },
  {
    icon: Code2,
    title: "3. Build",
    body: "Your site gets built fast, mobile-responsive, optimized, and SEO-ready from the start.",
  },
  {
    icon: Rocket,
    title: "4. Launch",
    body: "We deploy, connect your domain, and your site goes live — usually within days.",
  },
];

export default function Process() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          How it works
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
          A fast, autonomous process from call to launch.
        </h2>
      </Reveal>

      <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <RevealItem key={step.title} className="glass-card p-6">
            <step.icon className="size-8 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-heading text-lg font-semibold">
              {step.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">{step.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
