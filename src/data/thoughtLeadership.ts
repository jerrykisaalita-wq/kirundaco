import { ARTICLES } from './firmData';

/**
 * ============================================================================
 * THOUGHT LEADERSHIP & PUBLICATIONS DATA CONFIG
 * ============================================================================
 * Modular catalog of Kirunda & Co. Advocates' international practice guides,
 * authored articles, and Chambers legal digests.
 *
 * How to append additional publications (e.g. upcoming articles from Bridgette):
 * 1. Add a new `Publication` object to `ADDITIONAL_PUBLICATIONS` (or directly
 *    into `CHAMBERS_2026_PUBLICATIONS` if part of the Chambers Global Guides).
 * 2. Supply:
 *    - `title`, `authors` (with optional `advocateSlug` to link to /barristers/:slug),
 *      `publicationDate`, `category`, and `excerpt`
 *    - `publisher` / `publisherBadge` / `year` (optional editorial pill metadata)
 *    - `pdfUrl` (hosted in `public/publications/...`) OR `externalUrl` OR
 *      `fullContent` (renders in the built-in Publication Reader Modal)
 * ============================================================================
 */

export interface PublicationAuthor {
  name: string;
  role?: string;
  advocateSlug?: string;
}

export interface Publication {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  publisher?: string;
  publisherBadge?: string;
  year?: string;
  authors: PublicationAuthor[];
  publicationDate: string;
  category: string;
  excerpt: string;
  readTime?: string;
  publicationVenue?: string;
  docketRef?: string;
  pdfUrl?: string;
  externalUrl?: string;
  internalSlug?: string;
  fullContent?: string[];
  keyTakeaways?: string[];
  featured?: boolean;
  isPlaceholder?: boolean;
  coverImage?: string;
  gated?: boolean;
}

export interface GatedDossier {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  resourceUrl: string;
  excerpt: string;
  badge: string;
}

const CHAMBERS_2026_PUBLICATIONS: Publication[] = [
  {
    id: 'chambers-ai-2026-law-practice',
    slug: 'chambers-global-practice-guide-artificial-intelligence-2026-uganda-law-and-practice',
    title:
      'Chambers Global Practice Guide: Artificial Intelligence 2026 — Uganda (Law & Practice)',
    publisher: 'Chambers and Partners',
    publisherBadge: 'Chambers & Partners • 2026',
    year: '2026',
    authors: [
      {
        name: 'Robert Kirunda',
        role: 'Managing Partner',
        advocateSlug: 'robert-kirunda',
      },
      {
        name: 'David Okello Owiny',
        role: 'Associate',
        advocateSlug: 'david-okello-owiny',
      },
      {
        name: 'Musani Loy Kakwanzi',
        role: 'Associate',
      },
    ],
    publicationDate: '2026',
    category: 'Artificial Intelligence & Emerging Tech',
    readTime: '28 pp.',
    publicationVenue: 'Chambers Global Practice Guides',
    pdfUrl: '/publications/chambers-ai-2026-uganda.pdf',
    featured: true,
    isPlaceholder: false,
    coverImage: '/images/editorial/chambers-tech-ai-architecture.jpg',
    excerpt:
      "A comprehensive analysis of Uganda's horizontal legal framework governing predictive, generative, and agentic AI—covering data protection under the DPPA, intellectual property, cybersecurity, AI procurement, liability allocation, and sector-specific oversight.",
  },
  {
    id: 'chambers-ai-2026-trends-developments',
    slug: 'architecture-over-disclosure-ai-governance-trends-and-developments-in-uganda',
    title:
      'Architecture Over Disclosure: AI Governance Trends & Developments in Uganda',
    subtitle:
      'Chambers Global Practice Guide: Artificial Intelligence 2026 — Trends & Developments',
    publisher: 'Chambers and Partners',
    publisherBadge: 'Chambers & Partners • 2026',
    year: '2026',
    authors: [
      {
        name: 'Robert Kirunda',
        role: 'Managing Partner',
        advocateSlug: 'robert-kirunda',
      },
    ],
    publicationDate: '2026',
    category: 'AI Governance & Policy',
    readTime: 'pp. 29–35',
    publicationVenue: 'Chambers Global Practice Guides',
    pdfUrl: '/publications/chambers-ai-2026-uganda.pdf#page=29',
    featured: true,
    isPlaceholder: false,
    coverImage: '/images/editorial/chambers-law-library.jpg',
    excerpt:
      'Moving beyond theoretical debate and voluntary disclosure, this article proposes three operational frameworks for boards, general counsel, and regulators—Algorithmic Due Diligence, the Physical Impact Rule, and Supply Chain Safety Architecture—with particular focus on technology-importing African jurisdictions.',
  },
  {
    id: 'chambers-tmt-2026-law-practice',
    slug: 'chambers-global-practice-guide-tmt-2026-uganda-law-and-practice',
    title:
      'Chambers Global Practice Guide: TMT 2026 — Uganda (Law & Practice)',
    publisher: 'Chambers and Partners',
    publisherBadge: 'Chambers & Partners • 2026',
    year: '2026',
    authors: [
      {
        name: 'Robert Kirunda',
        role: 'Managing Partner',
        advocateSlug: 'robert-kirunda',
      },
      {
        name: 'Olga Karungi',
        role: 'Senior Associate',
        advocateSlug: 'olga-karungi',
      },
      {
        name: 'Michelle Grace Mawanda',
        role: 'Associate',
        advocateSlug: 'mawanda-michelle',
      },
      {
        name: 'Dean Michael Mwondha',
        role: 'Associate',
        advocateSlug: 'mwondha-dean-micheal',
      },
    ],
    publicationDate: '2026',
    category: 'Technology, Media & Telecommunications (TMT)',
    readTime: '27 pp.',
    publicationVenue: 'Chambers Global Practice Guides',
    pdfUrl: '/publications/chambers-tmt-2026-uganda.pdf',
    featured: true,
    isPlaceholder: false,
    coverImage: '/images/editorial/chambers-east-africa-trade.jpg',
    excerpt:
      "A definitive guide to Uganda's digital economy and TMT legal landscape, examining digital taxation, cloud and edge computing, AI, IoT, audiovisual media, telecommunications licensing, gaming regulation, social media, and cybersecurity.",
  },
];

// Append additional authored articles (e.g., upcoming contributions from Bridgette) here.
const ADDITIONAL_PUBLICATIONS: Publication[] = [
  {
    id: 'kw-insights-2022-kenya-supreme-court-dlt',
    slug: 'will-the-supreme-court-of-kenya-acquit-itself-technology-and-election-legitimacy-dlt',
    title: 'Will the Supreme Court of Kenya Acquit Itself?',
    subtitle:
      'Technology and Election Legitimacy: A Case for Deployment of Distributed Ledger Technology',
    publisher: 'Kirunda & Wasige Advocates',
    publisherBadge: 'KW Insights • Sept 2022',
    year: '2022',
    authors: [
      {
        name: 'Robert Kirunda',
        role: 'Partner',
        advocateSlug: 'robert-kirunda',
      },
      {
        name: 'Nalweyiso Shadia Mutyaba',
        role: 'Associate',
      },
    ],
    publicationDate: 'September 2022',
    category: 'Law, Tech & Constitutional Governance',
    readTime: '8 pp.',
    publicationVenue: 'KW Insights',
    pdfUrl: '/publications/will-the-supreme-court-of-kenya-acquit-itself-2022.pdf',
    featured: true,
    isPlaceholder: false,
    coverImage: '/images/editorial/chambers-courthouse-litigation.jpg',
    excerpt:
      "An examination of technology and election legitimacy in the 2022 Kenyan Presidential Election Petition—contrasting centralized KIEMS tallying vulnerabilities and East African electoral-tech precedent with Distributed Ledger Technology (blockchain) as an immutable trust architecture.",
  },
];

const CHAMBERS_DIGEST_PUBLICATIONS: Publication[] = ARTICLES.map((art) => ({
  id: `digest-${art.id}`,
  slug: art.slug,
  title: art.title,
  publisher: 'Kirunda & Co. Advocates',
  year: '2025',
  authors: [
    {
      name: art.author,
      role: art.authorRole,
      advocateSlug: art.authorSlug,
    },
  ],
  publicationDate: art.date,
  category: art.category,
  excerpt: art.excerpt,
  readTime: art.readTime,
  publicationVenue: 'Kirunda & Co. Chambers Digest',
  docketRef: art.docketRef,
  internalSlug: art.slug,
  fullContent: art.content,
  keyTakeaways: art.keyTakeaways,
  featured: false,
  isPlaceholder: false,
  coverImage: art.image,
}));

export const GATED_CLIENT_DOSSIERS: GatedDossier[] = [
  {
    id: 'kca-ai-dppa-board-briefing-2026',
    title: '2026 Uganda AI Governance & DPPA Executive Dossier',
    subtitle: 'Full Statutory Reference, Board Risk Matrix & Compliance Guide',
    category: 'Artificial Intelligence & Data Privacy',
    resourceUrl: '/publications/chambers-ai-2026-uganda.pdf',
    badge: 'Executive Briefing',
    excerpt:
      'Complete Chambers reference edition covering predictive, generative, and agentic AI regulation in Uganda, Personal Data Protection Office (PDPO) compliance, liability allocation, and board oversight architecture.',
  },
  {
    id: 'kca-tmt-digital-tax-compendium-2026',
    title: '2026 East Africa TMT, Telecoms & Digital Economy Compendium',
    subtitle: 'Licensing, Cloud Sovereignty, Fintech & Digital Taxation Guide',
    category: 'TMT & Digital Tax',
    resourceUrl: '/publications/chambers-tmt-2026-uganda.pdf',
    badge: 'Client Compendium',
    excerpt:
      'In-depth legal compendium detailing Uganda and EAC digital economy rules across telecommunications licensing, cloud/edge computing, audiovisual media, gaming, cybersecurity, and cross-border digital taxes.',
  },
];

export const THOUGHT_LEADERSHIP_PUBLICATIONS: Publication[] = [
  ...CHAMBERS_2026_PUBLICATIONS,
  ...ADDITIONAL_PUBLICATIONS,
  ...CHAMBERS_DIGEST_PUBLICATIONS,
];
