import React from "react";
import { Check, X } from "lucide-react";

const ROWS = [
  {
    feature: "Data Ownership",
    traditional: "Third-party host owns access/training permissions",
    private: "100% complete ownership under your control",
    advantage: "private",
  },
  {
    feature: "Infrastructure",
    traditional: "Shared public clouds (Multi-tenant environment)",
    private: "Dedicated VPC or private physical hardware",
    advantage: "private",
  },
  {
    feature: "Monthly Costs",
    traditional: "Volatile pay-per-token API volume meters",
    private: "Flat predictable subscription rates",
    advantage: "private",
  },
  {
    feature: "Vendor Lock-in",
    traditional: "Proprietary APIs lock you to one developer ecosystem",
    private: "Open standard models. Host anywhere dynamically",
    advantage: "private",
  },
  {
    feature: "Privacy",
    traditional: "Information is logged and analyzed offsite",
    private: "Zero data escapes your private firewall",
    advantage: "private",
  },
  {
    feature: "Unlimited Usage",
    traditional: "Strict rate limits and high scale-up blockages",
    private: "Run as many inferences as hardware allows",
    advantage: "private",
  },
  {
    feature: "Customization",
    traditional: "Generic instructions injected via system prompts",
    private: "Full model tuning on native business intelligence",
    advantage: "private",
  },
];

export default function Comparison() {
  return (
    <section className="w-full py-24 md:py-32 bg-slate-50/50 border-y border-slate-100">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Head-to-head
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Compare The Architecture
          </h2>
          <p className="mt-4 text-slate-500 max-w-lg text-sm sm:text-base">
            See how private infrastructure stacks up against traditional public API vendors.
          </p>
        </div>

        {/* Table Wrapper */}
        <div className="w-full overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-[0_8px_30px_rgb(0,0,0,0.01)]">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-xs font-bold text-slate-400 font-mono tracking-wider">
                <th className="p-6">ARCHITECTURAL METRIC</th>
                <th className="p-6 w-1/3">TRADITIONAL PUBLIC AI</th>
                <th className="p-6 w-1/3 text-slate-900 font-bold bg-slate-50/20">PRIVATE AI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/20 transition-colors">
                  <td className="p-6 font-bold text-slate-900">{row.feature}</td>
                  <td className="p-6 text-slate-500 text-xs sm:text-sm">{row.traditional}</td>
                  <td className="p-6 text-slate-900 text-xs sm:text-sm font-semibold bg-slate-50/10">
                    <div className="flex items-start gap-2">
                      <Check className="h-4.5 w-4.5 text-slate-900 shrink-0 mt-0.5" />
                      <span>{row.private}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
