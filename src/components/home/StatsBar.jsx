import React from 'react';
import AnimatedCounter from '@/components/ui-site/AnimatedCounter';

const stats = [
  { value: 120, prefix: '$', suffix: 'M+', label: 'Ad Spend Managed' },
  { value: 350, suffix: '+',        label: 'Campaigns Launched' },
  { value: 7,   suffix: '',         label: 'Markets Served' },
  { value: 4.8, suffix: 'x',        label: 'Average ROAS', decimals: 1 },
];

export default function StatsBar() {
  return (
    <section className="bg-navy text-white relative">
      <div className="container-page py-12 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="reveal text-center md:text-left" data-delay={i*100}>
              <p className="font-heading font-extrabold text-3xl md:text-4xl text-gold">
                <AnimatedCounter value={s.value} prefix={s.prefix||''} suffix={s.suffix||''} decimals={s.decimals||0} />
              </p>
              <p className="mt-1 text-sm text-white/70">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}