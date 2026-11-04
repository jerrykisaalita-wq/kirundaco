import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Share2, Tag, ArrowRight } from '../components/ProIcons';
import { ARTICLES, FIRM_INFO } from '../data/firmData';

export const InsightDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Article link copied to clipboard!');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Article Header */}
      <section className="bg-[#1f1f1f] text-white py-16 px-6 border-b border-[#383838]">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6B39A] font-semibold mb-6 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Insights</span>
          </Link>

          <div className="flex items-center gap-4 text-xs text-[#C6B39A] uppercase tracking-wider mb-3">
            <span>● {article.category}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs text-[#aaadb0]">
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-[#C6B39A]" />
              <span>Published: {article.date}</span>
            </div>

            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white rounded transition-colors"
            >
              <Share2 size={13} />
              <span>Share Insight</span>
            </button>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-6 space-y-6 text-[#333] text-base leading-relaxed">
          <div className="p-6 bg-[#fafafa] border-l-4 border-[#C6B39A] rounded-r text-base font-medium text-[#272727] italic leading-relaxed">
            {article.excerpt}
          </div>

          {article.content.map((paragraph, idx) => (
            <p key={idx} className="text-base text-[#444] leading-relaxed">
              {paragraph}
            </p>
          ))}

          {/* Additional authoritative legal context */}
          <div className="pt-8 border-t border-[#f0f0f0]">
            <h3 className="text-lg font-bold text-[#272727] mb-2">
              Chambers Key Takeaways
            </h3>
            <ul className="space-y-2 text-sm text-[#555] list-disc list-inside">
              <li>Early statutory analysis significantly reduces exposure to enforcement penalties.</li>
              <li>Multi-jurisdictional contracts require precise harmonization with regional EAC protocols.</li>
              <li>Chambers provides bespoke dispute evaluation before commencing formal arbitral or tribunal filings.</li>
            </ul>
          </div>

          {/* Author / Practice CTA */}
          <div className="mt-12 p-8 bg-[#fafafa] border border-[#e2e2e2] rounded flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#C6B39A] font-bold mb-1">
                Have Questions on This Topic?
              </div>
              <h4 className="text-base font-bold text-[#272727]">
                Consult Kirunda & Co. Practice Counsel
              </h4>
              <p className="text-xs text-[#758696] mt-0.5">
                Our team advises clients on transactional and dispute aspects of this subject.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-5 py-3 bg-[#272727] text-white text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#C6B39A] transition-colors shrink-0"
            >
              Contact Counsel
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};

