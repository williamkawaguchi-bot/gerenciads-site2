import React from 'react';
import SectionHeading from '@/components/ui-site/SectionHeading';
import { Star } from 'lucide-react';
import { testimonials } from './CasesData';

export default function Testimonials() {
  return (
    <section className="section-pad bg-secondary/60">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Testimonials" title="Words from growth leaders we partner with."/>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={i} className="reveal rounded-2xl bg-white border border-border p-7 flex flex-col" data-delay={i*100}>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, j)=>(<Star key={j} size={16} className="fill-gold text-gold"/>))}
              </div>
              <blockquote className="text-foreground leading-relaxed flex-1">"{t.quote}"</blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <p className="font-heading font-bold text-navy">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.title} · {t.company}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}