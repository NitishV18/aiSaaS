import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoWall from "@/components/LogoWall";
import Features from "@/components/Features";
import Timeline from "@/components/Timeline";
import DashboardMockup from "@/components/DashboardMockup";
import UseCases from "@/components/UseCases";
import Comparison from "@/components/Comparison";
import Integrations from "@/components/Integrations";
import Security from "@/components/Security";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Prism Sovereign AI Infrastructure",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "description": "Train your business knowledge into a private AI that runs on your own infrastructure with complete ownership and enterprise-grade security.",
    "offers": {
      "@type": "Offer",
      "price": "499.00",
      "priceCurrency": "USD"
    }
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Main Page Layout */}
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <LogoWall />
        <Features />
        <Timeline />
        <DashboardMockup />
        <UseCases />
        <Comparison />
        <Integrations />
        <Security />
        <Testimonials />
        <Pricing />
        <Faq />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
