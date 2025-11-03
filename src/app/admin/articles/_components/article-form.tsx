'use client';

import { useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import { createArticle } from '@/lib/actions';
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
import { categories } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import type { Article } from '@/lib/types';
import { Loader2 } from 'lucide-react';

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

export function ArticleForm({ article }: { article?: Article }) {
  const [state, formAction] = useActionState(createArticle, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.errors) {
        // This is an error state
        const errorMsg = Object.values(state.errors).flat().join(' ');
        if(errorMsg) {
            toast({
                variant: 'destructive',
                title: 'Error creating article',
                description: errorMsg,
            });
        }
    } else if (state.message) {
      toast({
        title: 'Success',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>{article ? 'Edit Article' : 'New Article'}</CardTitle>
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
              defaultValue={article?.title}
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
              defaultValue={article?.content}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select name="category" defaultValue={article?.category.id}>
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
