import React from 'react';
import { categories, popular, categoryColors } from './BlogData';
import { TrendingUp } from 'lucide-react';

export default function BlogSidebar({ active, onChange }) {
  return (
    <aside className="space-y-8">
      <div className="rounded-2xl border border-border bg-white p-6">
        <h4 className="font-heading font-bold text-navy mb-4">Categories</h4>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => onChange(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                active === c
                  ? 'bg-navy text-white border-navy'
                  : `bg-white ${categoryColors[c] || 'border-border text-foreground/70 hover:border-navy'}`
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-white p-6">
        <h4 className="font-heading font-bold text-navy mb-4 inline-flex items-center gap-2">
          <TrendingUp size={16} className="text-gold"/> Popular posts
        </h4>
        <ul className="space-y-3">
          {popular.map((p, i) => (
            <li key={p}>
              <a href="#" className="flex gap-3 group">
                <span className="font-heading font-extrabold text-lg text-gold leading-none">{i+1}</span>
                <span className="text-sm text-foreground/80 group-hover:text-navy transition-colors">{p}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}