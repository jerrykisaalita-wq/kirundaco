import React, { useMemo, useState } from 'react';
import { Scale, CheckCircle2, ArrowRight, Shield } from './ProIcons';
import { saveLastCostEstimate, type StoredCostEstimate } from '../lib/sessionTracker';

interface ServiceRateSpec {
  id: string;
  title: string;
  practiceArea: string;
  baseMinUsd: number;
  baseMaxUsd: number;
  baseDays: string;
  description: string;
}

const STANDARD_SERVICES: ServiceRateSpec[] = [
  {
    id: 'corp-governance',
    title: 'Corporate Structuring & Governance Pack',
    practiceArea: 'Corporate Advisory',
    baseMinUsd: 1800,
    baseMaxUsd: 3500,
    baseDays: '5–10 Business Days',
    description: 'Company incorporation, shareholder agreements, board resolutions, and URSB compliance.',
  },
  {
    id: 'commercial-contracts',
    title: 'Commercial Contract, SLA & JV Drafting',
    practiceArea: 'Corporate Advisory',
    baseMinUsd: 1200,
    baseMaxUsd: 2800,
    baseDays: '3–7 Business Days',
    description: 'Bespoke commercial agreements, software licensing SLAs, distribution, or joint venture deeds.',
  },
  {
    id: 'tax-audit-tat',
    title: 'URA Tax Audit Defense & TAT Objection',
    practiceArea: 'Tax Law Practice',
    baseMinUsd: 2500,
    baseMaxUsd: 6000,
    baseDays: '7–14 Business Days',
    description: 'Tax assessment review, statutory objection drafting, EFRIS compliance, and tribunal preparation.',
  },
  {
    id: 'dppa-pdpo-audit',
    title: 'DPPA Data Privacy Audit & PDPO Registration',
    practiceArea: 'Science & Technology',
    baseMinUsd: 1500,
    baseMaxUsd: 3200,
    baseDays: '5–10 Business Days',
    description: 'Full Uganda Data Protection & Privacy Act gap assessment, DPIA framework, and PDPO filing.',
  },
  {
    id: 'aripo-ip-filing',
    title: 'Trademark, Patent & ARIPO IP Filing',
    practiceArea: 'Intellectual Property Agents',
    baseMinUsd: 950,
    baseMaxUsd: 2200,
    baseDays: '4–8 Business Days',
    description: 'Clearance search, URSB national filing or regional ARIPO multi-class trademark/patent application.',
  },
  {
    id: 'commercial-dispute',
    title: 'Commercial Dispute Assessment & Pleadings',
    practiceArea: 'Dispute Resolution & Litigation',
    baseMinUsd: 2200,
    baseMaxUsd: 5500,
    baseDays: '3–7 Business Days',
    description: 'Pre-action statutory notice, plaint/defense drafting, injunction assessment, or arbitral notice.',
  },
  {
    id: 'real-estate-dd',
    title: 'Real Estate & Conveyancing Due Diligence',
    practiceArea: 'Construction Law',
    baseMinUsd: 1400,
    baseMaxUsd: 3000,
    baseDays: '5–10 Business Days',
    description: 'Land Registry title search, encumbrance audit, sale agreement, and transfer instrument review.',
  },
];

const COMPLEXITY_MULTIPLIERS = [
  { id: 'startup', label: 'Startup / Individual', factor: 1.0 },
  { id: 'sme', label: 'Domestic SME / Institution', factor: 1.35 },
  { id: 'enterprise', label: 'Multinational / Cross-Border Group', factor: 1.85 },
];

const URGENCY_MULTIPLIERS = [
  { id: 'standard', label: 'Standard Turnaround', factor: 1.0, turnaroundNote: 'Standard Schedule' },
  { id: 'priority', label: 'Priority (48 Hours)', factor: 1.25, turnaroundNote: '48-Hour Expedited' },
  { id: 'urgent', label: 'Urgent Statutory / Injunction', factor: 1.5, turnaroundNote: 'Immediate Same-Day Triage' },
];

const ADD_ONS = [
  { id: 'eac-review', label: 'Multi-Jurisdiction EAC Harmonization', usd: 900 },
  { id: 'reg-appearance', label: 'Regulatory Appearance (URA / PDPO / URSB)', usd: 650 },
  { id: 'board-brief', label: 'Executive Board / GC Advisory Memorandum', usd: 500 },
];

const USD_TO_UGX = 3700;

interface LegalCostCalculatorProps {
  onApplyEstimate?: (estimate: StoredCostEstimate, practiceArea: string) => void;
  compact?: boolean;
}

export const LegalCostCalculator: React.FC<LegalCostCalculatorProps> = ({
  onApplyEstimate,
  compact = false,
}) => {
  const [serviceId, setServiceId] = useState<string>(STANDARD_SERVICES[0].id);
  const [complexityId, setComplexityId] = useState<string>('sme');
  const [urgencyId, setUrgencyId] = useState<string>('standard');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [currency, setCurrency] = useState<'USD' | 'UGX'>('USD');

  const service = useMemo(
    () => STANDARD_SERVICES.find((s) => s.id === serviceId) ?? STANDARD_SERVICES[0],
    [serviceId]
  );
  const complexity = useMemo(
    () => COMPLEXITY_MULTIPLIERS.find((c) => c.id === complexityId) ?? COMPLEXITY_MULTIPLIERS[1],
    [complexityId]
  );
  const urgency = useMemo(
    () => URGENCY_MULTIPLIERS.find((u) => u.id === urgencyId) ?? URGENCY_MULTIPLIERS[0],
    [urgencyId]
  );

  const calculation = useMemo(() => {
    const addOnTotalUsd = selectedAddOns.reduce((sum, id) => {
      const found = ADD_ONS.find((a) => a.id === id);
      return sum + (found ? found.usd : 0);
    }, 0);

    const minUsd = Math.round((service.baseMinUsd * complexity.factor * urgency.factor + addOnTotalUsd) / 50) * 50;
    const maxUsd = Math.round((service.baseMaxUsd * complexity.factor * urgency.factor + addOnTotalUsd) / 50) * 50;

    const rate = currency === 'UGX' ? USD_TO_UGX : 1;
    const minFee = minUsd * rate;
    const maxFee = maxUsd * rate;

    const turnaround =
      urgency.id === 'standard' ? service.baseDays : urgency.turnaroundNote;

    return { minFee, maxFee, turnaround, addOnLabels: selectedAddOns.map((id) => ADD_ONS.find((a) => a.id === id)?.label ?? id) };
  }, [service, complexity, urgency, selectedAddOns, currency]);

  const formatMoney = (amount: number) => {
    if (currency === 'UGX') {
      return `UGX ${amount.toLocaleString('en-US')}`;
    }
    return `$${amount.toLocaleString('en-US')}`;
  };

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleLockIntoIntake = () => {
    const estimate: StoredCostEstimate = {
      serviceTitle: service.title,
      currency,
      minFee: calculation.minFee,
      maxFee: calculation.maxFee,
      turnaround: calculation.turnaround,
      complexity: complexity.label,
      addOns: calculation.addOnLabels,
      estimatedAt: new Date().toISOString(),
    };
    saveLastCostEstimate(estimate);
    onApplyEstimate?.(estimate, service.practiceArea);
  };

  return (
    <div
      id="cost-calculator"
      className={`bg-white border border-[#e2e2e2] rounded-3xl shadow-sm overflow-hidden ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ececec] mb-7">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-1">
            <Scale size={14} />
            <span>Interactive Fee Estimator</span>
          </div>
          <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-[#171717]">
            Standard Legal Services Cost Calculator
          </h3>
          <p className="text-xs sm:text-sm text-[#666] font-light mt-1">
            Generate an indicative Chambers fee range before submitting your brief.
          </p>
        </div>

        {/* Currency Switcher */}
        <div
          role="group"
          aria-label="Select fee currency"
          className="inline-flex items-center p-1 rounded-full bg-[#fafafa] border border-[#e2e2e2] self-start sm:self-auto"
        >
          {(['USD', 'UGX'] as const).map((curr) => (
            <button
              key={curr}
              type="button"
              onClick={() => setCurrency(curr)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wider transition-colors cursor-pointer ${
                currency === curr
                  ? 'bg-[#171717] text-[#C6B39A]'
                  : 'text-[#555] hover:text-[#171717]'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Standard Service */}
          <div>
            <label
              htmlFor="calc-service-select"
              className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2"
            >
              1. Standard Legal Service
            </label>
            <select
              id="calc-service-select"
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              className="w-full px-4 py-3 text-xs sm:text-sm bg-[#fafafa] border border-[#e2e2e2] rounded-xl text-[#272727] focus:outline-none focus:border-[#C6B39A]"
            >
              {STANDARD_SERVICES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <p className="text-xs text-[#758696] font-light mt-1.5">{service.description}</p>
          </div>

          {/* 2. Entity Scale */}
          <div>
            <div className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
              2. Entity Complexity &amp; Scope
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {COMPLEXITY_MULTIPLIERS.map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setComplexityId(comp.id)}
                  className={`px-3.5 py-3 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                    complexityId === comp.id
                      ? 'bg-[#171717] text-white border-[#171717] shadow-sm'
                      : 'bg-[#fafafa] text-[#444] border-[#e2e2e2] hover:border-[#C6B39A]'
                  }`}
                >
                  <span className="font-semibold block">{comp.label}</span>
                  <span
                    className={`text-[10px] ${
                      complexityId === comp.id ? 'text-[#C6B39A]' : 'text-[#758696]'
                    }`}
                  >
                    {comp.factor}x factor
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Turnaround Tier */}
          <div>
            <div className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
              3. Required Turnaround
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {URGENCY_MULTIPLIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setUrgencyId(tier.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                    urgencyId === tier.id
                      ? 'bg-[#C6B39A]/20 text-[#171717] border-[#C6B39A] font-semibold'
                      : 'bg-[#fafafa] text-[#555] border-[#e2e2e2] hover:border-[#C6B39A]'
                  }`}
                >
                  {tier.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Optional Add-Ons */}
          <div>
            <div className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
              4. Optional Scope Extensions
            </div>
            <div className="space-y-2">
              {ADD_ONS.map((addon) => {
                const checked = selectedAddOns.includes(addon.id);
                return (
                  <label
                    key={addon.id}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                      checked
                        ? 'bg-[#faf8f4] border-[#C6B39A] text-[#171717]'
                        : 'bg-[#fafafa] border-[#e2e2e2] text-[#555]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddOn(addon.id)}
                        className="accent-[#171717] rounded"
                      />
                      <span className="font-medium">{addon.label}</span>
                    </span>
                    <span className="font-mono text-[11px] text-[#9A8466] font-semibold shrink-0">
                      +{currency === 'UGX' ? `UGX ${(addon.usd * USD_TO_UGX).toLocaleString('en-US')}` : `$${addon.usd}`}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Live Output Panel */}
        <div className="lg:col-span-5">
          <div className="bg-[#171717] text-white rounded-2xl p-6 sm:p-7 border border-[#2d2d2d] space-y-5">
            <div>
              <div className="text-[10.5px] uppercase tracking-widest text-[#C6B39A] font-bold mb-1">
                Indicative Professional Fee Range
              </div>
              <div className="font-luxury text-3xl sm:text-4xl font-bold text-white sc-nums">
                {formatMoney(calculation.minFee)} &ndash; {formatMoney(calculation.maxFee)}
              </div>
              <div className="text-xs text-white/65 mt-1">
                Practice Group: <span className="text-white">{service.practiceArea}</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-white/80">
              <div className="flex items-center justify-between">
                <span className="text-white/60">Estimated Turnaround</span>
                <span className="font-semibold text-[#C6B39A]">{calculation.turnaround}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">Entity Profile</span>
                <span className="font-semibold">{complexity.label}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60">Additional Modules</span>
                <span className="font-semibold">{selectedAddOns.length} selected</span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-white/70 font-light leading-relaxed flex items-start gap-2.5">
              <Shield size={14} className="text-[#C6B39A] shrink-0 mt-0.5" />
              <span>
                Indicative legal fee estimate excluding statutory court/URSB disbursements and VAT. Formal task-based budgets are confirmed following conflict screening.
              </span>
            </div>

            {onApplyEstimate ? (
              <button
                type="button"
                onClick={handleLockIntoIntake}
                className="w-full py-3.5 px-5 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Attach Estimate to Client Intake</span>
                <ArrowRight size={14} />
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs text-[#C6B39A] font-semibold">
                <CheckCircle2 size={14} />
                <span>Saved for your next Chambers enquiry</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
