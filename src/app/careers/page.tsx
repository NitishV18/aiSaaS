"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  ArrowRight, 
  MapPin, 
  Clock, 
  Briefcase, 
  Heart, 
  Sparkles, 
  Users, 
  Code, 
  Terminal, 
  Cpu, 
  Check, 
  Upload, 
  X,
  FileText,
  DollarSign
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  requirements: string[];
}

const JOBS: Job[] = [
  {
    id: "infra-eng",
    title: "Senior Sovereign Infrastructure Engineer",
    department: "Engineering",
    location: "Bengaluru, India (Hybrid) / Remote",
    type: "Full-time",
    salary: "$140k – $180k + Equity",
    description: "Design and implement offline-capable model training and orchestration stacks that deploy seamlessly onto VPCs, local rack clusters, and air-gapped systems.",
    requirements: [
      "5+ years of experience in systems engineering and infrastructure automation.",
      "Expert knowledge of Kubernetes, Docker, and bare-metal cluster orchestration.",
      "Deep understanding of networking protocols, security firewalls, and VPC isolation.",
      "Familiarity with GPU resource allocation and CUDA profiling is a big plus."
    ]
  },
  {
    id: "ai-research",
    title: "AI Optimization & Research Engineer",
    department: "AI Research",
    location: "Remote (Global)",
    type: "Full-time",
    salary: "$150k – $200k + Equity",
    description: "Work on compressing, quantizing, and tuning state-of-the-art models (like Llama, Mistral, and DeepSeek) to run efficiently on custom enterprise hardware.",
    requirements: [
      "Solid research background in LLM architecture, LoRA, and quantization methods (AWQ, GPTQ).",
      "Hands-on experience with PyTorch, vLLM, HuggingFace Transformers, and TensorRT.",
      "Track record of deploying and benchmarking models in high-load settings.",
      "Passion for building secure, parameter-efficient open-weights systems."
    ]
  },
  {
    id: "dev-rel",
    title: "Developer Relations Lead",
    department: "Growth",
    location: "San Francisco, CA / Remote",
    type: "Full-time",
    salary: "$120k – $150k + Equity",
    description: "Champion Prism's sovereign AI infrastructure platform, create tutorials, write technical blogs, and foster a world-class community of enterprise builders.",
    requirements: [
      "Excellent technical communication, writing, and presentation skills.",
      "Proven track record building developer communities, SDKs, or API tooling.",
      "Proficient in Next.js, Python, TypeScript, and developer integrations.",
      "Ability to break down complex architectural topics into clear, visual workflows."
    ]
  },
  {
    id: "product-designer",
    title: "Lead Product & UI/UX Designer",
    department: "Design",
    location: "Bengaluru, India (Hybrid)",
    type: "Full-time",
    salary: "$100k – $130k + Equity",
    description: "Craft the visual dashboard and developer experience for orchestrating secure neural networks. Establish the core UI patterns for AI control rooms.",
    requirements: [
      "4+ years of UI/UX design experience, preferably on developer tools or complex SaaS platforms.",
      "Expert command of Figma, prototyping tools, and CSS design system architectures.",
      "Strong portfolio demonstrating high aesthetic polish, typography, and visual clarity.",
      "Ability to collaborate closely with frontend developers and build structured designs."
    ]
  }
];

export default function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [resumeName, setResumeName] = useState("");

  const handleApplyClick = (job: Job) => {
    setSelectedJob(job);
    setIsApplying(true);
    setFormSubmitted(false);
    setResumeName("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setIsApplying(false);
      setSelectedJob(null);
      setFormSubmitted(false);
    }, 3000);
  };

  return (
    <>
      <Navbar />

      <main className="flex-1 w-full bg-slate-50/50 pt-32 pb-24 px-6 relative font-sans">
        <div className="max-w-5xl mx-auto space-y-20">
          
          {/* Hero Section */}
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-3 py-1 rounded-full">
              <Sparkles className="h-3.5 w-3.5" /> Join Our Mission
            </span>
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-slate-900 leading-none">
              Help Us Build the Future of Sovereign AI
            </h1>
            <p className="text-slate-500 text-lg sm:text-xl leading-relaxed font-medium">
              We're building private model infrastructure that empowers enterprises to own their intelligence, keep secrets secret, and command their destiny.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Why Prism?</h2>
              <p className="text-slate-500 text-sm max-w-md mx-auto">Here is how we support you so you can do the best work of your life.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start gap-4">
                <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900">Health & Wellness</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Comprehensive health insurance, annual wellness credits, and unlimited psychological support consultations.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start gap-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900">Remote & Hybrid Freedom</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Work from anywhere in the world, or collaborate at our hybrid workspace hubs with full equipment budgets.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                  <Terminal className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900">Sovereign Tools & Hardware</h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  Work with top-tier hardware: maxed-out M-series MacBooks or high-performance GPU testbeds at your command.
                </p>
              </div>
            </div>
          </div>

          <hr className="border-slate-200/55" />

          {/* Job Positions List */}
          <div className="space-y-8" id="open-positions">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Open Opportunities</h2>
                <p className="text-slate-500 text-sm mt-1">Explore our current roles and join us.</p>
              </div>
              <div className="flex gap-2">
                <span className="text-xs font-bold px-3 py-1 bg-slate-100 text-slate-700 rounded-full border border-slate-200/50">
                  {JOBS.length} Openings
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {JOBS.map((job) => (
                <div 
                  key={job.id} 
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="space-y-3 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                        {job.department}
                      </span>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {job.type}
                      </span>
                    </div>
                    
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                      {job.title}
                    </h3>
                    
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-350" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3.5 w-3.5 text-slate-350" /> {job.salary}
                      </span>
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center">
                    <button
                      onClick={() => handleApplyClick(job)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-10 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-all shadow-sm hover:shadow"
                    >
                      Apply Now <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Modal Application Form */}
      <AnimatePresence>
        {isApplying && selectedJob && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsApplying(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 font-sans"
            >
              {formSubmitted ? (
                /* Success Animation State */
                <div className="p-8 text-center space-y-4 flex flex-col items-center justify-center min-h-[400px]">
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    className="p-4 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-150"
                  >
                    <Check className="h-10 w-10 stroke-[3]" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-slate-900">Application Submitted!</h3>
                  <p className="text-slate-500 text-xs sm:text-sm max-w-xs mx-auto leading-relaxed">
                    Thank you for applying to the <strong>{selectedJob.title}</strong> role. Our team will review your profile and reach out within 3 business days.
                  </p>
                </div>
              ) : (
                /* Form Inputs State */
                <>
                  {/* Top Bar Banner info */}
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-widest text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                        Applying For
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-1 leading-tight">{selectedJob.title}</h3>
                      <p className="text-xs text-slate-400 mt-0.5">{selectedJob.department} · {selectedJob.location}</p>
                    </div>
                    <button 
                      onClick={() => setIsApplying(false)}
                      className="p-1 rounded-lg text-slate-450 hover:text-slate-650 hover:bg-slate-100 transition-all"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">Full Name *</label>
                        <input 
                          type="text" 
                          required 
                          placeholder="Aarav Sharma"
                          className="w-full px-3.5 py-2 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-indigo-600 transition-all bg-slate-50/30"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700">Email Address *</label>
                        <input 
                          type="email" 
                          required 
                          placeholder="aarav@example.com"
                          className="w-full px-3.5 py-2 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-indigo-600 transition-all bg-slate-50/30"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">GitHub / Portfolio URL</label>
                      <input 
                        type="url" 
                        placeholder="https://github.com/profile"
                        className="w-full px-3.5 py-2 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-indigo-600 transition-all bg-slate-50/30"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Resume / CV *</label>
                      <div className="border-2 border-dashed border-slate-200 hover:border-slate-350 transition-colors rounded-xl p-4 flex flex-col items-center justify-center gap-1.5 cursor-pointer relative bg-slate-50/20">
                        <input 
                          type="file" 
                          required
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setResumeName(e.target.files[0].name);
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                        <Upload className="h-5 w-5 text-slate-400" />
                        <span className="text-xs font-semibold text-slate-650">
                          {resumeName ? resumeName : "Click to upload resume (PDF, DOCX)"}
                        </span>
                        <span className="text-[10px] text-slate-400">Max size: 10MB</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-700">Why are you excited about sovereign enterprise AI infrastructure? *</label>
                      <textarea 
                        required
                        rows={3}
                        placeholder="Tell us about your values and experience with offline/private models..."
                        className="w-full px-3.5 py-2 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-indigo-600 transition-all bg-slate-50/30 resize-none"
                      />
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsApplying(false)}
                        className="h-10 px-5 rounded-xl border border-slate-200 hover:bg-slate-550 text-xs font-bold text-slate-700"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="h-10 px-6 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-all shadow flex items-center justify-center gap-1"
                      >
                        Submit Application <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Footer />
    </>
  );
}
