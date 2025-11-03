import type { Article, Category, Author } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getPlaceholderImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    if (!img) {
        return {
            imageUrl: "https://picsum.photos/seed/error/1200/800",
            imageHint: "placeholder image"
        }
    }
    return {
        imageUrl: img.imageUrl,
        imageHint: img.imageHint,
    }
}

export const author: Author = {
  name: 'Admin User',
  avatarUrl: getPlaceholderImage('author-avatar').imageUrl,
};

export const categories: Category[] = [
  { id: '1', name: 'Productivity', slug: 'productivity' },
  { id: '2', name: 'Technology', slug: 'technology' },
  { id: '3', name: 'Lifestyle', slug: 'lifestyle' },
  { id: '4', name: 'Personal Growth', slug: 'personal-growth' },
];

export const articles: Article[] = [
  {
    id: '1',
    title: '10x Your Productivity With This Simple Framework',
    slug: '10x-productivity-framework',
    excerpt: 'Discover a revolutionary framework that will change the way you work and help you achieve more in less time.',
    content: '<h2>The Power of Focus</h2><p>In a world full of distractions, the ability to focus is a superpower. This article delves into the Pomodoro Technique, time blocking, and other methods to help you reclaim your attention.</p><p>We will explore how to build a system that works for you, and how to stick to it even when motivation is low.</p>',
    ...getPlaceholderImage('article-1'),
    category: categories[0],
    author: author,
    publishedAt: 'October 26, 2023',
    featured: true,
  },
  {
    id: '2',
    title: 'The Future of AI: Trends to Watch in 2024',
    slug: 'future-of-ai-2024',
    excerpt: 'Artificial intelligence is evolving at an unprecedented pace. Here are the key trends you need to know about.',
    content: '<h3>Generative AI and Beyond</h3><p>From large language models to AI-powered drug discovery, 2024 is set to be a landmark year for artificial intelligence. We will cover the major breakthroughs and what they mean for society.</p>',
    ...getPlaceholderImage('article-2'),
    category: categories[1],
    author: author,
    publishedAt: 'October 25, 2023',
  },
  {
    id: '3',
    title: 'How to Build a Morning Routine That Sets You Up for Success',
    slug: 'successful-morning-routine',
    excerpt: 'The first few hours of your day can determine your success. Learn how to create a morning routine that works for you.',
    content: '<p>Forget 5 AM wake-up calls if they don\'t suit you. This guide is about building a personalized morning routine that energizes you and aligns with your goals. From mindfulness to movement, we cover it all.</p>',
    ...getPlaceholderImage('article-3'),
    category: categories[2],
    author: author,
    publishedAt: 'October 24, 2023',
  },
  {
    id: '4',
    title: 'Demystifying Quantum Computing',
    slug: 'demystifying-quantum-computing',
    excerpt: 'Quantum computers are no longer science fiction. Understand the basic principles and their potential impact.',
    content: '<p>This article breaks down complex concepts like qubits, superposition, and entanglement into easy-to-understand explanations. Find out how quantum computing could revolutionize fields like medicine and finance.</p>',
    ...getPlaceholderImage('article-4'),
    category: categories[1],
    author: author,
    publishedAt: 'October 22, 2023',
  },
    {
    id: '5',
    title: 'The Art of Effective Communication in Teams',
    slug: 'effective-team-communication',
    excerpt: 'Great teams are built on great communication. Here are practical tips to improve how your team collaborates.',
    content: '<p>Explore strategies for active listening, providing constructive feedback, and choosing the right communication channels for different situations. Improve your team\'s synergy and output.</p>',
    ...getPlaceholderImage('article-5'),
    category: categories[3],
    author: author,
    publishedAt: 'October 20, 2023',
  },
  {
    id: '6',
    title: 'Digital Nomadism: How to Work and Travel the World',
    slug: 'digital-nomad-guide',
    excerpt: 'Dreaming of a life on the road? This guide provides a realistic look at the digital nomad lifestyle and how to make it happen.',
    content: '<p>From finding remote work to managing finances and visas, we provide a comprehensive overview of what it takes to become a successful digital nomad. Is this lifestyle right for you? Let\'s find out.</p>',
    ...getPlaceholderImage('article-6'),
    category: categories[2],
    author: author,
    publishedAt: 'October 18, 2023',
  },
  {
    id: '7',
    title: 'How Reading 20 Pages a Day Can Change Your Life',
    slug: 'reading-20-pages-a-day',
    excerpt: 'It sounds simple, but this small habit can have a profound impact on your knowledge, creativity, and well-being.',
    content: '<p>Discover the science behind how reading improves your brain and mental health. We provide tips on how to build a sustainable reading habit and find books that you\'ll love.</p>',
    ...getPlaceholderImage('article-7'),
    category: categories[3],
    author: author,
    publishedAt: 'October 15, 2023',
  },
];
