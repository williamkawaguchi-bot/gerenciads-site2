import React from 'react';
import Button from '@/components/ui-site/Button';
import { ArrowRight } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="bg-navy relative overflow-hidden">
      <div className="absolute -right-20 -top-20 w-[500px] h-[500px] rounded-full bg-blue/30 blur-3xl" aria-hidden/>
      <div className="absolute -left-20 -bottom-20 w-[400px] h-[400px] rounded-full bg-gold/20 blur-3xl" aria-hidden/>

      <div className="container-page section-pad relative">
        <div className="reveal max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">Ready when you are</p>
          <h2 className="font-heading font-extrabold text-3xl md:text-5xl text-white leading-tight">
            Get a free growth audit. <br/>
            <span className="text-gold">No strings.</span> Just insights.
          </h2>
          <p className="mt-5 text-white/75 text-lg max-w-xl">
            In 30 minutes we'll show you 3 specific opportunities in your current Paid Media, SEO, or Email — with the projected revenue impact of each.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" variant="gold">Book Your Audit <ArrowRight size={16}/></Button>
            <Button to="/services" variant="secondary" className="!border-white !text-white hover:!bg-white hover:!text-navy">Explore Services</Button>
          </div>
        </div>
      </div>
    </section>
  );
}