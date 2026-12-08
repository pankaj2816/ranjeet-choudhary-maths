import type { Metadata } from 'next';
import { initialDatabase } from '@/data/initialData';
import ArticleView from '@/components/learn/ArticleView';
import JsonLd from '@/components/seo/JsonLd';
import { pageMeta, pageUrl, assetUrl, breadcrumbJsonLd, SITE_URL } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return (initialDatabase.articles || []).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = (initialDatabase.articles || []).find((x) => x.slug === slug);
  if (!a) return { title: 'Article | Ranjeet Choudhary Sir' };
  return pageMeta(`/articles/${a.slug}`, `${a.title} | Ranjeet Sir Maths`, a.summary, {
    openGraph: { type: 'article', publishedTime: a.date },
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = (initialDatabase.articles || []).find((x) => x.slug === slug);
  return (
    <>
      {a && (
        <JsonLd
          data={[
            {
              '@type': 'Article',
              headline: a.title,
              description: a.summary,
              image: assetUrl(a.image),
              url: pageUrl(`/articles/${a.slug}`),
              datePublished: a.date,
              dateModified: a.date,
              inLanguage: ['en-IN', 'hi-IN'],
              keywords: a.tags.join(', '),
              author: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
              publisher: { '@id': `${SITE_URL}/#ranjeet-choudhary` },
              mainEntityOfPage: pageUrl(`/articles/${a.slug}`),
            },
            breadcrumbJsonLd([['Articles', '/articles'], [a.title, `/articles/${a.slug}`]]),
          ]}
        />
      )}
      <ArticleView slug={slug} />
    </>
  );
}
