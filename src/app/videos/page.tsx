import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import { QueryParamsBoundary } from '@/lib/queryParams';
import PracticalsHub from '@/components/practicals/PracticalsHub';

export const metadata: Metadata = pageMeta('/videos', 'Maths Video Lessons | Ranjeet Choudhary Sir', 'Maths video lessons by Ranjeet Choudhary Sir: worked examples, chapter explanations and exam tips for Class 9, 10, 11 and 12.');

export default function VideosPage() {
  return (
    <QueryParamsBoundary>
      <PracticalsHub />
    </QueryParamsBoundary>
  );
}
