import React, { useState, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, Shield } from '../components/ProIcons';
import { FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';
import { FancyHeadline, ExpandingHeroVisual } from '../components/KineticTypography';
import { ClientIntakeWizard } from '../components/ClientIntakeWizard';
import { LegalCostCalculator } from '../components/LegalCostCalculator';
import type { StoredCostEstimate } from '../lib/sessionTracker';

export const Contact: React.FC = () => {
  const [intakeMode, setIntakeMode] = useState<'wizard' | 'quick'>('wizard');
  const [selectedEstimate, setSelectedEstimate] = useState<StoredCostEstimate | null>(null);
  const [selectedPracticeArea, setSelectedPracticeArea] = useState<string>('');
  const intakeRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    practiceArea: 'General Enquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please complete all required fields.');
      return;
    }
    setSubmitted(true);
  };

  const handleApplyEstimate = (estimate: StoredCostEstimate, practiceArea: string) => {
    setSelectedEstimate(estimate);
    setSelectedPracticeArea(practiceArea);
    setIntakeMode('wizard');
    intakeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 with Expanding Visual & Fancy Headline */}
      <ExpandingHeroVisual
        imageSrc="/images/editorial/chambers-kampala-reception.jpg"
        bgPositionClass="bg-center"
        className="bg-[#171717] text-white pt-36 pb-24 px-6 border-b border-[#383838]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/70 to-black/35"
      >
        <div className="max-w-7xl mx-auto" data-sc-in>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● Chambers Registry & Enquiries
            </div>
            <FancyHeadline
              text="Contact Kirunda & Co."
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-3"
              accentWords={['Kirunda', 'Co.']}
              delay={0.08}
            />
            <p className="text-base sm:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
              Suite 5, Plots 5-7, Coral Crescent, Kololo, Kampala, Uganda. Briefs and enquiries are handled promptly with strict confidentiality.
            </p>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Contact Content & Form */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Chambers Registry Information */}
            <div className="lg:col-span-5 space-y-8" data-sc-in>
              <div>
                <div className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-1">
                  ● Registry Details
                </div>
                <h2
                  className="font-luxury text-3xl sm:text-4xl font-bold text-[#272727] tracking-tight mb-4"
                  data-sc-kinetic="lines"
                >
                  Kampala Chambers
                </h2>
                <p
                  className="text-base text-[#272727] leading-relaxed font-normal"
                  data-sc-scrub-text
                >
                  Our chambers are centrally situated in Kampala, providing immediate access to the High Court of Uganda, the Court of Appeal, and key regulatory agencies.
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-[#f0f0f0]" data-sc-rule data-sc-stagger="65">
                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#fafafa] border border-[#e2e2e2] flex items-center justify-center text-[#C6B39A] shrink-0 mt-1 shadow-sm">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <strong className="text-xs uppercase tracking-wider text-[#272727] block mb-1">
                      Physical Address
                    </strong>
                    <div className="text-sm text-[#555]">{FIRM_INFO.address}</div>
                    <div className="text-xs text-[#758696] mt-0.5">Postal: {FIRM_INFO.postalAddress}</div>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#fafafa] border border-[#e2e2e2] flex items-center justify-center text-[#C6B39A] shrink-0 mt-1 shadow-sm">
                    <Phone size={22} />
                  </div>
                  <div>
                    <strong className="text-xs uppercase tracking-wider text-[#272727] block mb-1">
                      Telephone
                    </strong>
                    <div className="text-sm text-[#555]">
                      <a href={`tel:${FIRM_INFO.phone}`} className="hover:text-[#C6B39A]">
                        {FIRM_INFO.phone}
                      </a>
                    </div>
                    <div className="text-xs text-[#758696] mt-0.5">Local: {FIRM_INFO.phoneDisplay}</div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#fafafa] border border-[#e2e2e2] flex items-center justify-center text-[#C6B39A] shrink-0 mt-1 shadow-sm">
                    <Mail size={22} />
                  </div>
                  <div>
                    <strong className="text-xs uppercase tracking-wider text-[#272727] block mb-1">
                      Electronic Mail
                    </strong>
                    <div className="text-sm text-[#555]">
                      <a href={`mailto:${FIRM_INFO.email}`} className="hover:text-[#C6B39A]">
                        {FIRM_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#fafafa] border border-[#e2e2e2] flex items-center justify-center text-[#C6B39A] shrink-0 mt-1 shadow-sm">
                    <Clock size={22} />
                  </div>
                  <div>
                    <strong className="text-xs uppercase tracking-wider text-[#272727] block mb-1">
                      Chambers Hours
                    </strong>
                    <div className="text-sm text-[#555]">Monday – Friday: 8:00 AM – 6:00 PM (EAT)</div>
                    <div className="text-xs text-[#758696] mt-0.5">After-hours urgent matters via practice administration</div>
                  </div>
                </div>
              </div>

              {/* Map View Box */}
              <div data-sc-in data-sc-spotlight className="p-7 bg-[#fafafa] border border-[#e2e2e2] rounded-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#272727] mb-2 flex items-center gap-2">
                  <Shield size={16} className="text-[#C6B39A]" />
                  <span>Conflict Checks & Brief Delivery</span>
                </div>
                <p className="text-xs text-[#555] leading-relaxed font-light">
                  Brief materials may be delivered physically to our registry or transmitted electronically as encrypted PDF documents.
                </p>
              </div>
            </div>

            {/* Right Column: Automated Intake Questionnaire & Quick Brief Toggle */}
            <div ref={intakeRef} data-sc-in data-sc-spotlight className="lg:col-span-7 bg-[#fafafa] border border-[#e2e2e2] rounded-3xl p-8 sm:p-12 shadow-md">
              <div className="mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div data-sc-in className="text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-1">
                    ● Direct Brief Submission
                  </div>
                  <h3 data-sc-kinetic="lines" className="font-luxury text-3xl font-bold text-[#272727] tracking-tight">
                    {intakeMode === 'wizard' ? 'Automated Client Intake' : 'Chambers Quick Enquiry'}
                  </h3>
                  <p data-sc-in className="text-xs text-[#758696] mt-1 font-light">
                    Automated conflict screening, CRM routing, and session attribution under Uganda DPPA.
                  </p>
                </div>

                <div className="inline-flex p-1 rounded-full bg-white border border-[#e2e2e2] self-start">
                  <button
                    type="button"
                    onClick={() => setIntakeMode('wizard')}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      intakeMode === 'wizard'
                        ? 'bg-[#171717] text-[#C6B39A]'
                        : 'text-[#555] hover:text-[#171717]'
                    }`}
                  >
                    Intake Wizard
                  </button>
                  <button
                    type="button"
                    onClick={() => setIntakeMode('quick')}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      intakeMode === 'quick'
                        ? 'bg-[#171717] text-[#C6B39A]'
                        : 'text-[#555] hover:text-[#171717]'
                    }`}
                  >
                    Quick Note
                  </button>
                </div>
              </div>

              {intakeMode === 'wizard' ? (
                <ClientIntakeWizard
                  preselectedEstimate={selectedEstimate}
                  preselectedPracticeArea={selectedPracticeArea}
                />
              ) : submitted ? (
                <div className="p-10 bg-white border border-[#C6B39A] rounded-2xl text-center space-y-4 animate-fadeIn">
                  <CheckCircle2 size={48} className="text-[#C6B39A] mx-auto" />
                  <h4 className="font-luxury text-2xl font-bold text-[#272727]">Enquiry Dispatched</h4>
                  <p className="text-sm text-[#555] max-w-md mx-auto font-light">
                    Thank you. Your message has been routed to Chambers Practice Administration. A member of our team will contact you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', practiceArea: 'General Enquiry', message: '' });
                    }}
                    className="text-xs uppercase font-bold text-[#272727] hover:text-[#C6B39A] underline"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                        Your Full Name <span className="text-[#C6B39A]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe / Counsel Name"
                        className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                        Email Address <span className="text-[#C6B39A]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@firm.com"
                        className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                        Telephone Contact
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+256 ... or international"
                        className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                        Practice Specialisation
                      </label>
                      <select
                        value={formData.practiceArea}
                        onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
                        className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                      >
                        <option value="General Enquiry">General Chambers Enquiry</option>
                        {PRACTICE_AREAS.map((pa) => (
                          <option key={pa.slug} value={pa.title}>
                            {pa.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#272727] mb-2">
                      Brief Summary / Enquiry Details <span className="text-[#C6B39A]">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline the nature of the matter, court forum, urgency, or counsel required..."
                      className="w-full px-4 py-3 text-xs bg-white border border-[#e2e2e2] rounded-xl focus:outline-none focus:border-[#C6B39A] text-[#272727]"
                    />
                  </div>

                  <button
                    type="submit"
                    data-sc-magnet="0.14"
                    className="w-full py-4 bg-[#272727] text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-[#C6B39A] hover:text-[#272727] transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Transmit Brief to Administration</span>
                    <Send size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Standard Legal Services Cost Calculator */}
      <section className="py-16 sm:py-20 bg-[#fafafa] border-t border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6">
          <LegalCostCalculator onApplyEstimate={handleApplyEstimate} />
        </div>
      </section>
    </div>
  );
};
