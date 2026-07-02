import type { Metadata } from "next";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import About from "@/components/sections/about";
import ServicesGrid from "@/components/sections/services-grid";
import Portfolio from "@/components/sections/portfolio";
import ContactCta from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Pixel Build — Websites for Local Businesses, Built Fast",
  description:
    "We build professional websites for local businesses fast and autonomously. Mobile-responsive, fast-loading, SEO-ready. Call (818) 404-8301.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <ScrollExpandMedia
      mediaType="image"
      mediaSrc="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1280&auto=format&fit=crop"
      bgImageSrc="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1920&auto=format&fit=crop"
      title="Pixel Build"
      scrollToExpand="Scroll to explore"
      textBlend
    >
      <div className="flex flex-col gap-24 md:gap-32">
        <About />
        <ServicesGrid />
        <Portfolio />
        <ContactCta />
      </div>
    </ScrollExpandMedia>
  );
}
