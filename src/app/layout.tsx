import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";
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
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixel Build — Websites for Local Businesses, Built Fast",
    description:
      "We build professional websites for local businesses fast and autonomously.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
