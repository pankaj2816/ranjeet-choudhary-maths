import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/solutions', 'Maths Solutions & Answer Keys | Ranjeet Choudhary Sir', 'Step-by-step worked solutions and answer keys for Class 10, 11 and 12 Maths test papers by Ranjeet Choudhary Sir. Free to read and download as PDF.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
