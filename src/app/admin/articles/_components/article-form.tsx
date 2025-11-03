'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { createArticle as formActionFunction } from '@/lib/actions';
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
import { Switch } from '@/components/ui/switch';

const initialState = {
  message: '',
  errors: {},
};

function SubmitButton({ isUpdate }: { isUpdate: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {pending ? 'Saving...' : isUpdate ? 'Update Article' : 'Save Article'}
    </Button>
  );
}

export function ArticleForm({ article: existingArticle }: { article?: Article }) {
  const { categories, createArticle, updateArticle } = useDataStore();
  const [state, formAction] = useActionState(formActionFunction, initialState);
  const { toast } = useToast();
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.errors) {
      const errorMsg = Object.values(state.errors).flat().join(' ');
      if (errorMsg) {
        toast({
          variant: 'destructive',
          title: `Error ${existingArticle ? 'updating' : 'creating'} article`,
          description: errorMsg,
        });
      }
    } else if (state.message && !state.errors && state.data) {
      toast({
        title: 'Success',
        description: state.message,
      });
      const { id, title, content, category, featured } = state.data;
      if(existingArticle && id) {
        updateArticle(id, title, content, category, featured);
      } else {
        createArticle(title, content, category, featured);
        formRef.current?.reset();
      }
      router.push('/admin/articles');
    }
  }, [state, toast, createArticle, updateArticle, router, existingArticle]);

  return (
    <form ref={formRef} action={formAction}>
      {existingArticle && <input type="hidden" name="id" value={existingArticle.id} />}
      <Card>
        <CardHeader>
          <CardTitle>{existingArticle ? 'Edit Article' : 'New Article'}</CardTitle>
          <CardDescription>
            {existingArticle ? 'Update the details for your article.' : 'Fill in the details for your new article.'}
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            <div className="space-y-2">
                <Label htmlFor="featured">Featured Article</Label>
                <div className="flex items-center space-x-2 h-10">
                    <Switch 
                        id="featured" 
                        name="featured" 
                        defaultChecked={existingArticle?.featured}
                    />
                    <Label htmlFor="featured" className="text-sm font-normal text-muted-foreground">
                        Set this article as the main featured article on the homepage.
                    </Label>
                </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <SubmitButton isUpdate={!!existingArticle} />
        </CardFooter>
      </Card>
    </form>
  );
}
