import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Linkedin, Twitter, ArrowUpRight } from './ProIcons';
import { FIRM_INFO } from '../data/firmData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white px-3 sm:px-6 pb-4 sm:pb-6 pt-6">
      <div className="max-w-[1440px] mx-auto bg-[#171717] text-white rounded-[24px] sm:rounded-[28px] px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8 sm:pb-10 border border-[#2b2b2b] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.35)] relative overflow-hidden">
        {/* Subtle Champagne Ambient Glow */}
        <div
          className="pointer-events-none absolute -top-32 right-12 w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #C6B39A 0%, transparent 70%)',
          }}
        />

        {/* Top Row: Large Display Typography with Inline Pill Button + Right-Aligned Contact Details */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-12 sm:pb-16 border-b border-white/12">
          {/* Left 8 Columns: Display Headline with Inline Pill CTA between "challenges" and "together" */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C6B39A] font-bold mb-4">
              <span>● Kirunda & Co. Advocates • Kampala Chambers</span>
            </div>

            <h2 className="font-luxury text-3xl sm:text-5xl lg:text-[54px] xl:text-[60px] font-bold tracking-tight text-white leading-[1.12]">
              <span>Let&apos;s resolve your legal challenges together</span>{' '}
              <Link
                to="/contact"
                data-sc-magnet="0.24"
                className="lp-pill-btn inline-flex items-center gap-2.5 align-middle mx-1.5 sm:mx-2 my-1 pl-4 sm:pl-6 pr-2 sm:pr-2.5 py-1.5 sm:py-2 rounded-full bg-[#C6B39A] text-[#171717] font-sans text-xs sm:text-sm font-bold uppercase tracking-widest hover:bg-white shadow-[0_10px_28px_-6px_rgba(198,179,154,0.55)] group whitespace-nowrap"
              >
                <span className="lp-pill-text">LET&apos;S TALK</span>
                <span className="lp-pill-circle w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#171717] text-[#C6B39A] group-hover:bg-[#171717] group-hover:text-white flex items-center justify-center">
                  <ArrowUpRight size={14} className="lp-pill-arrow" />
                </span>
              </Link>
            </h2>
          </div>

          {/* Right 4 Columns: Right-Aligned Address & Contact Details */}
          <div className="lg:col-span-4 flex flex-col lg:items-end lg:text-right justify-between space-y-5 text-sm text-[#c8cacd]">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#C6B39A] font-bold">
                Chambers Registry
              </div>
              <p className="text-white/90 font-medium leading-relaxed max-w-xs lg:ml-auto flex items-start lg:justify-end gap-2">
                <MapPin size={15} className="text-[#C6B39A] shrink-0 mt-1 lg:hidden" />
                <span>{FIRM_INFO.address}</span>
              </p>
            </div>

            <div className="space-y-1.5">
              <div>
                <a
                  href={`tel:${FIRM_INFO.phone}`}
                  className="text-base sm:text-lg font-semibold text-white hover:text-[#C6B39A] transition-colors sc-nums inline-flex items-center gap-2"
                >
                  <Phone size={15} className="text-[#C6B39A] lg:hidden" />
                  <span>{FIRM_INFO.phone}</span>
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="text-sm text-[#C6B39A] hover:text-white transition-colors underline underline-offset-4 inline-flex items-center gap-2"
                >
                  <Mail size={14} className="text-[#C6B39A] lg:hidden" />
                  <span>{FIRM_INFO.email}</span>
                </a>
              </div>
              <div className="text-xs text-white/50 pt-1">
                Monday – Friday, 8:00 AM – 6:00 PM (EAT)
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center lg:justify-end gap-3 pt-1">
              <a
                href={FIRM_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-sc-magnet="0.22"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-[#171717] hover:bg-[#C6B39A] hover:border-[#C6B39A] transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={FIRM_INFO.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                data-sc-magnet="0.22"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:text-[#171717] hover:bg-[#C6B39A] hover:border-[#C6B39A] transition-all duration-200"
                aria-label="Twitter / X"
              >
                <Twitter size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Row: Logo on Left, Horizontal Nav Links in Center, Copyright on Right */}
        <div className="relative z-10 pt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 text-xs text-white/65">
          {/* Left: Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/images/kirunda-advocates-logo-white.png"
              alt={FIRM_INFO.name}
              className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Center: Horizontal Nav Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-white/80"
          >
            <Link to="/specialties" className="hover:text-[#C6B39A] transition-colors">
              Services
            </Link>
            <Link to="/about-us" className="hover:text-[#C6B39A] transition-colors">
              About Us
            </Link>
            <Link to="/barristers" className="hover:text-[#C6B39A] transition-colors">
              Advocates
            </Link>
            <Link to="/thought-leadership" className="hover:text-[#C6B39A] transition-colors">
              Thought Leadership
            </Link>
            <Link to="/international" className="hover:text-[#C6B39A] transition-colors">
              International
            </Link>
            <Link to="/apprenticeship-and-clerkship" className="hover:text-[#C6B39A] transition-colors">
              Apprenticeship &amp; Clerkship
            </Link>
            <Link to="/contact" className="hover:text-[#C6B39A] transition-colors">
              Contact
            </Link>
            <Link to="/privacy-statement" className="hover:text-[#C6B39A] transition-colors">
              Privacy
            </Link>
          </nav>

          {/* Right: Copyright */}
          <div className="text-xs text-white/55 shrink-0">
            © {new Date().getFullYear()} {FIRM_INFO.name}. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
