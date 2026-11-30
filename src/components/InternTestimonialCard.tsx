import React from 'react';
import { Quote } from './ProIcons';
import { InternTestimonial } from '../data/firmData';

interface InternTestimonialCardProps {
  testimonial: InternTestimonial;
}

export const InternTestimonialCard: React.FC<InternTestimonialCardProps> = ({
  testimonial,
}) => {
  const initials = testimonial.internName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <article
      data-sc-tilt="4"
      data-sc-spotlight
      className="sc-in bg-white border border-[#e2e2e2] rounded-2xl p-7 sm:p-8 flex flex-col justify-between card-hover-effect liquid-sheen h-full"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#faf8f4] border border-[#ece6db] flex items-center justify-center text-[#C6B39A]">
            <Quote size={18} />
          </div>

          {testimonial.isPlaceholder && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#f4f3ef] border border-[#dcd8ce] text-[10px] uppercase tracking-wider font-semibold text-[#9A8466]">
              Sample Placeholder
            </span>
          )}
        </div>

        <blockquote className="font-luxury text-xl sm:text-[21px] text-[#272727] leading-[1.45] font-medium my-6">
          “{testimonial.quote}”
        </blockquote>
      </div>

      <div className="pt-5 border-t border-[#f0f0f0] flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-full bg-[#171717] text-[#C6B39A] font-luxury font-bold text-sm flex items-center justify-center shrink-0 border border-[#C6B39A]/40"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#272727] truncate">
              {testimonial.internName}
            </div>
            <div className="text-[11px] text-[#758696] font-medium truncate">
              {testimonial.cohort}
            </div>
          </div>
        </div>

        {testimonial.practiceFocus && (
          <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#fafafa] border border-[#ececec] text-[10px] font-medium text-[#555] shrink-0">
            {testimonial.practiceFocus}
          </span>
        )}
      </div>
    </article>
  );
};
