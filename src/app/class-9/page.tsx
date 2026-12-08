import type { Metadata } from 'next';
import { pageMeta, pageUrl, breadcrumbJsonLd, SITE_URL } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import { CLASS_LIST } from '@/lib/classes';
import ClassPage from '@/components/classes/ClassPage';

export const metadata: Metadata = pageMeta('/class-9', 'Class 9 Maths Notes, Papers & Solutions | Ranjeet Choudhary Sir', 'Free Class 9 Maths notes, formula sheets, test papers and solutions by Ranjeet Choudhary Sir. Number Systems, Polynomials, Triangles, Heron’s Formula.');

export default function Class9Page() {
  const info = CLASS_LIST.find((c) => c.grade === '9')!;
  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'CollectionPage',
            name: 'Class 9 Maths',
            url: pageUrl('/class-9'),
            description: 'Class 9 Maths notes, formula sheets, question papers and solutions by Ranjeet Choudhary Sir.',
            educationalLevel: 'Class 9',
            about: info.chapters.map((c) => ({ '@type': 'Thing', name: c.name })),
            author: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
          },
          breadcrumbJsonLd([['Class 9 Maths', '/class-9']]),
        ]}
      />
      <ClassPage grade="9" />
    </>
  );
}
