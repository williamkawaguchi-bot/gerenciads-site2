import React from 'react';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', invert = false }) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <p className={`text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${invert ? 'text-gold' : 'text-blue'}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`font-heading font-extrabold text-3xl md:text-4xl lg:text-[44px] leading-[1.1] ${invert ? 'text-white' : 'text-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${invert ? 'text-white/80' : 'text-muted-foreground'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}