import HeroSection from "@/app/(website)/landing/HeroSection";
import { Modules, WhyReceipters } from "@/app/(website)/landing/Features";
import { Steps, Analytics, AppSection, Sectors } from "@/app/(website)/landing/HowItWorks";
import MissionVision from "@/app/(website)/landing/MissionVision";
import ServicesTeaser from "@/app/(website)/landing/ServicesTeaser";
import Testimonials from "@/app/(website)/landing/Testimonials";
import CallToAction from "@/app/(website)/landing/CallToAction";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Receipters - Digital Receipts and Important Documents",
  description: "Issue tax-compliant digital receipts, get contracts and forms signed online, and keep every receipt and important document safe in one searchable vault.",
  keywords: [
    "digital receipts",
    "important documents",
    "e-signatures",
    "document vault",
    "paperless receipts",
    "POS integration",
    "instant receipt delivery",
    "eco-friendly business solutions",
    "cloud receipt storage",
    "sustainable business practices"
  ],
  openGraph: {
    title: "Receipters - Digital Receipts and Important Documents",
    description: "Issue tax-compliant digital receipts, get contracts and forms signed online, and keep every receipt and important document safe in one searchable vault.",
    url: "https://www.receipters.com",
    type: "website",
    images: [
      {
        url: "/img/logo_full_w.svg",
        width: 1200,
        height: 630,
        alt: "Receipters - Digital Receipts and Important Documents",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Receipters - Digital Receipts and Important Documents",
    description: "Issue tax-compliant digital receipts, get contracts and forms signed online, and keep every receipt and important document safe in one searchable vault.",
  },
};

export default function Home() {
  return (
    <div>
      <HeroSection/>
      <Modules/>
      <MissionVision/>
      <Steps/>
      <Sectors/>
      <AppSection/>
      <WhyReceipters/>
      <Analytics/>
      <ServicesTeaser/>
      <Testimonials/>
      <CallToAction/>
    </div>
  );
}

