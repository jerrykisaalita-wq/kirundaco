import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Share2, CheckCircle2, ArrowRight } from '../components/ProIcons';
import { ARTICLES } from '../data/firmData';

export const InsightDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: article.title,
          url: window.location.href,
        })
        .catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div key={article.slug} className="flex flex-col min-h-screen bg-white">
      {/* Article Header */}
      <section className="relative bg-[#171717] text-white pt-32 sm:pt-36 pb-16 px-4 sm:px-6 border-b border-[#383838] overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-[center_20%]"
          style={{ backgroundImage: `url('${article.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-[#171717]/85 to-black/70" />

        <div className="relative z-10 max-w-4xl mx-auto sc-in" data-sc-in>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6B39A] font-semibold mb-6 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Insights</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#C6B39A] uppercase tracking-wider mb-4">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 font-bold">
              ● {article.category}
            </span>
            <span className="font-mono text-white/70">{article.docketRef}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1 text-white/80">
              <Clock size={13} className="text-[#C6B39A]" />
              {article.readTime}
            </span>
          </div>

          <h1 className="font-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-white/15 text-xs text-[#aaadb0]">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to={`/barristers/${article.authorSlug}`}
                className="flex items-center gap-3 group"
              >
                <img
                  src={article.authorImage}
                  alt={article.author}
                  loading="eager"
                  className="w-10 h-10 rounded-full object-cover object-top bg-[#272727] border border-[#C6B39A]/60"
                />
                <div>
                  <div className="text-white font-bold group-hover:text-[#C6B39A] transition-colors">
                    {article.author}
                  </div>
                  <div className="text-[11px] text-white/65">{article.authorRole}</div>
                </div>
              </Link>

              <span className="hidden sm:inline text-white/25">|</span>

              <div className="flex items-center gap-2 text-white/80 sc-nums">
                <Calendar size={14} className="text-[#C6B39A]" />
                <span>Published: {article.date}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors w-fit"
            >
              <Share2 size={13} />
              <span>Share Insight</span>
            </button>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-12 sm:py-16 bg-white px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-8 text-[#333] text-base leading-relaxed">
          {/* Featured Cover Frame */}
          <div className="rounded-2xl overflow-hidden border border-[#e5e5e5] shadow-sm bg-[#171717] aspect-[16/9]">
            <img
              src={article.image}
              alt={article.title}
              loading="eager"
              className="w-full h-full object-cover object-[center_20%]"
            />
          </div>

          {/* Executive Summary Callout */}
          <div
            className="p-6 sm:p-8 bg-[#fafafa] border-l-4 border-[#C6B39A] rounded-r-2xl text-base sm:text-lg font-medium text-[#272727] italic leading-relaxed"
            data-sc-spine
          >
            {article.excerpt}
          </div>

          {/* Key Statutory & Commercial Takeaways */}
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="p-6 sm:p-8 bg-[#171717] text-white rounded-2xl border border-[#2d2d2d]">
              <div className="text-xs uppercase tracking-widest text-[#C6B39A] font-bold mb-3">
                ● Executive Summary & Key Takeaways
              </div>
              <ul className="space-y-3">
                {article.keyTakeaways.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-white/90 leading-relaxed">
                    <CheckCircle2 size={16} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Detailed Legal Analysis Paragraphs */}
          <div className="space-y-6 sc-in" data-sc-stagger="65">
            {article.content.map((paragraph, idx) => (
              <p
                key={idx}
                className="sc-in text-base sm:text-[17px] text-[#333] leading-[1.8] font-normal"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Author & Practice CTA */}
          <div
            className="mt-12 p-6 sm:p-8 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 card-hover-effect"
            data-sc-spotlight
          >
            <div className="flex items-center gap-4">
              <img
                src={article.authorImage}
                alt={article.author}
                loading="eager"
                className="w-14 h-14 rounded-full object-cover object-top bg-[#272727] border-2 border-[#C6B39A]"
              />
              <div>
                <div className="text-[11px] uppercase tracking-widest text-[#9A8466] font-bold mb-0.5">
                  Lead Author & Practice Contact
                </div>
                <h3 className="font-luxury text-xl font-bold text-[#272727]">
                  <Link to={`/barristers/${article.authorSlug}`} className="hover:text-[#9A8466]">
                    {article.author}
                  </Link>
                </h3>
                <p className="text-xs text-[#758696]">{article.authorRole}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#272727] text-white text-xs font-semibold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-colors shrink-0"
            >
              Consult Practice Counsel
            </Link>
          </div>
        </div>
      </article>

      {/* Related Publications */}
      <section className="py-16 bg-[#fafafa] border-t border-[#eaeaea] px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-luxury text-2xl sm:text-3xl font-bold text-[#171717]">
              Further Chambers Digests
            </h2>
            <Link
              to="/insights"
              className="text-xs font-bold uppercase tracking-wider text-[#272727] hover:text-[#9A8466] inline-flex items-center gap-1.5"
            >
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                to={`/insights/${rel.slug}`}
                className="bg-white border border-[#e2e2e2] rounded-2xl p-6 flex flex-col justify-between card-hover-effect group"
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#9A8466] mb-2">
                    {rel.category}
                  </div>
                  <h3 className="font-luxury text-xl font-bold text-[#272727] group-hover:text-[#9A8466] transition-colors mb-2 leading-snug">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#666] line-clamp-2 mb-4">{rel.excerpt}</p>
                </div>
                <div className="pt-3 border-t border-[#f0f0f0] flex items-center justify-between text-[11px] text-[#758696]">
                  <span>{rel.author}</span>
                  <span className="font-bold text-[#272727] group-hover:text-[#9A8466] inline-flex items-center gap-1">
                    Read <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
