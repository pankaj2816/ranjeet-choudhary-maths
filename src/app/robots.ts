import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

/**
 * robots.txt. Note: on a GitHub Pages project site this file is served at
 * /ranjeet-choudhary-maths/robots.txt; search engines read robots.txt only
 * from the root of a domain, so it takes full effect once the site has its
 * own domain. The teacher area also carries a "noindex" tag, which works
 * everywhere.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/ranjeet-choudhary-maths/admin/', '/admin/'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
