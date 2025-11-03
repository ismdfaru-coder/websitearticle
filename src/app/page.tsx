'use client';

import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ArticleCard } from "@/components/article-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useDataStore } from "@/hooks/use-data-store.tsx";

export default function Home() {
  const { articles } = useDataStore();
  const featuredArticle = articles.find(a => a.featured);
  const latestArticles = articles.filter(a => !a.featured).slice(0, 6);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          {featuredArticle && (
            <section className="mb-12">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                <div className="relative h-64 md:h-auto">
                   <Image
                    src={featuredArticle.imageUrl}
                    alt={featuredArticle.title}
                    fill
                    className="rounded-lg object-cover"
                    data-ai-hint={featuredArticle.imageHint}
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <span className="mb-2 text-sm font-semibold uppercase tracking-wider text-primary">
                    {featuredArticle.category.name}
                  </span>
                  <h1 className="mb-4 font-headline text-4xl font-bold leading-tight md:text-5xl">
                    <Link href={`/article/${featuredArticle.slug}`} className="hover:underline">
                      {featuredArticle.title}
                    </Link>
                  </h1>
                  <p className="mb-6 text-lg text-muted-foreground">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center gap-4">
                    <Image
                      src={featuredArticle.author.avatarUrl}
                      alt={featuredArticle.author.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-semibold">{featuredArticle.author.name}</p>
                      <p className="text-sm text-muted-foreground">{featuredArticle.publishedAt}</p>
                    </div>
                  </div>
                   <Button asChild className="mt-6 w-fit">
                    <Link href={`/article/${featuredArticle.slug}`}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-8 font-headline text-3xl font-bold">Latest Articles</h2>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {latestArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
