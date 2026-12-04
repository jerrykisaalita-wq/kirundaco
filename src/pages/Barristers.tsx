import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Phone, Mail, ArrowRight, X } from '../components/ProIcons';
import { ADVOCATES, PRACTICE_AREAS, FIRM_INFO } from '../data/firmData';
import { FancyHeadline, ExpandingHeroVisual, StaggerCard } from '../components/KineticTypography';

export const Barristers: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedPractice, setSelectedPractice] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTouchSlug, setActiveTouchSlug] = useState<string | null>(null);

  useEffect(() => {
    const handleOutsideTouch = (e: TouchEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target || !target.closest('[data-advocate-card]')) {
        setActiveTouchSlug(null);
      }
    };
    document.addEventListener('touchstart', handleOutsideTouch, { passive: true });
    return () => document.removeEventListener('touchstart', handleOutsideTouch);
  }, []);

  const filterTabs = [
    { id: 'all', label: 'All Members' },
    { id: 'partner', label: 'Partners & Leadership' },
    { id: 'senior-associate', label: 'Senior Associates' },
    { id: 'associate', label: 'Associates' },
    { id: 'admin', label: 'Administration / Clerks' },
  ];

  const filteredAdvocates = useMemo(() => {
    return ADVOCATES.filter((adv) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'partner' && !['partner', 'counsel'].includes(adv.category)) {
          return false;
        }
        if (selectedCategory !== 'partner' && adv.category !== selectedCategory) {
          return false;
        }
      }

      // Practice area filter
      if (selectedPractice !== 'all') {
        const matchesPractice = adv.practiceAreas.some((pa) =>
          pa.toLowerCase().includes(selectedPractice.toLowerCase())
        );
        if (!matchesPractice) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = adv.name.toLowerCase().includes(query);
        const matchesRole = adv.role.toLowerCase().includes(query);
        const matchesBio = adv.bio.toLowerCase().includes(query);
        const matchesArea = adv.practiceAreas.some((pa) => pa.toLowerCase().includes(query));
        if (!matchesName && !matchesRole && !matchesBio && !matchesArea) {
          return false;
        }
      }

      return true;
    });
  }, [selectedCategory, selectedPractice, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 with Expanding Visual & Fancy Headline */}
      <ExpandingHeroVisual
        imageSrc="/images/editorial/chambers-courthouse-litigation.jpg"
        bgPositionClass="bg-center"
        className="bg-[#171717] text-white pt-36 pb-20 px-6 border-b border-[#383838]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/70 to-black/35"
      >
        <div className="max-w-7xl mx-auto" data-sc-in>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● Chambers Directory
            </div>
            <FancyHeadline
              text="Advocates & Counsel"
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3"
              accentWords={['Counsel']}
              delay={0.08}
            />
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
              Our floor comprises leading commercial advocates, senior litigators, intellectual property agents, and practice specialists based in Kampala, Uganda.
            </p>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Liquid Glass Filter Bar (Static, scrolls naturally with page content) */}
      <section className="relative z-10 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto liquid-glass-nav rounded-2xl py-2.5 px-4 sm:px-6 shadow-md flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all ${selectedCategory === tab.id
                    ? 'bg-[#272727] text-white shadow'
                    : 'bg-white/80 border border-[#e5e5e5] text-[#555] hover:text-[#272727] hover:border-[#C6B39A]'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right Controls: Practice Dropdown & Search Input */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto justify-end pt-2 md:pt-0 border-t md:border-t-0 border-black/5">
            <select
              value={selectedPractice}
              onChange={(e) => setSelectedPractice(e.target.value)}
              className="w-full sm:w-auto text-xs bg-white/90 border border-[#e2e2e2] rounded-full px-3.5 py-2 text-[#272727] focus:outline-none focus:border-[#C6B39A] transition-colors"
            >
              <option value="all">All Specialties</option>
              <option value="tax">Tax Law</option>
              <option value="dispute">Dispute Resolution</option>
              <option value="science">Science & Tech</option>
              <option value="intellectual">Intellectual Property</option>
              <option value="corporate">Corporate &amp; Commercial</option>
              <option value="banking">Banking &amp; Finance</option>
              <option value="legislative">Legislative Drafting &amp; AML</option>
              <option value="construction">Construction Law</option>
              <option value="infrastructure">Infrastructure & PPPs</option>
              <option value="integration">Regional Integration</option>
              <option value="mediation">Mediation</option>
            </select>

            <div className="relative w-full sm:w-52">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#758696]" />
              <input
                type="text"
                placeholder="Search advocate..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-7 py-2 text-xs bg-white/90 border border-[#e2e2e2] rounded-full focus:outline-none focus:border-[#C6B39A] text-[#272727]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#758696] hover:text-[#272727]"
                >
                  <X size={12} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Advocates Card Grid */}
      <section className="py-16 bg-[#fafafa] flex-1">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8 flex items-center justify-between text-xs text-[#758696]">
            <span>
              Showing <strong>{filteredAdvocates.length}</strong> of {ADVOCATES.length} members
            </span>
            {(selectedCategory !== 'all' || selectedPractice !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedPractice('all');
                  setSearchQuery('');
                }}
                className="text-[#C6B39A] hover:underline font-semibold"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredAdvocates.length === 0 ? (
            <div className="text-center py-20 bg-white border border-[#e2e2e2] rounded-2xl">
              <p className="text-base text-[#555] mb-2 font-light">No advocates match your filter criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedPractice('all');
                  setSearchQuery('');
                }}
                className="text-xs uppercase font-bold text-[#C6B39A] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 sc-in"
              data-sc-stagger="60"
            >
              {filteredAdvocates.map((member, idx) => (
                <StaggerCard
                  key={member.slug}
                  index={idx}
                  className="flex flex-col h-full"
                >
                  <div
                    data-advocate-card
                    data-sc-tilt="4"
                    data-sc-spotlight
                    onTouchStart={() => setActiveTouchSlug(member.slug)}
                    className={`sc-in bg-white border border-[#e2e2e2] focus-within:border-[#C6B39A] rounded-2xl overflow-hidden card-hover-effect flex flex-col group liquid-sheen h-full ${activeTouchSlug === member.slug ? 'is-portrait-active' : ''
                      }`}
                  >
                    {/* Portrait with Curtain Wipe & Monochrome-to-Color Reveal */}
                    <Link
                      to={`/barristers/${member.slug}`}
                      data-sc-reveal="curtain"
                      className="sc-revealed block relative aspect-[3/4] advocate-portrait-frame overflow-hidden"
                    >
                      <img
                        src={member.image}
                        alt={member.name}
                        loading={idx < 4 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 group-focus-within:grayscale-0 group-active:grayscale-0 advocate-portrait-bw group-hover:scale-105 transition-all duration-300 ease-in-out"
                      />
                      <div className="absolute top-3 right-3 z-10 px-2.5 py-1 bg-black/80 backdrop-blur-md text-white text-[9.5px] uppercase tracking-wider font-semibold rounded-full border border-white/20">
                        {member.categoryLabel}
                      </div>
                    </Link>

                    {/* Card Details */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="font-luxury text-2xl font-bold text-[#272727] group-hover:text-[#C6B39A] transition-colors leading-tight mb-1">
                          <Link to={`/barristers/${member.slug}`}>{member.name}</Link>
                        </h2>
                        <div className="text-xs text-[#758696] font-medium mb-3">
                          {member.role}
                        </div>

                        {/* Practice Area Tags */}
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {member.practiceAreas.slice(0, 3).map((pa, pIdx) => (
                            <span
                              key={pIdx}
                              className="inline-block px-2.5 py-0.5 bg-[#f5f5f5] text-[#555] text-[10.5px] rounded-full border border-[#ececec]"
                            >
                              {pa}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#f0f0f0] flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-[#758696]">
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className="p-1.5 hover:text-[#C6B39A] transition-colors"
                              title={`Email ${member.name}`}
                            >
                              <Mail size={15} />
                            </a>
                          )}
                          {member.phone && (
                            <a
                              href={`tel:${member.phone}`}
                              className="p-1.5 hover:text-[#C6B39A] transition-colors"
                              title={`Call ${member.name}`}
                            >
                              <Phone size={15} />
                            </a>
                          )}
                          {!member.email && !member.phone && (
                            <Link
                              to="/clerk"
                              className="text-[11px] font-medium text-[#758696] hover:text-[#C6B39A] transition-colors"
                              title={`Contact Chambers regarding ${member.name}`}
                            >
                              Via Chambers Admin
                            </Link>
                          )}
                        </div>

                        <Link
                          to={`/barristers/${member.slug}`}
                          className="text-xs font-bold text-[#272727] group-hover:text-[#C6B39A] flex items-center gap-1"
                        >
                          <span>Full Bio</span>
                          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </StaggerCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
