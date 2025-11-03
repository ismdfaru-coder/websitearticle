'use client';

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { useDataStore } from '@/hooks/use-data-store.tsx';

export function SiteFooter() {
  const { categories } = useDataStore();

  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-6 w-6 text-primary" />
              <span className="font-headline text-xl font-bold">InfoFlow Hub</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your source for insightful articles on productivity, tech, and lifestyle.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-semibold">Categories</h3>
            <ul className="mt-4 space-y-2">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/category/${category.slug}`} className="text-sm text-muted-foreground hover:text-primary">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
           <div>
            <h3 className="font-headline font-semibold">Company</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
              <li><Link href="/admin" className="text-sm text-muted-foreground hover:text-primary">Admin Access</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} InfoFlow Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
