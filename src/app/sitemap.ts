import type { MetadataRoute } from 'next';
import { initialDatabase } from '@/data/initialData';
import { pageUrl } from '@/lib/seo';

export const dynamic = 'force-static';

type Entry = { path: string; priority: number; freq: 'daily' | 'weekly' | 'monthly'; lastModified?: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const db = initialDatabase;
  const latest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().pop();
  const entries: Entry[] = [
    { path: '', priority: 1, freq: 'weekly' },
    ...['/class-9', '/class-10', '/class-11', '/class-12'].map((p) => ({ path: p, priority: 0.9, freq: 'weekly' as const })),
    { path: '/about', priority: 0.8, freq: 'monthly' },
    { path: '/study-materials', priority: 0.8, freq: 'weekly', lastModified: latest(db.studyMaterials.map((m) => m.uploadDate)) },
    { path: '/question-papers', priority: 0.8, freq: 'weekly', lastModified: latest(db.questionPapers.map((q) => q.uploadDate)) },
    { path: '/solutions', priority: 0.8, freq: 'weekly', lastModified: latest(db.solutions.map((s) => s.uploadDate)) },
    { path: '/notes', priority: 0.8, freq: 'weekly' },
    { path: '/updates', priority: 0.7, freq: 'daily', lastModified: latest(db.updates.map((u) => u.date)) },
    { path: '/subjects', priority: 0.6, freq: 'monthly' },
    { path: '/articles', priority: 0.6, freq: 'monthly' },
    { path: '/videos', priority: 0.6, freq: 'weekly' },
    { path: '/contact', priority: 0.6, freq: 'monthly' },
    { path: '/site-map', priority: 0.3, freq: 'monthly' },
    ...(db.conceptNotes || []).filter((n) => n.isPublished).map((n) => ({ path: `/notes/${n.slug}`, priority: 0.7, freq: 'monthly' as const, lastModified: n.updatedDate })),
    ...(db.articles || []).filter((a) => a.isPublished).map((a) => ({ path: `/articles/${a.slug}`, priority: 0.5, freq: 'monthly' as const, lastModified: a.date })),
  ];
  return entries.map((e) => ({
    url: pageUrl(e.path),
    changeFrequency: e.freq,
    priority: e.priority,
    ...(e.lastModified ? { lastModified: e.lastModified } : {}),
  }));
}
