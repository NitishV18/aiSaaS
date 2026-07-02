import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BadgeDollarSign, ArrowLeft } from "lucide-react";

export default function RefundPage() {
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
              <BadgeDollarSign className="h-8 w-8 text-slate-900" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Refund Policy
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm">Last updated: July 02, 2026</p>
          </div>

          <hr className="border-slate-100" />

          {/* Policy Text */}
          <div className="space-y-8 text-sm text-slate-650 leading-relaxed font-medium">
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">1. Subscription Cancellation</h2>
              <p>
                Prism operates on a monthly or annual billing cycle. You can cancel your subscription at any time via your Settings dashboard. Once cancelled, your license will remain active until the end of your current billing period.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">2. Refund Parameters</h2>
              <p>
                Due to the self-hosted nature of private cloud deployments and the upfront resource setup, we do not issue refunds for partial months or unused license cycles. We offer a 14-day free trial on our Cloud tier for evaluation purposes before VPC or bare-metal setups are initiated.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
