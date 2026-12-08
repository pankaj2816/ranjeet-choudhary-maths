import type { Metadata } from 'next';
import { pageMeta, pageUrl, breadcrumbJsonLd, SITE_URL } from '@/lib/seo';
import JsonLd from '@/components/seo/JsonLd';
import { CLASS_LIST } from '@/lib/classes';
import ClassPage from '@/components/classes/ClassPage';

export const metadata: Metadata = pageMeta('/class-11', 'Class 11 Maths Notes, Papers & Solutions | Ranjeet Choudhary Sir', 'Free Class 11 Maths notes, formula sheets, test papers and solutions by Ranjeet Choudhary Sir. Trigonometry, Sequences, Permutations, Limits.');

export default function Class11Page() {
  const info = CLASS_LIST.find((c) => c.grade === '11')!;
  return (
    <>
      <JsonLd
        data={[
          {
            '@type': 'CollectionPage',
            name: 'Class 11 Maths',
            url: pageUrl('/class-11'),
            description: 'Class 11 Maths notes, formula sheets, question papers and solutions by Ranjeet Choudhary Sir.',
            educationalLevel: 'Class 11',
            about: info.chapters.map((c) => ({ '@type': 'Thing', name: c.name })),
            author: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
          },
          breadcrumbJsonLd([['Class 11 Maths', '/class-11']]),
        ]}
      />
      <ClassPage grade="11" />
    </>
  );
}
