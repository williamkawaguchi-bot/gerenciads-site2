import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/ui-site/SectionHeading';
import { ArrowUpRight } from 'lucide-react';

const posts = [
  { cat: 'Paid Media', color: 'bg-blue/10 text-blue', title: 'How to Scale Google Ads Without Burning Your Budget', excerpt: 'A repeatable framework for structuring campaigns, bids, and creative tests that unlock efficient scale.', date: 'Mar 14, 2025' },
  { cat: 'SEO',        color: 'bg-gold/20 text-navy', title: '5 SEO Mistakes Costing You Traffic in 2025', excerpt: 'From thin content to broken internal links, here are the silent killers of organic performance.', date: 'Mar 09, 2025' },
  { cat: 'Email',      color: 'bg-navy/10 text-navy', title: 'Email Segmentation: Why One-Size-Fits-All Fails', excerpt: 'Behavioral triggers and RFM segmentation can lift revenue-per-email by 3x or more.', date: 'Mar 02, 2025' },
];

export default function BlogTeaser() {
  return (
    <section className="section-pad bg-secondary/60">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6 reveal">
          <SectionHeading
            eyebrow="Latest insights"
            title="Sharper strategies. Smarter execution."
          />
          <Link to="/blog" className="text-sm font-semibold text-blue inline-flex items-center gap-1 hover:gap-2 transition-all">
            View all articles <ArrowUpRight size={14}/>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((p, i) => (
            <Link to="/blog" key={p.title} className="reveal card-hover rounded-2xl bg-white border border-border overflow-hidden flex flex-col" data-delay={i*100}>
              <div className="aspect-[16/10] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-navy via-blue to-navy" />
                <svg className="absolute inset-0 w-full h-full opacity-50" viewBox="0 0 200 120" preserveAspectRatio="none">
                  <path d="M0 100 Q50 60 100 80 T200 50 L200 120 L0 120 Z" fill="#F4C430" fillOpacity="0.25"/>
                  <path d="M0 100 Q50 60 100 80 T200 50" stroke="#F4C430" strokeWidth="2" fill="none"/>
                </svg>
                <span className={`absolute top-4 left-4 inline-flex px-3 py-1 rounded-full text-xs font-semibold ${p.color} bg-white`}>{p.cat}</span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="font-heading font-bold text-lg text-navy leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground flex-1">{p.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">{p.date}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}