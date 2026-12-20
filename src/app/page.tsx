import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AiThatSells } from "@/components/sections/AiThatSells";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { HeroSection } from "@/components/sections/HeroSection";
import { Integrations } from "@/components/sections/Integrations";
import { ProofBar } from "@/components/sections/ProofBar";
import { RealOutcomes } from "@/components/sections/RealOutcomes";
import { Testimonials } from "@/components/sections/Testimonials";
import { TheProblem } from "@/components/sections/TheProblem";
import { TheWedge } from "@/components/sections/TheWedge";
import { WhatRupyzDoes } from "@/components/sections/WhatRupyzDoes";
import { WhoItsFor } from "@/components/sections/WhoItsFor";
import { WhyRupyz } from "@/components/sections/WhyRupyz";
import { faqs } from "@/lib/homepage-data";

export const metadata: Metadata = {
  title: {
    absolute:
      "Rupyz | AI-Powered SFA, DMS & WhatsApp Ordering for FMCG Brands in India"
  },
  description:
    "Rupyz is an AI-native GrowthOS for FMCG and consumer brands in India. SFA, DMS, WhatsApp ordering, Tally integration, AI retailer calling & outlet discovery. Trusted by 250+ brands.",
  alternates: {
    canonical: "/"
  }
};

export default function Home() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Rupyz",
    url: "https://www.rupyz.com",
    description:
      "AI-native GrowthOS for FMCG and consumer brands in India. SFA, DMS, WhatsApp ordering, and AI-powered sales automation.",
    sameAs: ["https://www.linkedin.com/company/rupyz/"]
  };

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Rupyz",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web, Android, iOS",
    description:
      "AI-powered SFA, DMS, and WhatsApp ordering platform for FMCG brands in India.",
    offers: {
      "@type": "Offer",
      category: "Enterprise SaaS"
    }
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ProofBar />
        <TheWedge />
        <AiThatSells />
        <TheProblem />
        <WhatRupyzDoes />
        <RealOutcomes />
        <WhyRupyz />
        <Integrations />
        <WhoItsFor />
        <Testimonials />
        <FinalCta />
        <Faq />
      </main>

      <Footer />
    </>
  );
}
