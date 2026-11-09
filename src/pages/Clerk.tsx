import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Clock, CheckCircle2, FileText, ArrowRight, Shield } from '../components/ProIcons';
import { FIRM_INFO, ADVOCATES } from '../data/firmData';

export const Clerk: React.FC = () => {
  const clerks = ADVOCATES.filter((a) => a.category === 'admin');

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 3 Clerk Profile with Luxury Typography */}
      <section className="bg-[#171717] text-white pt-36 pb-20 px-6 border-b border-[#383838]">
        <div className="max-w-7xl mx-auto" data-anime="fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Clerks Dual Portrait Display with Curtain Reveals */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4" data-sc-stagger="90">
              {clerks.map((c) => (
                <div
                  key={c.slug}
                  data-sc-reveal="curtain"
                  data-sc-tilt="4"
                  className="aspect-[3/4] advocate-portrait-frame rounded-2xl overflow-hidden border border-white/15 relative liquid-sheen group shadow-2xl"
                >
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="eager"
                    className="w-full h-full object-cover object-top contrast-[1.04] saturate-[0.95] group-hover:saturate-[1.05] group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute bottom-0 inset-x-0 z-10 bg-black/80 backdrop-blur-md p-3.5 text-center border-t border-white/10">
                    <div className="font-luxury text-base font-bold text-white">{c.name}</div>
                    <div className="text-[10px] text-[#C6B39A] uppercase tracking-wider">{c.role}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Clerk Hero Details */}
            <div className="lg:col-span-7 space-y-6" data-sc-in>
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  ● Practice Management & Administration
                </div>
                <h1
                  className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-2 leading-none"
                  data-sc-kinetic="lines"
                >
                  Chambers Administration
                </h1>
                <div className="text-lg text-[#aaadb0] font-light">
                  Managing brief intakes, advocate availability, fee budgeting, and registry logistics.
                </div>
              </div>

              <p className="text-base text-white/80 leading-relaxed font-light">
                Kirunda & Co. Advocates is managed by our dedicated practice administration team. With deep familiarity with court schedules, registry procedures, and practitioner caseloads, our administrators ensure swift, transparent communication for all instructing parties.
              </p>

              {/* Direct Action Contacts */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={`tel:${FIRM_INFO.phone}`}
                  data-sc-magnet="0.22"
                  className="px-6 py-3.5 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 flex items-center gap-2 shadow"
                >
                  <Phone size={14} />
                  <span>Call Chambers: {FIRM_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  data-sc-magnet="0.18"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 flex items-center gap-2"
                >
                  <Mail size={14} className="text-[#C6B39A]" />
                  <span>Email: {FIRM_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Briefing Protocols & Procedures */}
      <section className="py-24 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6" data-sc-in>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-1">
                ● Engagement Protocols
              </div>
              <h2
                className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight leading-snug"
                data-sc-kinetic="lines"
              >
                How to Brief Kirunda & Co. Advocates
              </h2>
              <p
                className="text-base text-[#272727] leading-relaxed font-normal"
                data-sc-scrub-text
              >
                We accept instructions directly from law firms, corporate legal departments, statutory commissions, and overseas counsel.
              </p>

              <div
                className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl space-y-4 card-hover-effect"
                data-sc-spotlight
                data-sc-spine
              >
                <div className="flex items-start gap-3">
                  <Clock size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-bold text-[#272727] block">
                      Rapid Conflict Clearance (<span className="sc-nums text-[#C6B39A]" data-sc-count="0 4">4</span> Hrs Max)
                    </strong>
                    <span className="text-xs text-[#555] font-light">We verify conflicts of interest within 2 to 4 business hours of initial enquiry.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Shield size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-xs font-bold text-[#272727] block">Confidential Brief Handling</strong>
                    <span className="text-xs text-[#555] font-light">All electronic and physical brief papers are protected under strict confidentiality protocols.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6" data-sc-in>
              <div className="p-8 border border-[#e2e2e2] rounded-2xl bg-[#fafafa]" data-sc-spotlight>
                <h3
                  className="font-luxury text-2xl font-bold text-[#272727] mb-3 pb-2 border-b border-[#ececec]"
                  data-sc-rule
                >
                  Fee Arrangements & Cost Transparency
                </h3>
                <p className="text-sm text-[#555] leading-relaxed mb-6 font-light">
                  Our practice administration works closely with instructing clients to agree on proportionate, transparent fee arrangements prior to commencement. Depending on the complexity and scope of the brief, fee options include:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-sc-stagger="70">
                  <div className="p-5 bg-white border border-[#e9e9e9] rounded-xl card-hover-effect" data-sc-spotlight>
                    <strong className="text-xs font-bold text-[#272727] block mb-1">Agreed Brief Fees</strong>
                    <span className="text-xs text-[#555] font-light">Capped brief fees for trial preparation, court appearances, and appellate hearings.</span>
                  </div>
                  <div className="p-5 bg-white border border-[#e9e9e9] rounded-xl card-hover-effect" data-sc-spotlight>
                    <strong className="text-xs font-bold text-[#272727] block mb-1">Hourly / Daily Rates</strong>
                    <span className="text-xs text-[#555] font-light">Tiered senior counsel and associate rates aligned with matter complexity.</span>
                  </div>
                  <div className="p-5 bg-white border border-[#e9e9e9] rounded-xl card-hover-effect" data-sc-spotlight>
                    <strong className="text-xs font-bold text-[#272727] block mb-1">Fixed-Fee Advisory</strong>
                    <span className="text-xs text-[#555] font-light">Pre-agreed project milestones for transactional structuring and regulatory filings.</span>
                  </div>
                  <div className="p-5 bg-white border border-[#e9e9e9] rounded-xl card-hover-effect" data-sc-spotlight>
                    <strong className="text-xs font-bold text-[#272727] block mb-1">Retainer Frameworks</strong>
                    <span className="text-xs text-[#555] font-light">Ongoing corporate retainer counsel for high-volume statutory compliance.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clerk Contact Box */}
      <section className="py-20 bg-[#fafafa]">
        <div className="max-w-4xl mx-auto px-6 text-center" data-anime="fade-up">
          <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] mb-3">
            Ready to Brief Our Chambers?
          </h2>
          <p className="text-sm text-[#555] mb-8 font-light max-w-lg mx-auto">
            Contact our Practice Administrators to discuss counsel availability, brief delivery, and urgent interim injunction applications.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="px-7 py-3.5 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 shadow"
            >
              Submit Electronic Brief
            </Link>
            <a
              href={`tel:${FIRM_INFO.phone}`}
              className="px-7 py-3.5 bg-white border border-[#e2e2e2] text-[#272727] text-xs font-semibold uppercase tracking-wider rounded-full hover:border-[#C6B39A] transition-colors"
            >
              Telephone Registry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
