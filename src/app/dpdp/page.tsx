"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ShieldCheck, Mail, Phone, MapPin, Trash2, ArrowLeft, CheckCircle2, AlertTriangle, X } from "lucide-react";

export default function DPDPCompliancePage() {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteEmail, setDeleteEmail] = useState("");
  const [deletePhone, setDeletePhone] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteSuccess, setDeleteSuccess] = useState(false);

  const handleDeleteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!deleteEmail && !deletePhone) return;
    
    setIsDeleting(true);
    // Simulate API request to erase data under DPDP Right to Erasure section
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
        <div className="max-w-3xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4">
            <a href="/" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors">
              <ArrowLeft className="h-3 w-3" /> Back to Home
            </a>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-slate-900" />
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                DPDP Act & Indian IT Act Compliance
              </h1>
            </div>
            <p className="text-slate-550 text-sm leading-relaxed font-semibold">
              Sovereign data protocols designed in compliance with the Digital Personal Data Protection Act, 2023 (DPDP) and the Information Technology Act of India.
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Compliance details */}
          <div className="space-y-6 text-sm text-slate-650 leading-relaxed font-medium">
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Our Commitment to Digital Personal Data Protection</h2>
            <p>
              Prism is engineered for local private infrastructure deployment. By running our models in your own VPC or physical bare-metal systems, personal digital identifiers remain isolated within your network firewall. There is zero data exporting or third-party training data leakage.
            </p>
            <p>
              Under the DPDP Act of India, users retain complete rights to notice, access, correction, and erasure of their personal information.
            </p>
          </div>

          {/* Grievance Redressal Officer */}
          <div className="p-8 bg-slate-50/50 border border-slate-100 rounded-2xl space-y-6">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Grievance Redressal</span>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">Grievance Redressal Officer</h3>
              <p className="text-xs text-slate-500 mt-1">For any concerns regarding personal data processing or queries under the Indian IT Act.</p>
            </div>

            <div className="space-y-4 text-xs font-semibold text-slate-700">
              <div className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-slate-400 shrink-0" />
                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Email Contact</span>
                  <a href="mailto:Grievance@nav.io.in" className="text-slate-900 hover:underline">Grievance@nav.io.in</a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-slate-400 font-bold block text-[10px] uppercase">Telephone</span>
                    <a href="tel:+9102235985335" className="text-slate-900 hover:underline">+91 022 35985335</a>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block text-[10px] uppercase">Mobile / Whatsapp</span>
                    <a href="https://wa.me/918422060040" className="text-slate-900 hover:underline">+91 84220 - 60040</a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 font-bold block text-[10px] uppercase">Office Address</span>
                  <p className="text-slate-900 leading-relaxed font-semibold">
                    5th Floor, B Wing, Poonam Jewel Poonam Nagar, Andheri E Mumbai 400093, Maharashtra India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center pt-4">
            <a
              href="/privacy"
              className="inline-flex h-11 items-center justify-center rounded-full bg-slate-900 px-6 text-xs font-bold text-white hover:bg-slate-800 transition-colors w-full sm:w-auto"
            >
              Review Privacy Policy
            </a>
            <button
              onClick={() => {
                setDeleteSuccess(false);
                setShowDeleteModal(true);
              }}
              className="inline-flex h-11 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors w-full sm:w-auto"
            >
              <Trash2 className="mr-2 h-4 w-4" /> Request Data Erasure
            </button>
          </div>
        </div>
      </main>

      {/* Interactive Modal for Data Erasure */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">
          <div className="bg-white border border-slate-100 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Right to Erasure</span>
              <button onClick={() => setShowDeleteModal(false)} className="text-slate-400 hover:text-slate-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            {deleteSuccess ? (
              <div className="text-center py-6 space-y-4">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
                <h4 className="text-base font-bold text-slate-900">Erasure Request Submitted</h4>
                <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Under section 12 of the DPDP Act, your data erasure request has been queued. Our Grievance Redressal Officer will confirm purging within 7 working days.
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
                    This action requests the total deletion of all logs, chat queries, and vector stores corresponding to your identity.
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
                    {isDeleting ? "Processing Request..." : "Confirm Erasure"}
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
