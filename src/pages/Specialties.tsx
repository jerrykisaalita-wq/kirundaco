import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, Mail, Scale, ChevronRight } from '../components/ProIcons';
import { PRACTICE_AREAS, ADVOCATES } from '../data/firmData';

export const Specialties: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<string>(PRACTICE_AREAS[0].slug);

  useEffect(() => {
    if (location.hash) {
      const hashSlug = location.hash.replace('#', '');
      const exists = PRACTICE_AREAS.some((pa) => pa.slug === hashSlug);
      if (exists) {
        setActiveTab(hashSlug);
      }
    }
  }, [location.hash]);

  const currentArea = PRACTICE_AREAS.find((pa) => pa.slug === activeTab) || PRACTICE_AREAS[0];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 with Luxury Typography */}
      <section className="relative bg-[#171717] text-white pt-36 pb-20 px-6 overflow-hidden border-b border-[#383838]">
        <div 
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: `url('/images/chambers/chambers-minimal.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto" data-anime="fade-up">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● Practice Specialisations
            </div>
            <h1 className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3">
              Specialties & Disciplines
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
              From landmark taxation appeals and international arbitration to emerging technologies and infrastructure concessions, our counsel provide targeted, high-impact guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Main Tabbed & Accordion Workspace (7th Floor Signature Layout) */}
      <section className="py-20 bg-white flex-1" data-anime="fade-up">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Sidebar Navigation (tabs1_sidebar-link) */}
            <div className="lg:col-span-4 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl overflow-hidden lg:sticky lg:top-32 shadow-sm">
              <div className="p-4 bg-[#272727] text-white text-xs uppercase tracking-widest font-bold flex items-center justify-between">
                <span>Practice Disciplines</span>
                <span className="text-[#C6B39A]">9 Areas</span>
              </div>
              <div className="divide-y divide-[#ececec]">
                {PRACTICE_AREAS.map((pa) => {
                  const isActive = pa.slug === activeTab;
                  return (
                    <button
                      key={pa.slug}
                      onClick={() => setActiveTab(pa.slug)}
                      className={`w-full text-left px-5 py-4 text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-between group ${
                        isActive
                          ? 'bg-white text-[#272727] border-l-4 border-[#C6B39A] shadow-sm font-bold'
                          : 'text-[#555] hover:text-[#272727] hover:bg-[#f0f0f0]'
                      }`}
                    >
                      <span className="line-clamp-1">{pa.title}</span>
                      <ChevronRight
                        size={15}
                        className={`transition-transform duration-200 ${
                          isActive ? 'text-[#C6B39A] translate-x-1' : 'text-[#bbb] group-hover:text-[#555]'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Display Panel */}
            <div className="lg:col-span-8 bg-white border border-[#e2e2e2] rounded-2xl p-8 sm:p-10 shadow-sm space-y-8 animate-fadeIn">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  ● Practice Area Scope
                </div>
                <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight mb-2">
                  {currentArea.title}
                </h2>
                <div className="text-base font-luxury italic text-[#C6B39A] mb-6">
                  "{currentArea.tagline}"
                </div>
                <p className="text-base text-[#444] leading-relaxed font-light">
                  {currentArea.description}
                </p>
              </div>

              {/* Graphic Banner */}
              <div className="rounded-2xl overflow-hidden border border-[#e2e2e2] aspect-[21/9] bg-[#f0f0f0] shadow-sm">
                <img
                  src={currentArea.heroImage}
                  alt={currentArea.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Focus Scopes */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#272727] mb-4 pb-2 border-b border-[#f0f0f0]">
                  Core Focus Areas & Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentArea.focusAreas.map((focus, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#fafafa] border border-[#e9e9e9] rounded-xl flex items-start gap-3"
                    >
                      <CheckCircle2 size={16} className="text-[#C6B39A] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#444] leading-relaxed font-medium">
                        {focus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lead Practice Contacts */}
              <div className="pt-6 border-t border-[#e2e2e2]">
                <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-4">
                  Lead Practice Contacts
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentArea.leadContacts.map((leadName, idx) => {
                    const matchAdvocate = ADVOCATES.find(
                      (a) => a.name.toLowerCase() === leadName.toLowerCase()
                    );
                    return (
                      <div
                        key={idx}
                        className="p-4 bg-[#fafafa] border border-[#e2e2e2] rounded-xl flex items-center justify-between group hover:border-[#C6B39A] transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          {matchAdvocate ? (
                            <img
                              src={matchAdvocate.image}
                              alt={leadName}
                              className="w-12 h-12 rounded-full object-cover object-top border border-[#C6B39A]"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-[#272727] text-white flex items-center justify-center font-bold text-xs">
                              {leadName.charAt(0)}
                            </div>
                          )}
                          <div>
                            <div className="font-luxury text-base font-bold text-[#272727] group-hover:text-[#C6B39A] transition-colors">
                              {leadName}
                            </div>
                            <div className="text-[11px] text-[#758696]">
                              {matchAdvocate?.role || 'Senior Counsel'}
                            </div>
                          </div>
                        </div>

                        {matchAdvocate && (
                          <Link
                            to={`/barristers/${matchAdvocate.slug}`}
                            className="p-2 text-[#758696] hover:text-[#272727]"
                            title="View Bio"
                          >
                            <ArrowRight size={16} />
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Callout */}
              <div className="p-8 bg-[#272727] text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                <div>
                  <div className="font-luxury text-xl font-bold tracking-tight">
                    Require Counsel in {currentArea.title}?
                  </div>
                  <div className="text-xs text-[#aaadb0] mt-0.5 font-light">
                    Contact our Practice Administration for availability and conflict clearance.
                  </div>
                </div>
                <Link
                  to="/clerk"
                  className="px-6 py-3 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-colors shrink-0"
                >
                  ● Enquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
