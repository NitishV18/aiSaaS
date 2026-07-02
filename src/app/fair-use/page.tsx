import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Scale, ArrowLeft } from "lucide-react";

export default function FairUsePage() {
  return (
    <>
      <Navbar />
      
      <main className="flex-1 w-full bg-white pt-32 pb-24 px-6 relative select-none">
        <div className="max-w-3xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <a href="/" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors">
              <ArrowLeft className="h-3 w-3" /> Back to Home
            </a>
            <div className="flex items-center gap-3">
              <Scale className="h-8 w-8 text-slate-900" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Fair Use Policy
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm">Last updated: July 02, 2026</p>
          </div>

          <hr className="border-slate-100" />

          {/* Policy Text */}
          <div className="space-y-8 text-sm text-slate-650 leading-relaxed font-medium">
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">1. Usage Guidelines</h2>
              <p>
                Our licenses provide unlimited queries locally. However, you agree not to utilize the Software to execute DDoS pipelines, scrape external websites maliciously, distribute spam messages via WhatsApp integration, or run scripts designed to reverse engineer our proprietary optimization pipelines.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">2. Model Ingest Limitations</h2>
              <p>
                You may not train the local models on material that violates local copyrights, trademark protections, or illegal digital contents in any compliance region.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
