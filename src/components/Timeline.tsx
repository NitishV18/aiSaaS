import React from "react";
import { UploadCloud, Cpu, Layers, Radio } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Upload Knowledge",
    description: "Connect structured and unstructured resources like Notion, Google Drive, PDFs, and databases securely.",
    icon: UploadCloud,
  },
  {
    number: "02",
    title: "Train AI",
    description: "The platform dynamically trains models within your VPC, creating a specialized brain tailored to your terms.",
    icon: Cpu,
  },
  {
    number: "03",
    title: "Deploy Anywhere",
    description: "Launch in your AWS, Azure, Google Cloud instance, or bare-metal environment with a single click.",
    icon: Layers,
  },
  {
    number: "04",
    title: "Go Live",
    description: "Access via REST API endpoints, chat components, or integrations with sub-millisecond response rates.",
    icon: Radio,
  },
];

export default function Timeline() {
  return (
    <section id="solutions" className="w-full py-24 md:py-32 bg-slate-50/50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Workflows
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            How It Works
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            From raw documents to enterprise orchestration in four steps.
          </p>
        </div>

        {/* Timeline Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative flex flex-col items-start">
                {/* Arrow Connector (Hidden on mobile) */}
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-[28px] left-[70px] right-[-30px] h-[1px] bg-slate-200" />
                )}

                {/* Step Circle & Icon */}
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 shadow-sm hover:border-slate-400 hover:shadow-md transition-all duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 font-mono tracking-wider md:mt-4">
                    STEP {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-4 pl-18 md:pl-0">
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-slate-500 text-sm leading-relaxed max-w-xs">
                    {step.description}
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
