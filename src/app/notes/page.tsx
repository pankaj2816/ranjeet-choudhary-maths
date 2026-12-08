import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { QueryParamsBoundary } from '@/lib/queryParams';
import NotesHub from '@/components/learn/NotesHub';

export const metadata: Metadata = pageMeta('/notes', 'Maths Concept Notes: Class 9, 10, 11 & 12 | Ranjeet Choudhary Sir', 'Free, concept-first Maths notes for Class 9, 10, 11 and 12 (NCERT, CBSE, RBSE) in English and Hindi, with worked examples and common mistakes.');

export default function NotesPage() {
  return (
    <QueryParamsBoundary>
      <NotesHub />
    </QueryParamsBoundary>
  );
}
