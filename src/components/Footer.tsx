import React from 'react';
import { COMPANY_INFO, SERVICES } from '../data/redbullData';
import { RedbullBrandLockup } from './RedbullLogo';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B162C] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <RedbullBrandLockup variant="light" showDivision size="md" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Trusted household shifting, corporate office relocation, hydraulic vehicle transport,
              and palletized warehousing across Greater Noida, Delhi NCR, and all major Indian
              cities.
            </p>
            <div className="text-sm text-slate-300 space-y-1 pt-2">
              <p className="font-medium text-white">{COMPANY_INFO.divisionName}</p>
              <p>{COMPANY_INFO.addressLine1}</p>
              <p>{COMPANY_INFO.addressLine2}</p>
              <p className="pt-1 font-mono text-white tabular-nums">
                Phone:{' '}
                <a href={COMPANY_INFO.telHref} className="hover:text-[#F59E0B] underline underline-offset-4">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Relocation Services
                </a>
              </li>
              <li>
                <a href="#process" className="hover:text-white transition-colors">
                  Packing Process
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-white transition-colors">
                  Rate Estimator
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Operations Gallery
                </a>
              </li>
              <li>
                <a href="#quote-form" className="hover:text-white transition-colors">
                  Request Free Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Core Offerings</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-white transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {COMPANY_INFO.brandName} ({COMPANY_INFO.divisionName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={COMPANY_INFO.justdialProfile1}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Justdial Listing I
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={COMPANY_INFO.justdialProfile2}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Justdial Listing II
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
