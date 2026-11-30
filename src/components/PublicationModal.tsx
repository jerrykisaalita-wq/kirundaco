import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  BookOpen,
  FileText,
} from './ProIcons';
import { Publication } from '../data/thoughtLeadership';

interface PublicationModalProps {
  publication: Publication | null;
  onClose: () => void;
}

export const PublicationModal: React.FC<PublicationModalProps> = ({
  publication,
  onClose,
}) => {
  useEffect(() => {
    if (!publication) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    if (window.__lenis) {
      window.__lenis.stop();
    }
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      if (window.__lenis) {
        window.__lenis.start();
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [publication, onClose]);

  if (!publication || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="publication-modal-title"
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden bg-white text-[#272727] rounded-[24px] shadow-2xl border-0"
      >
        {/* Dark Editorial Modal Header */}
        <div className="shrink-0 z-20 bg-[#171717] text-white px-6 sm:px-8 py-5 border-b border-white/10 flex items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {publication.publisherBadge && (
                <span className="px-3 py-0.5 rounded-full bg-[#C6B39A] text-[#171717] text-[10px] font-bold uppercase tracking-wider">
                  {publication.publisherBadge}
                </span>
              )}
              <span className="px-3 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold uppercase tracking-wider text-[#C6B39A]">
                {publication.category}
              </span>
              {publication.docketRef && (
                <span className="text-[11px] font-mono text-white/65">
                  {publication.docketRef}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-white/75 sc-nums">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={12} className="text-[#C6B39A]" />
                {publication.publicationDate}
              </span>
              {publication.readTime && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} className="text-[#C6B39A]" />
                    {publication.readTime}
                  </span>
                </>
              )}
              {publication.publicationVenue && (
                <>
                  <span className="hidden sm:inline">•</span>
                  <span className="hidden sm:inline text-white/65">
                    {publication.publicationVenue}
                  </span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close publication preview"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C6B39A] text-white hover:text-[#171717] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Body */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto scrollbar-none p-6 sm:p-8 space-y-6"
        >
          <div>
            <h2
              id="publication-modal-title"
              className="font-luxury text-2xl sm:text-4xl font-bold text-[#171717] leading-tight mb-2"
            >
              {publication.title}
            </h2>
            {publication.subtitle && (
              <p className="text-xs sm:text-sm font-medium text-[#9A8466] mb-4">
                {publication.subtitle}
              </p>
            )}

            {/* Authors */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#555] pb-4 border-b border-[#efefef]">
              <span className="text-[10px] uppercase tracking-widest text-[#9A8466] font-bold mr-1">
                By
              </span>
              {publication.authors.map((author, idx) => (
                <React.Fragment key={`${author.name}-${idx}`}>
                  {author.advocateSlug ? (
                    <Link
                      to={`/barristers/${author.advocateSlug}`}
                      onClick={onClose}
                      className="font-bold text-[#171717] hover:text-[#9A8466] underline underline-offset-4 decoration-[#C6B39A]/60 transition-colors"
                    >
                      {author.name}
                      {author.role ? ` (${author.role})` : ''}
                    </Link>
                  ) : (
                    <span className="font-bold text-[#171717]">
                      {author.name}
                      {author.role ? ` (${author.role})` : ''}
                    </span>
                  )}
                  {idx < publication.authors.length - 1 && (
                    <span className="text-[#999]">•</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Summary Callout */}
          <div className="p-5 bg-[#fafafa] border-l-4 border-[#C6B39A] rounded-r-xl text-sm sm:text-base text-[#272727] italic leading-relaxed">
            {publication.excerpt}
          </div>

          {/* Key Takeaways */}
          {publication.keyTakeaways && publication.keyTakeaways.length > 0 && (
            <div className="p-5 sm:p-6 bg-[#171717] text-white rounded-2xl border border-[#2d2d2d]">
              <div className="text-[11px] uppercase tracking-widest text-[#C6B39A] font-bold mb-3">
                ● Key Takeaways
              </div>
              <ul className="space-y-2.5">
                {publication.keyTakeaways.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90 leading-relaxed"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-[#C6B39A] shrink-0 mt-0.5"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Full Text Paragraphs */}
          {publication.fullContent && publication.fullContent.length > 0 && (
            <div className="space-y-4">
              {publication.fullContent.map((para, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base text-[#333] leading-[1.75] font-normal"
                >
                  {para}
                </p>
              ))}
            </div>
          )}

          {/* Modal Footer Actions */}
          <div className="pt-5 border-t border-[#efefef] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full border border-[#dcd8ce] text-xs font-bold uppercase tracking-wider text-[#555] hover:text-[#171717] hover:border-[#171717] transition-colors cursor-pointer"
            >
              Close
            </button>

            <div className="flex flex-wrap items-center gap-3">
              {publication.internalSlug && (
                <Link
                  to={`/insights/${publication.internalSlug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f4f3ef] hover:bg-[#e8e4da] text-[#171717] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <BookOpen size={14} className="text-[#9A8466]" />
                  <span>Open Full Digest Page</span>
                </Link>
              )}

              {publication.pdfUrl ? (
                <a
                  href={publication.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors"
                >
                  <FileText size={14} />
                  <span>Read Publication</span>
                  <ExternalLink size={13} />
                </a>
              ) : publication.externalUrl ? (
                <a
                  href={publication.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors"
                >
                  <span>Open External Publication</span>
                  <ExternalLink size={14} />
                </a>
              ) : (
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#171717] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C6B39A] hover:text-[#171717] transition-colors"
                >
                  <span>Request Full Paper / Consult Counsel</span>
                  <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
