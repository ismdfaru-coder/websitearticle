'use client';

import { useParams, notFound } from 'next/navigation';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ArticleCard } from '@/components/article-card';
import { useDataStore } from '@/hooks/use-data-store.tsx';

export default function CategoryPage() {
  const params = useParams();
  const { articles, categories } = useDataStore();
  const slug = typeof params.slug === 'string' ? params.slug : '';

  const category = categories.find((c) => c.slug === slug);
  
  if (!category) {
    // To handle race condition where categories might not be loaded yet.
     setTimeout(() => {
        if (!categories.find((c) => c.slug === slug)) {
            notFound();
        }
    }, 100);
    return <div>Loading category...</div>;
  }

  const categoryArticles = articles.filter(
    (a) => a.category.slug === slug
  );

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <header className="mb-12 text-center">
            <h1 className="font-headline text-5xl font-bold">
              Category: {category.name}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              {`Browsing ${categoryArticles.length} article(s) in the "${category.name}" category.`}
            </p>
          </header>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {categoryArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
