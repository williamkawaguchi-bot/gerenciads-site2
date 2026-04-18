import React from 'react';
import { featured, categoryColors } from './BlogData';
import { ArrowRight, Clock } from 'lucide-react';

export default function FeaturedPost() {
  return (
    <a href="#" className="reveal block group rounded-3xl overflow-hidden border border-border bg-white card-hover">
      <div className="grid lg:grid-cols-2">
        <div className="relative aspect-[16/10] lg:aspect-auto bg-navy">
          <div className="absolute inset-0 bg-gradient-to-br from-navy via-blue to-navy"/>
          <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 400 300" preserveAspectRatio="none">
            <circle cx="330" cy="70" r="90" fill="#F4C430" fillOpacity="0.3"/>
            <path d="M0 250 Q100 180 200 220 T400 160 L400 300 L0 300 Z" fill="#2D7DD2" fillOpacity="0.35"/>
            <path d="M0 250 Q100 180 200 220 T400 160" stroke="#F4C430" strokeWidth="3" fill="none"/>
          </svg>
          <span className="absolute top-6 left-6 px-3 py-1 rounded-full text-xs font-bold bg-gold text-navy tracking-wider uppercase">Featured</span>
        </div>
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <span className={`self-start px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[featured.category]}`}>
            {featured.category}
          </span>
          <h2 className="mt-4 font-heading font-extrabold text-2xl md:text-3xl lg:text-4xl text-navy leading-tight">
            {featured.title}
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{featured.excerpt}</p>
          <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
            <span>By <span className="font-semibold text-navy">{featured.author}</span></span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground"/>
            <span>{featured.date}</span>
            <span className="w-1 h-1 rounded-full bg-muted-foreground"/>
            <span className="inline-flex items-center gap-1"><Clock size={12}/>{featured.readTime}</span>
          </div>
          <span className="mt-8 inline-flex items-center gap-2 font-semibold text-blue group-hover:gap-3 transition-all">
            Read article <ArrowRight size={16}/>
          </span>
        </div>
      </div>
    </a>
  );
}