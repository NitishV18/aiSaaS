import React from "react";

export default function LogoWall() {
  return (
    <section className="w-full py-16 border-y border-slate-100 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
          Trusted by Modern Enterprises & Fast Growing Teams
        </p>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-6 gap-8 items-center justify-items-center opacity-40 grayscale contrast-200">
          {/* Logo 1 */}
          <div className="flex items-center gap-1.5 font-bold text-slate-900 text-lg tracking-tight select-none">
            <div className="h-5 w-5 rounded-sm bg-slate-900 flex items-center justify-center text-white text-[10px] font-black">
              A
            </div>
            <span>Acme Corp</span>
          </div>
          {/* Logo 2 */}
          <div className="flex items-center gap-1.5 font-bold text-slate-900 text-lg tracking-tight select-none">
            <div className="h-5 w-5 rounded-full border border-slate-900 flex items-center justify-center text-slate-900 text-[10px] font-black">
              ●
            </div>
            <span>Orbit</span>
          </div>
          {/* Logo 3 */}
          <div className="flex items-center gap-1.5 font-bold text-slate-900 text-lg tracking-tight select-none">
            <span>▽</span>
            <span>Vercel</span>
          </div>
          {/* Logo 4 */}
          <div className="flex items-center gap-1.5 font-bold text-slate-900 text-lg tracking-tight select-none">
            <span>✦</span>
            <span>Linear</span>
          </div>
          {/* Logo 5 */}
          <div className="flex items-center gap-1.5 font-bold text-slate-900 text-lg tracking-tight select-none">
            <span className="italic">S</span>
            <span>Stripe</span>
          </div>
          {/* Logo 6 */}
          <div className="flex items-center gap-1.5 font-bold text-slate-900 text-lg tracking-tight select-none">
            <span>[N]</span>
            <span>Notion</span>
          </div>
        </div>
      </div>
    </section>
  );
}
