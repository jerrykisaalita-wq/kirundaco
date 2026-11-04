import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, Shield, Award, Users, Scale, FileText, Sparkles, Compass, CheckCircle2 } from '../components/ProIcons';
import { FIRM_INFO, ADVOCATES, PRACTICE_AREAS, ARTICLES } from '../data/firmData';
import { MuseumHeroScrollytelling } from '../components/MuseumHeroScrollytelling';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 
        MUSEUM-GRADE SCROLLYTELLING HERO STAGE (400vh)
        GSAP ScrollTrigger + Three.js Lady Justice + 4 Editorial Typography Modules + 5-Line Grid
      */}
      <MuseumHeroScrollytelling />

      {/* 
        NEXT SECTION: WHAT WE DO BEST
        Snaps smoothly into view as the 3D scroll completes!
      */}
      <section
        id="what-we-do-best"
        className="py-24 border-b border-[#e2e2e2] bg-white relative z-20 scroll-mt-0"
        data-anime="fade-up"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● What We Do Best
              </div>
              <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight leading-snug">
                Strategic legal counsel built for high-stakes matters.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6 text-[#555] text-base leading-relaxed">
              <p className="text-lg text-[#333] font-light leading-relaxed">
                Our clients entrust us with their most complex and high-value matters. They depend on us to advise them on a wide range of issues, combining technical skill, commercial awareness, and practical judgment to deliver effective, real-world solutions.
              </p>
              <p className="font-light">
                Briefs are accepted from instructing solicitors, multinational corporations, government agencies, and in-house counsel across Uganda and the wider East African Community.
              </p>

              {/* Chambers Metrics in Liquid Glass Cards */}
              <div
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8"
                data-anime="stagger-cards"
                data-delay="200"
              >
                <div className="p-5 rounded-2xl liquid-glass-card text-center border border-[#e2e2e2]">
                  <div className="font-luxury text-4xl font-bold text-[#272727]">10+</div>
                  <div className="text-[11px] text-[#758696] uppercase tracking-wider mt-1 font-semibold">Advocates & Counsel</div>
                </div>
                <div className="p-5 rounded-2xl liquid-glass-card text-center border border-[#e2e2e2]">
                  <div className="font-luxury text-4xl font-bold text-[#272727]">9</div>
                  <div className="text-[11px] text-[#758696] uppercase tracking-wider mt-1 font-semibold">Practice Disciplines</div>
                </div>
                <div className="p-5 rounded-2xl liquid-glass-card text-center border border-[#e2e2e2]">
                  <div className="font-luxury text-4xl font-bold text-[#272727]">EAC</div>
                  <div className="text-[11px] text-[#758696] uppercase tracking-wider mt-1 font-semibold">Regional Reach</div>
                </div>
                <div className="p-5 rounded-2xl liquid-glass-card text-center border border-[#e2e2e2]">
                  <div className="font-luxury text-4xl font-bold text-[#272727]">100%</div>
                  <div className="text-[11px] text-[#758696] uppercase tracking-wider mt-1 font-semibold">Independent Rigor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advocates Roster Preview */}
      <section className="py-24 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 pb-4 border-b border-[#e2e2e2] gap-4" data-anime="fade-up">
            <div>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Chambers Members
              </div>
              <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight">
                Our Advocates & Counsel
              </h2>
            </div>
            <Link
              to="/barristers"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#272727] hover:text-[#C6B39A] transition-colors"
            >
              <span>View Full Roster ({ADVOCATES.length})</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            data-anime="stagger-cards"
            data-delay="150"
          >
            {ADVOCATES.slice(0, 4).map((member) => (
              <Link
                key={member.slug}
                to={`/barristers/${member.slug}`}
                className="group bg-white border border-[#e2e2e2] rounded-2xl overflow-hidden card-hover-effect flex flex-col liquid-sheen"
              >
                <div className="aspect-[3/4] bg-[#f0f0f0] overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top filter grayscale contrast-[1.05] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/80 backdrop-blur-md text-white text-[9.5px] uppercase tracking-wider font-semibold rounded-full border border-white/20">
                    {member.categoryLabel}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-luxury text-2xl font-bold text-[#272727] group-hover:text-[#C6B39A] transition-colors leading-tight mb-1">
                      {member.name}
                    </h3>
                    <div className="text-xs text-[#758696] font-medium mb-3">
                      {member.role}
                    </div>
                    <p className="text-xs text-[#555] line-clamp-2 leading-relaxed font-light">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#f0f0f0] flex items-center justify-between text-xs text-[#758696] group-hover:text-[#272727]">
                    <span className="font-medium">View Full Profile</span>
                    <ChevronRight size={14} className="text-[#C6B39A] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas Highlights */}
      <section className="py-24 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 pb-4 border-b border-[#e2e2e2] gap-4" data-anime="fade-up">
            <div>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Specialisations
              </div>
              <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight">
                Our Practice Areas
              </h2>
            </div>
            <Link
              to="/specialties"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#272727] hover:text-[#C6B39A] transition-colors"
            >
              <span>Explore All Disciplines ({PRACTICE_AREAS.length})</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            data-anime="stagger-cards"
            data-delay="200"
          >
            {PRACTICE_AREAS.slice(0, 6).map((pa) => (
              <div
                key={pa.slug}
                className="p-8 border border-[#e2e2e2] rounded-2xl hover:border-[#C6B39A] transition-all duration-400 flex flex-col justify-between group bg-[#fafafa]/50 hover:bg-white card-hover-effect"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#272727] text-[#C6B39A] flex items-center justify-center font-bold text-sm mb-6 group-hover:bg-[#C6B39A] group-hover:text-[#272727] transition-all duration-300 shadow-sm">
                    <Scale size={22} />
                  </div>

                  <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2 group-hover:text-[#C6B39A] transition-colors">
                    {pa.title}
                  </h3>

                  <p className="text-xs text-[#C6B39A] italic font-serif mb-4">
                    "{pa.tagline}"
                  </p>

                  <p className="text-sm text-[#555] leading-relaxed mb-6 font-light">
                    {pa.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#f0f0f0]">
                  <Link
                    to={`/specialties#${pa.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#272727] hover:text-[#C6B39A]"
                  >
                    <span>Read Focus Areas</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Insights & Announcements */}
      <section className="py-24 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 pb-4 border-b border-[#e2e2e2] gap-4" data-anime="fade-up">
            <div>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Knowledge Center
              </div>
              <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight">
                Insights & Legal Digests
              </h2>
            </div>
            <Link
              to="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#272727] hover:text-[#C6B39A] transition-colors"
            >
              <span>View All Articles</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            data-anime="stagger-cards"
            data-delay="200"
          >
            {ARTICLES.slice(0, 3).map((art) => (
              <article
                key={art.id}
                className="bg-white border border-[#e2e2e2] rounded-2xl p-7 flex flex-col justify-between card-hover-effect"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#758696] uppercase tracking-wider mb-3">
                    <span className="text-[#C6B39A] font-bold">{art.category}</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="font-luxury text-xl font-bold text-[#272727] mb-3 leading-snug hover:text-[#C6B39A] transition-colors">
                    <Link to={`/insights/${art.slug}`}>{art.title}</Link>
                  </h3>

                  <p className="text-xs text-[#555] leading-relaxed mb-6 font-light">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#f0f0f0] flex items-center justify-between text-xs">
                  <span className="text-[#758696]">{art.date}</span>
                  <Link
                    to={`/insights/${art.slug}`}
                    className="font-bold text-[#272727] hover:text-[#C6B39A] flex items-center gap-1"
                  >
                    <span>Read Article</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Chambers Philosophy & Way of Working */}
      <section className="py-24 bg-white" data-anime="fade-up">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-14">
            <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
              ● Our Working Philosophy
            </div>
            <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight">
              Rooted in Dialogue, Driven by Precision
            </h2>
            <p className="text-base text-[#555] leading-relaxed mt-4 font-light">
              At Kirunda & Co. Advocates, we move beyond transactional counsel. Our approach combines rigorous analytical depth with an authentic understanding of client commercial realities.
            </p>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            data-anime="stagger-cards"
            data-delay="200"
          >
            <div className="p-8 border-l-2 border-[#C6B39A] bg-[#fafafa] rounded-r-2xl">
              <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2">
                Relationship-Based Service
              </h3>
              <p className="text-sm text-[#555] leading-relaxed font-light">
                We invest the time to understand each client's strategic trajectory, building multi-year partnerships founded on candor, accessibility, and trust.
              </p>
            </div>

            <div className="p-8 border-l-2 border-[#272727] bg-[#fafafa] rounded-r-2xl">
              <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2">
                Commercial Adaptability
              </h3>
              <p className="text-sm text-[#555] leading-relaxed font-light">
                As regulatory landscapes and technologies shift, we pivot swiftly to protect our clients' interests and unlock emergent commercial opportunities.
              </p>
            </div>

            <div className="p-8 border-l-2 border-[#C6B39A] bg-[#fafafa] rounded-r-2xl">
              <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2">
                Technical Precision
              </h3>
              <p className="text-sm text-[#555] leading-relaxed font-light">
                Whether drafting complex cross-border FIDIC contracts or presenting appellate submissions, our work is defined by unassailable accuracy.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
