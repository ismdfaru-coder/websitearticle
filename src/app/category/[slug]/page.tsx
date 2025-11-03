import { notFound } from 'next/navigation';
import { articles, categories } from '@/lib/data';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ArticleCard } from '@/components/article-card';

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categories.find((c) => c.slug === params.slug);
  if (!category) {
    notFound();
  }

  const categoryArticles = articles.filter(
    (a) => a.category.slug === params.slug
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
