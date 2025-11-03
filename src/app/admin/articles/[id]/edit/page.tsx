'use client';

import { useParams, notFound, useRouter } from 'next/navigation';
import { useDataStore } from '@/hooks/use-data-store.tsx';
import { ArticleForm } from '../../_components/article-form';
import { useEffect, useState } from 'react';
import type { Article } from '@/lib/types';

export default function EditArticlePage() {
  const params = useParams();
  const { articles, getArticleById } = useDataStore();
  const [article, setArticle] = useState<Article | undefined>(undefined);
  const router = useRouter();

  const id = typeof params.id === 'string' ? params.id : '';

  useEffect(() => {
    if (id) {
      const foundArticle = getArticleById(id);
      if (foundArticle) {
        setArticle(foundArticle);
      } else {
        // We need to wait for the store to potentially initialize
        // A simple check after a short delay
        setTimeout(() => {
          const foundArticle = getArticleById(id);
          if(foundArticle) {
            setArticle(foundArticle)
          } else {
             notFound();
          }
        }, 100)
      }
    }
  }, [id, getArticleById, articles, router]);

  if (!article) {
    // You can render a loading state here
    return <div>Loading...</div>;
  }

  return (
    <main className="p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-3xl font-bold">Edit Article</h1>
        <p className="text-muted-foreground">
          Update the details for your article.
        </p>
        <div className="mt-8">
          <ArticleForm article={article} />
        </div>
      </div>
    </main>
  );
}
