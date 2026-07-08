import type { Metadata } from "next";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import ServicesGrid from "@/components/sections/services-grid";
import Portfolio from "@/components/sections/portfolio";
import Process from "@/components/sections/process";
import Faq from "@/components/sections/faq";
import ContactCta from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <div className="border-t border-white/5">
        <ServicesGrid />
      </div>
      <div className="border-t border-white/5">
        <Portfolio />
      </div>
      <div className="border-t border-white/5">
        <Process />
      </div>
      <div className="border-t border-white/5">
        <Faq />
      </div>
      <div className="border-t border-white/5">
        <ContactCta />
      </div>
    </>
  );
}
