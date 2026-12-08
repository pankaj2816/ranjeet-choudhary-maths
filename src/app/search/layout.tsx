import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/search', 'Search | Ranjeet Choudhary Sir Maths', 'Search Maths notes, question papers, solutions and notices on Ranjeet Choudhary Sir’s website.', {
  robots: { index: false, follow: true },
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
