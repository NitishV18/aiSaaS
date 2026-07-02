"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Shield, RefreshCw, Zap, HardDrive } from "lucide-react";

const WORDS = [
  "Hospitals",
  "Schools",
  "Law Firms",
  "Manufacturers",
  "Hotels",
  "Marketing Agencies",
  "Construction",
  "Real Estate",
  "Insurance",
  "Retail",
  "Universities",
  "Finance",
  "Accounting",
  "Logistics",
  "Warehouses",
  "Ecommerce",
  "Factories",
  "Startups",
  "Enterprise",
  "Everyone",
  "Your Business"
];

export default function Hero() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullWord = WORDS[currentWordIndex];

    if (!isDeleting) {
      // Typing
      if (currentText.length < fullWord.length) {
        timer = setTimeout(() => {
          setCurrentText(fullWord.slice(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        // Pause before deleting
        timer = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(40); // Delete faster
        }, 1200);
      }
    } else {
      // Deleting
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullWord.slice(0, currentText.length - 1));
        }, typingSpeed);
      } else {
        // Switch word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % WORDS.length);
        setTypingSpeed(80); // Reset speed for next word typing
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  return (
    <section className="relative w-full pt-32 pb-24 md:pt-44 md:pb-36 flex flex-col items-center justify-center overflow-hidden px-4 select-none">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* H1 Heading */}
        <h1 className="text-[44px] sm:text-[64px] md:text-[110px] font-black tracking-[-0.06em] leading-[0.95] text-slate-900 flex flex-col items-center justify-center">
          <span className="block text-slate-900 opacity-90">Personal AI for</span>
          <span className="block min-h-[1.1em] text-slate-900 relative">
            {currentText}
            {/* Invisibly render the longest word to preserve layout sizing and prevent jumps */}
            <span className="invisible select-none pointer-events-none block h-0 overflow-hidden">
              Your Business
            </span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 text-lg sm:text-xl text-slate-500 max-w-[700px] leading-relaxed font-normal">
          Train your business knowledge into a private AI that runs on your own infrastructure with complete ownership, enterprise-grade security, and predictable costs.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
          <a
            href="/demo"
            className="group relative inline-flex h-12 items-center justify-center rounded-full bg-slate-900 px-8 text-sm font-medium text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            Try Demo
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#demo"
            className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-8 text-sm font-medium text-slate-900 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200"
          >
            Book a Demo
          </a>
        </div>

        {/* Trust Row */}
        <div className="mt-20 grid grid-cols-2 md:flex md:flex-row items-center justify-center gap-6 md:gap-12 text-slate-400 text-xs sm:text-sm font-medium">
          <div className="flex items-center gap-2 justify-center">
            <Shield className="h-4 w-4 text-slate-300" />
            <span>Private Deployment</span>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <RefreshCw className="h-4 w-4 text-slate-300" />
            <span>Unlimited Usage</span>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <Zap className="h-4 w-4 text-slate-300" />
            <span>Enterprise Ready</span>
          </div>
          <div className="flex items-center gap-2 justify-center">
            <HardDrive className="h-4 w-4 text-slate-300" />
            <span>Self Hosted</span>
          </div>
        </div>
      </div>
    </section>
  );
}
