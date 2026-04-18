import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function CaseModal({ data, onClose }) {
  useEffect(() => {
    if (!data) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [data, onClose]);

  if (!data) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in" onClick={onClose}>
      <div
        onClick={(e)=>e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-border shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-5 right-5 w-9 h-9 rounded-full bg-secondary hover:bg-navy hover:text-white grid place-items-center transition-colors">
          <X size={16}/>
        </button>

        <div className="p-8 md:p-10">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-blue">{data.industry}</p>
          <h3 className="mt-2 font-heading font-extrabold text-3xl md:text-4xl text-navy">{data.client}</h3>

          <div className="mt-6 grid grid-cols-3 gap-3">
            {data.kpis.map((k)=>(
              <div key={k.label} className="rounded-xl bg-navy p-4 text-center">
                <p className="font-heading font-extrabold text-gold text-xl">{k.value}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-white/70">{k.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">The Challenge</h4>
              <p className="mt-2 text-foreground leading-relaxed">{data.challenge}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">Our Solution</h4>
              <p className="mt-2 text-foreground leading-relaxed">{data.solution}</p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-foreground">Results</h4>
              <p className="mt-2 text-foreground leading-relaxed">{data.results}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}