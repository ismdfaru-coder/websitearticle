'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { optimizeContentBlocks, type OptimizeContentBlocksInput } from '@/ai/flows/optimize-content-blocks';

const articleSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
  category: z.string().min(1, 'Category is required.'),
  featured: z.boolean(),
});

export async function createArticle(prevState: any, formData: FormData) {
  try {
    const validatedFields = articleSchema.safeParse({
      id: formData.get('id') || undefined,
      title: formData.get('title'),
      content: formData.get('content'),
      category: formData.get('category'),
      featured: formData.get('featured') === 'on',
    });

    if (!validatedFields.success) {
      return {
        message: 'Invalid form data.',
        errors: validatedFields.error.flatten().fieldErrors,
      };
    }
    
    const isUpdate = !!validatedFields.data.id;

    revalidatePath('/admin/articles');
    revalidatePath('/'); // Revalidate home page for featured article
    return { 
        message: `Article ${isUpdate ? 'updated' : 'created'} successfully.`, 
        data: validatedFields.data 
    };
  } catch (e) {
    return { message: `Failed to ${prevState.id ? 'update' : 'create'} article.`, errors: { server: 'An unexpected error occurred.' } };
  }
}

const categorySchema = z.object({
    name: z.string().min(1, 'Category name is required.'),
    slug: z.string().min(1, 'Category slug is required.'),
});

export async function manageCategory(prevState: any, formData: FormData) {
    try {
        const validatedFields = categorySchema.safeParse({
            name: formData.get('name'),
            slug: formData.get('slug'),
        });

        if (!validatedFields.success) {
            return {
                message: "Invalid category data.",
                errors: validatedFields.error.flatten().fieldErrors,
            };
        }

        revalidatePath('/admin/categories');
        return { message: "Category added successfully.", data: validatedFields.data };
    } catch(e) {
        return { message: "Failed to manage category.", errors: { server: 'An unexpected error occurred.' } };
    }
}


export async function callOptimizeContent(input: OptimizeContentBlocksInput) {
    try {
        const result = await optimizeContentBlocks(input);
        return { success: true, data: result };
    } catch(error) {
        console.error(error);
        return { success: false, error: 'Failed to optimize content.' };
    }
}
