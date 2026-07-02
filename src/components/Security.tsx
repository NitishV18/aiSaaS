import React from "react";
import { ShieldAlert, FileClock, Lock, ShieldCheck, Fingerprint, Award } from "lucide-react";

const SEC_FEATURES = [
  {
    title: "Private Cloud Host",
    desc: "Deploy into your own AWS, GCP, Azure, or bare-metal setups. No API data routing offsite.",
    icon: ShieldAlert,
  },
  {
    title: "Audit Logging",
    desc: "Track trace data for every ingestion, query, sync, and system modification natively.",
    icon: FileClock,
  },
  {
    title: "AES-256 Encryption",
    desc: "Data encrypted in-transit and at-rest. Key custody remains entirely with you.",
    icon: Lock,
  },
  {
    title: "Role-Based Access (RBAC)",
    desc: "Provision precise access scopes to departments, groups, or individual staff levels.",
    icon: ShieldCheck,
  },
  {
    title: "SSO & SAML Ready",
    desc: "Federate identities directly using Okta, Azure AD, Ping, or standard OAuth protocols.",
    icon: Fingerprint,
  },
  {
    title: "Compliance Ready",
    desc: "Adhere directly to HIPAA, SOC 2 Type II, GDPR, and CCPA data sovereignty laws.",
    icon: Award,
  },
];

export default function Security() {
  return (
    <section id="security" className="w-full py-24 md:py-32 bg-slate-50/50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Compliance
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Enterprise-Grade Protection
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            Engineered to exceed security parameters of high-compliance global financial and healthcare corporations.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SEC_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 p-6 bg-white border border-slate-100 rounded-xl"
              >
                <div className="h-10 w-10 shrink-0 rounded-lg bg-slate-50 flex items-center justify-center text-slate-900 border border-slate-100">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
