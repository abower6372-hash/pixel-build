"use client";

import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Reveal from "@/components/site/reveal";
import { faq } from "@/content/copy";

export default function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 md:py-32">
      <Reveal className="text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-accent">
          {faq.eyebrow}
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight md:text-4xl">
          {faq.title}
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <Accordion className="glass-card px-6" defaultValue={[]}>
          {faq.items.map((item, i) => (
            <AccordionItem key={item.q} value={`item-${i}`}>
              <AccordionTrigger className="py-5 text-base font-semibold">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>{item.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
