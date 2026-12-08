import type { Metadata } from 'next';
import { initialDatabase } from '@/data/initialData';

/** Public address of the site (GitHub Pages). Change here if a custom domain is added. */
export const SITE_URL = 'https://pankaj2816.github.io/ranjeet-choudhary-maths';
export const SITE_NAME = 'Ranjeet Choudhary Sir Maths';
export const TEACHER = 'Ranjeet Choudhary Sir';

/** Absolute URL for a page path such as '/about' (always ends with a slash, like the exported pages). */
export const pageUrl = (path = '') => `${SITE_URL}${path.replace(/\/$/, '')}/`;

/** The link-preview image (app/opengraph-image.png), repeated on every page that sets its own Open Graph text. */
const SHARE_IMAGE = {
  url: `${SITE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: 'Ranjeet Choudhary Sir, Mathematics teacher, Class 9, 10, 11 & 12',
};

/** Absolute URL for a file under public/, such as '/images/ranjeet-photo.jpg'. */
export const assetUrl = (path: string) => `${SITE_URL}${path}`;

/**
 * Metadata for one page: title, description, canonical address, and the
 * Open Graph / Twitter text used when the link is shared or shown in Google.
 */
export function pageMeta(path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  const url = pageUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [SHARE_IMAGE],
      ...(extra.openGraph || {}),
    },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
    ...Object.fromEntries(Object.entries(extra).filter(([k]) => k !== 'openGraph')),
  };
}

const settings = initialDatabase.settings;

/** The teacher, as structured data for search engines (schema.org Person). */
export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#ranjeet-choudhary`,
    name: 'Ranjeet Choudhary',
    alternateName: ['Ranjeet Choudhary Sir', 'Ranjeet Sir', 'रणजीत चौधरी'],
    jobTitle: 'Mathematics Teacher',
    description: settings.bioShort,
    url: pageUrl('/about'),
    image: assetUrl('/images/ranjeet-photo.jpg'),
    email: `mailto:${settings.email}`,
    telephone: settings.phone,
    knowsLanguage: ['en', 'hi'],
    knowsAbout: ['Mathematics', 'Algebra', 'Calculus', 'Trigonometry', 'Geometry', 'Probability', 'Statistics', 'CBSE Mathematics', 'RBSE Mathematics', 'JEE Main Mathematics'],
    hasCredential: ['B.Sc.', 'B.Ed.', 'M.Sc. Mathematics'].map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
    worksFor: (settings.coachingCenters || []).map((c) => ({
      '@type': 'EducationalOrganization',
      name: c.name,
      address: { '@type': 'PostalAddress', addressLocality: c.location, addressRegion: 'Rajasthan', addressCountry: 'IN' },
    })),
  };
}

/** Breadcrumb trail as structured data. items: [name, path][] starting after Home. */
export function breadcrumbJsonLd(items: [string, string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', ''] as [string, string], ...items].map(([name, path], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: pageUrl(path),
    })),
  };
}
