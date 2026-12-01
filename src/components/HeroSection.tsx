import React, { useState } from 'react';
import { Phone, ArrowRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, HERO_METRICS } from '../data/redbullData';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* 2-Column Hero Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-semibold text-[#D91E2A] tracking-tight mb-4">
                {COMPANY_INFO.divisionName} · Greater Noida, UP
              </p>

              <h1
                className="font-display font-bold text-[#0B162C] tracking-tight leading-[1.08] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)', textWrap: 'balance' }}
              >
                Precision Packing &amp; Punctual Relocation Across India.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Redbull Packers and Movers handles household shifting, corporate office moves,
                enclosed car &amp; bike transport, and palletized storage from Sector 2, Patwari,
                Greater Noida to every major Indian city—with transparent written pricing.
              </p>

              <div className="flex flex-wrap items-center gap-4 mb-8">
                <a
                  href="#quote-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#D91E2A] hover:bg-[#B91722] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D91E2A]"
                >
                  <span>Request Moving Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={COMPANY_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#0B162C] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D91E2A]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Clean unboxed branch trust line */}
            <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#0B162C]">
                <ShieldCheck className="w-4 h-4 text-[#D91E2A]" />
                IBA-Format GST Billing &amp; Transit Insurance
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Door-to-Door Closed Container Fleet</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>{COMPANY_INFO.hours}</span>
            </div>
          </div>

          {/* Right Column: Dominant 16:9 Fleet Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-[#0B162C]">
              {!imgError ? (
                <img
                  src={COMPANY_INFO.images.heroFleet}
                  alt="Redbull Packers and Movers enclosed navy and crimson moving trucks loading sealed cartons"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B162C] to-[#1E293B] text-white">
                  <ShieldCheck className="w-12 h-12 text-[#D91E2A] mb-3" />
                  <p className="font-display text-lg font-bold">Redbull Packers and Movers Fleet</p>
                  <p className="text-sm text-slate-300 mt-1">
                    Closed-Container Logistics · Greater Noida Dispatch
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B162C]/90 via-[#0B162C]/45 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-amber-300 mb-1">
                  Greater Noida West Dispatch Hub
                </p>
                <p className="text-sm sm:text-base font-medium text-white">
                  House No 164, Block D, Sector 2, Patwari, Greater Noida - 201318
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Directly Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#0B162C] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm text-slate-600">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
