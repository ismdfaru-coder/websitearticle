'use client';

import { useState, useCallback, createContext, useContext, useEffect } from 'react';
import type { Article, Category } from '@/lib/types';
import { articles as initialArticles, categories as initialCategories } from '@/lib/data';
import { author } from '@/lib/data';

interface DataStore {
  articles: Article[];
  categories: Category[];
  getArticleById: (id: string) => Article | undefined;
  addCategory: (name: string, slug: string) => void;
  createArticle: (title: string, content: string, categoryId: string, featured: boolean) => void;
  updateArticle: (id: string, title: string, content: string, categoryId: string, featured: boolean) => void;
}

const DataStoreContext = createContext<DataStore | null>(null);

function useDataStoreState(): DataStore {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This effect runs once on the client after the initial render.
    // This is to avoid hydration mismatch errors by ensuring server and client
    // render the same initial UI, and then the client updates the state.
    if (!isInitialized) {
      setArticles(initialArticles);
      setCategories(initialCategories);
      setIsInitialized(true);
    }
  }, [isInitialized]);

  const getArticleById = useCallback((id: string) => {
    return articles.find(a => a.id === id);
  }, [articles]);

  const addCategory = useCallback((name: string, slug: string) => {
    setCategories((prevCategories) => {
      const newCategory: Category = {
        id: (prevCategories.length + 1).toString(),
        name,
        slug,
      };
      return [...prevCategories, newCategory];
    });
  }, []);

  const createArticle = useCallback((title: string, content: string, categoryId: string, featured: boolean) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) {
        console.error("Category not found");
        return;
    }
    setArticles((prevArticles) => {
        let newArticles = [...prevArticles];
        if (featured) {
            newArticles = newArticles.map(a => ({...a, featured: false}));
        }

        const newArticle: Article = {
            id: (prevArticles.length + 1).toString(),
            title,
            slug: title.toLowerCase().replace(/\s+/g, '-'),
            excerpt: content.substring(0, 100) + '...',
            content,
            imageUrl: `https://picsum.photos/seed/${Math.random()}/1200/800`,
            imageHint: 'new article',
            category,
            author,
            publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
            featured,
        };
        return [newArticle, ...newArticles.filter(a => a.id !== newArticle.id)];
    });
  }, [categories]);
  
  const updateArticle = useCallback((id: string, title: string, content: string, categoryId: string, featured: boolean) => {
    const category = categories.find(c => c.id === categoryId);
    if (!category) {
        console.error("Category not found");
        return;
    }
    setArticles(prevArticles => {
        let newArticles = [...prevArticles];
        // If this article is being featured, un-feature all others
        if (featured) {
            newArticles = newArticles.map(a => (a.id !== id ? {...a, featured: false} : a));
        }

        return newArticles.map(article => {
            if (article.id === id) {
                return {
                    ...article,
                    title,
                    slug: title.toLowerCase().replace(/\s+/g, '-'),
                    content,
                    excerpt: content.substring(0, 100) + '...',
                    category,
                    featured,
                }
            }
            return article;
        });
    });
  }, [categories]);

  return {
    articles,
    categories,
    getArticleById,
    addCategory,
    createArticle,
    updateArticle,
  };
}


export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const store = useDataStoreState();
  return (
    <DataStoreContext.Provider value={store}>
      {children}
    </DataStoreContext.Provider>
  );
}

export function useDataStore() {
  const context = useContext(DataStoreContext);
  if (!context) {
    throw new Error('useDataStore must be used within a DataStoreProvider');
  }
  return context;
}
