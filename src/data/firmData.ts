export interface Advocate {
  slug: string;
  name: string;
  role: string;
  category: 'partner' | 'senior-associate' | 'associate' | 'counsel' | 'admin' | 'legal-clerk';
  categoryLabel: string;
  image: string;
  phone?: string;
  email?: string;
  bio: string;
  practiceAreas: string[];
  admissions: string[];
  education: string[];
  keyMatters?: string[];
  isLeadership?: boolean;
}

export interface PracticeArea {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  leadContacts: string[];
  heroImage: string;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
  content: string[];
  image: string;
  author: string;
  authorRole: string;
  authorSlug: string;
  authorImage: string;
  docketRef: string;
  keyTakeaways: string[];
}

export interface InternTestimonial {
  id: string;
  quote: string;
  internName: string;
  cohort: string;
  practiceFocus?: string;
  isPlaceholder?: boolean;
}

export const FIRM_INFO = {
  name: "Kirunda & Co. Advocates",
  shortName: "Kirunda & Co.",
  tagline: "Trusted. Experienced. Leading.",
  motto: "What we do best — We move with you!",
  address: "Suite 5, Plots 5-7, Coral Crescent, Kololo, Kampala, Uganda",
  postalAddress: "P. O. Box 27108 Kampala, Uganda",
  phone: "+256 41 4255656",
  phoneDisplay: "041 4255656",
  fax: "+256 41 4255657",
  email: "info@kirundaco.com",
  clerkName: "Kamanyire Muhamed, Bridget Paaya & Robert Makoha Wanjere",
  logo: "/images/kirunda-advocates-logo.png",
  logoWhite: "/images/kirunda-advocates-logo-white.png",
  logoDark: "/images/kirunda-advocates-logo-dark.png",
  social: {
    linkedin: "https://linkedin.com/company/kirunda-co-advocates",
    twitter: "https://x.com/kirundaco"
  }
};

export const ADVOCATES: Advocate[] = [
  {
    slug: "robert-kirunda",
    name: "Robert Kirunda",
    role: "Managing Partner",
    category: "partner",
    categoryLabel: "Managing Partner & Senior Advocate",
    image: "/images/robert-kirunda.jpg",
    phone: "+256 41 4255656",
    email: "rkirunda@kirundaco.com",
    bio: "Robert Kirunda is the Founding Partner and Managing Partner of Kirunda & Co. Advocates. Recognized across East Africa for his unmatched strategic clarity, Robert commands extensive experience in high-stakes corporate disputes, international arbitration, tax litigation, and regulatory advisory. He regularly advises multinational corporations, financial institutions, and statutory bodies on complex commercial transactions and cross-border structuring.",
    practiceAreas: [
      "Tax Law Practice",
      "Dispute Resolution & Litigation",
      "Corporate Advisory",
      "Science & Technology",
      "International Arbitration"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society (ULS)",
      "Member, East Africa Law Society (EALS)",
      "Chartered Institute of Arbitrators (MCIArb)"
    ],
    education: [
      "Master of Laws (LL.M), International Commercial Law",
      "Postgraduate Diploma in Legal Practice, Law Development Centre (LDC)",
      "Bachelor of Laws (LL.B, Hons), Makerere University"
    ],
    keyMatters: [
      "Lead counsel in landmark appellate tax dispute involving cross-border treaty interpretation.",
      "Advised sovereign financial institutions on regulatory compliance and digital financial services framework.",
      "Arbitrator and strategic counsel in multi-million dollar infrastructure dispute."
    ],
    isLeadership: true
  },
  {
    slug: "victoria-kirunda-kobel",
    name: "Victoria Kirunda-Kobel",
    role: "Special Counsel",
    category: "counsel",
    categoryLabel: "Special Counsel",
    image: "/images/victoria-kirunda-kobel.jpg",
    phone: "+256 41 4255656",
    email: "victoria@kirundaco.com",
    bio: "Victoria Kirunda-Kobel serves as Special Counsel to Kirunda & Co. Advocates, bringing over 20 years of distinguished legal practice across both the public and private sectors. With extensive regional and international experience, she advises sovereign entities, statutory bodies, and corporate institutions on trade and investment frameworks, conveyancing, corporate governance, cross-border dispute resolution, criminal litigation, and environmental law compliance.",
    practiceAreas: [
      "Trade & Investment Advisory",
      "Conveyancing & Real Estate",
      "Corporate Governance",
      "Dispute Resolution & Litigation",
      "Environmental Law & Compliance",
      "Criminal Law"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Commissioner for Oaths",
      "Certified Mediator",
      "Associate, Chartered Institute of Arbitrators (ACIArb)",
      "Member, Uganda Law Society (ULS)",
      "Member, East Africa Law Society (EALS)",
      "Member, Chartered Institute of Arbitrators (UK)"
    ],
    education: [
      "Master of Laws (LL.M), Trade, Investment & Business Law – University of the Western Cape",
      "Postgraduate Diploma in Legal Practice, Law Development Centre (LDC)",
      "Bachelor of Laws (LL.B, Hons) – Makerere University"
    ],
    keyMatters: [
      "Over two decades of strategic counsel advising multinational investors and sovereign entities on trade and investment policy.",
      "Lead counsel in complex property conveyancing, real estate developments, and corporate governance compliance.",
      "Accredited mediator and arbitrator resolving high-stakes commercial disputes and environmental law litigation."
    ],
    isLeadership: true
  },
  {
    slug: "lillian-drabo",
    name: "Lillian Drabo",
    role: "Special Counsel",
    category: "counsel",
    categoryLabel: "Special Counsel",
    image: "/images/lillian-drabo.png",
    phone: "+256 41 4255656",
    email: "ldrabo@kirundaco.com",
    bio: "Lillian Drabo serves as Special Counsel to the firm, bringing decades of distinguished senior advisory experience. She specializes in institutional governance, regulatory reform, public-private partnerships, and strategic negotiation for international agencies and multinational conglomerates.",
    practiceAreas: [
      "Corporate Advisory",
      "Projects & Infrastructure (PPPs)",
      "Institutional Governance",
      "Mediation & Dispute Boards"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society",
      "Member, East Africa Law Society"
    ],
    education: [
      "Master of Laws (LL.M)",
      "Postgraduate Diploma in Legal Practice, Law Development Centre",
      "Bachelor of Laws (LL.B Hons)"
    ],
    isLeadership: true
  },
  {
    slug: "sheilagh-watuwa-nakityo-kirunda",
    name: "Sheilagh Watuwa Nakityo Kirunda",
    role: "Special Counsel",
    category: "counsel",
    categoryLabel: "Special Counsel",
    image: "/images/sheilagh-watuwa-nakityo.jpg",
    bio: "Sheilagh Watuwa Nakityo Kirunda is an accomplished legal practitioner with over a decade of experience spanning legislative drafting, financial regulation, and corporate transactions across Uganda and East Africa. Her focus encompasses parliamentary advisory, capital markets compliance, anti-money laundering (AML), and high-value energy, infrastructure, and M&A advisory.",
    practiceAreas: [
      "Banking, Finance & Capital Markets Regulation",
      "Corporate / Commercial & Mergers and Acquisitions (M&A)",
      "Projects, Infrastructure, Energy & Natural Resources",
      "Legislative Drafting, Regulatory Compliance & AML"
    ],
    admissions: [
      "Member, Uganda Law Society",
      "Member, East African Law Society"
    ],
    education: [
      "LL.M in Global Business Law, New York University (2012)",
      "LL.M in Corporate & Financial Services Law, National University of Singapore (2012)",
      "Post Graduate Diploma in Legal Practice (Bar Course), Law Development Centre, Kampala (2011)",
      "Bachelor of Laws (LL.B), Makerere University, Kampala (2010)"
    ],
    isLeadership: true
  },
  {
    slug: "muziki-moses",
    name: "Muziki Moses",
    role: "Senior Associate",
    category: "senior-associate",
    categoryLabel: "Senior Associate",
    image: "/images/muziki-moses.jpg",
    phone: "+256 41 4255656",
    email: "mmuziki@kirundaco.com",
    bio: "Muziki Moses is a seasoned Senior Associate with a formidable reputation in courtroom advocacy, appellate litigation, and commercial dispute resolution. He represents leading commercial banks, construction firms, and corporate leaders in complex contentious proceedings.",
    practiceAreas: [
      "Dispute Resolution & Litigation",
      "Construction Law",
      "Commercial Recovery",
      "Employment & Labour Relations"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society",
      "Member, East Africa Law Society"
    ],
    education: [
      "Postgraduate Diploma in Legal Practice, Law Development Centre (LDC)",
      "Bachelor of Laws (LL.B, Hons), Makerere University"
    ],
    isLeadership: false
  },
  {
    slug: "olga-karungi",
    name: "Olga Karungi",
    role: "Associate",
    category: "associate",
    categoryLabel: "Associate",
    image: "/images/2.png",
    phone: "+256 41 4255656",
    email: "okarungi@kirundaco.com",
    bio: "Olga Karungi is a key Associate anchoring the firm's Science & Tech, Intellectual Property, and Corporate Advisory departments. She provides cutting-edge legal counsel on data protection, emerging AI governance, fintech structuring, and trademark portfolio management.",
    practiceAreas: [
      "Science & Technology",
      "Intellectual Property Agents",
      "Tax Law Practice",
      "Corporate & Commercial Advisory"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society",
      "Member, East Africa Law Society"
    ],
    education: [
      "Postgraduate Diploma in Legal Practice, Law Development Centre (LDC)",
      "Bachelor of Laws (LL.B, Hons)"
    ],
    isLeadership: false
  },
  {
    slug: "ntende-j-daniel",
    name: "Ntende J Daniel",
    role: "Associate",
    category: "associate",
    categoryLabel: "Associate",
    image: "/images/8.png",
    phone: "+256 41 4255656",
    email: "dntende@kirundaco.com",
    bio: "Ntende J Daniel specializes in commercial contract drafting, cross-border corporate advisory, and statutory compliance. His keen eye for detail ensures clients navigate regulatory scrutiny seamlessly.",
    practiceAreas: [
      "Corporate Advisory",
      "Commercial Contracts",
      "Regulatory Compliance",
      "Regional Integration"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society"
    ],
    education: [
      "Postgraduate Diploma in Legal Practice, Law Development Centre",
      "Bachelor of Laws (LL.B Hons)"
    ],
    isLeadership: false
  },
  {
    slug: "mawanda-michelle",
    name: "Mawanda Michelle",
    role: "Associate",
    category: "associate",
    categoryLabel: "Associate",
    image: "/images/9.png",
    phone: "+256 41 4255656",
    email: "mmawanda@kirundaco.com",
    bio: "Mawanda Michelle focuses on civil litigation, alternative dispute resolution, and intellectual property enforcement. She is known for her disciplined case preparation and client-centered approach.",
    practiceAreas: [
      "Dispute Resolution",
      "Intellectual Property",
      "Corporate Governance",
      "Mediation"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society"
    ],
    education: [
      "Postgraduate Diploma in Legal Practice, Law Development Centre",
      "Bachelor of Laws (LL.B Hons)"
    ],
    isLeadership: false
  },
  {
    slug: "mwondha-dean-micheal",
    name: "Mwondha Dean Micheal",
    role: "Associate",
    category: "associate",
    categoryLabel: "Associate",
    image: "/images/11.png",
    phone: "+256 41 4255656",
    email: "dmwondha@kirundaco.com",
    bio: "Mwondha Dean Micheal brings sharp analytical capability to corporate transactions, real estate & construction law, and regulatory licensing.",
    practiceAreas: [
      "Construction Law",
      "Real Estate & Property",
      "Dispute Resolution",
      "Commercial Advisory"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society"
    ],
    education: [
      "Postgraduate Diploma in Legal Practice, Law Development Centre",
      "Bachelor of Laws (LL.B Hons)"
    ],
    isLeadership: false
  },
  {
    slug: "david-okello-owiny",
    name: "David Okello Owiny",
    role: "Associate",
    category: "associate",
    categoryLabel: "Associate",
    image: "/images/10.png",
    phone: "+256 41 4255656",
    email: "dowiny@kirundaco.com",
    bio: "David Okello Owiny provides comprehensive litigation support and dispute strategy in judicial review, commercial debt recovery, and employment law.",
    practiceAreas: [
      "Dispute Resolution",
      "Commercial Litigation",
      "Employment Law",
      "Tax Advisory"
    ],
    admissions: [
      "Advocate of the High Court of Uganda",
      "Member, Uganda Law Society"
    ],
    education: [
      "Postgraduate Diploma in Legal Practice, Law Development Centre",
      "Bachelor of Laws (LL.B Hons)"
    ],
    isLeadership: false
  },
  {
    slug: "kamanyire-muhamad",
    name: "Kamanyire Muhamed",
    role: "Legal Clerk",
    category: "legal-clerk",
    categoryLabel: "Legal Clerk",
    image: "/images/kamanyire-muhamad.jpg",
    phone: "+256 41 4255656",
    email: "info@kirundaco.com",
    bio: "Kamanyire Muhamed manages court filing logistics, client brief coordination, and chambers registry support. He acts as a direct liaison between instructing solicitors, clients, and the advocate team.",
    practiceAreas: [
      "Practice Management",
      "Chambers Logistics",
      "Court Registry Operations",
      "Client Briefing Support"
    ],
    admissions: [
      "Chartered Institute of Legal Administrators"
    ],
    education: [
      "Bachelor of Business Administration & Management"
    ],
    isLeadership: false
  },
  {
    slug: "bridget-paaya",
    name: "Bridget Paaya",
    role: "Administrator",
    category: "admin",
    categoryLabel: "Practice Administrator / Communications",
    image: "/images/7.png",
    phone: "+256 41 4255656",
    email: "bpaaya@kirundaco.com",
    bio: "Bridget Paaya coordinates client service operations, registry scheduling, and administrative communications for Kirunda & Co. Advocates.",
    practiceAreas: [
      "Chambers Administration",
      "Client Relations",
      "Registry & Docket Scheduling"
    ],
    admissions: [],
    education: [
      "Diploma in Legal Administration & Public Relations"
    ],
    isLeadership: false
  },
  {
    slug: "robert-makoha-wanjere",
    name: "Robert Makoha Wanjere",
    role: "Accountant",
    category: "admin",
    categoryLabel: "Accountant",
    image: "/images/robert-makoha-wanjere.png",
    phone: "+256 41 4255656",
    email: "bpaaya@kirundaco.com",
    bio: "Robert Makoha Wanjere serves as Accountant and coordinates client service operations, registry scheduling, and administrative communications for Kirunda & Co. Advocates.",
    practiceAreas: [
      "Chambers Administration",
      "Client Relations",
      "Registry & Docket Scheduling"
    ],
    admissions: [],
    education: [
      "Diploma in Legal Administration & Public Relations"
    ],
    isLeadership: false
  }
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "tax-law-practice-kirunda",
    title: "Tax Law Practice",
    tagline: "We are not just advisors, we are tax legal strategists.",
    description: "Our Tax Practice delivers a comprehensive range of services to corporations, financial institutions, regulators, and individuals, supporting compliance, planning, and dispute resolution across diverse sectors.",
    focusAreas: [
      "Tax planning and corporate structuring",
      "National and international tax compliance (URA & regional)",
      "Transfer pricing and cross-border taxation",
      "Tax audits, investigations, and voluntary disclosures",
      "Tax dispute resolution (Tax Appeals Tribunal & High Court)",
      "Indirect taxes (VAT, customs duties, excise tax)",
      "Sector-specific tax advisory (energy, telecom, banking, real estate)"
    ],
    leadContacts: ["Robert Kirunda", "Olga Karungi"],
    heroImage: "/images/practice/practice-tax-law.jpg"
  },
  {
    slug: "science-tech-kirunda",
    title: "Science & Technology",
    tagline: "We are not just counsel, we are innovation partners.",
    description: "Our Science & Technology Practice advises innovators, startups, corporates, and institutions on data protection, digital transformation, emerging technologies, and regulatory compliance.",
    focusAreas: [
      "Data protection and privacy compliance (Uganda DPPA, GDPR)",
      "Emerging technologies (Artificial Intelligence, blockchain, IoT)",
      "Fintech, digital financial services, and mobile money regulations",
      "Cybersecurity compliance, incident response, and risk management",
      "Software licensing, SaaS contracts, and digital platform terms",
      "Telecommunications licensing and spectrum compliance"
    ],
    leadContacts: ["Robert Kirunda", "Olga Karungi"],
    heroImage: "/images/practice/practice-science-tech.jpg"
  },
  {
    slug: "disputes-kirunda",
    title: "Dispute Resolution & Litigation",
    tagline: "We are not just litigators, we are dispute strategists.",
    description: "Our Disputes Practice provides strategic representation to corporations, institutions, and individuals in courtroom litigation, international arbitration, negotiation, and alternative dispute resolution across multiple industries.",
    focusAreas: [
      "Commercial courtroom litigation (High Court, Court of Appeal, Supreme Court)",
      "International and regional commercial arbitration",
      "Strategic commercial dispute negotiation",
      "Mediation & Alternative Dispute Resolution (ADR)",
      "Dispute Adjudication Boards (DABs) for major contracts",
      "Ombudsman proceedings and administrative review tribunals"
    ],
    leadContacts: ["Robert Kirunda", "Muziki Moses", "David Okello Owiny"],
    heroImage: "/images/practice/practice-dispute-resolution.jpg"
  },
  {
    slug: "ip-agents-kirunda",
    title: "Intellectual Property Agents",
    tagline: "We are not just agents, we are brand guardians.",
    description: "Our Intellectual Property Practice supports creators, brands, and businesses in protecting, managing, enforcing, and commercialising their intellectual property rights throughout Uganda and ARIPO.",
    focusAreas: [
      "Trademark registration, portfolio monitoring, and defense",
      "Patent filings, industrial designs, and utility models",
      "Copyright advisory, registration, and anti-piracy enforcement",
      "IP portfolio audits, valuation, and commercial licensing",
      "Anti-counterfeiting operations and Uganda Customs border seizures",
      "Technology transfer agreements and trade secret protection"
    ],
    leadContacts: ["Robert Kirunda", "Olga Karungi", "Mawanda Michelle"],
    heroImage: "/images/practice/practice-intellectual-property.jpg"
  },
  {
    slug: "advisory-kirunda",
    title: "Corporate Advisory & Commercial Law",
    tagline: "We are not just advisors, we are growth partners.",
    description: "Our Advisory Practice offers practical and strategic legal guidance to businesses, investors, and individuals navigating risk, growth, governance, and regulatory complexity.",
    focusAreas: [
      "Corporate formation, restructuring, and joint ventures",
      "Regulatory compliance, statutory filings, and business licensing",
      "Risk management and corporate governance advisory",
      "Transactional support, mergers and acquisitions (M&A)",
      "Commercial contracts, vendor agreements, and supply chain terms",
      "Foreign direct investment (FDI) advisory"
    ],
    leadContacts: ["Robert Kirunda", "Lillian Drabo", "Ntende J Daniel"],
    heroImage: "/images/practice/practice-corporate-advisory.jpg"
  },
  {
    slug: "construction-kirunda",
    title: "Construction & Infrastructure Law",
    tagline: "We are not just advisors, we are project partners.",
    description: "Our Construction Practice provides end-to-end legal support to developers, contractors, financiers, and consultants, from project structuring to completion and dispute resolution.",
    focusAreas: [
      "Project structuring, procurement, and competitive bidding",
      "FIDIC contracts drafting, vetting, negotiation, and administration",
      "Regulatory approvals, environmental impact compliance, and zoning",
      "Construction claims management, delay analysis, and arbitration",
      "Project finance and contractor security documentation",
      "Public procurement advisory (PPDA regulations)"
    ],
    leadContacts: ["Robert Kirunda", "Muziki Moses", "Mwondha Dean Micheal"],
    heroImage: "/images/practice/practice-construction-law.jpg"
  },
  {
    slug: "projects-infrastructure",
    title: "Projects & Infrastructure (PPPs)",
    tagline: "Advancing vital regional infrastructure through robust legal frameworks.",
    description: "We advise clients across the entire project lifecycle from structuring and financing to implementation and operation. Our team has extensive experience in public-private partnerships (PPPs), energy, transport, construction, and social infrastructure projects.",
    focusAreas: [
      "Public-Private Partnerships (PPPs) structuring and concession agreements",
      "Energy, renewable projects, and Power Purchase Agreements (PPAs)",
      "Transport corridors, rail, toll roads, and airport infrastructure",
      "Social infrastructure (healthcare facilities, educational complexes)",
      "Cross-border infrastructure development and multi-lateral financing",
      "Government procurement negotiations"
    ],
    leadContacts: ["Lillian Drabo", "Robert Kirunda"],
    heroImage: "/images/practice/practice-projects-ppp.jpg"
  },
  {
    slug: "regional-integration",
    title: "EAC Regional Integration Law",
    tagline: "Navigating cross-border trade, investment, and treaties across East Africa.",
    description: "Our East Africa Regional Integration Law Practice provides specialized legal advisory services focused on cross-border trade, investment, and regulatory matters within the East African Community (EAC). We assist governments, corporations, financial institutions, and investors in navigating the legal and regulatory frameworks that underpin regional integration.",
    focusAreas: [
      "Cross-border trade and intra-regional investment structuring",
      "Regional customs tariffs, rules of origin, and non-tariff barriers",
      "Regional competition law enforcement and merger filings",
      "EAC Treaty interpretation and East African Court of Justice (EACJ) litigation",
      "Freedom of movement for goods, services, and skilled labor",
      "Cross-border banking and foreign exchange regulations"
    ],
    leadContacts: ["Robert Kirunda", "Lillian Drabo", "Ntende J Daniel"],
    heroImage: "/images/practice/practice-regional-integration.jpg"
  },
  {
    slug: "mediation",
    title: "Mediation & Alternative Dispute Resolution",
    tagline: "Rooted in Our Culture of Dialogue and Respect.",
    description: "We combine deep understanding of local and international dispute resolution practices with a practical, solutions-oriented methodology. We also provide certified mediation training.",
    focusAreas: [
      "Commercial mediation and conflict facilitation",
      "Multi-party institutional disputes and regulatory settlements",
      "Court-annexed mediation and private ADR sessions",
      "Dispute prevention protocols for ongoing commercial partnerships",
      "Certified mediation training and capacity building",
      "Restorative dispute resolution rooted in African legal heritage"
    ],
    leadContacts: ["Robert Kirunda", "Lillian Drabo", "Mawanda Michelle"],
    heroImage: "/images/practice/practice-mediation-adr.jpg"
  }
];

export const ARTICLES: Article[] = [
  {
    id: 1,
    slug: "the-flight-disruptions-puzzle-a-guide-to-passenger-rights-and-airline-obligations",
    title: "The Flight Disruptions Puzzle: A Guide to Passenger Rights and Airline Obligations",
    date: "October 12, 2025",
    category: "Aviation & Commercial Law",
    readTime: "6 min read",
    image: "/images/editorial/chambers-east-africa-trade.jpg",
    author: "Robert Kirunda",
    authorRole: "Founding & Managing Partner",
    authorSlug: "robert-kirunda",
    authorImage: "/images/robert-kirunda.jpg",
    docketRef: "KCA-DIGEST-2025-01",
    excerpt: "An exhaustive appraisal of airline liability regimes, international conventions (Montreal and Warsaw), and regional aviation authorities when passenger delays, cancellations, and lost baggage occur.",
    keyTakeaways: [
      "Under Article 19 of the Montreal Convention 1999, air carriers bear strict prima facie liability for damage occasioned by delay in the carriage by air of passengers, baggage, or cargo.",
      "To invoke the 'extraordinary circumstances' defense, an airline must prove that all reasonable operational, technical, and scheduling measures were exhausted to avoid the disruption.",
      "Domestic Civil Aviation (Consumer Protection) Regulations across East and West Africa impose immediate statutory duties of care—meals, hotel accommodation, and re-routing—independent of fault."
    ],
    content: [
      "Flight disruptions—whether in the form of prolonged tarmac delays, abrupt schedule cancellations, denied boarding due to overbooking, or mishandled baggage—remain one of the most contentious friction points in commercial aviation across Africa.",
      "Under international treaties led by the Convention for the Unification of Certain Rules for International Carriage by Air (the Montreal Convention of 1999), air carriers operate under a structured two-tier liability regime. Specifically, Articles 17, 18, and 19 establish carrier liability for passenger injury, baggage destruction or loss, and actionable delay, subject to Special Drawing Rights (SDR) monetary caps unless wilful misconduct is demonstrated.",
      "Crucially, airlines frequently seek refuge behind the 'all reasonable measures' defense under Article 19, characterizing routine technical malfunctions or crew scheduling bottlenecks as force majeure events. However, emerging comparative jurisprudence from appellate commercial courts confirms that mechanical wear-and-tear encountered during ordinary aircraft operation does not automatically absolve a carrier of statutory liability.",
      "In East Africa and Nigeria alike, domestic civil aviation authorities have enacted robust consumer protection directives requiring immediate care, refreshment, hotel accommodation, and alternative routing or ticket reimbursement within prescribed statutory windows.",
      "For corporate travelers, logistics operators, and aviation insurers, preserving contemporaneous evidentiary records—including boarding passes, Property Irregularity Reports (PIRs), and written carrier delay notices—is essential before initiating pre-action protocols, given the strict two-year limitation period under Article 35 of the Montreal Convention.",
      "This advisory unpacks the reciprocal obligations between travelers, corporate travel managers, and commercial carriers, detailing practical litigation and settlement strategies for enterprises managing cross-border executive mobility and air cargo operations."
    ]
  },
  {
    id: 2,
    slug: "appraising-the-new-english-arbitration-act-2025-and-some-lessons-for-nigeria",
    title: "Appraising the New English Arbitration Act 2025 and Some Lessons for East Africa",
    date: "October 12, 2025",
    category: "Arbitration & Dispute Resolution",
    readTime: "8 min read",
    image: "/images/editorial/chambers-law-library.jpg",
    author: "Muziki Moses",
    authorRole: "Partner — Dispute Resolution",
    authorSlug: "muziki-moses",
    authorImage: "/images/muziki-moses.jpg",
    docketRef: "KCA-DIGEST-2025-02",
    excerpt: "Examining statutory reforms in international arbitration, governing law presumptions, arbitrator immunity, and summary disposal procedures with direct lessons for African arbitral seats.",
    keyTakeaways: [
      "Section 6A of the English Arbitration Act 2025 introduces a clear statutory default rule: unless parties expressly agree otherwise, the law governing the arbitration agreement is the law of the seat.",
      "Tribunals are now expressly empowered to issue awards on a summary basis where a claim or defense has no real prospect of success, curbing dilatory guerrilla tactics.",
      "Emergency arbitrator orders and peremptory orders receive reinforced statutory backing, offering a legislative blueprint for modernizing East African and regional arbitration statutes."
    ],
    content: [
      "The entry into force of the English Arbitration Act 2025 on 1 August 2025 marks a pivotal milestone for international commercial arbitration, with immediate doctrinal and drafting implications for cross-border contracts involving African sovereigns, lenders, and infrastructure sponsors.",
      "Foremost among the statutory reforms is the new default rule governing the law applicable to the arbitration agreement. Reversing the complex common-law position established in Enka v Chubb, the 2025 Act provides that, absent an express party choice specific to the arbitration clause, the arbitration agreement is governed by the law of the arbitral seat rather than the governing law of the matrix contract.",
      "Equally consequential for commercial parties is the codification of summary disposal powers. Arbitral tribunals seated in London now enjoy explicit statutory authority—subject to party autonomy—to dismiss claims or defenses that have 'no real prospect of success,' directly addressing concerns over due-process paranoia and procedural delay.",
      "The Act further clarifies the scope of jurisdictional challenges under Section 67, preventing losing parties from staging a full evidentiary rehearing before the supervisory court when the tribunal has already ruled on its own jurisdiction with the party's participation.",
      "Additionally, the legislation codifies an arbitrator's continuing statutory duty of disclosure regarding circumstances that might reasonably give rise to justifiable doubts as to impartiality, while strengthening arbitrator immunity against resignation liabilities and costs applications.",
      "For regional hubs such as Kampala (ICAMEK), Nairobi (NCIA), Kigali (KIAC), and Lagos seeking to solidify their standing as premier international arbitral seats, these targeted statutory refinements offer a timely legislative roadmap."
    ]
  },
  {
    id: 3,
    slug: "templars-transcripts-tax-digest-october-2025",
    title: "Kirunda Legal Digest: Regional Tax Policy, Digital Economy & Transfer Pricing Scrutiny",
    date: "October 12, 2025",
    category: "Tax Law Practice",
    readTime: "5 min read",
    image: "/images/editorial/chambers-tax-finance.jpg",
    author: "Olga Karungi",
    authorRole: "Partner — Tax & Technology Law",
    authorSlug: "olga-karungi",
    authorImage: "/images/2.png",
    docketRef: "KCA-DIGEST-2025-03",
    excerpt: "Strategic analysis of revenue authority enforcement priorities, cross-border withholding tax assessments, EFRIS compliance, and digital economy taxation benchmarks.",
    keyTakeaways: [
      "Revenue authorities are deploying real-time electronic invoicing data and cross-border exchange-of-information treaties to audit intra-group management and royalty payments.",
      "To deduct related-party technical and management service fees, taxpayers must prove both actual rendition of services and quantifiable commercial benefit to the local entity.",
      "Early engagement during statutory objection windows before the Tax Appeals Tribunal preserves working capital and prevents compounding agency notices."
    ],
    content: [
      "Revenue authorities across East and West Africa are intensifying data-driven audit initiatives targeting intra-group management fees, cross-border technical services, beneficial ownership structures, and intangible asset royalties.",
      "The widespread deployment of real-time electronic fiscal receipting and invoicing systems (such as Uganda's EFRIS framework) alongside automatic exchange-of-information protocols has drastically compressed the timeline between statutory filing and audit inquiry.",
      "In recent Tax Appeals Tribunal and High Court Commercial Division rulings, judicial scrutiny has centered on the twin tests of 'economic substance' and 'demonstrable commercial benefit' in related-party transactions. Mere production of a group cost-sharing agreement or invoice is no longer sufficient to sustain corporate income tax deductibility or defeat withholding tax re-characterization.",
      "Multinational enterprises operating across regional borders must maintain contemporaneous local and master transfer pricing files that benchmark margins against reliable regional comparables and document the specific deliverables rendered by offshore affiliates.",
      "Furthermore, the expansion of Digital Services Tax (DST) and Value Added Tax on cross-border electronic services requires non-resident cloud, fintech, and SaaS providers to review their permanent establishment and tax registration footprints.",
      "Our Tax Law Practice outlines proactive audit-readiness protocols, voluntary disclosure strategies, and tribunal litigation safeguards to protect corporate balance sheets against retrospective penalty assessments."
    ]
  },
  {
    id: 4,
    slug: "templars-ghana-advises-evercorp-industries-on-landmark-acquisition-of-metropolitan-ghana-entities-from-momentum-group",
    title: "Advisory Milestone: Landmark Cross-Border M&A Structuring in Financial Services",
    date: "October 12, 2025",
    category: "Corporate & M&A",
    readTime: "4 min read",
    image: "/images/editorial/chambers-corporate-boardroom.jpg",
    author: "Lillian Drabo",
    authorRole: "Partner — Corporate, Projects & ADR",
    authorSlug: "lillian-drabo",
    authorImage: "/images/lillian-drabo.png",
    docketRef: "KCA-DIGEST-2025-04",
    excerpt: "Insights into regulatory approvals, COMESA/EAC antitrust clearances, and multi-jurisdictional share and asset transfers in regulated financial services acquisitions.",
    keyTakeaways: [
      "Multi-jurisdictional financial acquisitions require synchronized conditions precedent across Central Banks, Insurance Regulatory Authorities, and Capital Markets regulators.",
      "Regional competition regimes—including the COMESA Competition Commission and the EAC Competition Authority—now enforce mandatory suspensory merger notification thresholds.",
      "Bespoke completion accounts, ring-fenced tax indemnities, and transitional services agreements (TSAs) are vital to bridging valuation and operational gaps between signing and closing."
    ],
    content: [
      "Cross-border mergers, acquisitions, and strategic divestitures within heavily regulated financial services sectors—including life and general insurance, pension administration, and commercial banking—present intricate regulatory conditions precedent across African markets.",
      "When an institutional acquirer purchases regulated operating subsidiaries from a pan-African financial group, deal counsel must orchestrate parallel regulatory filings before sector-specific prudential regulators, national revenue authorities, and supranational competition commissions.",
      "In particular, the interaction between domestic competition statutes and regional frameworks—such as the East African Community Competition Act and the COMESA Competition Regulations—demands meticulous turnover and asset-threshold mapping at the term-sheet stage to avoid gun-jumping penalties.",
      "Structuring the Share Purchase Agreement (SPA) requires tailored mechanisms to manage regulatory delay between signing and completion, including locked-box versus completion-accounts pricing adjustments, ring-fenced historical tax and litigation indemnities, and tightly drafted Material Adverse Change (MAC) provisions.",
      "Post-closing continuity hinges on robust Transitional Services Agreements (TSAs) governing core IT infrastructure migration, actuarial data transfer, and brand re-badging under strict data protection supervision.",
      "Kirunda & Co. Advocates' Corporate & Advisory Practice highlights key execution lessons for private equity sponsors, institutional investors, and strategic buyers scaling across East Africa."
    ]
  },
  {
    id: 5,
    slug: "templars-partner-olufemi-oyewole-sworn-in-as-senior-advocate-of-nigeria",
    title: "Advancing Legal Excellence: Senior Advocacy & Judicial Precedent in Commercial Courts",
    date: "October 12, 2025",
    category: "Firm News & Practice",
    readTime: "3 min read",
    image: "/images/editorial/chambers-courthouse-litigation.jpg",
    author: "David Okello Owiny",
    authorRole: "Senior Associate — Commercial Litigation",
    authorSlug: "david-okello-owiny",
    authorImage: "/images/10.png",
    docketRef: "KCA-DIGEST-2025-05",
    excerpt: "Celebrating top honors at the Bar and reflecting on the evolving standards of appellate advocacy, courtroom ethics, and constitutional jurisprudence in Africa.",
    keyTakeaways: [
      "The Inner Bar and senior appellate counsel play an indispensable constitutional role in shaping commercial certainty and rule-of-law jurisprudence.",
      "Modern complex litigation demands a synthesis of rigorous statutory interpretation, forensic mastery of digital evidence, and ethical candor before the Bench.",
      "Structured mentorship through Chambers apprenticeship and clerkship programs remains the bedrock of enduring courtroom excellence."
    ],
    content: [
      "The elevation of distinguished courtroom practitioners to the highest ranks of advocacy—whether as Senior Counsel in East Africa or Senior Advocates in sister Commonwealth jurisdictions—exemplifies the enduring values of forensic mastery, ethical integrity, and intellectual leadership at the Bar.",
      "In an era of increasingly complex sovereign, constitutional, infrastructure, and multi-party commercial disputes, appellate courts rely heavily on the research depth and candor of leading counsel to develop coherent precedent.",
      "From landmark constitutional petitions safeguarding separation of powers and property rights to appellate clarifications on bank guarantees, sovereign immunity, and arbitral enforcement, the quality of advocacy directly shapes the investment climate of the region.",
      "At the same time, senior practitioners bear a generational duty: transmitting the craft of written brief-writing, cross-examination discipline, and professional courtesy to rising associates, apprentices, and clerks within Chambers.",
      "Kirunda & Co. Advocates remains steadfastly committed to this tradition of scholarly rigor, fearless representation, and collegial mentorship across the Supreme Court, Court of Appeal, High Court Divisions, and regional tribunals."
    ]
  },
  {
    id: 6,
    slug: "data-protection-cloud-sovereignty-and-ai-governance-in-east-africa",
    title: "Data Protection, Cloud Sovereignty & AI Governance: Compliance Blueprint for Regulated Enterprises",
    date: "October 04, 2025",
    category: "Tax Law Practice",
    readTime: "7 min read",
    image: "/images/editorial/chambers-tech-ai-architecture.jpg",
    author: "Olga Karungi",
    authorRole: "Partner — Tax & Technology Law",
    authorSlug: "olga-karungi",
    authorImage: "/images/2.png",
    docketRef: "KCA-DIGEST-2025-06",
    excerpt: "How financial institutions, telecom operators, and digital platforms can harmonize Uganda's Data Protection and Privacy Act with cross-border cloud architecture and AI deployment.",
    keyTakeaways: [
      "Cross-border transfers of personal data outside Uganda require verified adequate protection in the recipient jurisdiction or explicit, informed data-subject consent under the DPPA.",
      "Data Protection Impact Assessments (DPIAs) are mandatory prior to deploying automated credit scoring, biometric onboarding, or large-scale AI profiling systems.",
      "Personal Data Protection Office (PDPO) enforcement audits increasingly scrutinize third-party processor agreements and 72-hour breach notification readiness."
    ],
    content: [
      "As financial institutions, telecommunications providers, healthcare networks, and public agencies accelerate their migration to hyperscale cloud infrastructure and artificial intelligence workflows, regulatory enforcement under Uganda's Data Protection and Privacy Act (DPPA) and accompanying Regulations has entered a decisive new phase.",
      "The Personal Data Protection Office (PDPO) has made clear that registration as a data collector, data controller, or data processor is merely the threshold requirement. Regulated entities must operationalize privacy-by-design across their entire vendor ecosystem.",
      "A primary compliance flashpoint involves cross-border data transfers. When customer KYC records, mobile-money transaction logs, or employee datasets are hosted on offshore cloud servers, controllers must document adequacy assessments and execute binding data-processing addenda that preserve statutory data-subject rights.",
      "Furthermore, the deployment of algorithmic decision-making—such as automated digital lending scores, fraud-detection models, and AI customer-service agents—triggers mandatory Data Protection Impact Assessments (DPIAs) to mitigate algorithmic bias and unauthorized secondary processing.",
      "In parallel, tax and technology regulators are converging on digital platform reporting, requiring chief legal and compliance officers to coordinate data localization rules with electronic tax recordkeeping mandates.",
      "Kirunda & Co.'s Science, Technology & Tax Practice provides end-to-end DPPA audits, PDPO registration management, cross-border data transfer agreements, and incident-response retainers for domestic and multinational enterprises."
    ]
  }
];

// ============================================================================
// INTERN & CLERKSHIP TESTIMONIALS
// PLACEHOLDER ENTRIES — Replace with verified quotes from past Kirunda & Co.
// apprentices, clerks, and interns, and set `isPlaceholder: false`.
// ============================================================================
export const INTERN_TESTIMONIALS: InternTestimonial[] = [
  {
    id: "intern-placeholder-01",
    quote:
      "My apprenticeship and clerkship at Kirunda & Co. transformed how I approach statutory interpretation and appellate skeleton arguments. Working alongside Senior Counsel on Commercial Division matters gave me courtroom confidence from week one.",
    internName: "Amina Nakato",
    cohort: "Apprenticeship & Clerkship Cohort, 2025",
    practiceFocus: "Commercial Litigation & Tax",
    isPlaceholder: true
  },
  {
    id: "intern-placeholder-02",
    quote:
      "Chambers treats clerks as genuine contributors to client strategy. From drafting FIDIC contract reviews to assisting with Tax Appeals Tribunal research, the mentorship was rigorous, structured, and deeply supportive.",
    internName: "Samuel Okot",
    cohort: "Post-LDC Clerkship Cohort, 2024",
    practiceFocus: "Infrastructure & Arbitration",
    isPlaceholder: true
  },
  {
    id: "intern-placeholder-03",
    quote:
      "Beyond technical mastery, Kirunda & Co. instils discipline in legal writing, ethical advocacy, and client service. The guidance I received directly prepared me for transition into full commercial practice.",
    internName: "Grace Namubiru",
    cohort: "Legal Apprenticeship Cohort, 2023",
    practiceFocus: "Corporate Advisory & IP",
    isPlaceholder: true
  }
];

