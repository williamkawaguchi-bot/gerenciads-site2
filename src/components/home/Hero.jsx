import React from 'react';
import Button from '@/components/ui-site/Button';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-secondary/60">
      <div className="hero-bg" aria-hidden="true" />
      <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden="true" />

      <div className="container-page relative section-pad pt-16 md:pt-24">
        <div className="max-w-3xl">
          <span className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-border text-xs font-semibold tracking-wider uppercase text-navy shadow-sm">
            <span className="w-2 h-2 rounded-full bg-gold" />
            Results that move your business
          </span>

          <h1 className="reveal mt-6 font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] text-navy" data-delay="100">
            Turn Ad Spend Into <span className="text-blue">Sustainable</span> <span className="relative inline-block">
              Growth
              <svg viewBox="0 0 300 12" className="absolute left-0 -bottom-2 w-full" preserveAspectRatio="none">
                <path d="M2 8 Q 150 -4 298 8" stroke="#F4C430" strokeWidth="5" fill="none" strokeLinecap="round"/>
              </svg>
            </span>
          </h1>

          <p className="reveal mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl" data-delay="200">
            We combine data, creative, and precision media buying to scale profitable customer acquisition across Paid Media, SEO, Content, and Email — with full transparency.
          </p>

          <div className="reveal mt-8 flex flex-wrap gap-3" data-delay="300">
            <Button to="/contact" variant="primary">
              Get a Free Audit <ArrowRight size={16}/>
            </Button>
            <Button to="/cases" variant="secondary">
              <PlayCircle size={16}/> See Our Results
            </Button>
          </div>
        </div>

        {/* Floating visual dashboard card */}
        <div className="reveal hidden lg:block absolute right-6 top-28 w-[380px]" data-delay="400">
          <div className="rounded-2xl bg-white border border-border shadow-[0_30px_80px_-30px_rgba(27,58,107,0.35)] p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Campaign ROAS</p>
                <p className="font-heading font-extrabold text-3xl text-navy">4.82x</p>
              </div>
              <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gold/20 text-navy">+148%</span>
            </div>
            <svg viewBox="0 0 300 100" className="mt-4 w-full h-24">
              <defs>
                <linearGradient id="g" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#2D7DD2" stopOpacity="0.35"/>
                  <stop offset="100%" stopColor="#2D7DD2" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 80 L40 72 L80 60 L120 66 L160 40 L200 48 L240 24 L300 14 L300 100 L0 100 Z" fill="url(#g)"/>
              <path d="M0 80 L40 72 L80 60 L120 66 L160 40 L200 48 L240 24 L300 14" stroke="#2D7DD2" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
            </svg>
            <div className="grid grid-cols-3 gap-2 mt-3">
              {['CPL','CTR','CVR'].map((k,i)=>(
                <div key={k} className="rounded-lg bg-secondary p-2 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</p>
                  <p className="text-sm font-semibold text-navy">{['-38%','+64%','+27%'][i]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}