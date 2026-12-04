import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Mail, Phone, ArrowLeft, Download, Share2, CheckCircle2, ChevronRight, Award, GraduationCap, Scale } from '../components/ProIcons';
import { ADVOCATES, FIRM_INFO } from '../data/firmData';

export const BarristerDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const advocate = ADVOCATES.find((a) => a.slug === slug);

  if (!advocate) {
    return <Navigate to="/barristers" replace />;
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${advocate.name} – ${FIRM_INFO.name}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Advocate profile link copied to clipboard!');
    }
  };

  return (
    <div key={advocate.slug} className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 3 Profile Layout with Luxury Typography */}
      <section className="bg-[#171717] text-white pt-36 pb-20 px-6 border-b border-[#383838]">
        <div className="max-w-7xl mx-auto" data-anime="fade-up">
          {/* Back Link */}
          <Link
            to="/barristers"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-semibold mb-8 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Advocates</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Portrait Image (Full color on dedicated profile with Curtain Reveal) */}
            <div className="lg:col-span-4">
              <div
                data-sc-reveal="curtain"
                data-sc-tilt="4"
                className="aspect-[3/4] advocate-portrait-frame rounded-2xl overflow-hidden border border-white/15 shadow-2xl relative liquid-sheen group"
              >
                <img
                  src={advocate.image}
                  alt={advocate.name}
                  loading="eager"
                  className="w-full h-full object-cover object-top contrast-[1.04] saturate-[0.96] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 z-10 px-3 py-1 bg-black/80 backdrop-blur-md text-white text-[10.5px] uppercase tracking-wider font-semibold rounded-full border border-white/20">
                  {advocate.categoryLabel}
                </div>
              </div>
            </div>

            {/* Profile Header Details */}
            <div className="lg:col-span-8 space-y-6" data-sc-in>
              <div>
                <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                  ● Chambers Member
                </div>
                <h1
                  className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-2 leading-none"
                  data-sc-kinetic="lines"
                >
                  {advocate.name}
                </h1>
                <div className="text-lg text-[#aaadb0] font-light">
                  {advocate.role} • Kirunda & Co. Advocates
                </div>
              </div>

              {/* Specialties Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {advocate.practiceAreas.map((pa, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1 bg-white/10 border border-white/15 text-white/90 text-xs rounded-full font-medium backdrop-blur-sm"
                  >
                    {pa}
                  </span>
                ))}
              </div>

              {/* Direct Actions (7th Floor Signature Actions) */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link
                  to="/clerk"
                  className="px-6 py-3 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 flex items-center gap-2 shadow"
                >
                  <span className="text-[#272727]">●</span>
                  <span>Contact Practice Admin</span>
                </Link>

                {advocate.email && (
                  <a
                    href={`mailto:${advocate.email}`}
                    className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 flex items-center gap-2"
                  >
                    <Mail size={14} className="text-[#C6B39A]" />
                    <span>{advocate.email}</span>
                  </a>
                )}

                {advocate.phone && (
                  <a
                    href={`tel:${advocate.phone}`}
                    className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-md transition-all duration-300 flex items-center gap-2"
                  >
                    <Phone size={14} className="text-[#C6B39A]" />
                    <span>{advocate.phone}</span>
                  </a>
                )}

                <button
                  onClick={handleShare}
                  className="p-3 bg-white/10 hover:bg-white/20 text-white rounded-full border border-white/20 backdrop-blur-md transition-all duration-300"
                  title="Share Profile"
                >
                  <Share2 size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Profile Body */}
      <section className="py-24 bg-white" data-anime="fade-up">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Main Content */}
            <div className="lg:col-span-8 space-y-12">
              {/* Practice Overview & Biography */}
              <div data-sc-in>
                <h2
                  className="font-luxury text-3xl font-bold text-[#272727] mb-4 pb-2 border-b border-[#e2e2e2]"
                  data-sc-rule
                  data-sc-kinetic="lines"
                >
                  Practice Overview
                </h2>
                <p
                  className="text-lg text-[#272727] leading-relaxed mb-4 font-normal"
                  data-sc-scrub-text
                >
                  {advocate.bio}
                </p>
                <p className="text-base text-[#444] leading-relaxed font-light">
                  Regularly instructed by domestic corporate leaders, statutory regulators, and international legal networks requiring local Ugandan counsel with high-level commercial sophistication.
                </p>
              </div>

              {/* Notable Matters */}
              {advocate.keyMatters && advocate.keyMatters.length > 0 && (
                <div data-sc-in>
                  <h2
                    className="font-luxury text-3xl font-bold text-[#272727] mb-4 pb-2 border-b border-[#e2e2e2]"
                    data-sc-rule
                    data-sc-kinetic="lines"
                  >
                    Notable Matters & Engagements
                  </h2>
                  <ul className="space-y-3" data-sc-stagger="70">
                    {advocate.keyMatters.map((matter, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#555] leading-relaxed font-light">
                        <CheckCircle2 size={16} className="text-[#C6B39A] shrink-0 mt-0.5" />
                        <span>{matter}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Focus Practice Areas */}
              <div data-sc-in>
                <h2
                  className="font-luxury text-3xl font-bold text-[#272727] mb-4 pb-2 border-b border-[#e2e2e2]"
                  data-sc-rule
                  data-sc-kinetic="lines"
                >
                  Areas of Specialisation
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" data-sc-stagger="65">
                  {advocate.practiceAreas.map((pa, idx) => (
                    <div key={idx} className="p-5 bg-[#fafafa] border border-[#e2e2e2] rounded-xl card-hover-effect" data-sc-spotlight>
                      <div className="text-sm font-bold text-[#272727] mb-1">{pa}</div>
                      <div className="text-xs text-[#758696]">Advocate counsel & courtroom representation</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar: Admissions & Qualifications */}
            <div className="lg:col-span-4 space-y-8">
              {/* Admissions */}
              <div className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-4">
                  <Award size={16} />
                  <span>Admissions & Memberships</span>
                </div>
                <ul className="space-y-2.5 text-xs text-[#444] font-light">
                  {advocate.admissions.map((adm, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C6B39A] mt-0.5">•</span>
                      <span>{adm}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Education */}
              <div className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl shadow-sm">
                <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-4">
                  <GraduationCap size={16} />
                  <span>Education & Qualifications</span>
                </div>
                <ul className="space-y-2.5 text-xs text-[#444] font-light">
                  {advocate.education.map((edu, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#C6B39A] mt-0.5">•</span>
                      <span>{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Instruction Box */}
              <div className="p-7 bg-[#272727] text-white rounded-2xl shadow-lg">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#C6B39A] mb-2">
                  Instructing This Advocate
                </h3>
                <p className="text-xs text-[#aaadb0] leading-relaxed mb-4 font-light">
                  Briefs and initial availability enquiries for {advocate.name} should be routed through our Practice Administrator.
                </p>
                <Link
                  to="/clerk"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-colors"
                >
                  <span>Contact Practice Management</span>
                  <ChevronRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
