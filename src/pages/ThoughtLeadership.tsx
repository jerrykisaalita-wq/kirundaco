import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  List,
  BookOpen,
  Scale,
  ArrowUpRight,
  X,
  Lock,
  ExternalLink,
  CheckCircle2,
} from '../components/ProIcons';
import {
  THOUGHT_LEADERSHIP_PUBLICATIONS,
  GATED_CLIENT_DOSSIERS,
  Publication,
} from '../data/thoughtLeadership';
import { PRACTICE_AREAS } from '../data/firmData';
import { PublicationCard } from '../components/PublicationCard';
import { PublicationModal } from '../components/PublicationModal';
import { GatedResourceModal, GatedResourceItem } from '../components/GatedResourceModal';
import { isResourceUnlocked } from '../lib/sessionTracker';
import {
  FancyHeadline,
  ExpandingHeroVisual,
} from '../components/KineticTypography';

export const ThoughtLeadership: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activePublication, setActivePublication] =
    useState<Publication | null>(null);
  const [gatedResource, setGatedResource] =
    useState<GatedResourceItem | null>(null);
  const [unlockedVersion, setUnlockedVersion] = useState(0);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(THOUGHT_LEADERSHIP_PUBLICATIONS.map((pub) => pub.category))
    );
    return ['all', 'chambers-2026', ...unique];
  }, []);

  const chambersGuidesCount = useMemo(
    () =>
      THOUGHT_LEADERSHIP_PUBLICATIONS.filter(
        (p) => p.publisher === 'Chambers and Partners'
      ).length,
    []
  );

  const filteredPublications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return THOUGHT_LEADERSHIP_PUBLICATIONS.filter((pub) => {
      if (
        selectedCategory === 'chambers-2026' &&
        pub.publisher !== 'Chambers and Partners'
      ) {
        return false;
      }
      if (
        selectedCategory !== 'all' &&
        selectedCategory !== 'chambers-2026' &&
        pub.category !== selectedCategory
      ) {
        return false;
      }

      if (q) {
        const authorNames = pub.authors.map((a) => a.name).join(' ').toLowerCase();
        const matches =
          pub.title.toLowerCase().includes(q) ||
          pub.excerpt.toLowerCase().includes(q) ||
          pub.category.toLowerCase().includes(q) ||
          authorNames.includes(q) ||
          (pub.publicationVenue?.toLowerCase().includes(q) ?? false);
        if (!matches) return false;
      }

      return true;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Dark Architectural Hero */}
      <ExpandingHeroVisual
        imageSrc="/images/editorial/chambers-law-library.jpg"
        bgPositionClass="bg-center"
        className="bg-[#171717] text-white pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 border-b border-[#383838]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/70 to-black/35"
      >
        <div className="max-w-7xl mx-auto" data-sc-in>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
                <span>● Chambers Publications & Legal Scholarship</span>
              </div>
              <FancyHeadline
                text="Thought Leadership & Publications"
                className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.06]"
                accentWords={['Leadership', 'Publications']}
                delay={0.08}
              />
              <p className="text-sm sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
                Legal articles, appellate commentaries, statutory appraisals, and policy insights authored by Managing Partner Robert Kirunda and Chambers practitioners.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                <div className="font-luxury text-2xl sm:text-3xl font-bold text-[#C6B39A] sc-nums">
                  {String(THOUGHT_LEADERSHIP_PUBLICATIONS.length).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/65 mt-0.5">
                  Publications
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                <div className="font-luxury text-2xl sm:text-3xl font-bold text-white sc-nums">
                  {String(chambersGuidesCount).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/65 mt-0.5">
                  Chambers 2026
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                <div className="font-luxury text-2xl sm:text-3xl font-bold text-[#C6B39A] sc-nums">
                  {String(PRACTICE_AREAS.length).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/65 mt-0.5">
                  Practice Areas
                </div>
              </div>
            </div>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Filter, Search & Layout Toggle Bar */}
      <section className="relative z-10 py-6 px-4 sm:px-6 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div
          data-sc-in
          className="max-w-7xl mx-auto liquid-glass-nav rounded-2xl py-4 px-4 sm:px-6 flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const label =
                cat === 'all'
                  ? 'All Publications'
                  : cat === 'chambers-2026'
                  ? 'Chambers & Partners 2026'
                  : cat;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? 'bg-[#272727] text-white shadow-md scale-[1.02]'
                      : 'bg-white/80 text-[#555] border border-[#e5e5e5] hover:text-[#272727] hover:border-[#C6B39A]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-black/5">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#758696]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search titles, authors, topics..."
                  aria-label="Search thought leadership publications"
                  className="w-full pl-9 pr-8 py-2 text-xs bg-white border border-[#dedede] rounded-full text-[#272727] placeholder-[#888] focus:outline-none focus:border-[#C6B39A]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#758696] hover:text-[#272727] cursor-pointer"
                  >
                    <X size={12} />
                  </button>
                )}
              </div>

              <div className="text-xs text-[#758696] font-medium sc-nums">
                Showing <strong className="text-[#272727]">{filteredPublications.length}</strong> of{' '}
                {THOUGHT_LEADERSHIP_PUBLICATIONS.length} publications
              </div>
            </div>

            {/* Grid / List View Switcher */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <span className="text-[11px] uppercase tracking-wider text-[#758696] font-semibold mr-1">
                Layout
              </span>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                aria-label="Grid layout"
                className={`p-2 rounded-full border transition-colors cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#272727] text-white border-[#272727]'
                    : 'bg-white text-[#555] border-[#e2e2e2] hover:border-[#C6B39A]'
                }`}
              >
                <LayoutGrid size={15} />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
                aria-label="List layout"
                className={`p-2 rounded-full border transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#272727] text-white border-[#272727]'
                    : 'bg-white text-[#555] border-[#e2e2e2] hover:border-[#C6B39A]'
                }`}
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Grid / List */}
      <section className="py-12 sm:py-16 bg-[#fafafa] flex-1 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8" data-sc-rule>
            <div>
              <div className="text-xs uppercase tracking-widest text-[#9A8466] font-bold mb-1 flex items-center gap-2">
                <BookOpen size={14} />
                <span>Curated Legal Scholarship</span>
              </div>
              <h2 className="font-luxury text-2xl sm:text-3xl font-bold text-[#171717]">
                {selectedCategory === 'all'
                  ? 'Global Practice Guides & Chambers Publications'
                  : selectedCategory === 'chambers-2026'
                  ? 'Chambers & Partners 2026 Global Practice Guides'
                  : selectedCategory}
              </h2>
            </div>

            <Link
              to="/insights"
              className="text-xs font-bold uppercase tracking-wider text-[#272727] hover:text-[#9A8466] inline-flex items-center gap-1.5 shrink-0"
            >
              <span>View Chambers Digests Archive</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          {filteredPublications.length === 0 ? (
            <div className="bg-white border border-[#e2e2e2] rounded-2xl p-12 text-center my-6">
              <Scale size={32} className="text-[#C6B39A] mx-auto mb-3" />
              <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2">
                No Matching Publications Found
              </h3>
              <p className="text-sm text-[#758696] max-w-md mx-auto mb-6">
                No publications matched your current category filter or search terms. Reset filters to view all Thought Leadership entries.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-6 py-2.5 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 sc-in"
              data-sc-stagger="60"
            >
              {filteredPublications.map((pub) => (
                <PublicationCard
                  key={pub.id}
                  publication={pub}
                  layout="grid"
                  onOpenModal={setActivePublication}
                />
              ))}
            </div>
          ) : (
            <div className="space-y-5 sc-in" data-sc-stagger="50">
              {filteredPublications.map((pub) => (
                <PublicationCard
                  key={pub.id}
                  publication={pub}
                  layout="list"
                  onOpenModal={setActivePublication}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Gated Client Briefings & Resource Vault */}
      <section className="py-14 bg-white px-4 sm:px-6 border-t border-[#e2e2e2]" data-unlocked={unlockedVersion}>
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A8466] font-bold mb-1.5">
              <Lock size={13} />
              <span>Gated Resource Vault</span>
            </div>
            <h2 className="font-luxury text-2xl sm:text-4xl font-bold text-[#171717]">
              Executive Legal Briefings &amp; Compendiums
            </h2>
            <p className="text-xs sm:text-sm text-[#555] font-light mt-2">
              Submit your email once to unlock full access to our downloadable Chambers executive research packs across the session.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {GATED_CLIENT_DOSSIERS.map((dossier) => {
              const unlocked = isResourceUnlocked(dossier.id);
              return (
                <div
                  key={dossier.id}
                  className="p-6 sm:p-8 rounded-2xl bg-[#fafafa] border border-[#e2e2e2] hover:border-[#C6B39A] transition-all flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#171717] text-[#C6B39A] text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                        {unlocked ? <CheckCircle2 size={11} /> : <Lock size={11} />}
                        <span>{unlocked ? 'Unlocked' : dossier.badge}</span>
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white border border-[#e2e2e2] text-[10px] font-bold uppercase tracking-wider text-[#9A8466]">
                        {dossier.category}
                      </span>
                    </div>
                    <h3 className="font-luxury text-xl sm:text-2xl font-bold text-[#171717]">
                      {dossier.title}
                    </h3>
                    <div className="text-xs font-medium text-[#9A8466]">
                      {dossier.subtitle}
                    </div>
                    <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                      {dossier.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#ececec] flex items-center justify-between gap-4">
                    <span className="text-[11px] text-[#758696]">
                      {unlocked ? 'Ready in your session' : 'Instant email verification'}
                    </span>
                    {unlocked ? (
                      <a
                        href={dossier.resourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-full bg-[#171717] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#C6B39A] hover:text-[#171717] transition-colors inline-flex items-center gap-2"
                      >
                        <span>Open Unlocked Guide</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setGatedResource(dossier)}
                        className="px-5 py-2.5 rounded-full bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider hover:bg-[#171717] hover:text-white transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Lock size={12} />
                        <span>Unlock with Email</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Chambers Advisory CTA Band */}
      <section className="py-16 bg-[#171717] text-white px-4 sm:px-6 border-t border-[#2d2d2d]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-widest text-[#C6B39A] font-bold mb-2">
              ● Chambers Scholarship & Media Enquiries
            </div>
            <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-white mb-3">
              Request Full Papers, Speaking Briefs, or Formal Legal Opinions
            </h2>
            <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed">
              For reprint permissions, academic citations, conference invitations, or tailored statutory opinions from Robert Kirunda and Chambers counsel, contact Practice Administration.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3.5 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-colors inline-flex items-center gap-2"
            >
              <span>Contact Chambers</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link
              to="/barristers"
              className="px-6 py-3.5 bg-white/10 text-white border border-white/20 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white/20 transition-colors"
            >
              Meet Our Authors
            </Link>
          </div>
        </div>
      </section>

      <PublicationModal
        publication={activePublication}
        onClose={() => setActivePublication(null)}
      />

      <GatedResourceModal
        resource={gatedResource}
        onClose={() => setGatedResource(null)}
        onUnlocked={() => setUnlockedVersion((v) => v + 1)}
      />
    </div>
  );
};
