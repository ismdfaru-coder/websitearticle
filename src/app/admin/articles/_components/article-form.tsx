'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { createArticle as createArticleAction } from '@/lib/actions';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Article } from '@/lib/types';
import { Loader2 } from 'lucide-react';
import { useDataStore } from '@/hooks/use-data-store.tsx';
import { useRouter } from 'next/navigation';

const initialState = {
  message: '',
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {pending ? 'Saving...' : 'Save Article'}
    </Button>
  );
}

export function ArticleForm({ article: existingArticle }: { article?: Article }) {
  const { categories, createArticle } = useDataStore();
  const [state, formAction] = useActionState(createArticleAction, initialState);
  const { toast } = useToast();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.errors) {
      // This is an error state
      const errorMsg = Object.values(state.errors).flat().join(' ');
      if (errorMsg) {
        toast({
          variant: 'destructive',
          title: 'Error creating article',
          description: errorMsg,
        });
      }
    } else if (state.message && !state.errors) {
      toast({
        title: 'Success',
        description: state.message,
      });
      if (state.data) {
        createArticle(state.data.title, state.data.content, state.data.category);
        formRef.current?.reset();
        router.push('/admin/articles');
      }
    }
  }, [state, toast, createArticle, router]);

  return (
    <form ref={formRef} action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>{existingArticle ? 'Edit Article' : 'New Article'}</CardTitle>
          <CardDescription>
            Fill in the details for your article.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              name="title"
              placeholder="Your article title"
              defaultValue={existingArticle?.title}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content (HTML supported)</Label>
            <Textarea
              id="content"
              name="content"
              placeholder="Write your article here..."
              className="min-h-[300px]"
              defaultValue={existingArticle?.content}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select name="category" defaultValue={existingArticle?.category.id}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <SubmitButton />
        </CardFooter>
      </Card>
    </form>
  );
}
