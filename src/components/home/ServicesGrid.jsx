import React from 'react';
import { Link } from 'react-router-dom';
import SectionHeading from '@/components/ui-site/SectionHeading';
import { Target, Search, PenTool, Mail, ArrowUpRight } from 'lucide-react';

const services = [
  { icon: Target,  title: 'Paid Media',        desc: 'Performance campaigns across Google, Meta, TikTok & LinkedIn optimized for ROAS and CPL.' },
  { icon: Search,  title: 'SEO',               desc: 'Technical, on-page, and off-page SEO that compounds into durable organic traffic.' },
  { icon: PenTool, title: 'Content Creation',  desc: 'Blog posts, ad copy, landing pages, and video scripts that convert intent into revenue.' },
  { icon: Mail,    title: 'Email Marketing',   desc: 'Segmentation, drip flows, and behavioral triggers that 2–3x lifetime customer value.' },
];

export default function ServicesGrid() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="reveal">
          <SectionHeading
            eyebrow="What we do"
            title="Full-funnel growth, engineered for ROI."
            subtitle="Four disciplines, one integrated strategy. We measure everything and communicate in the metrics that move your bottom line."
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Link
              to="/services"
              key={s.title}
              className="reveal group card-hover rounded-2xl bg-white border border-border p-6 flex flex-col"
              data-delay={i*100}
            >
              <div className="w-12 h-12 rounded-xl bg-navy/5 grid place-items-center text-navy group-hover:bg-navy group-hover:text-gold transition-colors">
                <s.icon size={22} />
              </div>
              <h3 className="mt-5 font-heading font-bold text-lg text-navy">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue">
                Learn more <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"/>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}