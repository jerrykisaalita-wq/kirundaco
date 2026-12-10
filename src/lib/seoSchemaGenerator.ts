import { ADVOCATES, ARTICLES, FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';
import { THOUGHT_LEADERSHIP_PUBLICATIONS } from '../data/thoughtLeadership';

export const SITE_ORIGIN = 'https://kirundaco.com';
const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/images/editorial/chambers-kampala-reception.jpg`;
const DEFAULT_OG_IMAGE_ALT =
  'Kirunda & Co. Advocates Chambers Reception in Kololo, Kampala, Uganda';

export interface RouteSeoMeta {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  ogType: 'website' | 'profile' | 'article';
  ogImage: string;
  ogImageAlt: string;
  heading: string;
  bodyParagraphs: string[];
  bodyLinks: { label: string; href: string }[];
  schemaGraph: Record<string, unknown>;
}

const HOME_FAQ_ITEMS = [
  {
    q: 'How do I initiate a legal consultation or instruct Chambers?',
    a: 'You can schedule a confidential consultation directly through our "BOOK A CALL" button, email our Practice Administration at info@kirundaco.com, or call our Kampala Chambers. We conduct an immediate conflict check and assign the appropriate Partner and specialist team within 24 hours.',
  },
  {
    q: 'Do you represent international corporations and foreign investors in Uganda?',
    a: 'Yes. A substantial portion of our practice involves advising multinational corporations, development finance institutions (DFIs), foreign law firms, and cross-border investors on market entry, tax structuring, Public-Private Partnerships, and international commercial arbitration.',
  },
  {
    q: 'How are your legal fees and retainer agreements structured?',
    a: 'We prioritize complete fee transparency. Depending on the nature of the mandate, we offer milestone-based fixed fees for transactions, structured monthly corporate retainers, or statutory and agreed stage-based billing for complex litigation and arbitration.',
  },
  {
    q: 'Can your Advocates handle urgent injunctions and appellate tax disputes?',
    a: 'Absolutely. Our Dispute Resolution and Tax Law teams regularly appear before the Tax Appeals Tribunal, the Commercial Division of the High Court, the Court of Appeal, and the Supreme Court for urgent interim relief, judicial review, and high-value statutory appeals.',
  },
  {
    q: 'Which industries and sectors does Kirunda & Co. specialize in?',
    a: 'Our 9 specialist practice groups cover Corporate & M&A, Tax Law, Banking & Restructuring, Infrastructure & Construction, Energy & Mining, Science & Technology (FinTech/IP/Data Privacy), Employment, Non-Profit Law, and Commercial Dispute Resolution.',
  },
];

const LEGAL_SERVICE_NODE = {
  '@type': ['LegalService', 'Attorney', 'Organization'],
  '@id': `${SITE_ORIGIN}/#organization`,
  name: FIRM_INFO.name,
  alternateName: FIRM_INFO.shortName,
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}${FIRM_INFO.logoDark}`,
  image: DEFAULT_OG_IMAGE,
  description:
    'Kirunda & Co. Advocates is a leading commercial law firm in Kampala, Uganda serving East Africa and the African continent across Corporate & M&A, Tax Law, Dispute Resolution & Arbitration, AI & Science Technology, Infrastructure/PPPs, and AfCFTA/COMESA regional integration.',
  telephone: FIRM_INFO.phone,
  email: FIRM_INFO.email,
  priceRange: '$$$',
  inLanguage: 'en-UG',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Suite 5, Plots 5-7, Coral Crescent, Kololo',
    addressLocality: 'Kampala',
    addressRegion: 'Central Region',
    postalCode: 'P.O. Box 27108',
    addressCountry: 'UG',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 0.3264,
    longitude: 32.5931,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  ],
  areaServed: [
    { '@type': 'Country', name: 'Uganda' },
    { '@type': 'Country', name: 'Kenya' },
    { '@type': 'Country', name: 'Tanzania' },
    { '@type': 'Country', name: 'Rwanda' },
    { '@type': 'Country', name: 'South Sudan' },
    { '@type': 'Country', name: 'Democratic Republic of the Congo' },
    { '@type': 'Country', name: 'Burundi' },
    { '@type': 'Place', name: 'East African Community (EAC)' },
    { '@type': 'Place', name: 'COMESA' },
    { '@type': 'Place', name: 'African Continental Free Trade Area (AfCFTA)' },
    { '@type': 'Continent', name: 'Africa' },
  ],
  knowsAbout: PRACTICE_AREAS.map((pa) => pa.title),
  sameAs: [FIRM_INFO.social.linkedin, FIRM_INFO.social.twitter],
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${SITE_ORIGIN}/#website`,
  url: SITE_ORIGIN,
  name: FIRM_INFO.name,
  inLanguage: 'en-UG',
  publisher: { '@id': `${SITE_ORIGIN}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_ORIGIN}/thought-leadership?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
};

function buildBreadcrumbs(pathname: string, leafName: string) {
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_ORIGIN,
    },
  ];
  if (pathname !== '/') {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: leafName,
      item: `${SITE_ORIGIN}${pathname}`,
    });
  }
  return {
    '@type': 'BreadcrumbList',
    '@id': `${SITE_ORIGIN}${pathname}#breadcrumb`,
    itemListElement: items,
  };
}

export function getAllIndexableRoutes(): string[] {
  return [
    '/',
    '/about-us',
    '/barristers',
    '/specialties',
    '/international',
    '/thought-leadership',
    '/insights',
    '/apprenticeship-and-clerkship',
    '/contact',
    '/privacy-statement',
    ...PRACTICE_AREAS.map((pa) => `/specialties/${pa.slug}`),
    ...ADVOCATES.map((adv) => `/barristers/${adv.slug}`),
    ...ARTICLES.map((art) => `/insights/${art.slug}`),
  ];
}

export function generateLocalizedSeoMeta(pathname: string): RouteSeoMeta {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '' : cleanPath}`;

  let title = `${FIRM_INFO.name} | Leading Law Firm in Kampala, Uganda & East Africa`;
  let description =
    'Kirunda & Co. Advocates is a leading commercial law firm in Kampala, Uganda serving clients across East Africa and Africa in Corporate & M&A, Tax Law, Dispute Resolution, Arbitration, AI & Technology, and Infrastructure.';
  let keywords =
    'law firm in Uganda, law firm in Kampala, commercial law firm Africa, East Africa law firm, Kirunda & Co. Advocates, corporate lawyers Uganda, tax lawyers East Africa, dispute resolution Africa, arbitration Uganda, AfCFTA legal counsel';
  let ogType: RouteSeoMeta['ogType'] = 'website';
  let ogImage = DEFAULT_OG_IMAGE;
  let ogImageAlt = DEFAULT_OG_IMAGE_ALT;
  let leafName = 'Home';
  let heading = `${FIRM_INFO.name} — Commercial Law Firm in Kampala, Uganda`;
  let bodyParagraphs: string[] = [
    description,
    `Chambers Registry: ${FIRM_INFO.address}. Telephone: ${FIRM_INFO.phone}. Email: ${FIRM_INFO.email}.`,
  ];
  let bodyLinks: { label: string; href: string }[] = [
    { label: 'About Kirunda & Co. Advocates', href: '/about-us' },
    { label: 'Advocates & Legal Counsel', href: '/barristers' },
    { label: 'Legal Practice Areas', href: '/specialties' },
    { label: 'African & Cross-Border Practice', href: '/international' },
    { label: 'Thought Leadership & Chambers Guides', href: '/thought-leadership' },
    { label: 'Chambers Legal Digests', href: '/insights' },
    { label: 'Contact Kampala Chambers', href: '/contact' },
  ];
  const extraNodes: Record<string, unknown>[] = [];

  if (cleanPath === '/') {
    extraNodes.push({
      '@type': 'OfferCatalog',
      '@id': `${SITE_ORIGIN}/#practice-catalog`,
      name: 'Kirunda & Co. Legal Practice Areas Across Africa & East Africa',
      itemListElement: PRACTICE_AREAS.map((pa, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        url: `${SITE_ORIGIN}/specialties/${pa.slug}`,
        itemOffered: {
          '@type': 'Service',
          name: pa.title,
          description: pa.description,
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          areaServed: 'Uganda, East African Community & Africa',
        },
      })),
    });
  } else if (cleanPath === '/about-us') {
    leafName = 'About Us';
    title = `About ${FIRM_INFO.name} | Premier Ugandan & African Law Firm`;
    description =
      'Learn about Kirunda & Co. Advocates—African roots, global perspective, our four vision pillars, and full-service advocacy across Disputes, Advisory, Law & Science Tech, and Tax in Kampala, Uganda.';
    keywords =
      'about Kirunda & Co. Advocates, Kampala commercial law firm, Ugandan advocates, East African legal practice, Kololo law firm';
    heading = `About ${FIRM_INFO.name} — Ugandan & African Commercial Law Firm`;
    bodyParagraphs = [
      description,
      'Founded in Kampala with an East African and continental perspective across Disputes, Corporate Advisory, Science & Technology, Infrastructure, and Tax Law.',
    ];
  } else if (cleanPath === '/barristers') {
    leafName = 'Advocates & Counsel';
    title = 'Advocates & Legal Counsel | Kirunda & Co. Law Firm, Kampala';
    description =
      'Meet our Managing Partner, Special Counsel, Senior Associates, Associates, and Chambers Administration at Kirunda & Co. Advocates in Kampala, Uganda.';
    keywords =
      'Uganda advocates, Kampala lawyers, commercial litigators Uganda, tax counsel Kampala, Robert Kirunda, Kirunda & Co. Advocates team';
    heading = 'Advocates, Special Counsel & Legal Team | Kirunda & Co. Advocates';
    bodyParagraphs = [
      description,
      ...ADVOCATES.map((adv) => `${adv.name} — ${adv.role}: ${adv.practiceAreas.join(', ')}.`),
    ];
    bodyLinks = ADVOCATES.map((adv) => ({
      label: `${adv.name} (${adv.role})`,
      href: `/barristers/${adv.slug}`,
    }));
    extraNodes.push({
      '@type': 'ItemList',
      name: 'Kirunda & Co. Advocates Directory',
      itemListElement: ADVOCATES.map((adv, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Person',
          name: adv.name,
          jobTitle: adv.role,
          url: `${SITE_ORIGIN}/barristers/${adv.slug}`,
          worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
        },
      })),
    });
  } else if (cleanPath.startsWith('/barristers/')) {
    const slug = cleanPath.replace('/barristers/', '');
    const adv = ADVOCATES.find((a) => a.slug === slug);
    if (adv) {
      leafName = adv.name;
      ogType = 'profile';
      ogImage = `${SITE_ORIGIN}${adv.image}`;
      ogImageAlt = `${adv.name} — ${adv.role} at ${FIRM_INFO.name}`;
      title = `${adv.name} — ${adv.role} | ${FIRM_INFO.name}`;
      description = adv.bio.slice(0, 158);
      keywords = `${adv.name}, ${adv.role}, ${adv.practiceAreas.join(', ')}, Kirunda & Co. Advocates, Uganda lawyer`;
      heading = `${adv.name} — ${adv.role}`;
      bodyParagraphs = [
        adv.bio,
        `Practice Areas: ${adv.practiceAreas.join(', ')}.`,
        ...(adv.education.length ? [`Education: ${adv.education.join('; ')}.`] : []),
      ];
      bodyLinks = [
        { label: 'All Advocates & Counsel', href: '/barristers' },
        { label: 'Contact Chambers', href: '/contact' },
      ];
      extraNodes.push(
        {
          '@type': 'ProfilePage',
          '@id': `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          mainEntity: { '@id': `${canonicalUrl}#person` },
        },
        {
          '@type': 'Person',
          '@id': `${canonicalUrl}#person`,
          name: adv.name,
          jobTitle: adv.role,
          description: adv.bio,
          image: `${SITE_ORIGIN}${adv.image}`,
          url: canonicalUrl,
          knowsAbout: adv.practiceAreas,
          memberOf: adv.admissions.map((adm) => ({
            '@type': 'Organization',
            name: adm,
          })),
          alumniOf: adv.education.map((edu) => ({
            '@type': 'EducationalOrganization',
            name: edu,
          })),
          worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
        }
      );
    }
  } else if (cleanPath === '/specialties') {
    leafName = 'Practice Areas';
    title = 'Legal Practice Areas & Advisory | Kirunda & Co. Law Firm';
    description =
      'Explore our 9 specialized practice areas across Tax Law, Science & Technology, Dispute Resolution, Intellectual Property, Corporate Advisory, Construction, PPPs, EAC Integration, and Mediation.';
    keywords =
      'Uganda legal services, tax law Uganda, AI technology law Africa, intellectual property Uganda, construction law FIDIC, infrastructure PPP Africa, mediation arbitration Kampala';
    heading = 'Specialized Legal Practice Areas | Kirunda & Co. Advocates';
    bodyParagraphs = [
      description,
      ...PRACTICE_AREAS.map((pa) => `${pa.title}: ${pa.description}`),
    ];
    bodyLinks = PRACTICE_AREAS.map((pa) => ({
      label: `${pa.title} — Practice Guide`,
      href: `/specialties/${pa.slug}`,
    }));
    extraNodes.push({
      '@type': 'OfferCatalog',
      name: 'Kirunda & Co. Legal Practice Areas',
      itemListElement: PRACTICE_AREAS.map((pa, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        url: `${SITE_ORIGIN}/specialties/${pa.slug}`,
        itemOffered: {
          '@type': 'Service',
          name: pa.title,
          description: pa.description,
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          areaServed: 'Uganda, East African Community & Africa',
        },
      })),
    });
  } else if (cleanPath.startsWith('/specialties/')) {
    const slug = cleanPath.replace('/specialties/', '');
    const pa = PRACTICE_AREAS.find((item) => item.slug === slug);
    if (pa) {
      leafName = pa.title;
      ogImage = `${SITE_ORIGIN}${pa.heroImage}`;
      ogImageAlt = `${pa.title} — ${FIRM_INFO.name}`;
      title = `${pa.title} Lawyers in Uganda, East Africa & Africa | ${FIRM_INFO.name}`;
      description = `${pa.description} Serving clients across Uganda, East African Community (EAC), COMESA, and Africa from Kampala Chambers.`;
      keywords = `${pa.title}, ${pa.title} Uganda, ${pa.title} East Africa, ${pa.title} Africa, ${pa.focusAreas.slice(0, 4).join(', ')}, Kirunda & Co. Advocates`;
      heading = `${pa.title} — Uganda, East Africa & Africa`;
      bodyParagraphs = [
        pa.tagline,
        pa.description,
        `Core Mandate Areas: ${pa.focusAreas.join('; ')}.`,
      ];
      bodyLinks = [
        { label: 'All Practice Areas', href: '/specialties' },
        { label: 'Advocates & Practice Heads', href: '/barristers' },
        { label: `Instruct ${pa.title} Team`, href: '/contact' },
      ];
      extraNodes.push({
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: pa.title,
        serviceType: pa.title,
        description: pa.description,
        url: canonicalUrl,
        image: `${SITE_ORIGIN}${pa.heroImage}`,
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'Uganda' },
          { '@type': 'Place', name: 'East African Community (EAC)' },
          { '@type': 'Place', name: 'COMESA' },
          { '@type': 'Continent', name: 'Africa' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${pa.title} Focus Areas`,
          itemListElement: pa.focusAreas.map((fa, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            itemOffered: {
              '@type': 'Service',
              name: fa,
            },
          })),
        },
      });
    }
  } else if (cleanPath === '/thought-leadership') {
    leafName = 'Thought Leadership';
    title = `African Legal Insights & Chambers Guides | ${FIRM_INFO.name}`;
    description =
      'Chambers & Partners Global Practice Guides, AI governance scholarship, TMT commentary, and African commercial legal research authored by Kirunda & Co. Advocates.';
    keywords =
      'Chambers Global Practice Guides Uganda, AI law Africa, TMT regulation Uganda, East Africa legal publications, Kirunda & Co. thought leadership';
    heading = 'Thought Leadership & Chambers Global Practice Guides';
    bodyParagraphs = [
      description,
      ...THOUGHT_LEADERSHIP_PUBLICATIONS.slice(0, 6).map(
        (pub) => `${pub.title}: ${pub.excerpt}`
      ),
    ];
    extraNodes.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      name: 'Kirunda & Co. Thought Leadership Library',
      hasPart: THOUGHT_LEADERSHIP_PUBLICATIONS.slice(0, 6).map((pub) => ({
        '@type': 'ScholarlyArticle',
        headline: pub.title,
        description: pub.excerpt,
        datePublished: pub.year || '2026',
        author: pub.authors.map((a) => ({ '@type': 'Person', name: a.name })),
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
      })),
    });
  } else if (cleanPath === '/insights') {
    leafName = 'Chambers Digests';
    title = `Chambers Legal Digests & Articles | ${FIRM_INFO.name}`;
    description =
      'Legal briefings, appellate commentaries, and statutory digests across tax, aviation, arbitration, and corporate M&A in East Africa.';
    keywords =
      'Uganda case law analysis, Tax Appeals Tribunal rulings, East African arbitration digest, corporate M&A insights Africa';
    heading = 'Chambers Legal Digests & Articles';
    bodyParagraphs = [
      description,
      ...ARTICLES.map((art) => `${art.title} — ${art.excerpt}`),
    ];
    bodyLinks = ARTICLES.map((art) => ({
      label: art.title,
      href: `/insights/${art.slug}`,
    }));
  } else if (cleanPath.startsWith('/insights/')) {
    const slug = cleanPath.replace('/insights/', '');
    const art = ARTICLES.find((a) => a.slug === slug);
    if (art) {
      leafName = art.title;
      ogType = 'article';
      ogImage = `${SITE_ORIGIN}${art.image}`;
      ogImageAlt = art.title;
      title = `${art.title} | ${FIRM_INFO.name}`;
      description = art.excerpt.slice(0, 158);
      keywords = `${art.category}, ${art.title}, ${art.author}, Kirunda & Co. Advocates, Uganda commercial law`;
      heading = art.title;
      bodyParagraphs = [art.excerpt, ...art.content.slice(0, 4)];
      bodyLinks = [
        { label: 'All Chambers Digests', href: '/insights' },
        { label: art.author, href: `/barristers/${art.authorSlug}` },
      ];
      extraNodes.push({
        '@type': 'ScholarlyArticle',
        headline: art.title,
        description: art.excerpt,
        image: `${SITE_ORIGIN}${art.image}`,
        articleSection: art.category,
        datePublished: art.date,
        author: {
          '@type': 'Person',
          '@id': `${SITE_ORIGIN}/barristers/${art.authorSlug}#person`,
          name: art.author,
          url: `${SITE_ORIGIN}/barristers/${art.authorSlug}`,
        },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        inLanguage: 'en-UG',
      });
    }
  } else if (cleanPath === '/contact') {
    leafName = 'Contact Chambers';
    title = `Contact ${FIRM_INFO.name} | Kampala Law Firm Registry`;
    description =
      'Contact Kirunda & Co. Advocates at Suite 5, Plots 5-7, Coral Crescent, Kololo, Kampala, Uganda (Monday–Friday, 8:00 AM–6:00 PM EAT). Email info@kirundaco.com or call +256 41 4255656.';
    keywords =
      'contact law firm Kampala, Kirunda & Co. Advocates address, info@kirundaco.com, Kololo Kampala lawyers, instruct counsel Uganda';
    heading = `Contact ${FIRM_INFO.name} — Kampala Chambers`;
    bodyParagraphs = [
      description,
      `Postal Address: ${FIRM_INFO.postalAddress}. Direct Line: ${FIRM_INFO.phone}.`,
    ];
  } else if (cleanPath === '/international') {
    leafName = 'International & Regional Practice';
    title = `African & East African Cross-Border Law Firm | ${FIRM_INFO.name}`;
    description =
      'Cross-border trade, foreign direct investment, AfCFTA, COMESA, and EAC treaty compliance, and international arbitral representation across Uganda, East Africa, and Africa.';
    keywords =
      'Africa cross-border law firm, East Africa law firm, AfCFTA lawyers, COMESA trade counsel, EAC treaty compliance, international arbitration Africa, FDI Uganda';
    heading = 'International & Pan-African Cross-Border Legal Practice';
    bodyParagraphs = [
      description,
      'Advising multinational corporations, development finance institutions, sovereign agencies, and foreign instructing solicitors across Uganda, Kenya, Tanzania, Rwanda, and continental Africa.',
    ];
  } else if (cleanPath === '/apprenticeship-and-clerkship') {
    leafName = 'Apprenticeship & Clerkship';
    title = `Apprenticeship & Clerkship Programme | ${FIRM_INFO.name}`;
    description =
      'Structured legal apprenticeship, clerkship mentorship, and courtroom training at Kirunda & Co. Advocates in Kampala, Uganda.';
    keywords =
      'law firm clerkship Uganda, legal apprenticeship Kampala, LDC post-bar clerkship Uganda, Kirunda & Co. careers';
    heading = 'Apprenticeship & Clerkship Programme | Kirunda & Co. Advocates';
    bodyParagraphs = [description];
  } else if (cleanPath === '/privacy-statement') {
    leafName = 'Privacy Statement';
    title = `Privacy & DPPA Compliance Statement | ${FIRM_INFO.name}`;
    description =
      'Kirunda & Co. Advocates compliance statement under the Data Protection and Privacy Act, 2019 (Uganda).';
    keywords =
      'Kirunda & Co. privacy policy, Data Protection and Privacy Act 2019 Uganda, PDPO compliance law firm';
    heading = 'Privacy & Data Protection Statement (Uganda DPPA 2019)';
    bodyParagraphs = [description];
  }

  const webPageNode = {
    '@type': 'WebPage',
    '@id': `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: 'en-UG',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': `${SITE_ORIGIN}/#organization` },
    breadcrumb: { '@id': `${SITE_ORIGIN}${cleanPath}#breadcrumb` },
  };

  return {
    title,
    description,
    keywords,
    canonicalUrl,
    ogType,
    ogImage,
    ogImageAlt,
    heading,
    bodyParagraphs,
    bodyLinks,
    schemaGraph: {
      '@context': 'https://schema.org',
      '@graph': [
        LEGAL_SERVICE_NODE,
        WEBSITE_NODE,
        webPageNode,
        buildBreadcrumbs(cleanPath, leafName),
        ...extraNodes,
      ],
    },
  };
}
