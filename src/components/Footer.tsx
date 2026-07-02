import React from "react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-100 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-12">
        {/* Brand Column */}
        <div className="col-span-2 flex flex-col items-start gap-4">
          <a href="#" className="flex items-center gap-2 font-black text-xl tracking-tight text-slate-900">
            <span className="h-6 w-6 rounded bg-slate-900 flex items-center justify-center text-white text-xs font-black">
              P
            </span>
            <span>PRISM</span>
          </a>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed font-semibold">
            Sovereign corporate intelligence. Built for compliance, security, and full data self-hosting.
          </p>
        </div>

        {/* Product Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Product</h4>
          <a href="#platform" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Platform</a>
          <a href="/models" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Model Registry</a>
          <a href="#solutions" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Solutions</a>
          <a href="#pricing" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Pricing</a>
          <a href="#security" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Security</a>
        </div>

        {/* Company Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Company</h4>
          <a href="#about" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">About Us</a>
          <a href="#careers" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Careers</a>
          <a href="#blog" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Blog</a>
          <a href="#press" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Press</a>
        </div>

        {/* Legal Links */}
        <div className="flex flex-col gap-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Legal & Compliance</h4>
          <a href="/privacy" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Privacy Policy</a>
          <a href="/terms" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Terms of Service</a>
          <a href="/dpdp" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">DPDP India Act</a>
          <a href="/liability" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Company Liability</a>
          <a href="/fair-use" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Fair Use Policy</a>
          <a href="/refund" className="text-xs text-slate-500 hover:text-slate-900 transition-colors font-medium">Refund Policy</a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <span className="font-semibold">© {currentYear} Prism Infrastructure Inc. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#twitter" className="hover:text-slate-950 transition-colors font-semibold">Twitter</a>
          <a href="#github" className="hover:text-slate-950 transition-colors font-semibold">GitHub</a>
          <a href="#linkedin" className="hover:text-slate-950 transition-colors font-semibold">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
