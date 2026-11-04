export interface Advocate {
  slug: string;
  name: string;
  role: string;
  category: 'partner' | 'senior-associate' | 'associate' | 'counsel' | 'admin';
  categoryLabel: string;
  image: string;
  phone: string;
  email: string;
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
  image?: string;
}

export const FIRM_INFO = {
  name: "Kirunda & Co. Advocates",
  shortName: "Kirunda & Co.",
  tagline: "Trusted. Experienced. Leading.",
  motto: "What we do best — We move with you!",
  address: "Suite 5, Plots 5, 7 Coral Cres, Kampala, Uganda",
  postalAddress: "P. O. Box 27108 Kampala, Uganda",
  phone: "+256 41 4255656",
  phoneDisplay: "041 4255656",
  fax: "+256 41 4255657",
  email: "info@kirundaco.com",
  adminEmail: "admin@kirundaco.com",
  clerkName: "Kamanyire Muhamad & Bridget Paaya",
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
    image: "/images/1-2.png",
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
    slug: "lillian-drabo",
    name: "Lillian Drabo",
    role: "Special Counsel",
    category: "counsel",
    categoryLabel: "Special Counsel",
    image: "/images/4.png",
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
    slug: "muziki-moses",
    name: "Muziki Moses",
    role: "Senior Associate",
    category: "senior-associate",
    categoryLabel: "Senior Associate",
    image: "/images/3.png",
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
    name: "Kamanyire Muhamad",
    role: "Administrator",
    category: "admin",
    categoryLabel: "Practice Administrator / Senior Clerk",
    image: "/images/5.png",
    phone: "+256 41 4255656",
    email: "admin@kirundaco.com",
    bio: "Kamanyire Muhamad manages chambers operations, court filing logistics, client brief coordination, and practice administration. He acts as the direct liaison between instructing solicitors, clients, and the advocate team.",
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
    heroImage: "/images/chambers/chambers-boardroom.jpg"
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
    heroImage: "/images/chambers/chambers-library.jpg"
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
    heroImage: "/images/chambers/chambers-exterior-court.jpg"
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
    heroImage: "/images/chambers/chambers-meeting-room.jpg"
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
    heroImage: "/images/chambers/chambers-minimal.jpg"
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
    heroImage: "/images/chambers/chambers-streetscape.jpg"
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
    heroImage: "/images/chambers/chambers-boardroom.jpg"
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
    heroImage: "/images/chambers/chambers-exterior-court.jpg"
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
    heroImage: "/images/chambers/chambers-library.jpg"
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
    excerpt: "An exhaustive appraisal of airline liability regimes, international conventions (Montreal and Warsaw), and regional aviation authorities when passenger delays, cancellations, and lost baggage occur.",
    content: [
      "Flight disruptions—whether in the form of prolonged delays, abrupt cancellations, or mishandled baggage—remain one of the most contentious friction points in commercial aviation.",
      "Under international conventions such as the Montreal Convention of 1999, air carriers operate under strict liability regimes subject to limited defenses such as extraordinary circumstances.",
      "In East Africa, domestic civil aviation authorities are increasingly enacting robust consumer protection frameworks requiring immediate compensation, care, and alternative routing.",
      "This advisory unpacks the reciprocal obligations between travelers and carriers, detailing practical litigation strategies for corporate clients managing heavy travel operations."
    ]
  },
  {
    id: 2,
    slug: "appraising-the-new-english-arbitration-act-2025-and-some-lessons-for-nigeria",
    title: "Appraising the New English Arbitration Act 2025 and Some Lessons for East Africa",
    date: "October 12, 2025",
    category: "Arbitration & Dispute Resolution",
    readTime: "8 min read",
    excerpt: "Examining statutory reforms in international arbitration, governing law presumptions, arbitrator immunity, and summary disposal procedures with direct lessons for East African jurisdictions.",
    content: [
      "The modernization of the English Arbitration Act marks a pivotal milestone for global commercial arbitration, with far-reaching ripple effects across common law jurisdictions.",
      "Key updates include a default statutory rule governing the law applicable to the arbitration agreement in the absence of express choice, resolving longstanding divergence between English and foreign jurisprudence.",
      "Furthermore, the codification of summary dismissal powers provides tribunal arbitral efficiency against frivolous defenses.",
      "For regional hubs like Kampala, Nairobi, and Kigali seeking to establish premier international arbitration centers, these statutory enhancements offer a blueprint for legislative reform."
    ]
  },
  {
    id: 3,
    slug: "templars-transcripts-tax-digest-october-2025",
    title: "Kirunda Legal Digest: Regional Tax Policy & Transfer Pricing Scrutiny",
    date: "October 12, 2025",
    category: "Tax Law Practice",
    readTime: "5 min read",
    excerpt: "Strategic analysis of revenue authority enforcement priorities, cross-border withholding tax assessments, and digital economy taxation benchmarks.",
    content: [
      "Revenue authorities across the continent are ramping up data-driven audit initiatives targeting intra-group management fees, cross-border technical services, and intangible asset royalties.",
      "The emergence of automated tax reporting integrations has drastically reduced the timeline between statutory filing and revenue authority inquiry.",
      "Corporations operating across regional boundaries must maintain contemporaneous transfer pricing documentation that demonstrates genuine economic substance and arm's-length benchmarking.",
      "Our Tax Practice highlights key preventative protocols to mitigate retrospective penalty assessments during statutory audits."
    ]
  },
  {
    id: 4,
    slug: "templars-ghana-advises-evercorp-industries-on-landmark-acquisition-of-metropolitan-ghana-entities-from-momentum-group",
    title: "Advisory Milestone: Landmark Cross-Border M&A Structuring in Financial Services",
    date: "October 12, 2025",
    category: "Corporate & M&A",
    readTime: "4 min read",
    excerpt: "Insights into regulatory approvals, antitrust clearances, and multi-jurisdictional asset transfers in regional financial acquisitions.",
    content: [
      "Cross-border mergers and acquisitions within heavily regulated sectors such as insurance and banking present intricate regulatory conditions precedent.",
      "From COMESA and EAC competition filings to sector-specific central bank approvals, dealmakers must orchestrate synchronised compliance schedules to avoid closing bottlenecks.",
      "Key considerations in structuring share purchase agreements include precise material adverse change (MAC) clauses and escrow retention frameworks.",
      "Kirunda & Co.'s advisory group highlights critical risk-mitigation strategies for private equity and strategic buyers expanding across Africa."
    ]
  },
  {
    id: 5,
    slug: "templars-partner-olufemi-oyewole-sworn-in-as-senior-advocate-of-nigeria",
    title: "Advancing Legal Excellence: Senior Advocacy & Judicial Precedent in Africa",
    date: "October 12, 2025",
    category: "Firm News & Practice",
    readTime: "3 min read",
    excerpt: "Celebrating top honors at the Bar and reflecting on the evolving standards of senior advocacy, ethics, and jurisprudence in commercial courts.",
    content: [
      "The elevation of top litigators to the rank of Senior Advocate exemplifies the highest standards of integrity, courtroom excellence, and intellectual leadership.",
      "Senior Counsel play a pivotal role not only in client representation but in developing regional jurisprudence and mentoring the next generation of legal minds.",
      "Kirunda & Co. Advocates remains dedicated to fostering this tradition of unwavering rigor, collegiality, and scholarly advocacy across all East African courts."
    ]
  }
];

