import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText } from '../components/ProIcons';
import { FIRM_INFO, INTERN_TESTIMONIALS } from '../data/firmData';
import { InternTestimonialCard } from '../components/InternTestimonialCard';

export const Readership: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 */}
      <section className="relative bg-[#171717] text-white pt-36 pb-24 px-6 overflow-hidden border-b border-[#383838]">
        <div
          data-sc-parallax="-0.38"
          className="absolute inset-0 opacity-25 bg-cover bg-[center_20%] will-change-transform"
          style={{ backgroundImage: `url('/images/firm/kirunda-masterclass-group.jpg')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto" data-sc-in>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● Apprenticeship and Clerkship • Careers
            </div>
            <h1
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3"
              data-sc-kinetic="lines"
            >
              Apprenticeship and Clerkship
            </h1>
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
              Fostering the next generation of exceptional advocates through rigorous bar mentoring, hands-on commercial experience, and judicial advocacy training.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${FIRM_INFO.email}?subject=Apprenticeship%20and%20Clerkship%20Application`}
                data-sc-magnet="0.22"
                className="px-7 py-3.5 bg-[#C6B39A] text-[#272727] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-all duration-300 shadow"
              >
                Submit Application
              </a>
              <Link
                to="/barristers"
                data-sc-magnet="0.18"
                className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-xl transition-all duration-300"
              >
                View Current Members
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-24 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6" data-sc-in>
              <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-1">
                ● Annual Intake (<span className="sc-nums" data-sc-count="0 2">2</span> Placements)
              </div>
              <h2
                className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight leading-snug"
                data-sc-kinetic="lines"
              >
                Building a distinguished career at the Bar.
              </h2>
              <div
                className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl space-y-3 card-hover-effect"
                data-sc-spotlight
                data-sc-spine
              >
                <div className="text-xs font-bold uppercase tracking-wider text-[#272727]">
                  Enquiries & Deadlines
                </div>
                <p className="text-xs text-[#555] leading-relaxed font-light">
                  Applications are accepted on a rolling basis, with apprentices and clerks typically commencing following the completion of the Bar Course at the Law Development Centre (LDC).
                </p>
                <div className="pt-2 text-xs text-[#C6B39A] font-semibold">
                  T: {FIRM_INFO.phone}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-8 text-[#444] text-base leading-relaxed font-light">
              <div data-sc-in>
                <p
                  className="mb-4 text-lg text-[#272727] font-normal leading-relaxed"
                  data-sc-scrub-text
                >
                  Kirunda & Co. Advocates accepts two apprentices and clerks each year. We provide our apprentices and clerks with the guidance, resources, and exposure essential to establishing a high-achieving, sustainable career in commercial litigation and legal advisory.
                </p>
                <p>
                  Throughout the program year, apprentices and clerks work closely with our Managing Partner, Special Counsel, and senior practitioners across our full spectrum of practice areas.
                </p>
              </div>

              {/* What We Provide */}
              <div data-sc-in>
                <h3
                  className="font-luxury text-2xl font-bold text-[#272727] mb-4 pb-2 border-b border-[#f0f0f0]"
                  data-sc-rule
                >
                  What Our Apprenticeship and Clerkship Program Provides
                </h3>
                <div className="space-y-3" data-sc-stagger="65">
                  {[
                    "Dedicated mentorship from senior advocates and partners.",
                    "Direct participation in high-stakes civil and commercial litigation.",
                    "Hands-on courtroom exposure, trial preparation, and appellate submissions drafting.",
                    "Active involvement in commercial drafting, FIDIC construction contracts, and tax appeal memorandums.",
                    "Comprehensive practice management support and library access.",
                    "Opportunities to transition to full associate status upon successful completion."
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-4 bg-[#fafafa] border border-[#e9e9e9] rounded-xl card-hover-effect" data-sc-spotlight>
                      <CheckCircle2 size={16} className="text-[#C6B39A] shrink-0 mt-0.5" />
                      <span className="text-xs text-[#555] leading-relaxed font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Practice Guidelines */}
              <div
                className="p-7 bg-[#fafafa] border-l-4 border-[#C6B39A] rounded-r-2xl"
                data-sc-spine
                data-sc-in
              >
                <h3 className="font-luxury text-xl font-bold text-[#272727] mb-2">
                  Commitment to Equality & Best Practice
                </h3>
                <p className="text-xs text-[#555] leading-relaxed mb-3">
                  Kirunda & Co. is committed to absolute equality of opportunity. Chambers has established best practice policies governing:
                </p>
                <ul className="text-xs text-[#555] space-y-1.5 list-disc list-inside">
                  <li>Equal Opportunity & Non-Discrimination</li>
                  <li>Anti-Harassment and Dignity at Work</li>
                  <li>Parental Leave & Family Support</li>
                  <li>Equitable Briefing and Fair Work Allocation</li>
                </ul>
              </div>

              {/* How to Apply */}
              <div className="p-8 border border-[#e2e2e2] rounded-2xl bg-white shadow-sm">
                <h3 className="font-luxury text-2xl font-bold text-[#272727] mb-2">
                  Application Requirements
                </h3>
                <p className="text-xs text-[#555] leading-relaxed mb-6">
                  Applicants should submit a curriculum vitae, academic transcripts (LL.B and LDC), and a covering letter detailing their areas of interest to our Practice Administrator:
                </p>
                <a
                  href={`mailto:${FIRM_INFO.email}?subject=Apprenticeship%20and%20Clerkship%20Application`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 shadow"
                >
                  <FileText size={14} />
                  <span>Email Application: {FIRM_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Voices from Past Interns */}
      <section id="intern-testimonials" className="py-24 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12" data-sc-in>
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-2">
                ● Alumni Reflections
              </div>
              <h2
                className="font-luxury text-3xl sm:text-5xl font-bold text-[#272727] tracking-tight leading-tight mb-3"
                data-sc-kinetic="lines"
              >
                Voices from Past Interns
              </h2>
              <p className="text-sm sm:text-base text-[#555] font-light leading-relaxed">
                Reflections from former apprentices, post-LDC clerks, and interns who trained within Kirunda & Co. Chambers across litigation, tax, infrastructure, and corporate advisory.
              </p>
            </div>

            <div className="text-xs text-[#758696] bg-white border border-[#e2e2e2] rounded-xl px-4 py-3 max-w-sm">
              <span className="font-bold text-[#9A8466] uppercase tracking-wider block text-[10px] mb-0.5">
                Editorial Note
              </span>
              Sample testimonial cards below are marked as placeholders and ready to be updated with verified alumni quotes in <code className="text-[#272727] font-mono text-[11px]">src/data/firmData.ts</code>.
            </div>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 sc-in"
            data-sc-stagger="65"
          >
            {INTERN_TESTIMONIALS.map((testimonial) => (
              <InternTestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div
            className="mt-12 p-7 sm:p-8 bg-white border border-[#e2e2e2] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-xs"
            data-sc-in
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-[#9A8466] font-bold mb-1">
                ● Join Our Next Cohort
              </div>
              <p className="text-sm text-[#444] font-light">
                Interested in an Apprenticeship and Clerkship placement at Kampala Chambers? Send your credentials to our Practice Administration team.
              </p>
            </div>
            <a
              href={`mailto:${FIRM_INFO.email}?subject=Apprenticeship%20and%20Clerkship%20Application`}
              className="px-6 py-3 bg-[#171717] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#171717] transition-colors shrink-0 inline-flex items-center gap-2"
            >
              <FileText size={14} />
              <span>Apply for Placement</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
