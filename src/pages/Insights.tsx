import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowRight, Calendar, Clock, ChevronRight } from '../components/ProIcons';
import { ARTICLES } from '../data/firmData';

export const Insights: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const categories = ['all', 'Tax Law Practice', 'Arbitration & Dispute Resolution', 'Aviation & Commercial Law', 'Corporate & M&A', 'Firm News & Practice'];

  const filteredArticles = selectedCat === 'all'
    ? ARTICLES
    : ARTICLES.filter((a) => a.category.toLowerCase().includes(selectedCat.toLowerCase()));

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 with Luxury Typography */}
      <section className="relative bg-[#171717] text-white pt-36 pb-20 px-6 overflow-hidden border-b border-[#383838]">
        <div 
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: `url('/images/chambers/chambers-library.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto" data-anime="fade-up">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● Knowledge Center & Publications
            </div>
            <h1 className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3">
              Insights & Legal Digests
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
              Analysis of statutory reforms, landmark judicial precedents, tax policy shifts, and transactional frameworks shaping East Africa and international commerce.
            </p>
          </div>
        </div>
      </section>

      {/* Floating Liquid Glass Category Filter */}
      <section className="sticky top-[78px] z-30 py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto liquid-glass-nav rounded-2xl py-2.5 px-4 sm:px-6 shadow-md flex items-center space-x-2 overflow-x-auto scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full transition-all whitespace-nowrap ${
                selectedCat === cat
                  ? 'bg-[#272727] text-white shadow'
                  : 'text-[#555] hover:text-[#272727] hover:bg-black/5'
              }`}
            >
              {cat === 'all' ? 'All Publications' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-[#fafafa] flex-1">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            data-anime="stagger-cards"
          >
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                className="bg-white border border-[#e2e2e2] rounded-2xl overflow-hidden flex flex-col justify-between card-hover-effect p-7 group liquid-sheen"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#758696] uppercase tracking-wider mb-3">
                    <span className="text-[#C6B39A] font-bold">{art.category}</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h2 className="font-luxury text-2xl font-bold text-[#272727] mb-3 leading-snug group-hover:text-[#C6B39A] transition-colors">
                    <Link to={`/insights/${art.slug}`}>{art.title}</Link>
                  </h2>

                  <p className="text-xs text-[#555] leading-relaxed mb-6 font-light">
                    {art.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#f0f0f0] flex items-center justify-between text-xs">
                  <span className="text-[#758696] flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#C6B39A]" />
                    <span>{art.date}</span>
                  </span>

                  <Link
                    to={`/insights/${art.slug}`}
                    className="font-bold text-[#272727] group-hover:text-[#C6B39A] flex items-center gap-1"
                  >
                    <span>Read Full Insight</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
