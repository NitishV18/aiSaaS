"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Mail, Phone, MapPin, Trash2, ArrowLeft, CheckCircle2, AlertTriangle, FileText, X } from "lucide-react";

export default function LegalPage() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteEmail, setDeleteEmail] = useState("");
  const [deletePhone, setDeletePhone] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const handleDeleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteEmail && !deletePhone) return;
    
    setIsDeleting(true);
    setTimeout(() => {
      setIsDeleting(false);
      setDeleteSuccess(true);
      setDeleteEmail("");
      setDeletePhone("");
    }, 2000);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-white pt-32 pb-24 px-6 relative select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* STICKY LEFT SIDEBAR TABLE OF CONTENTS */}
          <aside className="lg:col-span-1 lg:sticky lg:top-24 h-fit space-y-4 hidden lg:block">
            <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block mb-2">Legal Index</span>
            <div className="flex flex-col gap-2.5 text-xs font-bold text-slate-500">
              <a href="#terms" className="hover:text-slate-900 transition-colors py-1.5 border-l border-slate-100 hover:border-slate-300 pl-3">Terms & Conditions</a>
              <a href="#privacy" className="hover:text-slate-900 transition-colors py-1.5 border-l border-slate-100 hover:border-slate-300 pl-3">Privacy Policy</a>
              <a href="#dpdp" className="hover:text-slate-900 transition-colors py-1.5 border-l border-slate-100 hover:border-slate-300 pl-3">DPDP India Act</a>
              <a href="#liability" className="hover:text-slate-900 transition-colors py-1.5 border-l border-slate-100 hover:border-slate-300 pl-3">Company Liability</a>
              <a href="#fair-use" className="hover:text-slate-900 transition-colors py-1.5 border-l border-slate-100 hover:border-slate-300 pl-3">Fair Use Policy</a>
              <a href="#refund" className="hover:text-slate-900 transition-colors py-1.5 border-l border-slate-100 hover:border-slate-300 pl-3">Refund Policy</a>
            </div>
          </aside>

          {/* MAIN COMPLIANCE DISCLOSURE TEXT */}
          <div className="lg:col-span-3 space-y-16">
            <div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
                Legal & Compliance Center
              </h1>
              <p className="text-slate-500 text-xs sm:text-sm mt-3">Comprehensive Corporate Governance Matrix • Effective: July 02, 2026</p>
            </div>

            {/* SECTION 1: TERMS AND CONDITIONS */}
            <section id="terms" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <FileText className="h-5 w-5 text-slate-900" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Terms and Conditions</h2>
              </div>
              <div className="space-y-4 text-slate-650 text-sm leading-relaxed font-medium">
                <p>
                  Welcome to Prism Infrastructure Inc. (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, &quot;us&quot;). These Terms and Conditions govern your access to and use of our local private AI inference nodes, control dashboard modules, vector synchronization pipelines, and SDK libraries (collectively, the &quot;Software&quot;). By provisioning, compiling, installing, or executing the Software within a private virtual network, cloud VPC environment, or on physical servers, you explicitly agree to enter a legally binding contract with us.
                </p>
                <p>
                  Under this license, you are granted a non-exclusive, non-sublicensable, non-transferable, and revocable subscription license to operate the model execution pipelines. You explicitly agree not to distribute, resell, lease, reverse-engineer, or commercially exploit our proprietary compilation parameters, user interface codebases, or control consoles.
                </p>
                <p>
                  You represent and warrant that your team maintains complete licensing rights to all documents, source files, and database metrics ingested into the vector search systems. All license fees are payable in flat, predictable recurring structures as mapped in your billing dashboard, excluding any variable token limitations.
                </p>
              </div>
            </section>

            {/* SECTION 2: PRIVACY POLICY */}
            <section id="privacy" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="h-5 w-5 text-slate-900" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Privacy Policy</h2>
              </div>
              <div className="space-y-4 text-slate-650 text-sm leading-relaxed font-medium">
                <p>
                  Prism is architected to protect corporate data sovereignty. Because all model training and inferencing operations are executed locally within your firewall limits (either VPC or physical bare-metal hardware clusters), we do not act as a central data processor or host. Your database connections, user chat inputs, generated answers, and pipeline tracing logs are stored exclusively in your custody.
                </p>
                <p>
                  Where we process account metadata (e.g. licensing tokens, billing metrics, owner email addresses), we adhere strictly to the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA). We do not sell, rent, or distribute metrics to third-party ad brokers. In-app tracking cookies are disabled by default.
                </p>
              </div>
            </section>

            {/* SECTION 3: DPDP INDIA COMPLIANCE */}
            <section id="dpdp" className="scroll-mt-24 space-y-6">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="h-5 w-5 text-slate-900" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Digital Personal Data Protection (DPDP) Act, India</h2>
              </div>
              <div className="space-y-4 text-slate-650 text-sm leading-relaxed font-medium">
                <p>
                  In accordance with the Digital Personal Data Protection Act of India, 2023 (DPDP) and the Information Technology Act, we maintain dedicated redressal paths for digital data principals based in India.
                </p>
                
                {/* Grievance Officer details */}
                <div className="p-6 bg-slate-50 border border-slate-100 rounded-xl space-y-4 text-xs font-semibold text-slate-700">
                  <h4 className="text-sm font-bold text-slate-900">Grievance Redressal Officer Contacts</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Grievance Officer</span>
                      <p className="text-slate-950 font-bold">Officer for Compliance Redressal</p>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Email Contact</span>
                      <a href="mailto:Grievance@nav.io.in" className="text-slate-950 hover:underline">Grievance@nav.io.in</a>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Telephone / Phone</span>
                      <a href="tel:+9102235985335" className="text-slate-950 block hover:underline">Tel: +91 022 35985335</a>
                      <a href="https://wa.me/918422060040" className="text-slate-950 block hover:underline">Mob / Whatsapp: +91 84220 - 60040</a>
                    </div>
                    <div>
                      <span className="text-slate-400 font-bold block text-[10px] uppercase">Physical Office Address</span>
                      <p className="text-slate-950 leading-relaxed font-semibold">
                        5th Floor , B Wing, Poonam Jewel Poonam Nagar, Andheri E Mumbai 400093, Maharashtra India
                      </p>
                    </div>
                  </div>
                </div>

                <p>
                  Indian data principals retain rights to request correction, updates, or complete erasure of personal records. You can initiate a data erasure request using our automated module below:
                </p>

                {/* Erasure trigger */}
                <div>
                  <button
                    onClick={() => {
                      setDeleteSuccess(false);
                      setShowDeleteModal(true);
                    }}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors"
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Delete My Data (Right to Erasure)
                  </button>
                </div>
              </div>
            </section>

            {/* SECTION 4: COMPANY LIABILITY */}
            <section id="liability" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <AlertTriangle className="h-5 w-5 text-slate-900" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Company Liability</h2>
              </div>
              <div className="space-y-4 text-slate-650 text-sm leading-relaxed font-medium">
                <p>
                  <strong>Disclaimer of Warranties:</strong> The Software is provided &quot;as is&quot; and &quot;as available&quot; without any express or implied representations or warranties of any kind. Prism Infrastructure Inc. disclaims all warranties, including merchantability, fitness for a particular compute task, non-infringement, or system uptime.
                </p>
                <p>
                  <strong>Limitation of Liability:</strong> Under no legal theory (contract, tort, negligence, or otherwise) shall Prism, its directors, or developers be liable to you or any third party for any direct, indirect, incidental, special, exemplary, punitive, or consequential damages. This includes, without limitation, lost corporate profits, business interruption, hardware thermal failure, model hallucinations resulting in operational mistakes, or security breaches arising from insecure host OS nodes. Our aggregate liability is strictly capped at the total subscription fees paid by you to Prism during the preceding three-month period.
                </p>
              </div>
            </section>

            {/* SECTION 5: FAIR USE POLICY */}
            <section id="fair-use" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <FileText className="h-5 w-5 text-slate-900" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Fair Use Policy</h2>
              </div>
              <div className="space-y-4 text-slate-650 text-sm leading-relaxed font-medium">
                <p>
                  Prism is designed for high-throughput local operations. To ensure stability of license parameters, users agree to operate within our Fair Use guidelines:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>You may not use the Software to build competitive large language model architectures or train models for public replication.</li>
                  <li>Inference queries must not be structured to bypass security, trigger DDoS vectors, scrape illegal content sources, or host spam relays.</li>
                  <li>Licensing accounts must not be shared across unregistered corporate subsidiaries or third-party agencies.</li>
                </ul>
              </div>
            </section>

            {/* SECTION 6: REFUND POLICY */}
            <section id="refund" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <FileText className="h-5 w-5 text-slate-900" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Refund Policy</h2>
              </div>
              <div className="space-y-4 text-slate-650 text-sm leading-relaxed font-medium">
                <p>
                  Subscriptions are billed on a recurring monthly or annual basis. You may cancel your subscription at any time. Because software clusters are provisioned for private isolation, all sales are final, and Prism does not offer refunds or credits for partial monthly billing cycles or unused compute windows. Free evaluations are offered on the Cloud sandbox tier before private installations are provisioned.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Erasure Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-slate-100 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Right to Erasure</span>
              <button onClick={() => setShowDeleteModal(false)} className="text-slate-450 hover:text-slate-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            {deleteSuccess ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Erasure Request Submitted</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Your data deletion query has been logged. The Grievance Redressal Officer will confirm total vector purge within 7 working days.
                </p>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-6 py-2 transition-colors"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleDeleteSubmit} className="space-y-4 text-xs font-semibold text-slate-700">
                <div className="flex gap-2.5 items-start p-3 bg-rose-50 border border-rose-100 rounded-lg text-rose-800 leading-normal">
                  <AlertTriangle className="h-5 w-5 shrink-0 text-rose-500" />
                  <p className="text-[11px]">
                    This action requests complete deletion of logs and databases corresponding to your identity under Section 12 of the DPDP Act.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500">Registered Email Address</label>
                  <input
                    type="email"
                    required={!deletePhone}
                    value={deleteEmail}
                    onChange={(e) => setDeleteEmail(e.target.value)}
                    placeholder="email@company.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500">Registered Phone Number</label>
                  <input
                    type="text"
                    required={!deleteEmail}
                    value={deletePhone}
                    onChange={(e) => setDeletePhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-xs focus:outline-none focus:border-slate-400"
                  />
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 rounded-full border border-slate-200 py-2.5 hover:bg-slate-50 text-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isDeleting || (!deleteEmail && !deletePhone)}
                    className="flex-1 rounded-full bg-slate-900 text-white py-2.5 hover:bg-slate-800 transition-colors disabled:opacity-40"
                  >
                    {isDeleting ? "Processing..." : "Confirm Erasure"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
