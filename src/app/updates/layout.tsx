import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/updates', 'Notice Board: Maths Tests & Class Updates | Ranjeet Choudhary Sir', 'Latest notices from Ranjeet Choudhary Sir: test dates, assignments, revision sessions and new study material for Class 9 to 12 Maths.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
