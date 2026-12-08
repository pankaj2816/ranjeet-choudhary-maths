import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import type { ReactNode } from 'react';

export const metadata: Metadata = pageMeta('/contact', 'Contact Ranjeet Choudhary Sir | Maths Teacher, Alwar & Deeg', 'Contact Ranjeet Choudhary Sir, Maths teacher in Alwar and Deeg (Rajasthan), for doubts, notes, question papers and exam guidance. Email, phone and WhatsApp.');

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
