import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <CardHeader className="p-0">
        <Link href={`/article/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={article.imageHint}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col p-4">
        <div className="flex-1">
          <Badge asChild variant="secondary" className="mb-2">
            <Link href={`/category/${article.category.slug}`}>{article.category.name}</Link>
          </Badge>
          <h3 className="font-headline text-xl font-bold leading-snug">
            <Link href={`/article/${article.slug}`} className="hover:underline">
              {article.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">{article.excerpt}</p>
        </div>
        <div className="mt-4 flex items-center gap-3 pt-4 border-t">
          <Image
            src={article.author.avatarUrl}
            alt={article.author.name}
            width={32}
            height={32}
            className="rounded-full"
          />
          <div>
            <p className="text-sm font-semibold">{article.author.name}</p>
            <p className="text-xs text-muted-foreground">{article.publishedAt}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
