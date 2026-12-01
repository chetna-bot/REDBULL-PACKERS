import React, { useEffect, useMemo, useState } from 'react';
import { Calculator, CheckCircle2, Phone, Send } from 'lucide-react';
import { COMPANY_INFO, ServiceItem } from '../data/redbullData';

interface CostEstimatorAndQuoteProps {
  selectedService: ServiceItem | null;
}

type MoveType = '1bhk' | '2bhk' | '3bhk' | 'office' | 'vehicle';
type DistanceBand = 'local' | 'regional' | 'interstate' | 'cross_country';
type PackingTier = 'standard' | 'premium';

const MOVE_TYPE_OPTIONS: { id: MoveType; label: string; baseMin: number; baseMax: number }[] = [
  { id: '1bhk', label: '1 BHK Home', baseMin: 4200, baseMax: 6500 },
  { id: '2bhk', label: '2 BHK Home', baseMin: 7200, baseMax: 10800 },
  { id: '3bhk', label: '3 BHK / Villa', baseMin: 11200, baseMax: 16800 },
  { id: 'office', label: 'Office / Commercial', baseMin: 14500, baseMax: 24000 },
  { id: 'vehicle', label: 'Car / Bike Carrier', baseMin: 5500, baseMax: 9200 },
];

const DISTANCE_OPTIONS: { id: DistanceBand; label: string; multiplier: number; eta: string }[] = [
  { id: 'local', label: 'Local NCR (< 50 km)', multiplier: 1.0, eta: 'Same-day completion' },
  { id: 'regional', label: 'Regional (50 - 400 km)', multiplier: 1.65, eta: '1 - 2 days transit' },
  { id: 'interstate', label: 'Interstate (400 - 1,200 km)', multiplier: 2.35, eta: '3 - 5 days transit' },
  { id: 'cross_country', label: 'Pan-India (1,200+ km)', multiplier: 3.15, eta: '5 - 8 days transit' },
];

export const CostEstimatorAndQuote: React.FC<CostEstimatorAndQuoteProps> = ({ selectedService }) => {
  // Estimator State
  const [moveType, setMoveType] = useState<MoveType>('2bhk');
  const [distance, setDistance] = useState<DistanceBand>('local');
  const [packingTier, setPackingTier] = useState<PackingTier>('premium');
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [includeHandyman, setIncludeHandyman] = useState(false);

  // Quote Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [originCity, setOriginCity] = useState('Greater Noida Sector 2, Patwari');
  const [destCity, setDestCity] = useState('');
  const [moveDate, setMoveDate] = useState('');
  const [serviceChoice, setServiceChoice] = useState('Home Shifting & Household Relocation');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setMoveType(selectedService.estimatorType);
      setServiceChoice(selectedService.title);
    }
  }, [selectedService]);

  const estimate = useMemo(() => {
    const typeObj = MOVE_TYPE_OPTIONS.find((m) => m.id === moveType) ?? MOVE_TYPE_OPTIONS[1];
    const distObj = DISTANCE_OPTIONS.find((d) => d.id === distance) ?? DISTANCE_OPTIONS[0];
    const tierFactor = packingTier === 'premium' ? 1.18 : 1.0;

    let minCost = Math.round(typeObj.baseMin * distObj.multiplier * tierFactor);
    let maxCost = Math.round(typeObj.baseMax * distObj.multiplier * tierFactor);

    const insuranceFee = includeInsurance ? 1200 : 0;
    const handymanFee = includeHandyman ? 1500 : 0;

    minCost += insuranceFee + handymanFee;
    maxCost += insuranceFee + handymanFee;

    return {
      minCost,
      maxCost,
      eta: distObj.eta,
      typeLabel: typeObj.label,
      distanceLabel: distObj.label,
    };
  }, [moveType, distance, packingTier, includeInsurance, includeHandyman]);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const handleApplyEstimateToForm = () => {
    const summaryLine = `Estimated Scope: ${estimate.typeLabel} · ${estimate.distanceLabel} · ${
      packingTier === 'premium' ? 'Premium 3-Layer Packing' : 'Standard 2-Layer Packing'
    } (${formatINR(estimate.minCost)} - ${formatINR(estimate.maxCost)})`;
    setNotes(summaryLine);
    const inputEl = document.getElementById('quote-full-name');
    inputEl?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanedPhone = phone.replace(/\D/g, '');
    if (fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!originCity.trim() || !destCity.trim()) {
      setFormError('Please enter both pickup and destination cities.');
      return;
    }

    const refId = `RB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  const buildWhatsAppSummary = () => {
    const text = `Hello Redbull Packers and Movers, I need a moving quote.%0AName: ${encodeURIComponent(
      fullName || 'Customer'
    )}%0APhone: ${encodeURIComponent(phone || COMPANY_INFO.phoneRaw)}%0AService: ${encodeURIComponent(
      serviceChoice
    )}%0AFrom: ${encodeURIComponent(originCity)}%0ATo: ${encodeURIComponent(
      destCity || 'Destination City'
    )}%0ADate: ${encodeURIComponent(moveDate || 'Flexible')}`;
    return `${COMPANY_INFO.whatsappHref}?text=${text}`;
  };

  return (
    <section id="estimator" className="py-16 lg:py-24 bg-[#0B162C] text-white border-b border-slate-800">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#F59E0B] mb-2">Transparent Rate Guidance</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Instant Moving Cost Estimator &amp; Survey Booking
          </h2>
          <p className="text-slate-300 mt-3 text-base leading-relaxed">
            Calculate an indicative freight &amp; packing range before booking a written inspection
            from our Sector 2, Patwari office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Real-Time Cost Calculator */}
          <div className="lg:col-span-6 bg-[#132240] rounded-xl border border-slate-700/80 p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-700/80">
              <Calculator className="w-5 h-5 text-[#F59E0B]" />
              <h3 className="font-display text-xl font-bold text-white">
                Interactive Estimate Calculator
              </h3>
            </div>

            {/* Move Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2.5">
                1. Property or Vehicle Size
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {MOVE_TYPE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMoveType(opt.id)}
                    className={`px-3 py-2.5 text-xs sm:text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                      moveType === opt.id
                        ? 'bg-[#D91E2A] border-[#D91E2A] text-white'
                        : 'bg-[#0B162C]/60 border-slate-700 text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Distance Band */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2.5">
                2. Relocation Distance Corridor
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {DISTANCE_OPTIONS.map((dist) => (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => setDistance(dist.id)}
                    className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                      distance === dist.id
                        ? 'bg-white text-[#0B162C] border-white'
                        : 'bg-[#0B162C]/60 border-slate-700 text-slate-200 hover:border-slate-500'
                    }`}
                  >
                    {dist.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Packing Tier & Add-ons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  3. Packing Protection
                </label>
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setPackingTier('standard')}
                    className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border text-left cursor-pointer ${
                      packingTier === 'standard'
                        ? 'bg-white text-[#0B162C] border-white'
                        : 'bg-[#0B162C]/60 border-slate-700 text-slate-200'
                    }`}
                  >
                    Standard 2-Layer Wrap
                  </button>
                  <button
                    type="button"
                    onClick={() => setPackingTier('premium')}
                    className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border text-left cursor-pointer ${
                      packingTier === 'premium'
                        ? 'bg-white text-[#0B162C] border-white'
                        : 'bg-[#0B162C]/60 border-slate-700 text-slate-200'
                    }`}
                  >
                    Premium 3-Layer + Crating
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  4. Optional Add-ons
                </label>
                <div className="space-y-2.5 pt-1">
                  <label className="flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeInsurance}
                      onChange={(e) => setIncludeInsurance(e.target.checked)}
                      className="w-4 h-4 accent-[#D91E2A] rounded"
                    />
                    <span>Transit Risk Insurance</span>
                  </label>
                  <label className="flex items-center gap-2.5 text-sm text-slate-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeHandyman}
                      onChange={(e) => setIncludeHandyman(e.target.checked)}
                      className="w-4 h-4 accent-[#D91E2A] rounded"
                    />
                    <span>AC &amp; Carpentry Crew</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Output Box */}
            <div className="bg-[#0B162C] rounded-xl border border-slate-700 p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                <span className="text-xs font-medium text-slate-300">
                  Indicative Estimate Range
                </span>
                <span className="text-xs font-mono text-[#F59E0B]">{estimate.eta}</span>
              </div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {formatINR(estimate.minCost)} – {formatINR(estimate.maxCost)}
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Includes packing cartons, loading crew, and door-to-door transport. Exact price
                confirmed after inventory check.
              </p>

              <button
                type="button"
                onClick={handleApplyEstimateToForm}
                className="mt-4 w-full py-2.5 px-4 text-sm font-semibold text-[#0B162C] bg-white hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              >
                Use This Estimate in Quote Form
              </button>
            </div>
          </div>

          {/* Right Column: Lead Capture Quote Form */}
          <div
            id="quote-form"
            className="lg:col-span-6 bg-white text-[#0F172A] rounded-xl border border-slate-200 p-6 sm:p-8"
          >
            {submittedRef ? (
              <div className="py-6 space-y-5">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs font-mono font-semibold text-emerald-700 mb-1">
                    Request Logged · Ref {submittedRef}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#0B162C]">
                    Thank You, {fullName}. Your Quote Request Is Ready.
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Our dispatch coordinator at House No 164, Block D, Sector 2, Patwari will call{' '}
                    <span className="font-mono font-semibold text-[#0B162C]">{phone}</span> within
                    15 minutes during working hours.
                  </p>
                </div>

                <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 text-sm space-y-1.5">
                  <div>
                    <span className="text-slate-500">Service:</span>{' '}
                    <span className="font-medium text-[#0B162C]">{serviceChoice}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Route:</span>{' '}
                    <span className="font-medium text-[#0B162C]">
                      {originCity} → {destCity}
                    </span>
                  </div>
                  {moveDate && (
                    <div>
                      <span className="text-slate-500">Target Date:</span>{' '}
                      <span className="font-medium text-[#0B162C] font-mono">{moveDate}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsAppSummary()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#D91E2A] hover:bg-[#B91722] rounded-lg"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Instantly on WhatsApp</span>
                  </a>
                  <a
                    href={COMPANY_INFO.telHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B162C] bg-slate-100 hover:bg-slate-200 rounded-lg font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#D91E2A]" />
                    <span>Call {COMPANY_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#0B162C] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="pb-3 border-b border-slate-200">
                  <h3 className="font-display text-xl font-bold text-[#0B162C]">
                    Request Free Written Quotation
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Direct dispatch helpline:{' '}
                    <a
                      href={COMPANY_INFO.telHref}
                      className="font-mono font-semibold text-[#D91E2A] hover:underline"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium"
                  >
                    {formError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-full-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="quote-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Amit Verma"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-origin"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Moving From *
                    </label>
                    <input
                      id="quote-origin"
                      type="text"
                      required
                      value={originCity}
                      onChange={(e) => setOriginCity(e.target.value)}
                      placeholder="Pickup locality & city"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="quote-dest"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Moving To *
                    </label>
                    <input
                      id="quote-dest"
                      type="text"
                      required
                      value={destCity}
                      onChange={(e) => setDestCity(e.target.value)}
                      placeholder="e.g. Pune / Bengaluru / Noida"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Relocation Service
                    </label>
                    <select
                      id="quote-service"
                      value={serviceChoice}
                      onChange={(e) => setServiceChoice(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                    >
                      <option>Home Shifting &amp; Household Relocation</option>
                      <option>Corporate &amp; Office Relocation</option>
                      <option>Car Carrier &amp; Bike Shifting</option>
                      <option>Warehouse &amp; Climate-Safe Storage</option>
                      <option>Industrial &amp; Commercial Freight</option>
                      <option>Carpentry, AC &amp; Appliance Uninstallation</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-date"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Tentative Move Date
                    </label>
                    <input
                      id="quote-date"
                      type="date"
                      value={moveDate}
                      onChange={(e) => setMoveDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Inventory / Floor / Lift Details
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Mention major appliances, floor number, lift availability, or vehicle model..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#D91E2A] focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-[#D91E2A] hover:bg-[#B91722] rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  Confirm Free Survey &amp; Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
