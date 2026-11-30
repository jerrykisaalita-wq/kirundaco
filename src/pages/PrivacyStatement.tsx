import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, FileText, ArrowLeft } from '../components/ProIcons';
import { FIRM_INFO } from '../data/firmData';

export const PrivacyStatement: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 7th Floor Signature Hero 2 */}
      <section className="relative bg-[#1f1f1f] text-white pt-36 pb-20 px-6 overflow-hidden border-b border-[#383838]">
        <div className="relative z-10 max-w-4xl mx-auto" data-sc-in>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6B39A] font-semibold mb-6 hover:text-white transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Homepage</span>
          </Link>

          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C6B39A] font-bold mb-3">
            ● Legal & Governance
          </div>
          <h1
            className="font-luxury text-4xl sm:text-5xl font-bold tracking-tight text-white mb-3"
            data-sc-kinetic="lines"
          >
            Privacy Statement
          </h1>
          <p className="text-base text-white/80 font-light leading-relaxed">
            Commitment to Data Protection, Privacy Principles, and Legal Confidentiality under the Data Protection and Privacy Act (DPPA) of Uganda.
          </p>
        </div>
      </section>

      {/* Main Privacy Text */}
      <section className="py-16 bg-white">
        <div
          className="max-w-4xl mx-auto px-6 space-y-8 text-[#444] text-sm leading-relaxed"
          data-sc-stagger="70"
        >
          <div data-sc-rule className="pb-6">
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">1. Introduction & Overview</h2>
            <p>
              Kirunda & Co. Advocates ("Chambers", "we", "us", or "our") is committed to protecting the privacy and confidentiality of personal data entrusted to us. This Privacy Statement sets out the basis on which personal data collected via our website (<a href={FIRM_INFO.social.linkedin} className="text-[#C6B39A] hover:underline">kirundaco.com</a>), during client onboarding, or in the course of legal representation is processed.
            </p>
          </div>

          <div data-sc-rule className="pb-6">
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">2. Legal Framework</h2>
            <p>
              Our data processing operations are governed by the Data Protection and Privacy Act, 2019 (Uganda), the Data Protection and Privacy Regulations, 2021, and professional legal confidentiality obligations mandated by the Advocates Act and the Uganda Law Society Code of Conduct.
            </p>
          </div>

          <div data-sc-rule className="pb-6">
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">3. Information We Collect</h2>
            <p className="mb-2">We may collect and process the following categories of personal information:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-[#555]">
              <li><strong>Contact Information:</strong> Names, professional titles, organizational affiliations, email addresses, phone numbers, and physical addresses.</li>
              <li><strong>Brief & Case Data:</strong> Documents, court pleadings, financial disclosures, and evidentiary materials provided for legal advice or litigation.</li>
              <li><strong>Apprenticeship and Clerkship & Recruitment Data:</strong> Curriculum vitae, academic transcripts, and references submitted by apprenticeship, clerkship, and internship applicants.</li>
              <li><strong>Technical Data:</strong> IP addresses, browser types, and standard access logs collected automatically during site visits.</li>
            </ul>
          </div>

          <div data-sc-rule className="pb-6">
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">4. Purpose of Processing</h2>
            <p className="mb-2">Your information is utilized solely for lawful and legitimate purposes, including:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-[#555]">
              <li>Delivering professional legal advisory, dispute representation, and arbitration services.</li>
              <li>Conducting statutory conflict of interest checks prior to brief acceptance.</li>
              <li>Complying with Anti-Money Laundering (AML) and Know-Your-Customer (KYC) statutory mandates.</li>
              <li>Communicating legal updates, digests, and chambers announcements.</li>
            </ul>
          </div>

          <div data-sc-rule className="pb-6">
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">5. Confidentiality & Legal Privilege</h2>
            <p>
              All communications between instructing solicitors, clients, and our advocates are protected by advocate-client legal privilege where applicable. We do not sell, rent, or trade client personal data to third parties under any circumstances.
            </p>
          </div>

          <div data-sc-rule className="pb-6">
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">6. Security Measures</h2>
            <p>
              We implement industry-standard physical, electronic, and procedural safeguards to prevent unauthorized access, alteration, disclosure, or destruction of personal data. All electronic files are stored on secure servers with restricted role-based access.
            </p>
          </div>

          <div>
            <h2 data-sc-kinetic="lines" className="text-xl font-bold text-[#272727] mb-3">7. Contact the Data Protection Officer</h2>
            <p>
              For enquiries regarding this Privacy Statement, or to exercise your rights under the Data Protection and Privacy Act (including rights of access, rectification, or erasure), please contact:
            </p>
            <div data-sc-spotlight className="mt-4 p-4 bg-[#fafafa] border border-[#e2e2e2] rounded text-xs space-y-1">
              <div><strong>Practice Administrator & Data Officer</strong></div>
              <div>Kirunda & Co. Advocates</div>
              <div>{FIRM_INFO.address}</div>
              <div>Telephone: {FIRM_INFO.phone}</div>
              <div>Email: <a href={`mailto:${FIRM_INFO.email}`} className="text-[#C6B39A]">{FIRM_INFO.email}</a></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

