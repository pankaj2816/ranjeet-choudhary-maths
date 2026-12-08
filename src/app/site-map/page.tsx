import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import SiteMapView from '@/components/learn/SiteMapView';

export const metadata: Metadata = pageMeta('/site-map', 'Site Map | Ranjeet Choudhary Sir Maths', 'All pages on Ranjeet Choudhary Sir’s Maths website: Class 9 to 12 pages, concept notes, question papers, solutions, articles and contact.');

export default function SiteMapPage() {
  return <SiteMapView />;
}
