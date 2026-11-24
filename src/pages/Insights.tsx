import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, FileText, Scale, CheckCircle2, ArrowUpRight } from '../components/ProIcons';
import { ARTICLES, PRACTICE_AREAS } from '../data/firmData';
import { FancyHeadline, ExpandingHeroVisual, StaggerCard } from '../components/KineticTypography';

export const Insights: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'all',
    'Tax Law Practice',
    'Arbitration & Dispute Resolution',
    'Aviation & Commercial Law',
    'Corporate & M&A',
    'Firm News & Practice',
  ];

  const filteredArticles = ARTICLES.filter((art) => {
    const matchesCat =
      selectedCat === 'all' ||
      art.category.toLowerCase().includes(selectedCat.toLowerCase());
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q) ||
      art.author.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const featuredArticle = filteredArticles[0] || ARTICLES[0];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero with Expanding Visual & Fancy Headline */}
      <ExpandingHeroVisual
        imageSrc="/images/firm/kirunda-keynote-stage.jpg"
        bgPositionClass="bg-[center_25%]"
        className="bg-[#171717] text-white pt-32 sm:pt-36 pb-16 sm:pb-20 px-4 sm:px-6 border-b border-[#383838]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/70 to-black/35"
      >
        <div className="max-w-7xl mx-auto" data-sc-in>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
                <span>● Knowledge Center & Legal Digests</span>
              </div>
              <FancyHeadline
                text="Insights & Legal Digests"
                className="font-luxury text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.06]"
                accentWords={['Legal', 'Digests']}
                delay={0.08}
              />
              <p className="text-sm sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
                Authoritative analysis of statutory reforms, landmark appellate precedents, regional tax policy shifts, and cross-border transactional frameworks shaping East Africa and international commerce.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-white/10">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                <div className="font-luxury text-2xl sm:text-3xl font-bold text-[#C6B39A] sc-nums">
                  0{ARTICLES.length}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/65 mt-0.5">
                  Published Digests
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                <div className="font-luxury text-2xl sm:text-3xl font-bold text-white sc-nums">
                  0{PRACTICE_AREAS.length}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/65 mt-0.5">
                  Practice Groups
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-3.5">
                <div className="font-luxury text-2xl sm:text-3xl font-bold text-[#C6B39A]">
                  EAC+
                </div>
                <div className="text-[10px] uppercase tracking-widest text-white/65 mt-0.5">
                  Jurisdictions
                </div>
              </div>
            </div>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Static Category Filter Bar (Scrolls naturally with page content, never stuck to screen) */}
      <section className="relative z-10 py-6 px-4 sm:px-6 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div
          data-sc-in
          className="max-w-7xl mx-auto liquid-glass-nav rounded-2xl py-4 px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          {/* Wrapping Category Pills (Mobile-safe, zero horizontal overflow) */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3.5 sm:px-4 py-2 text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#272727] text-white shadow-md scale-[1.02]'
                      : 'bg-white/80 text-[#555] border border-[#e5e5e5] hover:text-[#272727] hover:border-[#C6B39A]'
                  }`}
                >
                  {cat === 'all' ? 'All Publications' : cat}
                </button>
              );
            })}
          </div>

          {/* Search & Count */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-black/5">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search digests, statutes, authors..."
                aria-label="Search insights"
                className="w-full sm:w-64 px-3.5 py-2 text-xs bg-white border border-[#dedede] rounded-full text-[#272727] placeholder-[#888] focus:outline-none focus:border-[#C6B39A]"
              />
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#758696] font-medium sc-nums shrink-0">
              <span>Showing</span>
              <strong className="text-[#272727]">{filteredArticles.length}</strong>
              <span>of {ARTICLES.length} publications</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lead Publication Showcase */}
      {featuredArticle && (
        <section className="pt-12 sm:pt-16 pb-6 bg-[#fafafa] px-4 sm:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-5" data-sc-rule>
              <div className="flex items-center gap-2.5 text-xs uppercase tracking-widest text-[#C6B39A] font-bold">
                <FileText size={14} />
                <span>Featured Chambers Advisory</span>
              </div>
              <span className="text-[11px] font-mono text-[#758696] sc-nums">
                {featuredArticle.docketRef}
              </span>
            </div>

            <div className="bg-white border border-[#e2e2e2] rounded-3xl overflow-hidden shadow-sm card-hover-effect grid grid-cols-1 lg:grid-cols-12">
              {/* Featured Image Column */}
              <Link
                to={`/insights/${featuredArticle.slug}`}
                className="lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full bg-[#171717] overflow-hidden group block"
              >
                <img
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  loading="eager"
                  className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#171717]/85 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-widest text-[#C6B39A]">
                    {featuredArticle.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white/90 text-xs">
                  <span className="font-mono text-[11px] text-[#C6B39A]">
                    {featuredArticle.docketRef}
                  </span>
                  <span className="inline-flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full text-[11px]">
                    <Clock size={12} className="text-[#C6B39A]" />
                    {featuredArticle.readTime}
                  </span>
                </div>
              </Link>

              {/* Featured Editorial Column */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#758696] mb-3">
                    <span className="inline-flex items-center gap-1.5 sc-nums">
                      <Calendar size={13} className="text-[#C6B39A]" />
                      {featuredArticle.date}
                    </span>
                    <span>•</span>
                    <span className="text-[#272727] font-semibold">
                      Lead Practice Advisory
                    </span>
                  </div>

                  <h2 className="font-luxury text-2xl sm:text-3xl lg:text-4xl font-bold text-[#171717] mb-4 leading-tight hover:text-[#9A8466] transition-colors">
                    <Link to={`/insights/${featuredArticle.slug}`}>
                      {featuredArticle.title}
                    </Link>
                  </h2>

                  <p className="text-sm sm:text-base text-[#4a4a4a] leading-relaxed mb-6 font-light">
                    {featuredArticle.excerpt}
                  </p>

                  {/* Key Takeaways Preview */}
                  {featuredArticle.keyTakeaways && featuredArticle.keyTakeaways.length > 0 && (
                    <div className="bg-[#fafafa] border border-[#ececec] rounded-2xl p-4 sm:p-5 mb-6">
                      <div className="text-[10px] uppercase tracking-widest text-[#9A8466] font-bold mb-2.5">
                        Key Executive Takeaways
                      </div>
                      <ul className="space-y-2">
                        {featuredArticle.keyTakeaways.slice(0, 2).map((point, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-xs text-[#444] leading-relaxed">
                            <CheckCircle2 size={14} className="text-[#C6B39A] shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="pt-5 border-t border-[#efefef] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <Link
                    to={`/barristers/${featuredArticle.authorSlug}`}
                    className="flex items-center gap-3 group/author"
                  >
                    <img
                      src={featuredArticle.authorImage}
                      alt={featuredArticle.author}
                      loading="eager"
                      className="w-10 h-10 rounded-full object-cover object-top bg-[#272727] border border-[#C6B39A]/50"
                    />
                    <div>
                      <div className="text-xs font-bold text-[#171717] group-hover/author:text-[#9A8466] transition-colors">
                        {featuredArticle.author}
                      </div>
                      <div className="text-[11px] text-[#758696]">
                        {featuredArticle.authorRole}
                      </div>
                    </div>
                  </Link>

                  <Link
                    to={`/insights/${featuredArticle.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-all"
                  >
                    <span>Read Full Advisory</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Publications Grid */}
      <section className="py-12 sm:py-16 bg-[#fafafa] flex-1 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8" data-sc-rule>
            <div>
              <h2 className="font-luxury text-2xl sm:text-3xl font-bold text-[#171717]">
                {selectedCat === 'all' ? 'Complete Publications Archive' : selectedCat}
              </h2>
              <p className="text-xs sm:text-sm text-[#758696] mt-1">
                Peer-reviewed legal briefings and transactional updates authored by Kirunda & Co. Advocates.
              </p>
            </div>
          </div>

          {filteredArticles.length === 0 ? (
            <div className="bg-white border border-[#e2e2e2] rounded-2xl p-12 text-center my-6">
              <Scale size={32} className="text-[#C6B39A] mx-auto mb-3" />
              <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2">
                No Matching Digests Found
              </h3>
              <p className="text-sm text-[#758696] max-w-md mx-auto mb-6">
                No publications matched your current filter or search query. Reset the filter to view all Chambers publications.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCat('all');
                  setSearchQuery('');
                }}
                className="px-6 py-2.5 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-colors"
              >
                Show All Publications
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 sc-in"
              data-sc-stagger="65"
            >
              {filteredArticles.map((art, idx) => (
                <StaggerCard key={art.id} index={idx} className="h-full">
                  <article
                    data-sc-tilt="4"
                    data-sc-spotlight
                    className="sc-in bg-white border border-[#e2e2e2] rounded-2xl overflow-hidden flex flex-col justify-between card-hover-effect group liquid-sheen shadow-xs h-full"
                  >
                    <div>
                      {/* Card Visual Header */}
                      <Link
                        to={`/insights/${art.slug}`}
                        className="relative h-48 sm:h-52 w-full bg-[#171717] overflow-hidden block"
                      >
                        <img
                          src={art.image}
                          alt={art.title}
                          loading="eager"
                          className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="px-3 py-1 rounded-full bg-[#171717]/85 backdrop-blur-md border border-white/15 text-[10px] font-bold uppercase tracking-wider text-[#C6B39A] truncate">
                            {art.category}
                          </span>
                          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[10px] text-white font-medium flex items-center gap-1 shrink-0 sc-nums">
                            <Clock size={11} className="text-[#C6B39A]" />
                            {art.readTime}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-[11px] font-mono text-white/85 sc-nums">
                          <span>DIGEST NO. 0{idx + 1}</span>
                          <span className="text-[#C6B39A]">{art.docketRef}</span>
                        </div>
                      </Link>

                      {/* Card Body */}
                      <div className="p-6 sm:p-7">
                        <div className="flex items-center gap-2 text-[11px] text-[#758696] mb-2.5 sc-nums">
                          <Calendar size={12} className="text-[#C6B39A]" />
                          <span>{art.date}</span>
                        </div>

                        <h3 className="font-luxury text-xl sm:text-2xl font-bold text-[#272727] mb-3 leading-snug group-hover:text-[#9A8466] transition-colors">
                          <Link to={`/insights/${art.slug}`}>{art.title}</Link>
                        </h3>

                        <p className="text-xs sm:text-sm text-[#555] leading-relaxed mb-4 font-light">
                          {art.excerpt}
                        </p>

                        {art.keyTakeaways && art.keyTakeaways[0] && (
                          <div className="pt-3 border-t border-[#f3f3f3] text-[11px] text-[#666] leading-relaxed flex items-start gap-2">
                            <span className="text-[#C6B39A] font-bold mt-0.5">●</span>
                            <span className="line-clamp-2">{art.keyTakeaways[0]}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Footer: Author Attribution + CTA */}
                    <div className="px-6 sm:px-7 py-4 bg-[#fcfcfc] border-t border-[#f0f0f0] flex items-center justify-between gap-3">
                      <Link
                        to={`/barristers/${art.authorSlug}`}
                        className="flex items-center gap-2.5 min-w-0 group/author"
                      >
                        <img
                          src={art.authorImage}
                          alt={art.author}
                          loading="eager"
                          className="w-8 h-8 rounded-full object-cover object-top bg-[#272727] border border-[#C6B39A]/40 shrink-0"
                        />
                        <div className="truncate">
                          <div className="text-xs font-bold text-[#272727] truncate group-hover/author:text-[#9A8466] transition-colors">
                            {art.author}
                          </div>
                          <div className="text-[10px] text-[#758696] truncate">
                            {art.authorRole}
                          </div>
                        </div>
                      </Link>

                      <Link
                        to={`/insights/${art.slug}`}
                        className="font-bold text-[#272727] group-hover:text-[#9A8466] flex items-center gap-1 uppercase tracking-wider text-[11px] shrink-0"
                      >
                        <span>Read</span>
                        <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </article>
                </StaggerCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Chambers Bespoke Legal Opinion & Practice Cross-Link Band */}
      <section className="py-16 bg-[#171717] text-white px-4 sm:px-6 border-t border-[#2d2d2d]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-widest text-[#C6B39A] font-bold mb-2">
              ● Bespoke Legal Opinions & Regulatory Briefings
            </div>
            <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-white mb-3">
              Require a Formal Legal Advisory for Your Board or Transaction?
            </h2>
            <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed">
              Our Partners and Practice Heads prepare tailored statutory opinions, tax ruling requests, and multi-jurisdictional regulatory risk assessments for corporations, financial institutions, and sovereign entities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact"
              className="px-6 py-3.5 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-colors inline-flex items-center gap-2"
            >
              <span>Instruct Chambers</span>
              <ArrowUpRight size={15} />
            </Link>
            <Link
              to="/specialties"
              className="px-6 py-3.5 bg-white/10 text-white border border-white/20 text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white/20 transition-colors"
            >
              Explore 9 Practice Areas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
