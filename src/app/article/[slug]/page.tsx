import { notFound } from 'next/navigation';
import Image from 'next/image';
import { articles } from '@/lib/data';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }
  
  const readingTime = Math.ceil(article.content.split(' ').length / 200);

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <article>
          <header className="py-12">
            <div className="container mx-auto max-w-4xl px-4 text-center">
              <Badge asChild>
                <Link href={`/category/${article.category.slug}`}>{article.category.name}</Link>
              </Badge>
              <h1 className="mt-4 font-headline text-4xl font-bold md:text-6xl">
                {article.title}
              </h1>
              <div className="mt-6 flex items-center justify-center gap-4">
                <Image
                  src={article.author.avatarUrl}
                  alt={article.author.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">{article.author.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {article.publishedAt} &middot; {readingTime} min read
                  </p>
                </div>
              </div>
            </div>
          </header>

          <div className="container mx-auto max-w-4xl px-4">
            <div className="relative mb-12 aspect-[16/9] w-full">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="rounded-lg object-cover"
                data-ai-hint={article.imageHint}
              />
            </div>
          </div>
          
          <div
            className="prose prose-lg dark:prose-invert container mx-auto max-w-3xl px-4 pb-24"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
