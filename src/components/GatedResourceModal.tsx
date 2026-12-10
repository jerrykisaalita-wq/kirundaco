import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Lock, CheckCircle2, ArrowRight, X, Shield, ExternalLink } from './ProIcons';
import {
  getSessionId,
  getBrowsingHistory,
  markResourceUnlocked,
  getSavedVisitorEmail,
} from '../lib/sessionTracker';

export interface GatedResourceItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  resourceUrl: string;
  excerpt: string;
}

interface GatedResourceModalProps {
  resource: GatedResourceItem | null;
  onClose: () => void;
  onUnlocked?: (resourceId: string) => void;
}

export const GatedResourceModal: React.FC<GatedResourceModalProps> = ({
  resource,
  onClose,
  onUnlocked,
}) => {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [unlockSuccess, setUnlockSuccess] = useState<{
    resourceUrl: string;
    pagesPaired: number;
    leadScore: number;
    crmDispatched: boolean;
  } | null>(null);

  useEffect(() => {
    if (resource) {
      setEmail((prev) => prev || getSavedVisitorEmail());
      setError('');
      setUnlockSuccess(null);
    }
  }, [resource]);

  useEffect(() => {
    if (!resource) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [resource, onClose]);

  if (!resource || typeof document === 'undefined') return null;

  const sessionId = getSessionId();
  const browsingHistory = getBrowsingHistory();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const resp = await fetch('/api/leads/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          fullName: fullName.trim() || undefined,
          organization: organization.trim() || undefined,
          sessionId,
          browsingHistory,
          resourceId: resource.id,
          resourceTitle: resource.title,
          resourceUrl: resource.resourceUrl,
        }),
      });

      const data = await resp.json().catch(() => null);
      if (!resp.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not verify your request. Please check your email.');
      }

      markResourceUnlocked(email.trim(), resource.id);
      onUnlocked?.(resource.id);
      setUnlockSuccess({
        resourceUrl: resource.resourceUrl,
        pagesPaired: data.pagesPaired ?? browsingHistory.length,
        leadScore: data.leadScore ?? 50,
        crmDispatched: Boolean(data.crm?.dispatched),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to unlock right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gated-resource-heading"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden border border-[#e2e2e2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Obsidian Header */}
        <div className="bg-[#171717] text-white px-6 sm:px-8 py-6 border-b border-white/10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-widest text-[#C6B39A] font-bold mb-2">
                <Lock size={12} />
                <span>Executive Briefing Access • {resource.category}</span>
              </div>
              <h3
                id="gated-resource-heading"
                className="font-luxury text-xl sm:text-2xl font-bold text-white leading-snug"
              >
                {resource.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close access dialog"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {unlockSuccess ? (
            <div className="text-center space-y-4">
              <CheckCircle2 size={44} className="text-[#C6B39A] mx-auto" />
              <h4 className="font-luxury text-2xl font-bold text-[#171717]">
                Resource Unlocked
              </h4>
              <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                Access has been granted for <strong>{email}</strong>. Your reading session ({unlockSuccess.pagesPaired} pages logged) has been paired for relevant follow-up research.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={unlockSuccess.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-7 py-3.5 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <span>Open Publication</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3.5 border border-[#e2e2e2] text-[#272727] text-xs font-semibold uppercase tracking-wider rounded-full hover:border-[#272727] transition-colors"
                >
                  Return to Library
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                {resource.excerpt}
              </p>

              <div>
                <label
                  htmlFor="gated-email-input"
                  className="block text-[11px] font-bold uppercase tracking-wider text-[#272727] mb-1.5"
                >
                  Work or Chambers Email <span className="text-[#C6B39A]">*</span>
                </label>
                <input
                  id="gated-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="counsel@company.com"
                  className="w-full px-4 py-3 text-xs bg-[#fafafa] border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="gated-name-input"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#272727] mb-1.5"
                  >
                    Full Name (Optional)
                  </label>
                  <input
                    id="gated-name-input"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Grace Nakimuli"
                    className="w-full px-4 py-2.5 text-xs bg-[#fafafa] border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="gated-org-input"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[#272727] mb-1.5"
                  >
                    Organization (Optional)
                  </label>
                  <input
                    id="gated-org-input"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Enterprise / Law Firm"
                    className="w-full px-4 py-2.5 text-xs bg-[#fafafa] border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#171717] hover:text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span>{submitting ? 'Unlocking Access...' : 'Unlock Full Dossier'}</span>
                <ArrowRight size={14} />
              </button>

              <div className="pt-2 flex items-center justify-between text-[10.5px] text-[#758696]">
                <span className="inline-flex items-center gap-1.5">
                  <Shield size={12} className="text-[#C6B39A]" />
                  <span>Protected under Uganda DPPA (2019)</span>
                </span>
                <span className="font-mono">Session: {browsingHistory.length} pages logged</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
