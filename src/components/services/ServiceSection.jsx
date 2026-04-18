import React from 'react';
import { Check } from 'lucide-react';

export default function ServiceSection({ index, icon: Icon, title, subtitle, description, features, kpi, visual }) {
  const reversed = index % 2 === 1;
  return (
    <section className="section-pad border-b border-border last:border-b-0">
      <div className="container-page grid gap-12 lg:grid-cols-2 items-center">
        <div className={`reveal ${reversed ? 'lg:order-2' : ''}`}>
          <div className="inline-flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-navy text-gold grid place-items-center">
              <Icon size={20}/>
            </div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue">0{index+1} · {subtitle}</span>
          </div>
          <h2 className="mt-5 font-heading font-extrabold text-3xl md:text-4xl text-navy leading-tight">{title}</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{description}</p>

          <ul className="mt-6 grid sm:grid-cols-2 gap-2.5">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                <Check size={16} className="text-blue mt-0.5 shrink-0"/>
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 inline-flex items-center gap-4 rounded-xl border border-border bg-secondary/60 px-5 py-4">
            <div className="w-2 h-10 rounded-full bg-gold"/>
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Typical result</p>
              <p className="font-heading font-bold text-navy">{kpi}</p>
            </div>
          </div>
        </div>

        <div className={`reveal ${reversed ? 'lg:order-1' : ''}`} data-delay="150">
          {visual}
        </div>
      </div>
    </section>
  );
}