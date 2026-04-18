import React from 'react';
import { categoryColors } from './BlogData';
import { Clock } from 'lucide-react';

export default function BlogCard({ post }) {
  return (
    <article className="card-hover rounded-2xl bg-white border border-border overflow-hidden flex flex-col">
      <div className="aspect-[16/10] relative overflow-hidden bg-navy">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-blue/70 to-navy"/>
        <svg className="absolute inset-0 w-full h-full opacity-40" viewBox="0 0 200 120" preserveAspectRatio="none">
          <circle cx="170" cy="30" r="60" fill=" #F4C430" fillOpacity="0.25"/>
          <path d="M0 100 Q50 60 100 80 T200 50" stroke=" #F4C430" strokeWidth="2" fill="none"/>
        </svg>
        <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-white border ${categoryColors[post.category]}`}>
          {post.category}
        </span>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-heading font-bold text-lg text-navy leading-snug">{post.title}</h3>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground mt-auto pt-4">
          <span>{post.author}</span>
          <span className="inline-flex items-center gap-1"><Clock size={12}/> {post.readTime}</span>
        </div>
      </div>
    </article>
  );
}