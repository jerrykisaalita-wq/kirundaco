import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Shield,
  Send,
} from './ProIcons';
import { PRACTICE_AREAS } from '../data/firmData';
import {
  getSessionId,
  getBrowsingHistory,
  getSavedVisitorEmail,
  getLastCostEstimate,
  type StoredCostEstimate,
} from '../lib/sessionTracker';

interface ClientIntakeWizardProps {
  preselectedEstimate?: StoredCostEstimate | null;
  preselectedPracticeArea?: string;
}

export const ClientIntakeWizard: React.FC<ClientIntakeWizardProps> = ({
  preselectedEstimate,
  preselectedPracticeArea,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    leadScore: number;
    routingDepartment: string;
    assignedCounselLead: string;
    crmDispatched: boolean;
  } | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    email: getSavedVisitorEmail(),
    phone: '',
    organization: '',
    clientType: 'Corporate / Multinational Enterprise',
    jurisdiction: 'Uganda',
    practiceArea: preselectedPracticeArea || PRACTICE_AREAS[0].title,
    opposingParty: '',
    matterStage: 'Initial Advisory / Structuring',
    urgency: 'Standard (3–5 Business Days)',
    preferredFeeModel: 'Fixed Milestone',
    estimatedBudgetBracket: '$2,500 – $10,000',
    summary: '',
    consentAccepted: false,
  });

  const activeEstimate = preselectedEstimate ?? getLastCostEstimate();

  useEffect(() => {
    if (preselectedPracticeArea) {
      setForm((prev) => ({ ...prev, practiceArea: preselectedPracticeArea }));
    }
  }, [preselectedPracticeArea]);

  const canProceedStep1 =
    form.fullName.trim().length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const canProceedStep2 = form.practiceArea.trim().length > 0;
  const canSubmit = form.summary.trim().length >= 10 && form.consentAccepted;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      setError('Please summarize your legal matter and confirm data processing consent.');
      return;
    }
    setError('');
    setSubmitting(true);

    try {
      const resp = await fetch('/api/leads/intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          sessionId: getSessionId(),
          browsingHistory: getBrowsingHistory(),
          costEstimateSummary: activeEstimate,
        }),
      });
      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || 'Intake submission failed. Please try again.');
      }

      setReceipt({
        referenceId: data.referenceId,
        leadScore: data.leadScore,
        routingDepartment: data.routingDepartment,
        assignedCounselLead: data.assignedCounselLead,
        crmDispatched: Boolean(data.crm?.dispatched),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit questionnaire right now.');
    } finally {
      setSubmitting(false);
    }
  };

  if (receipt) {
    return (
      <div className="p-8 sm:p-10 bg-white border border-[#C6B39A] rounded-3xl text-center space-y-5 shadow-sm">
        <CheckCircle2 size={48} className="text-[#C6B39A] mx-auto" />
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#9A8466] font-bold mb-1">
            Reference: {receipt.referenceId}
          </div>
          <h4 className="font-luxury text-2xl sm:text-3xl font-bold text-[#272727]">
            Client Intake Logged &amp; Routed
          </h4>
        </div>

        <p className="text-xs sm:text-sm text-[#555] max-w-lg mx-auto font-light leading-relaxed">
          Your conflict-screening and matter brief have been routed to{' '}
          <strong className="text-[#272727]">{receipt.routingDepartment}</strong> ({receipt.assignedCounselLead}).
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto text-left">
          <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e2e2e2]">
            <div className="text-[10px] uppercase tracking-wider text-[#758696]">Lead Score</div>
            <div className="font-luxury text-xl font-bold text-[#171717]">{receipt.leadScore} / 100</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e2e2e2]">
            <div className="text-[10px] uppercase tracking-wider text-[#758696]">Practice Desk</div>
            <div className="text-xs font-bold text-[#171717] mt-0.5 truncate">{receipt.routingDepartment}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#fafafa] border border-[#e2e2e2]">
            <div className="text-[10px] uppercase tracking-wider text-[#758696]">Browsing Context</div>
            <div className="text-xs font-bold text-[#171717] mt-0.5">{getBrowsingHistory().length} pages paired</div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setReceipt(null);
            setStep(1);
            setForm((p) => ({ ...p, summary: '', opposingParty: '', consentAccepted: false }));
          }}
          className="text-xs uppercase font-bold text-[#272727] hover:text-[#C6B39A] underline cursor-pointer"
        >
          Start Another Client Intake
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Progress Stepper */}
      <div className="grid grid-cols-3 gap-2 pb-4 border-b border-[#ececec]">
        {[
          { num: 1, title: 'Client Profile' },
          { num: 2, title: 'Matter & Conflict' },
          { num: 3, title: 'Scope & CRM Sync' },
        ].map((item) => {
          const isCurrent = step === item.num;
          const isDone = step > item.num;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => {
                if (item.num < step) setStep(item.num as 1 | 2 | 3);
              }}
              className={`p-3 rounded-xl border text-left transition-all ${
                isCurrent
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : isDone
                  ? 'bg-[#faf8f4] text-[#171717] border-[#C6B39A] cursor-pointer'
                  : 'bg-white text-[#888] border-[#e2e2e2] cursor-default'
              }`}
            >
              <div
                className={`text-[10px] font-mono uppercase font-bold ${
                  isCurrent ? 'text-[#C6B39A]' : 'text-[#9A8466]'
                }`}
              >
                Step 0{item.num}
              </div>
              <div className="text-xs font-semibold truncate">{item.title}</div>
            </button>
          );
        })}
      </div>

      {/* Linked Cost Estimate Banner */}
      {activeEstimate && (
        <div className="p-3.5 rounded-xl bg-[#faf8f4] border border-[#C6B39A]/50 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="font-bold text-[#272727]">Attached Fee Estimate:</span>{' '}
            <span className="text-[#555]">{activeEstimate.serviceTitle}</span>
          </div>
          <span className="font-mono font-bold text-[#9A8466]">
            {activeEstimate.currency === 'UGX'
              ? `UGX ${activeEstimate.minFee.toLocaleString()}–${activeEstimate.maxFee.toLocaleString()}`
              : `$${activeEstimate.minFee.toLocaleString()}–$${activeEstimate.maxFee.toLocaleString()}`}
          </span>
        </div>
      )}

      {/* STEP 1 */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Full Name <span className="text-[#C6B39A]">*</span>
              </label>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Authorized Instructing Signatory"
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Email Address <span className="text-[#C6B39A]">*</span>
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="counsel@organization.com"
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Direct Telephone
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+256 ..."
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Company / Institution
              </label>
              <input
                type="text"
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                placeholder="Enterprise / Sovereign Body"
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Client Profile Type
              </label>
              <select
                value={form.clientType}
                onChange={(e) => setForm({ ...form, clientType: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                <option value="Corporate / Multinational Enterprise">Corporate / Multinational Enterprise</option>
                <option value="Financial Institution / Fintech">Financial Institution / Fintech</option>
                <option value="Government / Statutory Regulator">Government / Statutory Regulator</option>
                <option value="Startup / Innovation Venture">Startup / Innovation Venture</option>
                <option value="Private Client / Family Office">Private Client / Family Office</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Primary Jurisdiction
              </label>
              <select
                value={form.jurisdiction}
                onChange={(e) => setForm({ ...form, jurisdiction: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                <option value="Uganda">Uganda</option>
                <option value="East African Community (Cross-Border)">East African Community (Cross-Border)</option>
                <option value="International / Offshore">International / Offshore</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              disabled={!canProceedStep1}
              onClick={() => setStep(2)}
              className="px-7 py-3 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-colors inline-flex items-center gap-2 disabled:opacity-40 cursor-pointer"
            >
              <span>Next: Matter &amp; Conflict Check</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Practice Area <span className="text-[#C6B39A]">*</span>
              </label>
              <select
                value={form.practiceArea}
                onChange={(e) => setForm({ ...form, practiceArea: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                {PRACTICE_AREAS.map((pa) => (
                  <option key={pa.slug} value={pa.title}>
                    {pa.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Forum / Matter Stage
              </label>
              <select
                value={form.matterStage}
                onChange={(e) => setForm({ ...form, matterStage: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                <option value="Initial Advisory / Structuring">Initial Advisory / Structuring</option>
                <option value="Transaction / Contract Negotiation">Transaction / Contract Negotiation</option>
                <option value="Regulatory Audit (URA / PDPO / CMA)">Regulatory Audit (URA / PDPO / CMA)</option>
                <option value="High Court / Tax Appeals Tribunal">High Court / Tax Appeals Tribunal</option>
                <option value="Arbitration / ADR Proceedings">Arbitration / ADR Proceedings</option>
                <option value="Court of Appeal / Supreme Court">Court of Appeal / Supreme Court</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Opposing / Counterparty Name (For Conflict Check)
              </label>
              <input
                type="text"
                value={form.opposingParty}
                onChange={(e) => setForm({ ...form, opposingParty: e.target.value })}
                placeholder="Entity or party name (if contentious/transactional)"
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Urgency Tier
              </label>
              <select
                value={form.urgency}
                onChange={(e) => setForm({ ...form, urgency: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                <option value="Standard (3–5 Business Days)">Standard (3–5 Business Days)</option>
                <option value="Priority (24–48 Hours)">Priority (24–48 Hours)</option>
                <option value="Urgent Injunction / Emergency Relief">Urgent Injunction / Emergency Relief</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-3 border border-[#e2e2e2] text-[#272727] text-xs font-semibold uppercase tracking-wider rounded-full hover:border-[#272727] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={!canProceedStep2}
              onClick={() => setStep(3)}
              className="px-7 py-3 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Next: Scope &amp; Submit</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Preferred Fee Arrangement
              </label>
              <select
                value={form.preferredFeeModel}
                onChange={(e) => setForm({ ...form, preferredFeeModel: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                <option value="Fixed Milestone">Fixed Milestone Fee</option>
                <option value="Monthly Corporate Retainer">Monthly Corporate Retainer</option>
                <option value="Capped Hourly Schedule">Capped Hourly Schedule</option>
                <option value="Litigation / Tribunal Stage Fee">Litigation / Tribunal Stage Fee</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
                Estimated Legal Budget Bracket
              </label>
              <select
                value={form.estimatedBudgetBracket}
                onChange={(e) => setForm({ ...form, estimatedBudgetBracket: e.target.value })}
                className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
              >
                <option value="Under $2,500">$1,000 &ndash; $2,500</option>
                <option value="$2,500 – $10,000">$2,500 &ndash; $10,000</option>
                <option value="$10,000 – $50,000">$10,000 &ndash; $50,000</option>
                <option value="Over $50,000 (Major Transaction / Arbitration)">$50,000+ (Major Transaction / Arbitration)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-1.5">
              Executive Matter Summary <span className="text-[#C6B39A]">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              placeholder="Summarize key facts, statutory deadlines, or commercial objectives..."
              className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A]"
            />
          </div>

          <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white border border-[#e2e2e2] text-xs text-[#555] cursor-pointer">
            <input
              type="checkbox"
              checked={form.consentAccepted}
              onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
              className="mt-0.5 accent-[#171717]"
            />
            <span className="leading-relaxed">
              I acknowledge that submitting preliminary conflict-check details does not establish an advocate-client retainer prior to conflict clearance under the Uganda Data Protection and Privacy Act (2019).
            </span>
          </label>

          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="pt-2 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-3 border border-[#e2e2e2] text-[#272727] text-xs font-semibold uppercase tracking-wider rounded-full hover:border-[#272727] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>

            <button
              type="submit"
              disabled={submitting || !canSubmit}
              className="px-7 py-3.5 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-all duration-300 inline-flex items-center gap-2 disabled:opacity-50 cursor-pointer shadow-md"
            >
              <span>{submitting ? 'Routing to Chambers CRM...' : 'Submit Automated Intake'}</span>
              <Send size={14} />
            </button>
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#758696] pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Shield size={12} className="text-[#C6B39A]" />
              <span>Automated CRM Conflict Routing</span>
            </span>
            <span className="font-mono">{getBrowsingHistory().length} session pages paired</span>
          </div>
        </div>
      )}
    </form>
  );
};
