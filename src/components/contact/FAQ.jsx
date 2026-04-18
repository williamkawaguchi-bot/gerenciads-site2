import React, { useState } from 'react';
import SectionHeading from '@/components/ui-site/SectionHeading';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'How long before we see results?',
    a: 'It depends on the service. Paid Media typically shows meaningful signal within 2–4 weeks; Email flows within 2–3 weeks. SEO and content-led growth compound over 3–6 months. We share realistic timelines in our kickoff roadmap.' },
  { q: 'Do you work with small businesses?',
    a: 'Yes. We work with ambitious small businesses as well as scale-ups and mid-market brands. What matters most is clarity of goals, willingness to invest in testing, and a shared bias for measurable outcomes.' },
  { q: 'What\'s the minimum contract term?',
    a: 'Our standard engagement is 3 months to account for proper ramp-up and optimization cycles. After that we operate month-to-month. Short-term sprints and audits are also available.' },
  { q: 'How do you report performance?',
    a: 'You get a live dashboard tied to your ad and analytics accounts, plus a weekly summary with commentary and a monthly strategic review. Every metric we report maps to a business outcome.' },
  { q: 'Do you work internationally?',
    a: 'Yes. We manage campaigns across 7 markets in North America, Europe, and Latin America. We handle multi-language creative and localized media buying when needed.' },
  { q: 'Can I start with just one service?',
    a: 'Absolutely. Many clients start with Paid Media or Email and expand from there. We\'ll be upfront about where a single-channel approach is or isn\'t the best fit for your goals.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading eyebrow="FAQ" title="Questions we hear often." align="left"/>
        </div>
        <div className="mt-10 max-w-3xl space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className={`reveal rounded-2xl border bg-white transition-colors ${isOpen ? 'border-navy' : 'border-border'}`} data-delay={i*60}>
                <button
                  onClick={()=>setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left"
                >
                  <span className="font-heading font-bold text-navy text-base md:text-lg">{item.q}</span>
                  <span className={`w-9 h-9 rounded-full grid place-items-center shrink-0 transition-colors ${isOpen ? 'bg-navy text-white' : 'bg-secondary text-navy'}`}>
                    {isOpen ? <Minus size={16}/> : <Plus size={16}/>}
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-6 pb-6 text-muted-foreground leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}