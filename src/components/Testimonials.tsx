import React from "react";

const TESTIMONIALS = [
  {
    quote: "Deploying Prism on our local bare-metal clusters transformed our customer success pipeline. We trained the model on 12 years of historical product manuals, and now resolve 82% of technical issues within seconds—without a single token exiting our secure perimeter.",
    author: "Dr. Elena Rostova",
    role: "VP of Engineering",
    company: "Munich Robotics Group",
    initials: "ER"
  },
  {
    quote: "As a regulated financial services institution, public AI APIs were a non-starter. Prism allowed us to build custom investment analysts that run inside our private AWS environment, completely insulated from compliance liabilities.",
    author: "Marc Henderson",
    role: "Chief Information Officer",
    company: "Apex Wealth Partners",
    initials: "MH"
  },
  {
    quote: "The predictability of licensing costs alone justified our switch. We went from volatile, skyrocketing monthly API bills to a fixed, flat infrastructure budget. The performance latency gains are simply an incredible bonus.",
    author: "Sarah Jenkins",
    role: "Director of Product Operations",
    company: "Logos Logistics",
    initials: "SJ"
  }
];

export default function Testimonials() {
  return (
    <section id="resources" className="w-full py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
            Endorsements
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900">
            Validated by Operators
          </h2>
          <p className="mt-4 text-slate-500 max-w-xl text-sm sm:text-base">
            Read how security-focused builders are scaling business capabilities.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between p-8 bg-slate-50/30 border border-slate-100 rounded-2xl relative"
            >
              <div>
                <span className="text-4xl text-slate-200 font-serif leading-none absolute top-4 left-4 select-none">
                  “
                </span>
                <p className="text-slate-600 text-sm leading-relaxed relative z-10 pt-4">
                  {item.quote}
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <div className="h-9 w-9 rounded-full bg-slate-900 flex items-center justify-center text-white text-[11px] font-black tracking-wider">
                  {item.initials}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 leading-tight">
                    {item.author}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    {item.role} • {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
