"use client";

import React, { useState, useEffect } from "react";
import { ShieldCheck, Info, X, Check, Cookie, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ConsentSettings {
  necessary: boolean;
  googleAnalytics: boolean;
  metaPixel: boolean;
}

export default function CookieConsent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [consent, setConsent] = useState<ConsentSettings>({
    necessary: true,
    googleAnalytics: false,
    metaPixel: false,
  });

  useEffect(() => {
    // Check if consent is already given
    const storedConsent = localStorage.getItem("dpdp-cookie-consent");
    if (!storedConsent) {
      // Delay showing the popup slightly for a premium feel
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      googleAnalytics: true,
      metaPixel: true,
    };
    saveConsent(allAccepted);
  };

  const handleRejectAll = () => {
    const allRejected = {
      necessary: true,
      googleAnalytics: false,
      metaPixel: false,
    };
    saveConsent(allRejected);
  };

  const handleSavePreferences = () => {
    saveConsent(consent);
  };

  const saveConsent = (settings: ConsentSettings) => {
    localStorage.setItem("dpdp-cookie-consent", JSON.stringify(settings));
    // Here you would trigger loading the scripts if allowed:
    if (settings.googleAnalytics) {
      // Initialize Google Analytics
      console.log("Initializing Google Analytics...");
    }
    if (settings.metaPixel) {
      // Initialize Meta Pixel
      console.log("Initializing Meta Pixel...");
    }
    setIsOpen(false);
  };

  const toggleSetting = (key: keyof Omit<ConsentSettings, "necessary">) => {
    setConsent((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50 max-w-md w-full sm:max-w-lg bg-white/95 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-[0_10px_50px_rgba(0,0,0,0.08)] overflow-hidden font-sans text-slate-800"
        >
          {/* Accent Header Line */}
          <div className="h-1.5 w-full bg-gradient-to-r from-slate-800 via-indigo-900 to-slate-900" />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
                  <Cookie className="h-6 w-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900 tracking-tight flex items-center gap-2">
                    Cookie Consent
                    <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> DPDP Compliant
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500">Digital Personal Data Protection Act Notice</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="space-y-3 mb-6">
              <p className="text-sm leading-relaxed text-slate-600">
                In compliance with the <strong>DPDP Act</strong>, we request your explicit consent before processing or storing personal data. We use cookies and tracker scripts to enhance user experience, run analytics, and deliver targeted advertising.
              </p>

              {!showDetails ? (
                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex gap-2.5 items-start">
                  <Info className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                  <p className="text-[11px] leading-relaxed text-slate-500">
                    We use <strong>Google Analytics</strong> (for performance analysis) and <strong>Meta Pixels</strong> (for marketing/retargeting). Select preferences below or accept all. Read our{" "}
                    <a href="/legal" className="underline text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                      Privacy Policy
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="space-y-3 pt-2 border-t border-slate-100"
                >
                  <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-2">Consent Settings</h4>
                  
                  {/* Necessary cookies */}
                  <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100/50">
                    <div className="pr-4">
                      <p className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                        Strictly Necessary Cookies
                        <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">Always On</span>
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Essential for website security, stability, and fundamental navigation features.</p>
                    </div>
                    <div className="relative inline-flex items-center cursor-not-allowed">
                      <div className="w-9 h-5 bg-slate-300 rounded-full"></div>
                      <div className="absolute right-0.5 bg-white w-4 h-4 rounded-full shadow transition-transform translate-x-0"></div>
                    </div>
                  </div>

                  {/* Google Analytics */}
                  <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100/50 hover:border-slate-200 transition-colors">
                    <div className="pr-4">
                      <p className="text-xs font-semibold text-slate-800">Google Analytics (Third-Party)</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Helps us analyze user traffic patterns, conversion rates, and session durations to improve UI/UX.</p>
                    </div>
                    <button
                      onClick={() => toggleSetting("googleAnalytics")}
                      className={`relative inline-flex items-center h-5 rounded-full w-9 transition-colors focus:outline-none ${
                        consent.googleAnalytics ? "bg-indigo-600" : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                          consent.googleAnalytics ? "translate-x-4.5" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Meta Pixels */}
                  <div className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100/50 hover:border-slate-200 transition-colors">
                    <div className="pr-4">
                      <p className="text-xs font-semibold text-slate-800">Meta Pixels (Third-Party)</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Tracks cross-site interactions for advertising optimization and retargeting campaigns.</p>
                    </div>
                    <button
                      onClick={() => toggleSetting("metaPixel")}
                      className={`relative inline-flex items-center h-5 rounded-full w-9 transition-colors focus:outline-none ${
                        consent.metaPixel ? "bg-indigo-600" : "bg-slate-200"
                      }`}
                    >
                      <span
                        className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${
                          consent.metaPixel ? "translate-x-4.5" : "translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Buttons Row */}
            <div className="flex flex-col gap-2">
              <div className="flex gap-2">
                <button
                  onClick={handleRejectAll}
                  className="flex-1 py-2 px-3 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-all"
                >
                  Reject All
                </button>
                
                {showDetails ? (
                  <button
                    onClick={handleSavePreferences}
                    className="flex-1 py-2 px-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5"
                  >
                    Save Preferences <Check className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleAcceptAll}
                    className="flex-1 py-2 px-3 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-sm hover:shadow flex items-center justify-center gap-1.5"
                  >
                    Accept All
                  </button>
                )}
              </div>
              
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="w-full py-1.5 text-center text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center justify-center gap-1"
              >
                {showDetails ? "Hide Customization Options" : "Customize Preferences & Show Partners"}
                <ArrowRight className={`h-3 w-3 transform transition-transform ${showDetails ? "rotate-90" : ""}`} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
