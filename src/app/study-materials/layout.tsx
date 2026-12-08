import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/study-materials', 'Free Maths Notes & Formula Sheets PDF | Ranjeet Choudhary Sir', 'Download free Maths chapter notes, formula sheets, important questions, worksheets and solved examples for Class 9 to 12 as PDF.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
