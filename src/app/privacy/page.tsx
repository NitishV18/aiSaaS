import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Shield, ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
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
              <Shield className="h-8 w-8 text-slate-900" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                Privacy Policy
              </h1>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm">Last updated: July 02, 2026</p>
          </div>

          <hr className="border-slate-100" />

          {/* Policy Text */}
          <div className="space-y-8 text-sm text-slate-650 leading-relaxed font-medium">
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">1. Data Sovereignty Protocols</h2>
              <p>
                Our core service design operates under local data isolation. Prism does not maintain remote logging channels or vector analytics telemetry servers. All business intelligence and training data are stored solely on your host nodes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">2. Cookies and In-App Diagnostics</h2>
              <p>
                We do not inject third-party ad tracking scripts. System diagnostics logs are managed inside the console dashboard locally and are never transmitted to our servers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900">3. Rights under GDPR and DPDP</h2>
              <p>
                Depending on your location, you have rights to access, edit, or purge personal data. You can submit requests for data deletion through our Grievance Redressal Officer at <a href="/dpdp" className="text-slate-900 underline">DPDP Portal</a>.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
