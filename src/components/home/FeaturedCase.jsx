import React from 'react';
import Button from '@/components/ui-site/Button';
import { ArrowRight } from 'lucide-react';

export default function FeaturedCase() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="reveal rounded-3xl overflow-hidden bg-navy text-white relative">
          <div className="absolute inset-0 opacity-20" aria-hidden>
            <svg width="100%" height="100%" viewBox="0 0 600 300" preserveAspectRatio="none">
              <defs>
                <linearGradient id="fg" x1="0" x2="1">
                  <stop offset="0%" stopColor="#2D7DD2"/>
                  <stop offset="100%" stopColor="#F4C430"/>
                </linearGradient>
              </defs>
              <path d="M0 250 C 100 200, 200 260, 300 180 S 500 120, 600 60 L600 300 L0 300 Z" fill="url(#fg)"/>
            </svg>
          </div>

          <div className="relative grid lg:grid-cols-2 gap-8 p-8 md:p-12">
            <div>
              <span className="inline-flex px-3 py-1 rounded-full bg-gold text-navy text-xs font-bold tracking-wider uppercase">Featured Case Study</span>
              <h3 className="mt-5 font-heading font-extrabold text-3xl md:text-4xl leading-tight">
                E-commerce brand scales to <span className="text-gold">+312% ROAS</span> in 90 days.
              </h3>
              <p className="mt-4 text-white/75 max-w-lg">
                A fashion retailer stuck at 1.4x ROAS rebuilt their acquisition stack with GerenciAds — new creative testing system, audience segmentation, and Meta + Google synergy.
              </p>
              <div className="mt-8">
                <Button to="/cases" variant="gold">
                  Read the Full Story <ArrowRight size={16}/>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              {[
                { k: 'ROAS', v: '4.8x', d: '+312%' },
                { k: 'CAC',  v: '-62%', d: 'Reduction' },
                { k: 'Revenue', v: '+218%', d: '90 days' },
              ].map((s) => (
                <div key={s.k} className="rounded-2xl bg-white/10 backdrop-blur border border-white/15 p-5 flex flex-col justify-between min-h-[160px]">
                  <p className="text-xs uppercase tracking-wider text-white/60">{s.k}</p>
                  <p className="font-heading font-extrabold text-3xl text-gold leading-none">{s.v}</p>
                  <p className="text-xs text-white/70">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}