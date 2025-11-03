'use client';

import { useState, useCallback, createContext, useContext, useEffect } from 'react';
import type { Article, Category } from '@/lib/types';
import { articles as initialArticles, categories as initialCategories } from '@/lib/data';
import { author } from '@/lib/data';

interface DataStore {
  articles: Article[];
  categories: Category[];
  addCategory: (name: string, slug: string) => void;
  createArticle: (title: string, content: string, categoryId: string) => void;
}

const DataStoreContext = createContext<DataStore | null>(null);

function useDataStoreState() {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [categories, setCategories] = useState<Category[]>(initialCategories);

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

  const createArticle = useCallback((title: string, content: string, categoryId: string) => {
    setArticles((prevArticles) => {
        const category = categories.find(c => c.id === categoryId);
        if (!category) {
            console.error("Category not found");
            return prevArticles;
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
        };
        return [newArticle, ...prevArticles];
    });
  }, [categories]);

  return {
    articles,
    categories,
    addCategory,
    createArticle,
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
