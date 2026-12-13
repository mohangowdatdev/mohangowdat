export const SITE = {
  url: 'https://mohangowdat.com',
  name: 'Mohan Gowda T',
  shortName: 'MGT',
  role: 'Data and AI architect',
  tagline: 'The data and context layer enterprise AI runs on.',
  position: 'I build the data and context layer enterprise AI runs on: governed, affordable and production-grade.',
  wayIn:
    'I make Microsoft data estates AI-ready, from Synapse-era pipelines to a governed Fabric or Databricks foundation that Copilot and agents can actually use.',
  description:
    'Mohan Gowda T builds the data and context layer enterprise AI runs on: AI-ready data, context layers for agents, cost control and governance. Fixed-fee advisory, never hourly.',
  email: 'hello@mohangowdat.com',
  city: 'Bangalore',
  region: 'Karnataka',
  country: 'India',
  countryCode: 'IN',
  timezone: 'IST (UTC+05:30)',
  advisory: 'Open for advisory work',
  locale: 'en_GB',
  github: 'https://github.com/mohangowdatdev',
  linkedin: 'https://www.linkedin.com/in/mohangowdat',
  /** Date the content was last reviewed against the sources. Shown in footers. */
  reviewed: '2026-12-13',
  /** First published version of this site's thesis. */
  thesisVersion: '1.1',
};

export const NAV = [
  { href: '/practice', label: 'Practice' },
  { href: '/thesis', label: 'Thesis' },
  { href: '/work', label: 'Work' },
  { href: '/notes', label: 'Notes' },
  { href: '/about', label: 'About' },
  { href: '/resume', label: 'Résumé' },
] as const;

export const FOOTER_NAV = [
  {
    title: 'Practice',
    links: [
      { href: '/practice', label: 'Overview' },
      { href: '/practice/ai-ready-data', label: 'AI-ready data foundations' },
      { href: '/practice/context-layer', label: 'Context layers for agents' },
      { href: '/practice/data-ai-cost-control', label: 'Data and AI cost control' },
      { href: '/practice/ai-governance', label: 'AI governance engineering' },
      { href: '/practice/fractional-data-leadership', label: 'Fractional data leadership' },
    ],
  },
  {
    title: 'Read',
    links: [
      { href: '/thesis', label: 'The thesis' },
      { href: '/notes', label: 'Field notes' },
      { href: '/glossary', label: 'Glossary' },
      { href: '/readiness', label: 'AI-readiness check' },
      { href: '/rss.xml', label: 'RSS feed' },
    ],
  },
  {
    title: 'Mohan',
    links: [
      { href: '/about', label: 'About' },
      { href: '/work', label: 'Work' },
      { href: '/resume', label: 'Résumé' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];

export const fmtDate = (d: Date | string, style: 'long' | 'short' | 'month' = 'long') => {
  const date = typeof d === 'string' ? new Date(d) : d;
  const opts: Intl.DateTimeFormatOptions =
    style === 'long'
      ? { day: 'numeric', month: 'long', year: 'numeric' }
      : style === 'short'
        ? { day: 'numeric', month: 'short', year: 'numeric' }
        : { month: 'long', year: 'numeric' };
  return new Intl.DateTimeFormat('en-GB', { ...opts, timeZone: 'UTC' }).format(date);
};

export const isoDate = (d: Date | string) => (typeof d === 'string' ? new Date(d) : d).toISOString().slice(0, 10);
