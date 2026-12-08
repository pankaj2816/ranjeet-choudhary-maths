import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/subjects', 'Maths Syllabus: Algebra, Calculus & More | Ranjeet Choudhary Sir', 'How Ranjeet Choudhary Sir teaches Algebra, Calculus, Geometry & Trigonometry and Statistics & Probability for Class 9 to 12, Boards and JEE Main.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
