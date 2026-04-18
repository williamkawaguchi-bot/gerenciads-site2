import React from 'react';
import { Mail, Phone, Clock, Zap } from 'lucide-react';

const rows = [
  { icon: Mail,  label: 'Email',            value: 'william@gerenciads.com', href: 'mailto:william@gerenciads.com' },
  { icon: Phone, label: 'Phone / WhatsApp', value: '+55 (11) 9 5129-8506',   href: 'tel:+5511951298506' },
  { icon: Zap,   label: 'Response time',    value: 'Within 1 business day' },
  { icon: Clock, label: 'Business hours',   value: 'Mon–Fri · 9am–6pm BRT' },
];

export default function ContactInfo() {
  return (
    <div className="rounded-2xl bg-navy text-white p-7 md:p-9 relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-blue/30 blur-3xl" aria-hidden/>
      <div className="absolute -left-10 -bottom-10 w-48 h-48 rounded-full bg-gold/20 blur-3xl" aria-hidden/>

      <div className="relative">
        <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold">Let's talk</p>
        <h3 className="mt-3 font-heading font-extrabold text-2xl md:text-3xl leading-tight">
          A strategist will reach out personally.
        </h3>
        <p className="mt-3 text-white/75">
          No bots, no sales funnels — just a thoughtful reply from someone who'll actually run your account.
        </p>

        <ul className="mt-8 space-y-5">
          {rows.map((r) => (
            <li key={r.label} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center text-gold shrink-0">
                <r.icon size={18}/>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/60">{r.label}</p>
                {r.href
                  ? <a href={r.href} className="font-heading font-bold text-lg hover:text-gold transition-colors">{r.value}</a>
                  : <p className="font-heading font-bold text-lg">{r.value}</p>}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 pt-8 border-t border-white/10">
          <p className="text-xs uppercase tracking-wider text-white/60 mb-2">Prefer social?</p>
          <div className="flex flex-wrap gap-2">
            {['LinkedIn', 'Instagram', 'WhatsApp'].map((s)=>(
              <a key={s} href="#" target="_blank" rel="noreferrer"
                 className="px-4 py-2 rounded-full border border-white/20 text-sm hover:bg-gold hover:text-navy hover:border-gold transition-colors">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}