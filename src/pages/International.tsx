import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, ArrowRight, CheckCircle2, Shield, Scale, MapPin } from '../components/ProIcons';
import { ADVOCATES, FIRM_INFO } from '../data/firmData';
import { FancyHeadline, ExpandingHeroVisual, StaggerCard } from '../components/KineticTypography';

export const International: React.FC = () => {
  const internationalAdvocates = ADVOCATES.filter((a) =>
    ['robert-kirunda', 'lillian-drabo', 'ntende-j-daniel'].includes(a.slug)
  );

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 with Expanding Visual & Fancy Headline */}
      <ExpandingHeroVisual
        imageSrc="/images/editorial/chambers-east-africa-trade.jpg"
        bgPositionClass="bg-center"
        className="bg-[#171717] text-white pt-36 pb-24 px-6 border-b border-[#383838]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/70 to-black/35"
      >
        <div className="max-w-7xl mx-auto" data-sc-in>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● International & Regional Practice
            </div>
            <FancyHeadline
              text="East African Regional Integration"
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3"
              accentWords={['Regional', 'Integration']}
              delay={0.08}
            />
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
              Cross-border trade, foreign direct investment, and dispute representation across the East African Community (EAC), COMESA, and international arbitral forums.
            </p>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Narrative Section */}
      <section className="py-24 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6" data-sc-in>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-1">
                ● Continental Perspective
              </div>
              <h2
                className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight leading-snug"
                data-sc-kinetic="lines"
              >
                Bridging sovereign legal systems and commercial reality.
              </h2>
              <p
                className="text-base text-[#272727] leading-relaxed font-normal"
                data-sc-scrub-text
              >
                As regional trade blocs like the East African Community expand and consolidate, businesses and statutory bodies encounter sophisticated multi-jurisdictional frameworks.
              </p>
              <p className="text-sm text-[#555] leading-relaxed font-light">
                Kirunda & Co. Advocates maintains a dedicated regional integration practice assisting multinational corporations, sovereign governments, and financial institutions navigating the legal treaties, protocols, and dispute tribunals of East Africa.
              </p>

              <div
                className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl space-y-3 card-hover-effect"
                data-sc-spotlight
                data-sc-spine
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#272727]">
                    Jurisdictional Scope
                  </span>
                  <span className="font-luxury text-2xl font-bold text-[#C6B39A] sc-nums" data-sc-count="0 6">
                    6
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#555]">
                  <div className="flex items-center gap-1.5"><span className="text-[#C6B39A]">●</span> Uganda</div>
                  <div className="flex items-center gap-1.5"><span className="text-[#C6B39A]">●</span> Kenya</div>
                  <div className="flex items-center gap-1.5"><span className="text-[#C6B39A]">●</span> Tanzania</div>
                  <div className="flex items-center gap-1.5"><span className="text-[#C6B39A]">●</span> Rwanda</div>
                  <div className="flex items-center gap-1.5"><span className="text-[#C6B39A]">●</span> South Sudan</div>
                  <div className="flex items-center gap-1.5"><span className="text-[#C6B39A]">●</span> DR Congo (DRC)</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6" data-sc-stagger="75">
                <div className="p-7 border border-[#e2e2e2] rounded-2xl bg-[#fafafa] card-hover-effect" data-sc-tilt="4.5" data-sc-spotlight>
                  <Scale size={24} className="text-[#C6B39A] mb-4" />
                  <h3 className="font-luxury text-xl font-bold text-[#272727] mb-2">
                    EAC Treaty & EACJ Litigation
                  </h3>
                  <p className="text-xs text-[#555] leading-relaxed font-light">
                    Representation before the East African Court of Justice (First Instance & Appellate Divisions) on treaty enforcement, customs disputes, and fundamental freedoms.
                  </p>
                </div>

                <div className="p-7 border border-[#e2e2e2] rounded-2xl bg-[#fafafa] card-hover-effect" data-sc-tilt="4.5" data-sc-spotlight>
                  <Globe size={24} className="text-[#C6B39A] mb-4" />
                  <h3 className="font-luxury text-xl font-bold text-[#272727] mb-2">
                    Cross-Border Trade & Customs
                  </h3>
                  <p className="text-xs text-[#555] leading-relaxed font-light">
                    Advising on common external tariffs (CET), rules of origin, non-tariff barrier elimination, and AfCFTA continental trading implementation.
                  </p>
                </div>

                <div className="p-7 border border-[#e2e2e2] rounded-2xl bg-[#fafafa] card-hover-effect" data-sc-tilt="4.5" data-sc-spotlight>
                  <Shield size={24} className="text-[#C6B39A] mb-4" />
                  <h3 className="font-luxury text-xl font-bold text-[#272727] mb-2">
                    Regional Competition Law
                  </h3>
                  <p className="text-xs text-[#555] leading-relaxed font-light">
                    Securing antitrust and merger approvals from the COMESA Competition Commission and the East African Community Competition Authority.
                  </p>
                </div>

                <div className="p-7 border border-[#e2e2e2] rounded-2xl bg-[#fafafa] card-hover-effect" data-sc-tilt="4.5" data-sc-spotlight>
                  <MapPin size={24} className="text-[#C6B39A] mb-4" />
                  <h3 className="font-luxury text-xl font-bold text-[#272727] mb-2">
                    Cross-Border Infrastructure
                  </h3>
                  <p className="text-xs text-[#555] leading-relaxed font-light">
                    Structuring bilateral energy corridors, pipeline agreements, regional railway interconnects, and cross-border telecommunications fiber consortia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leading International Counsel */}
      <section className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 pb-4 border-b border-[#e2e2e2] gap-4"
            data-sc-rule
            data-sc-in
          >
            <div>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Key Practice Leads
              </div>
              <h2
                className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight"
                data-sc-kinetic="lines"
              >
                International & Regional Counsel
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8" data-sc-stagger="80">
            {internationalAdvocates.map((adv) => (
              <div
                key={adv.slug}
                data-sc-tilt="4.5"
                data-sc-spotlight
                className="bg-white border border-[#e2e2e2] rounded-2xl overflow-hidden card-hover-effect flex flex-col liquid-sheen"
              >
                <div className="aspect-[3/4] advocate-portrait-frame overflow-hidden relative" data-sc-reveal="curtain">
                  <img
                    src={adv.image}
                    alt={adv.name}
                    loading="eager"
                    className="w-full h-full object-cover object-top contrast-[1.04] saturate-[0.95] group-hover:saturate-[1.05] transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute top-3 right-3 z-10 px-2.5 py-1 bg-black/80 backdrop-blur-md text-white text-[9.5px] uppercase tracking-wider font-semibold rounded-full border border-white/20">
                    {adv.categoryLabel}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-1">
                      {adv.name}
                    </h3>
                    <div className="text-xs text-[#758696] font-medium mb-3">
                      {adv.role}
                    </div>
                    <p className="text-xs text-[#555] line-clamp-3 leading-relaxed font-light">
                      {adv.bio}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#f0f0f0]">
                    <Link
                      to={`/barristers/${adv.slug}`}
                      className="text-xs font-bold text-[#272727] hover:text-[#C6B39A] flex items-center justify-between"
                    >
                      <span>View Full Profile</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
