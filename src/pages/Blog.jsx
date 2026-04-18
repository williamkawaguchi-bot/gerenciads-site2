import React, { useState, useMemo } from 'react';
import useReveal from '@/hooks/useReveal';
import PageHero from '@/components/shared/PageHero';
import FeaturedPost from '@/components/blog/FeaturedPost';
import BlogCard from '@/components/blog/BlogCard';
import BlogSidebar from '@/components/blog/BlogSidebar';
import NewsletterStrip from '@/components/blog/NewsletterStrip';
import { posts } from '@/components/blog/BlogData';
import { Search } from 'lucide-react';

export default function Blog() {
  useReveal();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchQ = !q || p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q);
      const matchC = category === 'All' || p.category === category;
      return matchQ && matchC;
    });
  }, [query, category]);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Marketing Insights & Strategy"
        subtitle="Tactics, frameworks, and hard-won lessons from inside our client accounts — written by the practitioners who actually run the campaigns."
      >
        <div className="relative max-w-md">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"/>
          <input
            type="text" value={query} onChange={(e)=>setQuery(e.target.value)}
            placeholder="Search articles, keywords, authors…"
            className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white border border-border shadow-sm focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all"
          />
        </div>
      </PageHero>

      <section className="section-pad !pt-8">
        <div className="container-page">
          <div className="reveal"><FeaturedPost /></div>
        </div>