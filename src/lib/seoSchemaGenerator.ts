import { ADVOCATES, ARTICLES, FIRM_INFO, PRACTICE_AREAS } from '../data/firmData';
import { THOUGHT_LEADERSHIP_PUBLICATIONS } from '../data/thoughtLeadership';

export const SITE_ORIGIN = 'https://kirundaco.com';

export interface RouteSeoMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType: 'website' | 'profile' | 'article';
  schemaGraph: Record<string, unknown>;
}

const LEGAL_SERVICE_NODE = {
  '@type': ['LegalService', 'Organization'],
  '@id': `${SITE_ORIGIN}/#organization`,
  name: FIRM_INFO.name,
  alternateName: FIRM_INFO.shortName,
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}${FIRM_INFO.logoDark}`,
  image: `${SITE_ORIGIN}/images/editorial/chambers-kampala-reception.jpg`,
  description:
    'Premier Ugandan commercial law firm providing strategic legal counsel, tax law, dispute resolution, AI & science technology advisory, and East African regional integration services.',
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
    { '@type': 'Place', name: 'East African Community' },
  ],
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

export function generateLocalizedSeoMeta(pathname: string): RouteSeoMeta {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '' : cleanPath}`;

  let title = `${FIRM_INFO.name} – Commercial Law & Dispute Resolution in Kampala, Uganda`;
  let description =
    'Kirunda & Co. Advocates is a premier Ugandan commercial law firm providing tax law expertise, dispute resolution, AI & science tech advisory, corporate M&A, and East African regional counsel.';
  let ogType: RouteSeoMeta['ogType'] = 'website';
  let leafName = 'Home';
  const extraNodes: Record<string, unknown>[] = [];

  if (cleanPath === '/about-us') {
    leafName = 'About Us';
    title = `About Chambers | ${FIRM_INFO.name} — Kololo, Kampala`;
    description =
      'Learn about Kirunda & Co. Advocates—African roots, global perspective, our four vision pillars, service range across Disputes, Advisory, Law & Science Tech, and Tax in Kampala, Uganda.';
  } else if (cleanPath === '/barristers') {
    leafName = 'Advocates & Counsel';
    title = `Advocates & Counsel | ${FIRM_INFO.name}`;
    description =
      'Meet our Managing Partner, Special Counsel, Senior Associates, Associates, and Chambers Administration in Kampala, Uganda.';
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
      title = `${adv.name} (${adv.role}) | ${FIRM_INFO.name}`;
      description = adv.bio.slice(0, 158);
      extraNodes.push({
        '@type': 'Person',
        '@id': `${canonicalUrl}#person`,
        name: adv.name,
        jobTitle: adv.role,
        description: adv.bio,
        image: `${SITE_ORIGIN}${adv.image}`,
        url: canonicalUrl,
        knowsAbout: adv.practiceAreas,
        alumniOf: adv.education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu,
        })),
        worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
      });
    }
  } else if (cleanPath === '/specialties') {
    leafName = 'Practice Areas';
    title = `Practice Areas & Disciplines | ${FIRM_INFO.name}`;
    description =
      'Explore our 9 specialized practice areas across Tax Law, Science & Technology, Dispute Resolution, Intellectual Property, Corporate Advisory, Construction, PPPs, EAC Integration, and Mediation.';
    extraNodes.push({
      '@type': 'OfferCatalog',
      name: 'Kirunda & Co. Legal Practice Areas',
      itemListElement: PRACTICE_AREAS.map((pa, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Service',
          name: pa.title,
          description: pa.description,
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          areaServed: 'Uganda & East African Community',
        },
      })),
    });
  } else if (cleanPath === '/thought-leadership') {
    leafName = 'Thought Leadership';
    title = `Thought Leadership & Chambers Publications | ${FIRM_INFO.name}`;
    description =
      'Chambers & Partners Global Practice Guides, AI governance scholarship, TMT commentary, and East African legal digests authored by Kirunda & Co. Advocates.';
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
  } else if (cleanPath.startsWith('/insights/')) {
    const slug = cleanPath.replace('/insights/', '');
    const art = ARTICLES.find((a) => a.slug === slug);
    if (art) {
      leafName = art.title;
      ogType = 'article';
      title = `${art.title} | ${FIRM_INFO.name}`;
      description = art.excerpt.slice(0, 158);
      extraNodes.push({
        '@type': 'ScholarlyArticle',
        headline: art.title,
        description: art.excerpt,
        articleSection: art.category,
        datePublished: art.date,
        author: { '@type': 'Person', name: art.author },
        publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        inLanguage: 'en-UG',
      });
    }
  } else if (cleanPath === '/contact') {
    leafName = 'Contact & Client Intake';
    title = `Contact, Intake & Fee Estimator | ${FIRM_INFO.name}`;
    description =
      'Contact Kirunda & Co. Advocates at Suite 5, Plots 5-7, Coral Crescent, Kololo, Kampala, Uganda. Complete automated client intake or estimate standard service fees.';
  } else if (cleanPath === '/international') {
    leafName = 'International & Regional Practice';
    title = `East African Regional Integration Practice | ${FIRM_INFO.name}`;
    description =
      'Cross-border trade, foreign direct investment, COMESA/EAC treaty compliance, and international arbitral representation across East Africa.';
  } else if (cleanPath === '/apprenticeship-and-clerkship') {
    leafName = 'Apprenticeship & Clerkship';
    title = `Apprenticeship & Clerkship Programme | ${FIRM_INFO.name}`;
    description =
      'Bar mentorship, courtroom training, and Voices from Past Interns at Kirunda & Co. Advocates in Kampala, Uganda.';
  } else if (cleanPath === '/privacy-statement') {
    leafName = 'Privacy Statement';
    title = `Privacy & DPPA Compliance Statement | ${FIRM_INFO.name}`;
    description =
      'Kirunda & Co. Advocates compliance statement under the Data Protection and Privacy Act, 2019 (Uganda).';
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
    canonicalUrl,
    ogType,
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
