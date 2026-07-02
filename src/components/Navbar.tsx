"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { name: "Platform", href: "#platform" },
  { name: "Models", href: "/models" },
  { name: "Solutions", href: "#solutions" },
  { name: "Pricing", href: "#pricing" },
  { name: "Resources", href: "#resources" },
  { name: "Developers", href: "#developers" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-slate-100 py-4"
            : "bg-transparent border-b border-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-black text-xl tracking-tight text-slate-900">
            <span className="h-6 w-6 rounded bg-slate-900 flex items-center justify-center text-white text-xs font-black">
              P
            </span>
            <span>PRISM</span>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
            {LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition-colors hover:text-slate-900 relative after:absolute after:bottom-[-4px] after:left-0 after:h-[1.5px] after:w-0 after:bg-slate-900 after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#demo"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
            >
              Book Demo
            </a>
            <a
              href="/demo"
              className="inline-flex h-9 items-center justify-center rounded-full bg-slate-900 px-5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none"
            >
              Try Demo
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-slate-600 hover:text-slate-900 focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[73px] z-40 bg-white border-b border-slate-100 shadow-lg p-6 md:hidden flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-4 text-base font-semibold text-slate-600">
              {LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-slate-900 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <hr className="border-slate-100" />
            <div className="flex flex-col gap-3">
              <a
                href="#demo"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center h-11 rounded-full border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Book Demo
              </a>
              <a
                href="/demo"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center h-11 rounded-full bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Try Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
