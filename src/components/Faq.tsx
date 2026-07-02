"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    question: "Where does the AI model actually run?",
    answer: "The model runs directly inside your own infrastructure. This can be your private cloud account (AWS VPC, GCP, Azure) or your local physical servers (bare-metal). No database resources, parameters, or logs are routed to external third-party hosts.",
  },
  {
    question: "Is there any token-based pricing?",
    answer: "No. Since you run the model on your own allocated computing hardware, there are no per-token charges. You pay a predictable subscription license fee to Prism, and you can query your models as much as your compute capacity allows.",
  },
  {
    question: "How does the model sync changes from my knowledge bases?",
    answer: "Prism establishes real-time syncing pipelines with tools like Notion, SharePoint, or direct SQL databases. When an asset changes, our orchestration pipeline updates the vector embeddings locally in near-instant speed.",
  },
  {
    question: "What models does Prism support?",
    answer: "Prism supports highly optimized open-weights models like Llama 3 (8B, 70B), Mistral/Mixtral, and customized models. We calibrate them specifically for structured enterprise search pipelines during ingestion.",
  },
  {
    question: "What compliance parameters are supported out of the box?",
    answer: "Because data never leaves your environment, Prism simplifies SOC 2, HIPAA, and GDPR auditing. Standard role-based access rules and full audit tracing logs are built into the admin console.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="w-full py-24 md:py-32 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Faq
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordions */}
        <div className="divide-y divide-slate-100 border-t border-slate-100">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="py-5">
                <button
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight pr-4">
                    {faq.question}
                  </span>
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-100 text-slate-450">
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-xs sm:text-sm text-slate-500 leading-relaxed pr-8">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
