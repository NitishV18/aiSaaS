import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AlertCircle, ArrowLeft } from "lucide-react";

export default function LiabilityPage() {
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
              <AlertCircle className="h-8 w-8 text-slate-900" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Company Liability
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm">Last updated: July 02, 2026</p>
          </div>

          <hr className="border-slate-100" />

          {/* Policy Text */}
          <div className="space-y-8 text-sm text-slate-650 leading-relaxed font-medium">
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">1. Limitation of Liability</h2>
              <p>
                In no event shall Prism Infrastructure Inc., its directors, or affiliates be liable for any direct, indirect, incidental, or consequential damages resulting from your hardware configurations, server outages, GPU thermal overloads, data losses, or model hallucinations.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">2. Software Disclaimer</h2>
              <p>
                The Software is provided &quot;as is&quot; without any warranties, express or implied. We do not guarantee that model predictions or retrieval accuracy rates will be 100% error-free for your customer pipelines.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">3. Host Node Exclusions</h2>
              <p>
                Prism does not manage or control the security parameters of your on-premises network or private clouds. Any security breach originating from your host operating systems is excluded from our operational liabilities.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
