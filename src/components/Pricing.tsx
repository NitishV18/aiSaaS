import React from "react";
import { Check } from "lucide-react";

const TIERS = [
  {
    name: "Cloud Hosting",
    price: "$499",
    period: "month",
    description: "Ideal for growing startups testing datasets under isolated hosted environments.",
    features: [
      "Up to 50 Ingested Datasets",
      "Shared GPU Infrastructure",
      "Model fine-tuning options",
      "REST API access",
      "Email support (24h SLA)",
    ],
    highlighted: false,
    cta: "Start Free Trial",
    href: "#get-started"
  },
  {
    name: "Private VPC",
    price: "$2,499",
    period: "month",
    description: "Perfect for compliance-focused teams deploying on dedicated Kubernetes nodes.",
    features: [
      "Unlimited Datasets & Vectors",
      "Dedicated GPU Instance Allocation",
      "Host in AWS, GCP, or Azure VPC",
      "Zero data sharing guarantee",
      "Priority Slack Support (2h SLA)",
      "SSO/SAML Authentication Integration",
    ],
    highlighted: false,
    cta: "Deploy VPC Model",
    href: "#get-started"
  },
  {
    name: "Enterprise Sovereignty",
    price: "Custom",
    period: "annual contract",
    description: "Customized orchestration for global industries requiring bare-metal host installations.",
    features: [
      "Bare-Metal On-Premises Installation",
      "Custom Model Training & Calibration",
      "Unlimited GPU scaling channels",
      "Full offline air-gapped capabilities",
      "Dedicated Solutions Architect team",
      "SOC2, HIPAA compliance reviews",
      "Custom SLA & Uptime Guarantees",
    ],
    highlighted: true,
    cta: "Contact Architecture Team",
    href: "#demo"
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-24 md:py-32 bg-slate-50/50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Investment
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Sovereign Pricing Structures
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            Transparent licensing built for enterprise predictability. Zero token fees.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`flex flex-col justify-between p-8 rounded-2xl border transition-all duration-300 ${
                tier.highlighted
                  ? "bg-slate-900 border-slate-950 text-white shadow-[0_20px_40px_rgba(0,0,0,0.12)] md:scale-105"
                  : "bg-white border-slate-200/60 text-slate-900 hover:border-slate-300"
              }`}
            >
              <div>
                <h3 className={`text-lg font-bold tracking-tight ${tier.highlighted ? "text-white" : "text-slate-900"}`}>
                  {tier.name}
                </h3>
                <p className={`mt-2 text-xs leading-relaxed ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                  {tier.description}
                </p>
                <div className="mt-6 flex items-baseline">
                  <span className="text-4xl font-black tracking-tight">{tier.price}</span>
                  {tier.period && (
                    <span className={`ml-2 text-xs font-medium ${tier.highlighted ? "text-slate-400" : "text-slate-500"}`}>
                      / {tier.period}
                    </span>
                  )}
                </div>
                <hr className={`my-6 ${tier.highlighted ? "border-slate-800" : "border-slate-100"}`} />
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs font-medium">
                      <Check className={`h-4.5 w-4.5 shrink-0 ${tier.highlighted ? "text-white" : "text-slate-900"}`} />
                      <span className={tier.highlighted ? "text-slate-300" : "text-slate-600"}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href={tier.href}
                  className={`flex h-11 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                    tier.highlighted
                      ? "bg-white text-slate-950 hover:bg-slate-100"
                      : "bg-slate-900 text-white hover:bg-slate-850"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
