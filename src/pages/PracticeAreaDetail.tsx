import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Globe, Scale, Shield } from '../components/ProIcons';
import { ADVOCATES, ARTICLES, PRACTICE_AREAS } from '../data/firmData';
import { ExpandingHeroVisual, FancyHeadline } from '../components/KineticTypography';

interface RegionalSeoGuide {
  h1Subtitle: string;
  executiveAnswer: string;
  statutoryFramework: string[];
  jurisdictions: { jurisdiction: string; scope: string }[];
  faqs: { q: string; a: string }[];
}

const REGIONAL_GUIDES: Record<string, RegionalSeoGuide> = {
  'tax-law-practice-kirunda': {
    h1Subtitle: 'Tax Advisory, Transfer Pricing, URA Audits & Tax Appeals Across Uganda, East Africa & Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates represents multinational corporations, commercial banks, sovereign agencies, and investors in domestic and cross-border tax law across Uganda and East Africa. Our Kampala Chambers handle tax structuring, Uganda Revenue Authority (URA) audits, transfer pricing compliance, double taxation treaty relief, Tax Appeals Tribunal litigation, and appellate tax disputes before the High Court, Court of Appeal, and Supreme Court.',
    statutoryFramework: [
      'Income Tax Act (Uganda) & Transfer Pricing Regulations',
      'Value Added Tax Act & Excise Duty Compliance',
      'East African Community (EAC) Customs Management Act',
      'Tax Appeals Tribunals Act & Double Taxation Agreements (DTAs)',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda (Kampala Chambers)', scope: 'URA audits, Tax Appeals Tribunal, Commercial Court & Supreme Court tax appeals' },
      { jurisdiction: 'East African Community (EAC)', scope: 'Cross-border VAT, customs valuation, rules of origin & regional supply chains' },
      { jurisdiction: 'Pan-African & AfCFTA', scope: 'Holding structures, digital services tax (DST), withholding tax & treaty optimization' },
    ],
    faqs: [
      {
        q: 'Can Kirunda & Co. challenge Uganda Revenue Authority (URA) tax assessments?',
        a: 'Yes. We represent corporate taxpayers in objection reviews before the URA Commissioner General and prosecute formal appeals at the Tax Appeals Tribunal, High Court, Court of Appeal, and Supreme Court.',
      },
      {
        q: 'Do you advise foreign investors on cross-border tax structuring in East Africa?',
        a: 'Yes. We structure foreign direct investment (FDI), infrastructure concessions, and intercompany financing across Uganda, Kenya, Tanzania, and Rwanda to minimize double taxation and transfer pricing exposure.',
      },
    ],
  },
  'disputes-kirunda': {
    h1Subtitle: 'Commercial Litigation, Appellate Advocacy & International Arbitration Across Africa & East Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates is a premier commercial dispute resolution and litigation law firm in Kampala, Uganda serving East Africa and the African continent. Our advocates represent corporations, lenders, governments, and high-net-worth principals in high-stakes commercial litigation, constitutional petitions, emergency injunctions, asset recovery, and cross-border arbitration under UNCITRAL, ICC, LCIA, ICAMEK, and CADER.',
    statutoryFramework: [
      'Arbitration and Conciliation Act (Uganda) & New York Convention Enforcement',
      'Civil Procedure Act & Commercial Division Rules',
      'Judicature Act, Constitutional Petitions & Judicial Review',
      'East African Court of Justice (EACJ) Treaty Dispute Mechanisms',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda Courts & Tribunals', scope: 'High Court (Commercial & Civil), Court of Appeal, Supreme Court & specialised tribunals' },
      { jurisdiction: 'Regional Tribunals', scope: 'East African Court of Justice (EACJ) & COMESA Court of Justice references' },
      { jurisdiction: 'International Arbitration', scope: 'ICAMEK, ICC, LCIA, UNCITRAL & investor-state commercial arbitrations' },
    ],
    faqs: [
      {
        q: 'Does Kirunda & Co. handle foreign arbitral award recognition and enforcement in Uganda?',
        a: 'Yes. We regularly advise international counsel on registering, enforcing, or resisting foreign arbitral awards and cross-border judgments under Uganda’s Arbitration and Conciliation Act and the New York Convention.',
      },
      {
        q: 'How fast can Chambers apply for urgent interim injunctions?',
        a: 'Our dispute resolution team prepares urgent interim injunction applications, Mareva-style freezing relief, and judicial review filings on rapid instructions from our Kampala Chambers.',
      },
    ],
  },
  'advisory-kirunda': {
    h1Subtitle: 'Corporate Law, Mergers & Acquisitions (M&A), Banking & Regulatory Compliance in Uganda & East Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates advises local enterprises, multinational groups, private equity funds, and financial institutions on corporate structuring, Mergers & Acquisitions (M&A), joint ventures, capital markets, and banking regulation across Uganda and East Africa. Chambers handles due diligence, transaction agreements, Bank of Uganda and Capital Markets Authority filings, corporate governance, and insolvency restructuring.',
    statutoryFramework: [
      'Companies Act & Partnerships Act (Uganda)',
      'Capital Markets Authority Act & Financial Institutions Regulatory Framework',
      'Competition & Merger Control Notifications (EAC / COMESA)',
      'Insolvency Act & Corporate Debt Restructuring',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda Corporate & Banking', scope: 'M&A, commercial lending, security perfection, licensing & board governance' },
      { jurisdiction: 'EAC & COMESA Markets', scope: 'Regional merger control filings, subsidiary incorporation & cross-border joint ventures' },
      { jurisdiction: 'International Investors', scope: 'Market entry structuring, shareholder agreements & repatriation compliance' },
    ],
    faqs: [
      {
        q: 'What corporate and M&A services do you provide for market entry into Uganda?',
        a: 'We manage entity incorporation with URSB, UIA investment licensing, sector regulatory approvals, acquisition agreements, tax structuring, and employment compliance.',
      },
      {
        q: 'Do you advise licensed banks, FinTechs, and non-bank financial institutions?',
        a: 'Yes. Our Corporate & Special Counsel practice advises lenders, insurers, payment service providers, and capital markets issuers on licensing, AML/CFT compliance, and syndicated facilities.',
      },
    ],
  },
  'science-tech-kirunda': {
    h1Subtitle: 'AI Governance, Data Protection (PDPO), FinTech & Technology Law Across East Africa & Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates leads East African legal practice in Artificial Intelligence governance, data protection, cloud sovereignty, FinTech regulation, cybersecurity, and telecommunications law. Based in Kampala, our Science & Technology practice advises technology companies, banks, and enterprises on Uganda’s Data Protection and Privacy Act (DPPA), NITA-U/PDPO registration, cross-border data transfers, software licensing, and digital payments licensing.',
    statutoryFramework: [
      'Data Protection and Privacy Act, 2019 & PDPO Compliance (Uganda)',
      'National Payment Systems Act & Bank of Uganda FinTech Sandbox Licensing',
      'Computer Misuse Act, Electronic Transactions Act & E-Signatures',
      'AU Malabo Convention & Cross-Border Cloud Transfer Governance',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda Digital Economy', scope: 'PDPO data controller registration, DPO advisory, NPS FinTech & UCC compliance' },
      { jurisdiction: 'East African Tech Corridor', scope: 'Cross-border privacy alignment across Uganda, Kenya ODPC & Rwanda data laws' },
      { jurisdiction: 'Global SaaS & AI Vendors', scope: 'African market localization, AI risk governance, SaaS agreements & platform liability' },
    ],
    faqs: [
      {
        q: 'Can you register international SaaS or FinTech companies with Uganda’s PDPO?',
        a: 'Yes. We prepare privacy notices, data processing addenda, DPIA frameworks, and manage full registration with the Personal Data Protection Office (PDPO) in Uganda.',
      },
      {
        q: 'What FinTech and payment system legal support does the firm offer?',
        a: 'We guide payment service operators, mobile money aggregators, and digital lenders through Bank of Uganda National Payment Systems licensing, AML KYC workflows, and commercial API contracts.',
      },
    ],
  },
  'ip-agents-kirunda': {
    h1Subtitle: 'Registered Patent, Trademark & Copyright Agents in Uganda, ARIPO & Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates provides end-to-end Intellectual Property prosecution, brand portfolio management, and IP enforcement in Uganda and across the African Regional Intellectual Property Organization (ARIPO). As registered IP agents in Kampala, we file and prosecute trademarks, patents, industrial designs, copyright registrations, franchise licensing agreements, and anti-counterfeiting litigation.',
    statutoryFramework: [
      'Trademarks Act & URSB Intellectual Property Directorate Practice',
      'Industrial Property Act (Patents, Utility Models & Industrial Designs)',
      'ARIPO Banjul Protocol (Trademarks) & Harare Protocol (Patents)',
      'Copyright and Neighbouring Rights Act & Brand Enforcement',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda (URSB Registry)', scope: 'National trademark searches, filings, oppositions, renewals & customs seizures' },
      { jurisdiction: 'ARIPO & African Member States', scope: 'Multi-country regional trademark and patent designations through ARIPO protocols' },
      { jurisdiction: 'Global Brand Owners', scope: 'IP portfolio enforcement, technology transfer, franchising & software copyright' },
    ],
    faqs: [
      {
        q: 'Can foreign companies register trademarks in Uganda and across East Africa through Kirunda & Co.?',
        a: 'Yes. Foreign proprietors require local registered agents in Uganda. We manage national filings at URSB as well as regional ARIPO designations covering multiple African jurisdictions.',
      },
      {
        q: 'Do you enforce trademarks against counterfeits and domain infringements?',
        a: 'Yes. We issue statutory cease-and-desist notices, pursue opposition and cancellation proceedings, and seek Commercial Court injunctions and damages for infringement.',
      },
    ],
  },
  'construction-kirunda': {
    h1Subtitle: 'Construction Law, FIDIC Contracts, Real Estate & Property Conveyancing in Uganda & East Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates advises employers, engineering contractors, real estate developers, and financiers on construction contracts, FIDIC dispute boards, property acquisition, and commercial conveyancing across Uganda and East Africa. Our lawyers draft and negotiate EPC and FIDIC agreements, perfect land titles and mortgages, resolve delay and disruption claims, and represent parties in construction arbitration.',
    statutoryFramework: [
      'FIDIC Red, Yellow & Silver Book Contracts and EPC Structures',
      'Registration of Titles Act, Land Act & Mortgage Act (Uganda)',
      'PPDA Public Procurement & Works Contract Compliance',
      'Physical Planning & Environmental Impact Regulatory Clearances',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda Real Estate & Works', scope: 'Title due diligence, leases, mortgages, commercial developments & land disputes' },
      { jurisdiction: 'East Africa Infrastructure Contractors', scope: 'Cross-border EPC contracting, subcontractor risk allocation & performance bonds' },
      { jurisdiction: 'Dispute Boards & Arbitration', scope: 'DAB claims, prolongation costs, liquidated damages & arbitral defence' },
    ],
    faqs: [
      {
        q: 'Do you review and negotiate FIDIC contracts for international contractors in East Africa?',
        a: 'Yes. We draft Particular Conditions under FIDIC forms, align performance securities, and advise on variation, extension of time, and Dispute Avoidance/Adjudication Board claims.',
      },
      {
        q: 'Can the firm conduct full land title due diligence in Uganda before acquisition?',
        a: 'Yes. We run registry searches, physical boundary verifications, tenure compliance checks (Mailo, Freehold, Leasehold), and transaction closings across Uganda.',
      },
    ],
  },
  'projects-infrastructure': {
    h1Subtitle: 'Energy, Natural Resources, Project Finance & Public-Private Partnerships (PPPs) in Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates advises project sponsors, development finance institutions (DFIs), commercial lenders, and sovereign contracting authorities on large-scale energy, extractives, transport, and Public-Private Partnership (PPP) transactions across Africa and East Africa. Our counsel structure concessions, Power Purchase Agreements (PPAs), project finance security packages, and sovereign risk guarantees.',
    statutoryFramework: [
      'Public Private Partnerships Act (Uganda) & Concession Frameworks',
      'Electricity Act, Petroleum (Exploration, Development & Production) Act & Mining Regulations',
      'Project Finance Direct Agreements & DFI Bankability Standards',
      'ESG, Local Content & Sovereign Guarantee Structuring',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda Energy & Extractives', scope: 'Hydropower, solar IPPs, oil & gas midstream compliance, mining licences & PPPs' },
      { jurisdiction: 'East African Corridors', scope: 'Cross-border power pools, transport corridors, water infrastructure & concession law' },
      { jurisdiction: 'DFIs & International Lenders', scope: 'Bankability legal opinions, security packages & regulatory stabilization' },
    ],
    faqs: [
      {
        q: 'What stages of a PPP or energy project does Kirunda & Co. cover?',
        a: 'We advise from bid consortium formation, feasibility regulatory review, and PPA/concession negotiation through financial close, construction execution, and operational compliance.',
      },
      {
        q: 'Does Chambers have legislative and sovereign regulatory capability for infrastructure deals?',
        a: 'Yes. Our Special Counsel and Partner team brings deep experience in statutory drafting, parliamentary regulatory review, and government ministry contract compliance.',
      },
    ],
  },
  'regional-integration': {
    h1Subtitle: 'East African Community (EAC), COMESA & AfCFTA Cross-Border Trade & Treaty Law',
    executiveAnswer:
      'Kirunda & Co. Advocates delivers specialized counsel on regional integration, customs union compliance, investment treaty protections, and cross-border trade across the East African Community (EAC), COMESA, and the African Continental Free Trade Area (AfCFTA). From Kampala, we assist exporters, logistics groups, and sovereign partners in resolving non-tariff barriers, rules-of-origin disputes, and regional treaty references.',
    statutoryFramework: [
      'Treaty for the Establishment of the East African Community (EAC)',
      'EAC Common Market Protocol & Customs Union Rules of Origin',
      'COMESA Treaty & Competition Regulations',
      'AfCFTA Agreement Protocols on Trade in Goods, Services & Investment',
    ],
    jurisdictions: [
      { jurisdiction: 'EAC Member States', scope: 'Uganda, Kenya, Tanzania, Rwanda, Burundi, South Sudan, DRC & Somalia corridor law' },
      { jurisdiction: 'COMESA Single Market', scope: 'Regional competition notifications, preferential tariff compliance & cross-border licensing' },
      { jurisdiction: 'African Continental (AfCFTA)', scope: 'Continental market entry, rules of origin, investment protection & dispute settlement' },
    ],
    faqs: [
      {
        q: 'Can Kirunda & Co. challenge non-tariff barriers or cross-border trade restrictions under EAC law?',
        a: 'Yes. We advise traders, manufacturers, and associations on EAC Common Market compliance and bring references or treaty enforcement actions before regional courts including the EACJ.',
      },
      {
        q: 'How does the firm support companies expanding across East Africa and under AfCFTA?',
        a: 'We coordinate multi-jurisdiction corporate structuring, harmonized distribution agreements, tariff optimization, and regional regulatory approvals across African corridors.',
      },
    ],
  },
  'mediation': {
    h1Subtitle: 'Commercial Mediation, Conciliation & Alternative Dispute Resolution (ADR) in East Africa',
    executiveAnswer:
      'Kirunda & Co. Advocates provides certified commercial mediation, structured negotiation, and Alternative Dispute Resolution (ADR) services across Uganda and East Africa. Accredited by the Chartered Institute of Arbitrators and experienced in court-annexed and private mediations, our team resolves shareholder, banking, family business, employment, and infrastructure disputes swiftly while preserving vital commercial relationships.',
    statutoryFramework: [
      'Judicature (Mediation) Rules (Uganda) & Court-Annexed ADR',
      'Arbitration and Conciliation Act — Part IV Conciliation Framework',
      'Singapore Convention on Mediation Principles & Binding Settlement Deeds',
      'CADER & ICAMEK Private Commercial Mediation Rules',
    ],
    jurisdictions: [
      { jurisdiction: 'Uganda Court-Annexed Mediation', scope: 'Mandatory & voluntary Commercial Division and High Court settlement proceedings' },
      { jurisdiction: 'Private Executive Mediation', scope: 'Confidential boardroom, shareholder, joint venture & family enterprise settlements' },
      { jurisdiction: 'Cross-Border East Africa ADR', scope: 'Multi-party contract restructurings and enforceable regional consent awards' },
    ],
    faqs: [
      {
        q: 'Are mediated settlement agreements legally binding and enforceable in Uganda?',
        a: 'Yes. Once executed and filed as a consent judgment or consent award in court-annexed or statutory mediation, the settlement carries full binding force like a court decree.',
      },
      {
        q: 'When should businesses choose commercial mediation over full litigation?',
        a: 'Mediation is ideal when preserving an ongoing supplier, lender, joint-venture, or shareholder relationship matters or when parties want confidential, rapid resolution at lower legal cost.',
      },
    ],
  },
};

export const PracticeAreaDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const area = PRACTICE_AREAS.find((pa) => pa.slug === slug);

  if (!area) {
    return <Navigate to="/specialties" replace />;
  }

  const guide = REGIONAL_GUIDES[area.slug] || REGIONAL_GUIDES['tax-law-practice-kirunda'];
  const leadAdvocates = area.leadContacts
    .map((contactName) =>
      ADVOCATES.find(
        (a) =>
          a.name.toLowerCase() === contactName.toLowerCase() ||
          a.name.toLowerCase().includes(contactName.split(' ')[0].toLowerCase())
      )
    )
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const relatedArticles = ARTICLES.slice(0, 3);
  const peerAreas = PRACTICE_AREAS.filter((pa) => pa.slug !== area.slug).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <ExpandingHeroVisual
        imageSrc={area.heroImage}
        bgPositionClass="bg-center"
        className="bg-[#171717] text-white pt-36 pb-20 px-6 border-b border-[#2b2b2b]"
        overlayClassName="bg-gradient-to-r from-black/92 via-black/75 to-black/45"
      >
        <div className="max-w-7xl mx-auto">
          <Link
            to="/specialties"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white/75 hover:text-[#C6B39A] uppercase tracking-wider mb-6 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All Practice Areas</span>
          </Link>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-[#C6B39A] font-bold mb-3">
              ● Uganda, East Africa &amp; Pan-African Practice Guide
            </div>
            <FancyHeadline
              text={area.title}
              className="font-luxury text-4xl sm:text-6xl font-bold tracking-tight text-white mb-4"
              delay={0.05}
            />
            <p className="text-base sm:text-lg text-[#C6B39A] font-medium mb-3">
              {guide.h1Subtitle}
            </p>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed max-w-3xl">
              {area.tagline}
            </p>
          </div>
        </div>
      </ExpandingHeroVisual>

      {/* Main Content + Executive Answer (Front-loaded for AI & Search Citability) */}
      <section className="py-16 sm:py-20 bg-[#fafafa] border-b border-[#e2e2e2]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <article className="p-7 sm:p-9 bg-white border border-[#e2e2e2] rounded-2xl shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A8466] font-bold">
                <Scale size={14} />
                <span>Executive Practice Overview</span>
              </div>
              <h2 className="font-luxury text-2xl sm:text-3xl font-bold text-[#272727]">
                {area.title} in Uganda, East Africa &amp; Africa
              </h2>
              <p className="text-sm sm:text-base text-[#333] leading-relaxed font-normal">
                {guide.executiveAnswer}
              </p>
              <p className="text-sm text-[#555] leading-relaxed font-light">
                {area.description}
              </p>
            </article>

            {/* Core Scope & Focus Areas */}
            <div className="p-7 sm:p-9 bg-white border border-[#e2e2e2] rounded-2xl shadow-xs">
              <h2 className="font-luxury text-2xl font-bold text-[#272727] mb-5 pb-3 border-b border-[#ececec]">
                Key Services &amp; Mandate Scope
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {area.focusAreas.map((focus) => (
                  <div
                    key={focus}
                    className="flex items-start gap-3 p-4 rounded-xl bg-[#fafafa] border border-[#e5e5e5]"
                  >
                    <CheckCircle2 size={16} className="text-[#C6B39A] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#272727] font-medium leading-snug">
                      {focus}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Regional Jurisdiction Matrix */}
            <div className="p-7 sm:p-9 bg-white border border-[#e2e2e2] rounded-2xl shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A8466] font-bold mb-2">
                <Globe size={14} />
                <span>Regional &amp; Continental Coverage</span>
              </div>
              <h2 className="font-luxury text-2xl font-bold text-[#272727] mb-5">
                Cross-Border Jurisdictions Served
              </h2>
              <div className="space-y-3">
                {guide.jurisdictions.map((item) => (
                  <div
                    key={item.jurisdiction}
                    className="p-4 rounded-xl bg-[#fafafa] border border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="font-luxury text-base font-bold text-[#272727]">
                      {item.jurisdiction}
                    </div>
                    <div className="text-xs text-[#555] font-light sm:text-right max-w-md">
                      {item.scope}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Applicable Statutory & Regulatory Frameworks */}
            <div className="p-7 sm:p-9 bg-white border border-[#e2e2e2] rounded-2xl shadow-xs">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#9A8466] font-bold mb-2">
                <Shield size={14} />
                <span>Statutory Authority &amp; Regulatory Regimes</span>
              </div>
              <h2 className="font-luxury text-2xl font-bold text-[#272727] mb-4">
                Key Statutes &amp; Regulatory Instruments
              </h2>
              <ul className="space-y-2.5">
                {guide.statutoryFramework.map((statute) => (
                  <li key={statute} className="flex items-start gap-2.5 text-sm text-[#444] font-light">
                    <span className="text-[#C6B39A] font-bold">●</span>
                    <span>{statute}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Frequently Asked Questions */}
            <div className="p-7 sm:p-9 bg-white border border-[#e2e2e2] rounded-2xl shadow-xs space-y-5">
              <h2 className="font-luxury text-2xl font-bold text-[#272727]">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4">
                {guide.faqs.map((faq) => (
                  <div key={faq.q} className="p-5 rounded-xl bg-[#fafafa] border border-[#e5e5e5]">
                    <h3 className="font-luxury text-base font-bold text-[#272727] mb-1.5">
                      {faq.q}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar: Lead Counsel E-E-A-T + Direct Brief CTA + Related Practice */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="p-7 bg-[#171717] text-white rounded-2xl border border-[#2b2b2b] shadow-lg space-y-5">
              <div className="text-xs uppercase tracking-widest text-[#C6B39A] font-bold">
                ● Lead Counsel &amp; Practice Heads
              </div>
              <div className="space-y-3">
                {leadAdvocates.map((adv) => (
                  <Link
                    key={adv.slug}
                    to={`/barristers/${adv.slug}`}
                    className="flex items-center gap-3.5 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                  >
                    <img
                      src={adv.image}
                      alt={adv.name}
                      className="w-12 h-14 rounded-lg object-cover object-top bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-luxury text-sm font-bold text-white group-hover:text-[#C6B39A] truncate">
                        {adv.name}
                      </div>
                      <div className="text-[11px] text-white/65 truncate">{adv.role}</div>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6B39A] text-[#171717] text-xs font-bold uppercase tracking-wider rounded-full hover:bg-white transition-colors"
              >
                <span>Instruct {area.title} Team</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>

            <div className="p-7 bg-white border border-[#e2e2e2] rounded-2xl space-y-4">
              <div className="text-xs uppercase tracking-widest text-[#9A8466] font-bold">
                Related Legal Digests
              </div>
              <div className="space-y-3">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/insights/${art.slug}`}
                    className="block p-3.5 rounded-xl bg-[#fafafa] border border-[#e8e8e8] hover:border-[#C6B39A] transition-colors"
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#9A8466] mb-1">
                      {art.category}
                    </div>
                    <div className="font-luxury text-sm font-bold text-[#272727] leading-snug">
                      {art.title}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-7 bg-white border border-[#e2e2e2] rounded-2xl space-y-3">
              <div className="text-xs uppercase tracking-widest text-[#9A8466] font-bold">
                Other Practice Areas
              </div>
              <div className="space-y-2">
                {peerAreas.map((peer) => (
                  <Link
                    key={peer.slug}
                    to={`/specialties/${peer.slug}`}
                    className="flex items-center justify-between text-xs font-semibold text-[#272727] hover:text-[#9A8466] py-1.5 border-b border-[#f0f0f0] last:border-b-0"
                  >
                    <span>{peer.title}</span>
                    <ArrowRight size={12} />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
