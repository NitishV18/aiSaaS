import React from "react";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="demo" className="w-full py-24 md:py-36 bg-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
        <h2 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight leading-none">
          Ready to Deploy Your Own Private AI?
        </h2>
        <p className="mt-6 text-slate-400 text-sm sm:text-base max-w-lg leading-relaxed">
          Schedule a live technical design consultation with our infrastructure architecture team and explore deployment patterns for your systems.
        </p>
        <div className="mt-10">
          <a
            href="#contact"
            className="group inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-100 focus:outline-none"
          >
            Book a Demo
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
