import React, { useState } from 'react';
import { Check, ChevronDown, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, FAQS, SERVICE_CORRIDORS } from '../data/redbullData';

export const CoverageFaqContact: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* City Corridors & FAQ Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* City Corridors */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Network Coverage</p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#0B162C] tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Greater Noida Local &amp; Pan-India Express Lanes
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
              Daily dispatches from Sector 2, Patwari and Greater Noida West serving residential
              societies across Delhi NCR and major interstate hubs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 border-t border-slate-200 pt-5">
              {SERVICE_CORRIDORS.map((city) => (
                <div key={city} className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D91E2A] shrink-0" aria-hidden="true" />
                  <span>{city}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Moving Guidance</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B162C] tracking-tight mb-6">
              Frequently Asked Questions
            </h2>

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-[#F8FAFC]">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="px-5 py-4">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer py-1"
                    >
                      <span className="font-display text-base font-semibold text-[#0B162C]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#D91E2A]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Head Office & Direct Dispatch Contact Card */}
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#D91E2A]">Head Office &amp; Dispatch Desk</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B162C] tracking-tight">
                {COMPANY_INFO.brandName}
              </h2>
              <p className="text-sm font-semibold text-slate-700">{COMPANY_INFO.divisionName}</p>

              <div className="flex items-start gap-3 text-sm sm:text-base text-slate-700 pt-1">
                <MapPin className="w-5 h-5 text-[#D91E2A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#0B162C]">{COMPANY_INFO.addressLine1}</p>
                  <p className="text-slate-600">{COMPANY_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B162C] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-500" />
                      <span>Copy Branch Address</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    COMPANY_INFO.fullAddress
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B162C] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#D91E2A]" />
                  <span>Open in Maps</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4">
              <div>
                <p className="text-xs font-medium text-slate-500">24x7 Relocation Helpline</p>
                <a
                  href={COMPANY_INFO.telHref}
                  className="mt-1 inline-flex items-center gap-2.5 font-mono text-2xl font-bold text-[#0B162C] hover:text-[#D91E2A] tabular-nums transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#D91E2A]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-medium text-slate-500">Official Dispatch Email</p>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="mt-1 inline-flex items-center gap-2 text-sm font-medium text-[#0B162C] hover:text-[#D91E2A]"
                >
                  <Mail className="w-4 h-4 text-slate-500" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.telHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#D91E2A] hover:bg-[#B91722] rounded-lg whitespace-nowrap"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0B162C] hover:bg-[#132240] rounded-lg whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
