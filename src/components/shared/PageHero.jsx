import React from 'react';

export default function PageHero({ eyebrow, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-secondary/50 to-white">
      <div className="hero-bg opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
      <div className="container-page relative pt-20 md:pt-28 pb-14 md:pb-20">
        <div className="max-w-3xl reveal">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-blue mb-4">{eyebrow}</p>
          )}
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-navy">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl">{subtitle}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}