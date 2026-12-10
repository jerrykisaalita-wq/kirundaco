import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from './ProIcons';

interface A11yPrefs {
  textScale: 100 | 112.5 | 125;
  highContrast: boolean;
  readableFont: boolean;
  highlightLinks: boolean;
  reduceMotion: boolean;
  lineSpacing: boolean;
}

const DEFAULT_PREFS: A11yPrefs = {
  textScale: 100,
  highContrast: false,
  readableFont: false,
  highlightLinks: false,
  reduceMotion: false,
  lineSpacing: false,
};

const STORAGE_KEY = 'kca_a11y_prefs';

function loadPrefs(): A11yPrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export const AccessibilityWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<A11yPrefs>(loadPrefs);

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${prefs.textScale}%`;
    root.classList.toggle('kca-a11y-contrast', prefs.highContrast);
    root.classList.toggle('kca-a11y-readable-font', prefs.readableFont);
    root.classList.toggle('kca-a11y-highlight-links', prefs.highlightLinks);
    root.classList.toggle('kca-a11y-reduce-motion', prefs.reduceMotion);
    root.classList.toggle('kca-a11y-line-spacing', prefs.lineSpacing);

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage error
    }
  }, [prefs]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const activeCount =
    (prefs.textScale !== 100 ? 1 : 0) +
    (prefs.highContrast ? 1 : 0) +
    (prefs.readableFont ? 1 : 0) +
    (prefs.highlightLinks ? 1 : 0) +
    (prefs.reduceMotion ? 1 : 0) +
    (prefs.lineSpacing ? 1 : 0);

  return (
    <div className="fixed bottom-4 left-4 z-40">
      {open && (
        <div
          id="kca-a11y-panel"
          role="dialog"
          aria-modal="false"
          aria-label="Accessibility Compliance Controls"
          className="mb-3 w-[300px] sm:w-[320px] bg-white text-[#171717] border border-[#dcd8ce] rounded-2xl shadow-2xl overflow-hidden"
        >
          <div className="bg-[#171717] text-white px-4 py-3.5 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest text-[#C6B39A] font-bold">
                WCAG 2.1 AA Controls
              </div>
              <div className="font-luxury text-base font-bold">Accessibility</div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close accessibility menu"
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          <div className="p-4 space-y-3 text-xs">
            {/* Text Size */}
            <div>
              <div className="font-bold text-[#272727] uppercase tracking-wider text-[10.5px] mb-1.5">
                Text Size
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  { val: 100, label: '100%' },
                  { val: 112.5, label: '112%' },
                  { val: 125, label: '125%' },
                ] as const).map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    aria-pressed={prefs.textScale === opt.val}
                    onClick={() => setPrefs((p) => ({ ...p, textScale: opt.val }))}
                    className={`py-1.5 rounded-lg border font-semibold cursor-pointer transition-colors ${
                      prefs.textScale === opt.val
                        ? 'bg-[#171717] text-[#C6B39A] border-[#171717]'
                        : 'bg-[#fafafa] text-[#444] border-[#e2e2e2] hover:border-[#C6B39A]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Boolean Toggles */}
            <div className="space-y-1.5">
              {(
                [
                  { key: 'highContrast', label: 'High Contrast Display' },
                  { key: 'highlightLinks', label: 'Highlight Links & Focus Rings' },
                  { key: 'readableFont', label: 'Readable Sans-Serif Font' },
                  { key: 'lineSpacing', label: 'Increased Line & Letter Spacing' },
                  { key: 'reduceMotion', label: 'Pause Animations & Motion' },
                ] as const
              ).map(({ key, label }) => {
                const active = prefs[key];
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPrefs((p) => ({ ...p, [key]: !p[key] }))}
                    className={`w-full px-3 py-2 rounded-xl border flex items-center justify-between text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#faf8f4] border-[#C6B39A] text-[#171717] font-semibold'
                        : 'bg-white border-[#e5e5e5] text-[#444] hover:border-[#C6B39A]'
                    }`}
                  >
                    <span>{label}</span>
                    <CheckCircle2
                      size={15}
                      className={active ? 'text-[#9A8466]' : 'text-[#d5d5d5]'}
                    />
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-[#efefef] flex items-center justify-between">
              <button
                type="button"
                onClick={() => setPrefs(DEFAULT_PREFS)}
                className="text-[11px] font-bold uppercase tracking-wider text-[#9A8466] hover:text-[#171717] cursor-pointer"
              >
                Reset Defaults
              </button>
              <span className="text-[10.5px] text-[#758696]">Saved automatically</span>
            </div>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="kca-a11y-panel"
        aria-label="Toggle Accessibility Controls"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#171717] text-white border border-[#C6B39A]/50 shadow-lg hover:bg-[#272727] focus:outline-none focus:ring-2 focus:ring-[#C6B39A] text-xs font-semibold transition-all cursor-pointer"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#C6B39A]"
          aria-hidden="true"
        >
          <circle cx="12" cy="4.5" r="1.5" />
          <path d="M5 8.5h14" />
          <path d="M12 8.5v5.5" />
          <path d="m9 20 3-6 3 6" />
        </svg>
        <span className="hidden sm:inline">Accessibility</span>
        {activeCount > 0 && (
          <span className="px-1.5 py-0.5 rounded-full bg-[#C6B39A] text-[#171717] text-[10px] font-bold leading-none">
            {activeCount}
          </span>
        )}
      </button>
    </div>
  );
};
