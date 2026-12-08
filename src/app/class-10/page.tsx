import type { Metadata } from 'next';
import { pageMeta, pageUrl, breadcrumbJsonLd, SITE_URL } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import { CLASS_LIST } from '@/lib/classes';
import ClassPage from '@/components/classes/ClassPage';

export const metadata: Metadata = pageMeta('/class-10', 'Class 10 Maths Notes, Papers & Solutions | Ranjeet Choudhary Sir', 'Free Class 10 Maths notes, formula sheets, test papers and solutions by Ranjeet Choudhary Sir. Quadratic Equations, AP, Trigonometry, Probability.');

export default function Class10Page() {
  const info = CLASS_LIST.find((c) => c.grade === '10')!;
  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'CollectionPage',
            name: 'Class 10 Maths',
            url: pageUrl('/class-10'),
            description: 'Class 10 Maths notes, formula sheets, question papers and solutions by Ranjeet Choudhary Sir.',
            educationalLevel: 'Class 10',
            about: info.chapters.map((c) => ({ '@type': 'Thing', name: c.name })),
            author: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
          },
          breadcrumbJsonLd([['Class 10 Maths', '/class-10']]),
        ]}
      />
      <ClassPage grade="10" />
    </>
  );
}
