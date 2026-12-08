import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import ArticlesHub from '@/components/learn/ArticlesHub';

export const metadata: Metadata = pageMeta('/articles', 'Maths Articles for Students | Ranjeet Choudhary Sir', 'Short illustrated maths articles that link the syllabus to everyday life: π, heights with trigonometry, compound interest, probability and Fibonacci.');

export default function ArticlesPage() {
  return <ArticlesHub />;
}
