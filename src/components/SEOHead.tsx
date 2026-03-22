import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  publishedDate?: string;
  jsonLd?: Record<string, unknown>;
}

const SITE_URL = 'https://mohangowdat.lovable.app';
const SITE_NAME = 'Mohan Gowda T.';
const DEFAULT_IMAGE = '/og-image.jpg';

export const SEOHead = ({ 
  title, 
  description, 
  path = '', 
  image = DEFAULT_IMAGE,
  type = 'website',
  publishedDate,
  jsonLd,
}: SEOHeadProps) => {
  const fullUrl = `${SITE_URL}${path}`;
  const fullTitle = title.length > 55 ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  const baseJsonLd = {
    '@context': 'https://schema.org',
    '@type': type === 'article' ? 'Article' : 'WebPage',
    name: fullTitle,
    description,
    url: fullUrl,
    ...(type === 'article' && publishedDate ? { datePublished: publishedDate } : {}),
    author: {
      '@type': 'Person',
      name: 'Mohan Gowda T.',
      jobTitle: 'Lead Data Engineer',
      url: SITE_URL,
    },
    ...(jsonLd || {}),
  };

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {/* JSON-LD */}
      <script type="application/ld+json">{JSON.stringify(baseJsonLd)}</script>
    </Helmet>
  );
};
