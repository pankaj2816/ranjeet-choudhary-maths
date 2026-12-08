import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/question-papers', 'Maths Question Papers: Class 9–12 & JEE Main | Ranjeet Choudhary Sir', 'Free Maths question papers: unit tests, periodic tests, board mock tests and JEE Main DPPs for Class 9, 10, 11 and 12, with worked solutions.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
