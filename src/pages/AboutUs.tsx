import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Shield, Users, Award, Scale } from '../components/ProIcons';
import { FIRM_INFO, ADVOCATES } from '../data/firmData';
import { FancyHeadline, ExpandingHeroVisual, StaggerCard } from '../components/KineticTypography';

export const AboutUs: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 with Luxury Kinetic Typography & Expanding Visual */}
      <ExpandingHeroVisual
        imageSrc="/images/firm/kirunda-masterclass-group.jpg"
        bgPositionClass="bg-[center_20%]"
        className="bg-[#171717] text-white pt-36 pb-24 px-6 border-b border-[#383838]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/70 to-black/35"
      >
        <div className="max-w-7xl mx-auto" data-sc-in>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-4">
              ● About Chambers
            </div>
            <FancyHeadline
              text={`${ADVOCATES.length} Specialized Advocates & Counsel`}
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4 leading-tight"
              accentWords={['Advocates', 'Counsel']}
              delay={0.08}
            />
            <p className="text-lg text-white/80 font-light leading-relaxed mb-8">
              The Advocates of Kirunda & Co. provide exceptional advocacy and advice across a diverse range of commercial matters, tax law, and dispute resolution.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/barristers"
                data-sc-magnet="0.22"
                className="px-7 py-3.5 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 shadow"
              >
                View Current Members
              </Link>
              <Link
                to="/clerk"
                data-sc-magnet="0.18"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-xl transition-all duration-300 flex items-center gap-2"
              >
                <span className="text-[#C6B39A]">●</span>
                <span>Contact Practice Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Main Narrative Section */}
      <section className="py-24 border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left sticky column */}
            <div className="lg:col-span-4 lg:sticky lg:top-32" data-sc-in>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Firm Heritage
              </div>
              <h2
                className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight leading-snug mb-6"
                data-sc-kinetic="lines"
              >
                Independent advocacy rooted in technical excellence.
              </h2>
              <div
                className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl shadow-sm card-hover-effect"
                data-sc-spotlight
                data-sc-spine
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                  Instruction & Briefing
                </div>
                <p className="text-xs text-[#555] leading-relaxed mb-4 font-light">
                  Briefs are accepted from solicitors' firms, in-house counsel, and international practices. Enquiries regarding our Advocates' availability and fee arrangements should be directed to our Practice Administrator.
                </p>
                <Link
                  to="/clerk"
                  className="text-xs font-bold text-[#C6B39A] hover:underline flex items-center gap-1.5"
                >
                  <span>Brief Practice Management</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Right detailed story */}
            <div className="lg:col-span-8 space-y-10 text-[#444] text-base leading-relaxed font-light">
              <div data-sc-in>
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-3 pb-2 border-b border-[#ececec]" data-sc-rule>
                  Our Identity
                </h3>
                <p className="mb-4 text-lg text-[#272727] font-normal leading-relaxed" data-sc-scrub-text>
                  Kirunda & Co. Advocates was established with an uncompromising mission: to combine high-caliber intellectual rigor with practical commercial acumen. Based in Kampala, Uganda, our chambers represents multinational corporations, financial institutions, private enterprises, and statutory regulators across the East African Community.
                </p>
                <p>
                  Our practitioners bring deep sector-specific understanding across taxation, corporate governance, infrastructure development, intellectual property, science and emerging technology, and multi-forum dispute resolution.
                </p>
              </div>

              {/* Architectural Graphic Accent with Frame Wipe & Lens Settle */}
              <div
                className="rounded-2xl overflow-hidden border border-[#e2e2e2] shadow-sm"
                data-sc-reveal="frame"
              >
                <img
                  src="/images/firm/kirunda-team-chambers.jpg"
                  alt="Kirunda & Co. Advocates Practice Team"
                  className="w-full h-80 sm:h-96 object-cover object-top sc-reveal-media"
                />
                <div className="p-3 bg-[#fafafa] text-[11px] text-[#758696] text-right font-medium">
                  Kirunda & Co. Advocates • Kampala Chambers Practice Team
                </div>
              </div>

              <div data-sc-in>
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-3 pb-2 border-b border-[#ececec]" data-sc-rule>
                  A Culture of Dialogue and Respect
                </h3>
                <p className="mb-4">
                  While our litigators are formidable courtroom advocates, our philosophy emphasizes dialogue, early dispute assessment, and mediation. We believe the most effective legal outcomes preserve commercial relationships and minimize unnecessary costs.
                </p>
                <p>
                  Through our mediation and ADR practice, we combine deep understanding of local statutory frameworks with international best practices, fostering dispute resolution excellence throughout the region.
                </p>
              </div>

              <div data-sc-in>
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-3 pb-2 border-b border-[#ececec]" data-sc-rule>
                  Commitment to Professional Standards
                </h3>
                <p className="mb-4">
                  Kirunda & Co. is firmly committed to equal opportunity, ethical transparency, and the continuous professional development of all members. We strictly adhere to the guidelines of the Uganda Law Society, the East Africa Law Society, and the Chartered Institute of Arbitrators.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6" data-sc-stagger="80">
                  <div className="flex items-start gap-3 p-5 bg-[#fafafa] border border-[#e2e2e2] rounded-xl card-hover-effect" data-sc-spotlight>
                    <CheckCircle2 size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#555]">
                      <strong className="text-[#272727] block mb-1 text-sm font-semibold">Ethical Fee Transparency</strong>
                      Clear, upfront fee arrangements and task-based budgets.
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-5 bg-[#fafafa] border border-[#e2e2e2] rounded-xl card-hover-effect" data-sc-spotlight>
                    <CheckCircle2 size={18} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <div className="text-xs text-[#555]">
                      <strong className="text-[#272727] block mb-1 text-sm font-semibold">Equitable Briefing Policy</strong>
                      Fostering diversity, merit, and equal opportunity at the Bar.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Practice Team Callout */}
      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6" data-sc-in>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
              ● The Practice Team
            </div>
            <h2
              className="font-luxury text-4xl font-bold text-[#272727] tracking-tight"
              data-sc-kinetic="lines"
            >
              The Wind Beneath Our Wings
            </h2>
            <p className="text-sm text-[#555] mt-3 font-light">
              Led by Managing Partner Robert Kirunda and Special Counsel Lillian Drabo, our floor comprises dedicated litigators, advisory strategists, and practice administrators.
            </p>
          </div>

          <div className="flex justify-center">
            <Link
              to="/barristers"
              data-sc-magnet="0.24"
              className="px-8 py-4 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 flex items-center gap-2 shadow"
            >
              <span>Explore All Advocate Profiles</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
