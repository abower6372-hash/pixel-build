import type { Metadata } from "next";
import PageHeader from "@/components/site/page-header";
import ServicesGrid from "@/components/sections/services-grid";
import Process from "@/components/sections/process";
import ContactCta from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, mobile-responsive builds, SEO foundations, and fast turnaround support for local businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything you need for a professional web presence."
        body="From first design to launch day, Pixel Build handles the full site build — fast, mobile-ready, and SEO-friendly."
        imageSrc="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1920&auto=format&fit=crop"
      />

      <div className="px-6 py-24 md:py-32">
        <ServicesGrid full />
      </div>

      <Process />

      <div className="px-6 pb-24 md:pb-32">
        <ContactCta />
      </div>
    </>
  );
}
