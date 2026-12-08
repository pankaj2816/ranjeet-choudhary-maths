import type { Metadata } from 'next';
import { initialDatabase } from '@/data/initialData';
import NoteView from '@/components/learn/NoteView';
import JsonLd from '@/components/seo/JsonLd';
import { pageMeta, pageUrl, breadcrumbJsonLd, SITE_URL } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return (initialDatabase.conceptNotes || []).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const note = (initialDatabase.conceptNotes || []).find((n) => n.slug === slug);
  if (!note) return { title: 'Concept note | Ranjeet Choudhary Sir' };
  return pageMeta(
    `/notes/${note.slug}`,
    `${note.title}: Class ${note.grade} Maths Notes | Ranjeet Sir`,
    `Class ${note.grade} Maths: ${note.summary}`,
    { openGraph: { type: 'article' } },
  );
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = (initialDatabase.conceptNotes || []).find((n) => n.slug === slug);
  return (
    <>
      {note && (
        <JsonLd
          data={[
            {
              '@type': 'LearningResource',
              name: `${note.title} (Class ${note.grade} Maths)`,
              description: note.summary,
              url: pageUrl(`/notes/${note.slug}`),
              learningResourceType: 'Concept note',
              educationalLevel: `Class ${note.grade}`,
              educationalAlignment: { '@type': 'AlignmentObject', educationalFramework: 'NCERT', targetName: `Class ${note.grade} Mathematics, Chapter ${note.chapter}: ${note.title}` },
              about: { '@type': 'Thing', name: note.title },
              inLanguage: ['en-IN', 'hi-IN'],
              isAccessibleForFree: true,
              dateModified: note.updatedDate,
              author: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
            },
            breadcrumbJsonLd([['Concept notes', '/notes'], [`Class ${note.grade}: ${note.title}`, `/notes/${note.slug}`]]),
          ]}
        />
      )}
      <NoteView slug={slug} />
    </>
  );
}
