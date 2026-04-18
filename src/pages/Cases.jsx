import React, { useMemo, useState } from 'react';
import useReveal from '@/hooks/useReveal';
import PageHero from '@/components/shared/PageHero';
import { cases, filters } from '@/components/cases/CasesData';
import CaseCard from '@/components/cases/CaseCard';
import CaseModal from '@/components/cases/CaseModal';
import Testimonials from '@/components/cases/Testimonials';
import CTABanner from '@/components/home/CTABanner';

export default function Cases() {
  useReveal();
  const [active, setActive] = useState('All');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    if (active === 'All') return cases;
    return cases.filter((c) => c.tags.includes(active));
  }, [active]);

  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Client Results That Speak for Themselves"
        subtitle="Real numbers, real brands, real outcomes. Every case below is based on live client accounts — not projections."
      />

      <section className="pb-10">
        <div className="container-page">
          <div className="reveal flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={()=>setActive(f)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  active === f
                    ? 'bg-navy text-white border-navy'
                    : 'bg-white text-foreground/70 border-border hover:border-navy hover:text-navy'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>