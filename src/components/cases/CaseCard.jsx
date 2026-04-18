import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CaseCard({ data, onOpen }) {
  return (
    <article className="card-hover rounded-2xl bg-white border border-border p-7 flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-blue">{data.industry}</p>
          <h3 className="mt-2 font-heading font-extrabold text-2xl text-navy">{data.client}</h3>
        </div>
        <div className="flex flex-wrap gap-1 justify-end">
          {data.tags.slice(0,2).map((t)=>(
            <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-secondary text-navy">{t}</span>
          ))}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">{data.challenge}</p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {data.kpis.map((k)=>(
          <div key={k.label} className="rounded-lg bg-navy/[0.03] border border-border p-3 text-center">
            <p className="font-heading font-extrabold text-gold text-lg leading-tight">{k.value}</p>
            <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{k.label}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onOpen}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-blue self-start transition-colors"
      >
        Read Full Case <ArrowRight size={14}/>
      </button>
    </article>
  );
}