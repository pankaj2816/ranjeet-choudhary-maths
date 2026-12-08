import type { Metadata } from 'next';
import { pageMeta, pageUrl, breadcrumbJsonLd, SITE_URL } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import { CLASS_LIST } from '@/lib/classes';
import ClassPage from '@/components/classes/ClassPage';

export const metadata: Metadata = pageMeta('/class-12', 'Class 12 Maths Notes, Papers & Solutions | Ranjeet Choudhary Sir', 'Free Class 12 Maths notes, formula sheets, test papers and solutions by Ranjeet Choudhary Sir. Matrices, Integrals, Vectors, Probability.');

export default function Class12Page() {
  const info = CLASS_LIST.find((c) => c.grade === '12')!;
  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'CollectionPage',
            name: 'Class 12 Maths',
            url: pageUrl('/class-12'),
            description: 'Class 12 Maths notes, formula sheets, question papers and solutions by Ranjeet Choudhary Sir.',
            educationalLevel: 'Class 12',
            about: info.chapters.map((c) => ({ '@type': 'Thing', name: c.name })),
            author: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
          },
          breadcrumbJsonLd([['Class 12 Maths', '/class-12']]),
        ]}
      />
      <ClassPage grade="12" />
    </>
  );
}
