import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  BookOpen,
  FileText,
} from './ProIcons';
import { Publication } from '../data/thoughtLeadership';

interface PublicationCardProps {
  publication: Publication;
  layout?: 'grid' | 'list';
  onOpenModal: (publication: Publication) => void;
}

export const PublicationCard: React.FC<PublicationCardProps> = ({
  publication,
  layout = 'grid',
  onOpenModal,
}) => {
  const isList = layout === 'list';
  const totalAuthors = publication.authors.length;

  const renderAuthors = () => (
    <span className="text-xs font-medium text-[#272727] flex flex-wrap items-center gap-y-0.5">
      {publication.authors.map((author, idx) => {
        const isLast = idx === totalAuthors - 1;
        const isSecondToLast = idx === totalAuthors - 2;
        let separator = '';
        if (!isLast) {
          if (totalAuthors === 2) {
            separator = ' and ';
          } else if (isSecondToLast) {
            separator = ', and ';
          } else {
            separator = ', ';
          }
        }

        return (
          <React.Fragment key={`${author.name}-${idx}`}>
            {author.advocateSlug ? (
              <Link
                to={`/barristers/${author.advocateSlug}`}
                className="hover:text-[#9A8466] transition-colors font-semibold"
              >
                {author.name}
              </Link>
            ) : (
              <span className="font-semibold">{author.name}</span>
            )}
            {separator && (
              <span className="text-[#758696] whitespace-pre">{separator}</span>
            )}
          </React.Fragment>
        );
      })}
    </span>
  );

  const renderTitle = () => {
    if (publication.pdfUrl) {
      return (
        <a
          href={publication.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#9A8466] transition-colors"
        >
          {publication.title}
        </a>
      );
    }

    if (publication.externalUrl) {
      return (
        <a
          href={publication.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {publication.title}
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onOpenModal(publication)}
        className="text-left cursor-pointer"
      >
        {publication.title}
      </button>
    );
  };

  const renderAction = () => {
    if (publication.pdfUrl) {
      return (
        <a
          href={publication.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] text-white text-[11px] font-bold uppercase tracking-wider hover:bg-[#C6B39A] hover:text-[#171717] transition-colors shrink-0 shadow-xs"
        >
          <FileText size={13} className="text-[#C6B39A] group-hover:text-current" />
          <span>Read Publication</span>
          <ExternalLink size={12} />
        </a>
      );
    }

    if (publication.externalUrl) {
      return (
        <a
          href={publication.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#272727] group-hover:text-[#9A8466] transition-colors shrink-0"
        >
          <span>Read Publication</span>
          <ExternalLink
            size={13}
            className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
          />
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onOpenModal(publication)}
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#272727] group-hover:text-[#9A8466] transition-colors shrink-0 cursor-pointer"
      >
        <span>Read More</span>
        <ArrowRight
          size={13}
          className="group-hover:translate-x-1 transition-transform"
        />
      </button>
    );
  };

  if (isList) {
    return (
      <article
        data-sc-spotlight
        className="sc-in bg-white border border-[#e2e2e2] hover:border-[#C6B39A]/80 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 card-hover-effect group liquid-sheen"
      >
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            {publication.publisherBadge && (
              <span className="px-3 py-1 rounded-full bg-[#171717] text-[#C6B39A] border border-[#C6B39A]/25 text-[10px] font-bold uppercase tracking-wider">
                {publication.publisherBadge}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#faf8f4] border border-[#e6dfd2] text-[10px] font-bold uppercase tracking-wider text-[#9A8466]">
              {publication.category}
            </span>
            {publication.isPlaceholder && (
              <span className="px-2.5 py-0.5 rounded-full bg-[#f4f3ef] text-[#758696] text-[10px] font-bold uppercase tracking-wider">
                Forthcoming
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#758696] sc-nums">
              <Calendar size={12} className="text-[#C6B39A]" />
              {publication.publicationDate}
            </span>
            {publication.readTime && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#758696] sc-nums">
                <Clock size={12} className="text-[#C6B39A]" />
                {publication.readTime}
              </span>
            )}
          </div>

          <div>
            <h3 className="font-luxury text-2xl sm:text-3xl font-bold text-[#171717] group-hover:text-[#9A8466] transition-colors leading-snug">
              {renderTitle()}
            </h3>
            {publication.subtitle && (
              <p className="text-xs font-medium text-[#9A8466] tracking-wide mt-1">
                {publication.subtitle}
              </p>
            )}
          </div>

          <p className="text-xs sm:text-sm text-[#555] leading-relaxed font-light max-w-4xl">
            {publication.excerpt}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#758696]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[#9A8466] font-bold uppercase tracking-wider text-[10px]">
                Author(s):
              </span>
              {renderAuthors()}
            </div>
            {publication.publicationVenue && (
              <span className="text-[11px] text-[#758696]">
                • {publication.publicationVenue}
              </span>
            )}
          </div>
        </div>

        <div className="pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#f0f0f0] lg:pl-6 flex flex-wrap items-center justify-between lg:flex-col lg:items-end gap-3 shrink-0">
          {renderAction()}
          {publication.internalSlug && !publication.externalUrl && !publication.pdfUrl && (
            <Link
              to={`/insights/${publication.internalSlug}`}
              className="inline-flex items-center gap-1 text-[11px] text-[#758696] hover:text-[#272727] transition-colors"
            >
              <BookOpen size={12} className="text-[#C6B39A]" />
              <span>Full Digest Page</span>
            </Link>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      data-sc-tilt="4"
      data-sc-spotlight
      className="sc-in bg-white border border-[#e2e2e2] hover:border-[#C6B39A]/80 rounded-2xl overflow-hidden flex flex-col justify-between card-hover-effect group liquid-sheen shadow-xs h-full"
    >
      <div className="p-6 sm:p-7 flex-1 flex flex-col">
        {/* Top Badges: Publisher Pill + Category Tag */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            {publication.publisherBadge && (
              <span className="px-2.5 py-1 rounded-full bg-[#171717] text-[#C6B39A] border border-[#C6B39A]/25 text-[10px] font-bold uppercase tracking-wider shrink-0">
                {publication.publisherBadge}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#faf8f4] border border-[#e6dfd2] text-[10px] font-bold uppercase tracking-wider text-[#9A8466] truncate max-w-full">
              {publication.category}
            </span>
          </div>

          {!publication.publisherBadge && publication.readTime && (
            <span className="inline-flex items-center gap-1 text-[10.5px] text-[#758696] shrink-0 sc-nums">
              <Clock size={11} className="text-[#C6B39A]" />
              {publication.readTime}
            </span>
          )}
        </div>

        {/* Date / ReadTime & Ref */}
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#758696] mb-2.5 sc-nums">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={12} className="text-[#C6B39A]" />
            <span>{publication.publicationDate}</span>
          </span>
          {publication.publisherBadge && publication.readTime ? (
            <span className="inline-flex items-center gap-1 text-[10.5px] text-[#758696]">
              <Clock size={11} className="text-[#C6B39A]" />
              {publication.readTime}
            </span>
          ) : publication.docketRef ? (
            <span className="font-mono text-[10px] text-[#8a94a0]">
              {publication.docketRef}
            </span>
          ) : null}
        </div>

        {/* Title & Optional Subtitle */}
        <h3 className="font-luxury text-xl sm:text-2xl font-bold text-[#171717] mb-2 leading-snug group-hover:text-[#9A8466] transition-colors">
          {renderTitle()}
        </h3>

        {publication.subtitle && (
          <p className="text-[11.5px] font-medium text-[#9A8466] tracking-wide mb-3 leading-snug">
            {publication.subtitle}
          </p>
        )}

        {/* Summary Excerpt */}
        <p className="text-xs sm:text-sm text-[#555] leading-relaxed font-light mb-5 flex-1">
          {publication.excerpt}
        </p>

        {/* Venue */}
        {publication.publicationVenue && (
          <div className="pt-3 border-t border-[#f3f3f3] text-[11px] text-[#758696] flex items-center gap-1.5">
            <BookOpen size={12} className="text-[#C6B39A] shrink-0" />
            <span className="truncate">{publication.publicationVenue}</span>
          </div>
        )}
      </div>

      {/* Footer: Authors + Action */}
      <div className="px-6 sm:px-7 py-4 bg-[#fcfcfc] border-t border-[#f0f0f0] flex flex-col gap-3">
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-wider text-[#9A8466] font-bold mb-0.5">
            Authors
          </div>
          <div>{renderAuthors()}</div>
        </div>

        <div className="pt-2 border-t border-[#f0f0f0] flex items-center justify-between gap-2">
          {publication.pdfUrl && publication.fullContent ? (
            <button
              type="button"
              onClick={() => onOpenModal(publication)}
              className="text-[11px] font-semibold text-[#758696] hover:text-[#272727] transition-colors cursor-pointer"
            >
              Summary
            </button>
          ) : (
            <span className="text-[11px] text-[#758696]">
              {publication.publisher || 'Kirunda & Co.'}
            </span>
          )}
          {renderAction()}
        </div>
      </div>
    </article>
  );
};
