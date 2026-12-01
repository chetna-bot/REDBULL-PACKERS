import React from 'react';
import { PROCESS_STEPS, PACKING_STANDARDS, TESTIMONIALS } from '../data/redbullData';

export const ProcessAndProof: React.FC = () => {
  return (
    <section id="process" className="py-16 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4-Step Execution Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">How Redbull Moves</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B162C] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Four Disciplined Stages from Survey to Unpacking
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-8">
              Every move follows a documented checklist managed from our Greater Noida operations
              desk—eliminating last-minute truck delays, loose stacking, or unverified third-party
              brokers.
            </p>

            {/* Packing Materials Specification Table */}
            <div className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6">
              <h3 className="font-display text-base font-bold text-[#0B162C] mb-4">
                Multi-Layer Packing Materials Standard
              </h3>
              <dl className="divide-y divide-slate-200">
                {PACKING_STANDARDS.map((item) => (
                  <div key={item.material} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-sm font-semibold text-[#0B162C]">{item.material}</dt>
                    <dd className="text-xs sm:text-sm text-slate-600 mt-0.5">{item.spec}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#D91E2A] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#0B162C] mt-2 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Adjacent Proof: Attributable Client Reviews */}
        <div className="mt-16 pt-14 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#D91E2A] mb-1">Verified Relocation Outcomes</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B162C] tracking-tight">
                Recent Household &amp; Corporate Moves
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              Documented routes dispatched from Greater Noida West &amp; Delhi NCR
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-[#F8FAFC] rounded-xl border border-slate-200 p-6 flex flex-col justify-between gap-6"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-3">
                    {item.route} · {item.service}
                  </p>
                  <blockquote className="text-sm text-slate-700 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-semibold text-[#D91E2A] mb-2">{item.outcome}</p>
                  <div className="text-sm font-bold text-[#0B162C]">{item.name}</div>
                  <div className="text-xs text-slate-600">{item.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
