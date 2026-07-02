import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Brain, Shield, HardDrive, Code, Cpu } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-white pt-32 pb-24 px-6 relative select-none">
        <div className="max-w-4xl mx-auto space-y-16">
          {/* Hero Header */}
          <div className="space-y-6 flex flex-col items-start">
            <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">Our Mission</span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-none">
              Restoring Data Sovereignty in the Age of AI
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed font-medium">
              We believe businesses should not have to compromise their privacy, trade secrets, or budget predictability to leverage advanced machine learning models.
            </p>
          </div>

          <hr className="border-slate-100" />

          {/* Grid Values */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3 p-6 bg-slate-50/50 border border-slate-100 rounded-2xl">
              <Shield className="h-6 w-6 text-slate-900" />
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">Security First Principles</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                We design architecture that isolates intelligence pools. Model execution never exposes sensitive inputs outside your own secure firewall.
              </p>
            </div>
            <div className="space-y-3 p-6 bg-slate-50/50 border border-slate-100 rounded-2xl">
              <HardDrive className="h-6 w-6 text-slate-900" />
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">Infrastructure Independence</h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                Whether deploying on AWS VPC, Google Cloud, Azure, or local rack clusters, you maintain 100% control of the parameters and database nodes.
              </p>
            </div>
          </div>

          {/* Our Story section */}
          <div className="space-y-6 text-sm text-slate-650 leading-relaxed font-medium">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Our Story</h2>
            <p>
              Prism was founded in 2024 by a team of infrastructure engineers and AI researchers who grew concerned over the lack of data sovereignty in public API options. Large organizations were forced to choose between using state-of-the-art models and leaking customer inputs to external server environments.
            </p>
            <p>
              We decided to solve this by creating a private model training and orchestration stack. Today, Prism runs in high-compliance sectors worldwide, enabling hospitals, finance groups, and manufacturers to deploy offline-capable business operating systems securely.
            </p>
          </div>

          {/* Core Team Grid */}
          <div className="space-y-8">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">Leadership & Creators</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { name: "Aarav Mehta", role: "Co-Founder & CEO", prev: "Ex-Stripe Infrastructure" },
                { name: "Devansh Nair", role: "Chief Technology Officer", prev: "Ex-Google DeepMind" },
                { name: "Riya Sharma", role: "Head of Security Compliance", prev: "Ex-Vercel SecOps" }
              ].map((member) => (
                <div key={member.name} className="p-5 bg-white border border-slate-100 rounded-xl">
                  <div className="h-10 w-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-xs mb-4">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900">{member.name}</h4>
                  <p className="text-xs text-slate-500 mt-1">{member.role}</p>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-3 font-mono uppercase">{member.prev}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
