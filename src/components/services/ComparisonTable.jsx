import React from 'react';
import SectionHeading from '@/components/ui-site/SectionHeading';

const rows = [
  { service: 'Paid Media',       best: 'Fast revenue & scaling proven offers',   time: '2–4 weeks',   kpi: 'ROAS · CPL · CAC' },
  { service: 'SEO',              best: 'Durable, compounding organic growth',     time: '3–6 months',  kpi: 'Traffic · Keyword rank · SQLs' },
  { service: 'Content Creation', best: 'Authority, conversion & brand voice',     time: '4–8 weeks',   kpi: 'Engagement · CVR · Time on page' },
  { service: 'Email Marketing',  best: 'LTV, retention & owned audience revenue', time: '2–3 weeks',   kpi: 'Open rate · Revenue/email · Churn' },
];

export default function ComparisonTable() {
  return (
    <section className="section-pad bg-secondary/60">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="Which service fits you?" title="A quick comparison at a glance." />
        </div>

        <div className="reveal mt-10 rounded-2xl border border-border bg-white overflow-hidden">
          {/* Desktop */}
          <div className="hidden md:grid grid-cols-4 bg-navy text-white text-sm font-semibold">
            <div className="p-5">Service</div>
            <div className="p-5">Best For</div>
            <div className="p-5">Time to Results</div>
            <div className="p-5">KPI Focus</div>
          </div>
          {rows.map((r, i) => (
            <div key={r.service} className={`grid md:grid-cols-4 md:items-center text-sm ${i%2 ? 'bg-secondary/40' : 'bg-white'}`}>
              <div className="p-5 font-heading font-bold text-navy md:border-r border-border">{r.service}</div>
              <div className="px-5 md:py-5 pb-2 text-foreground/80"><span className="md:hidden text-xs uppercase text-muted-foreground block">Best for </span>{r.best}</div>
              <div className="px-5 md:py-5 pb-2 text-foreground/80"><span className="md:hidden text-xs uppercase text-muted-foreground block">Time to results </span>{r.time}</div>
              <div className="px-5 md:py-5 pb-5 text-foreground/80"><span className="md:hidden text-xs uppercase text-muted-foreground block">KPI focus </span>{r.kpi}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}