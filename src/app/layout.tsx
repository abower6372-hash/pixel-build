import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pixel-build.vercel.app"),
  title: {
    default: "Pixel Build — Websites for Local Businesses, Built Fast",
    template: "%s | Pixel Build",
  },
  description:
    "Pixel Build designs and ships professional websites for local businesses, fast and autonomously. Call (818) 404-8301 or email mexkor00@gmail.com.",
  keywords: [
    "web design",
    "local business website",
    "website builder",
    "small business web design",
    "fast website development",
  ],
  openGraph: {
    title: "Pixel Build — Websites for Local Businesses, Built Fast",
    description:
      "We build professional websites for local businesses fast and autonomously.",
    type: "website",
    locale: "en_US",
    siteName: "Pixel Build",
    url: "/",
    images: [
      {
        url: "/media/hero.webp",
        width: 1600,
        height: 900,
        alt: "Pixel Build — websites for local businesses, built fast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel Build — Websites for Local Businesses, Built Fast",
    description:
      "We build professional websites for local businesses fast and autonomously.",
    images: ["/media/hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: siteConfig.shortDescription,
  url: siteConfig.url,
  telephone: siteConfig.phone.href.replace("tel:", ""),
  email: siteConfig.email.display,
  image: `${siteConfig.url}/media/hero.webp`,
  priceRange: "$$",
  openingHours: siteConfig.hours.schema,
  areaServed: "United States",
  serviceType: "Website design and development for local businesses",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
