import React, { useState } from 'react';
import { ArrowUpRight, Check, Package, X } from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/redbullData';

interface ServicesSectionProps {
  onSelectServiceForQuote: (service: ServiceItem) => void;
}

type CategoryFilter = 'all' | 'household' | 'corporate' | 'vehicles';

const FILTER_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'household', label: 'Household' },
  { id: 'corporate', label: 'Corporate & Freight' },
  { id: 'vehicles', label: 'Vehicles & Storage' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((item) => item.category === filter);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Functional Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#D91E2A] mb-2">Core Capabilities</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B162C] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Complete Packing, Moving &amp; Logistics Solutions
            </h2>
            <p className="text-slate-600 mt-3 text-base leading-relaxed">
              Every move from Greater Noida or Delhi NCR is supervised by trained company crew
              using multi-layer protective packing materials and closed-body vehicles.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter relocation services"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0B162C] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B162C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {visibleServices.map((service, idx) => {
            let spanClass = 'lg:col-span-4';
            let isHorizontal = false;
            if (filter === 'all') {
              if (idx === 0) spanClass = 'md:col-span-2 lg:col-span-7';
              else if (idx === 1) spanClass = 'lg:col-span-5';
              else if (idx === 5) {
                spanClass = 'md:col-span-2 lg:col-span-12';
                isHorizontal = true;
              }
            } else {
              spanClass = visibleServices.length === 2 ? 'lg:col-span-6' : 'lg:col-span-4';
            }
            const hasFailed = Boolean(failedImages[service.id]);

            return (
              <article
                key={service.id}
                className={`group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col ${
                  isHorizontal ? 'lg:grid lg:grid-cols-12' : ''
                } transition-colors duration-150 hover:border-slate-300 ${spanClass}`}
              >
                <div
                  className={`relative bg-slate-100 overflow-hidden ${
                    isHorizontal
                      ? 'aspect-[4/3] lg:aspect-auto lg:col-span-5 lg:h-full'
                      : idx === 0 && filter === 'all'
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {!hasFailed ? (
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(service.id)}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-100 text-slate-600">
                      <Package className="w-8 h-8 text-[#D91E2A] mb-2" />
                      <span className="text-sm font-medium text-[#0B162C] text-center">
                        {service.title}
                      </span>
                    </div>
                  )}
                </div>

                <div
                  className={`p-6 flex-1 flex flex-col justify-between gap-5 ${
                    isHorizontal ? 'lg:col-span-7 lg:p-8' : ''
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500 mb-2">{service.meta}</p>
                    <h3 className="font-display text-xl font-bold text-[#0B162C] tracking-tight mb-2.5">
                      <span className="text-[#D91E2A] font-mono text-base mr-2 tabular-nums">
                        {service.index}
                      </span>
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.summary}</p>

                    <ul className="space-y-2 border-t border-slate-100 pt-4">
                      {service.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <Check className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => setActiveModalService(service)}
                      className="text-sm font-semibold text-[#0B162C] hover:text-[#D91E2A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      View Packing Scope
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectServiceForQuote(service)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0B162C] hover:bg-[#D91E2A] rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <span>Book Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div
          className="fixed inset-0 z-50 bg-[#0B162C]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveModalService(null)}
        >
          <div
            className="bg-white rounded-xl border border-slate-200 max-w-xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-slate-100">
              {!failedImages[activeModalService.id] ? (
                <img
                  src={activeModalService.image}
                  alt={activeModalService.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100">
                  <Package className="w-10 h-10 text-[#D91E2A]" />
                </div>
              )}
              <button
                type="button"
                onClick={() => setActiveModalService(null)}
                aria-label="Close service details"
                className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-white/95 text-[#0B162C] hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs font-medium text-slate-500 mb-1">{activeModalService.meta}</p>
              <h3
                id="service-modal-title"
                className="font-display text-2xl font-bold text-[#0B162C] mb-3"
              >
                {activeModalService.index} {activeModalService.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {activeModalService.summary}
              </p>

              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 mb-6">
                <p className="text-xs font-semibold text-[#0B162C] mb-2.5">
                  Included Standard Deliverables
                </p>
                <ul className="space-y-2">
                  {activeModalService.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#D91E2A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModalService(null)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const selected = activeModalService;
                    setActiveModalService(null);
                    onSelectServiceForQuote(selected);
                  }}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D91E2A] hover:bg-[#B91722] rounded-lg cursor-pointer"
                >
                  Calculate &amp; Book This Service
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
