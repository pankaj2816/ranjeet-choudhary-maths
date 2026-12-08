import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/about', 'About Ranjeet Choudhary Sir | M.Sc. Maths, B.Ed. | Maths Teacher', 'Ranjeet Choudhary Sir (B.Sc., B.Ed., M.Sc. Mathematics) has 8+ years of experience teaching Class 9 to 12 Maths at schools in Alwar and Deeg, Rajasthan.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
