import React from 'react';
import SectionHeading from '@/components/ui-site/SectionHeading';
import { BarChart3, Layers, Eye } from 'lucide-react';

const pillars = [
  { icon: BarChart3, title: 'Data-First', desc: 'Every decision is backed by attribution data, incrementality testing, and customer-level LTV — not vanity metrics or gut feel.' },
  { icon: Layers,    title: 'Full-Funnel', desc: 'We align awareness, consideration, and conversion so your entire marketing engine compounds instead of fragmenting.' },
  { icon: Eye,       title: 'Transparency', desc: 'You own every account, dashboard, and report. Weekly reviews, clear KPIs, and no black boxes — ever.' },
];

export default function WhyUs() {
  return (
    <section className="section-pad bg-secondary/60">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading
            eyebrow="Why GerenciAds"
            title="An agency built like a growth team."
          />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <div key={p.title} className="reveal rounded-2xl bg-white border border-border p-8 card-hover" data-delay={i*100}>
              <div className="w-12 h-12 rounded-xl bg-gold/20 grid place-items-center text-navy">
                <p.icon size={22}/>
              </div>
              <h3 className="mt-5 font-heading font-bold text-xl text-navy">{p.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}