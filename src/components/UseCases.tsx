import React from "react";
import {
  Factory,
  Truck,
  Building,
  Megaphone,
  GraduationCap,
  Hotel,
  TrendingUp,
  ShieldCheck,
  HardHat,
  Cpu
} from "lucide-react";

const USE_CASES = [
  {
    title: "Manufacturing",
    description: "Train AI on machinery manuals and maintenance schedules to optimize plant floor diagnostics and keep equipment active.",
    icon: Factory,
  },
  {
    title: "Logistics",
    description: "Synthesize route telemetry and inventory logs to optimize warehouse packing sequences and shipment dispatch schedules.",
    icon: Truck,
  },
  {
    title: "Real Estate",
    description: "Scan thousands of legal zoning documents, deeds, and tenant agreements to streamline property evaluations.",
    icon: Building,
  },
  {
    title: "Marketing",
    description: "Ingest brand books, style guidelines, and performance metrics to generate compliant multi-channel messaging copy.",
    icon: Megaphone,
  },
  {
    title: "Education",
    description: "Train customized knowledge models on text syllabus, scientific papers, and lectures to offer student tutoring.",
    icon: GraduationCap,
  },
  {
    title: "Hospitality",
    description: "Deploy offline AI agents to resolve booking discrepancies, suggest local guides, and manage concierge routing.",
    icon: Hotel,
  },
  {
    title: "Finance",
    description: "Run risk models, verify loan documents, and auto-generate compliance reports on local secure nodes.",
    icon: TrendingUp,
  },
  {
    title: "Insurance",
    description: "Compare loss claims against policy archives instantly to identify fraud and calculate risk percentages.",
    icon: ShieldCheck,
  },
  {
    title: "Construction",
    description: "Synthesize blueprints, local building safety codes, and parts inventory to avoid installation errors.",
    icon: HardHat,
  },
  {
    title: "IT Services",
    description: "Analyze code repositories and legacy system documentations to assist internal developers with codebase maintenance.",
    icon: Cpu,
  },
];

export default function UseCases() {
  return (
    <section id="use-cases" className="w-full py-24 md:py-32 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Use Cases
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Engineered for Every Vertical
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            Powering mission-critical operations with local model orchestration.
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {USE_CASES.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <div
                key={useCase.title}
                className="group flex flex-col justify-between p-8 rounded-2xl border border-slate-100 bg-slate-50/20 hover:border-slate-200 hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-300"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-100 text-slate-900 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-slate-900 tracking-tight">
                    {useCase.title}
                  </h3>
                  <p className="mt-2 text-slate-500 text-sm leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
                <div className="mt-6">
                  <a
                    href="#demo"
                    className="inline-flex items-center text-xs font-semibold text-slate-900 hover:text-slate-600 transition-colors"
                  >
                    Learn More
                    <span className="ml-1 text-slate-400 group-hover:translate-x-0.5 transition-transform">
                      →
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
