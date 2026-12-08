import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const base = process.env.GITHUB_ACTIONS === 'true' ? '/ranjeet-choudhary-maths' : '';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ranjeet Choudhary Sir Maths',
    short_name: 'Ranjeet Sir Maths',
    description: 'Maths notes, question papers and solutions for Class 9, 10, 11 and 12.',
    start_url: `${base}/`,
    scope: `${base}/`,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f766e',
    lang: 'en-IN',
    icons: [
      { src: `${base}/icon.png`, sizes: '512x512', type: 'image/png' },
      { src: `${base}/apple-icon.png`, sizes: '180x180', type: 'image/png' },
    ],
  };
}
