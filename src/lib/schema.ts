import { SITE } from '@/data/site';
import { AREAS } from '@/data/practice';

/** Shared JSON-LD entities, referenced by @id from every page's graph. */
export const ids = {
  person: `${SITE.url}/#person`,
  site: `${SITE.url}/#website`,
  practice: `${SITE.url}/#practice`,
};

export const personNode = (image?: string) => ({
  '@type': 'Person',
  '@id': ids.person,
  name: SITE.name,
  givenName: 'Mohan Gowda',
  familyName: 'T',
  url: SITE.url,
  ...(image ? { image } : {}),
  jobTitle: SITE.role,
  description: SITE.position,
  email: `mailto:${SITE.email}`,
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.countryCode },
  homeLocation: { '@type': 'Place', name: `${SITE.city}, ${SITE.country}` },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Visvesvaraya Technological University' },
  knowsLanguage: ['en'],
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    'AI-ready data',
    'Context layers for AI agents',
    'Semantic layers',
    'Microsoft Fabric',
    'Azure Databricks',
    'Azure Data Factory',
    'Azure Synapse Analytics',
    'Synapse to Fabric migration',
    'Lakehouse architecture',
    'Medallion architecture',
    'Delta Lake',
    'Apache Iceberg',
    'Snowflake',
    'Model Context Protocol',
    'Retrieval-augmented generation',
    'Data and AI cost control (FinOps)',
    'AI governance',
    'EU AI Act',
    'Data lineage',
    'Power BI semantic models',
  ],
});

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': ids.site,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: 'en-GB',
  publisher: { '@id': ids.person },
  author: { '@id': ids.person },
});

export const practiceNode = () => ({
  '@type': 'ProfessionalService',
  '@id': ids.practice,
  name: `${SITE.name}: data and context layer advisory`,
  url: `${SITE.url}/practice`,
  description:
    'Independent advisory on the data and context layer enterprise AI runs on: AI-ready data foundations, context layers for agents, data and AI cost control, AI governance engineering and fractional data leadership. Advisory opening 2028.',
  founder: { '@id': ids.person },
  employee: { '@id': ids.person },
  email: SITE.email,
  address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.countryCode },
  areaServed: [
    { '@type': 'Place', name: 'United Kingdom' },
    { '@type': 'Place', name: 'European Union' },
    { '@type': 'Place', name: 'United States' },
  ],
  knowsAbout: AREAS.map((a) => a.name),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Practice areas',
    itemListElement: AREAS.map((a) => ({
      '@type': 'Offer',
      availabilityStarts: '2028-01-01',
      itemOffered: { '@type': 'Service', name: a.name, description: a.summary, url: `${SITE.url}/practice/${a.slug}` },
    })),
  },
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: t.name,
    item: `${SITE.url}${t.path === '/' ? '' : t.path}`,
  })),
});

export const faqNode = (items: { q: string; a: string }[], url: string) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
