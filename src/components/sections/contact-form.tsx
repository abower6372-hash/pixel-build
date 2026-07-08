"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success" | "error";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "";
const FORMSPREE_ENDPOINT = FORMSPREE_ID
  ? `https://formspree.io/f/${FORMSPREE_ID}`
  : "";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    // Fallback path: no Formspree configured → open a prefilled email.
    if (!FORMSPREE_ENDPOINT) {
      const name = String(data.get("name") ?? "");
      const email = String(data.get("email") ?? "");
      const business = String(data.get("business") ?? "");
      const phone = String(data.get("phone") ?? "");
      const message = String(data.get("message") ?? "");
      const subject = encodeURIComponent(
        `New project inquiry${business ? ` — ${business}` : ""}`
      );
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nBusiness: ${business}\nPhone: ${phone}\n\n${message}`
      );
      window.location.href = `${siteConfig.email.href}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card flex flex-col items-center gap-3 p-10 text-center"
      >
        <CheckCircle2 className="size-10 text-accent" aria-hidden="true" />
        <h3 className="font-heading text-xl font-semibold">Message sent</h3>
        <p className="text-sm text-muted-foreground">
          Thanks for reaching out — we&apos;ll get back to you shortly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-5 p-8" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">
            Name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="email">
            Email <span className="text-destructive">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-2"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="business">Business name</Label>
        <Input id="business" name="business" type="text" className="mt-2" />
      </div>

      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="mt-2"
        />
      </div>

      <div>
        <Label htmlFor="message">
          What do you need? <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2"
          placeholder="Tell us about your business and what you're looking for."
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Send Message"
        )}
      </Button>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            aria-live="polite"
            className="flex items-center gap-2 text-sm text-destructive"
          >
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            Something went wrong sending your message. Please call{" "}
            <a href={siteConfig.phone.href} className="underline">
              {siteConfig.phone.display}
            </a>{" "}
            or email{" "}
            <a href={siteConfig.email.href} className="underline">
              {siteConfig.email.display}
            </a>{" "}
            instead.
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
