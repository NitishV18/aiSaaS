import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FileText, ArrowLeft } from "lucide-react";

export default function TermsPage() {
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
              <FileText className="h-8 w-8 text-slate-900" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Terms & Conditions
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm">Last updated: July 02, 2026</p>
          </div>

          <hr className="border-slate-100" />

          {/* Policy Text */}
          <div className="space-y-8 text-sm text-slate-650 leading-relaxed font-medium">
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">1. Acceptance of Terms</h2>
              <p>
                By provisioning or installing the Prism AI software clusters (the &quot;Software&quot;) on private cloud instances or physical on-premises nodes, you agree to comply with and be bound by these Terms of Service.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">2. Licensing Parameters</h2>
              <p>
                Prism grants you a revocable, non-transferable, non-exclusive license to operate the software inside your specific local network configuration. You are billed a flat subscription fee. You retain 100% custody of the model weights and data vectors generated during your operation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">3. Infrastructure Responsibilities</h2>
              <p>
                As this software runs entirely on your self-hosted infrastructure, you are solely responsible for provisioning GPU compute nodes, managing cloud VPC budgets, and maintaining sufficient hardware bandwidth parameters.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">4. Intellectual Property</h2>
              <p>
                All proprietary algorithmic systems, pipeline architectures, and control interfaces remain the intellectual property of Prism Infrastructure Inc.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
