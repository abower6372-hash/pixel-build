import type { Metadata } from "next";
import PageHeader from "@/components/site/page-header";
import ServicesGrid from "@/components/sections/services-grid";
import Process from "@/components/sections/process";
import Faq from "@/components/sections/faq";
import ContactCta from "@/components/sections/contact-cta";
import { servicesPage } from "@/content/copy";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design & build, domain and hosting setup, launch-ready SEO basics, and updates after launch for local businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title={servicesPage.title}
        body={servicesPage.intro}
      />

      <ServicesGrid showHeading={false} />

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
