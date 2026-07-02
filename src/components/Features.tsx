import React from "react";
import { ShieldAlert, KeyRound, Infinity, BookOpen, MessageSquare, ShieldCheck } from "lucide-react";

const FEATURES = [
  {
    title: "Private AI",
    description: "Run advanced language models locally on your secure VPC or physical servers, isolation by design.",
    icon: ShieldAlert,
  },
  {
    title: "Own Your Data",
    description: "Your business intelligence never leaves your control. No third-party data collection or training leaks.",
    icon: KeyRound,
  },
  {
    title: "Unlimited Usage",
    description: "Say goodbye to unpredictable token costs. Pay a predictable subscription and run as many queries as you need.",
    icon: Infinity,
  },
  {
    title: "Business Knowledge",
    description: "Deeply integrate with internal databases, wikis, custom documents, and live operations knowledge.",
    icon: BookOpen,
  },
  {
    title: "Multi Channel",
    description: "Connect to customers and employees across Slack, Web, Teams, REST APIs, and native CRM integrations.",
    icon: MessageSquare,
  },
  {
    title: "Enterprise Security",
    description: "Fully compliant with SOC2, GDPR, and HIPAA out of the box, with complete role-based access limits.",
    icon: ShieldCheck,
  },
];

export default function Features() {
  return (
    <section id="platform" className="w-full py-24 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Differentiators
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            What Makes It Different
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            Engineered from the ground up for high compliance, low latency, and absolute sovereignty over corporate intelligence.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative flex flex-col p-8 bg-white border border-slate-100 rounded-2xl hover:border-slate-200 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
              >
                {/* Minimal Icon */}
                <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-50 text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                  {feature.title}
                </h3>
                {/* Description */}
                <p className="mt-3 text-slate-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
