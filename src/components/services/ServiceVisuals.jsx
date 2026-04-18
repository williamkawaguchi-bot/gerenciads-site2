import React from 'react';

const Card = ({ children }) => (
  <div className="rounded-2xl bg-white border border-border shadow-[0_20px_60px_-30px_rgba(27,58,107,0.35)] p-6">
    {children}
  </div>
);

export const PaidMediaVisual = () => (
  <Card>
    <div className="flex items-center justify-between mb-4">
      <p className="text-xs uppercase tracking-wider text-muted-foreground">Campaign Performance</p>
      <span className="px-2 py-0.5 text-[10px] rounded-full bg-gold/20 text-navy font-semibold">Live</span>
    </div>
    <div className="grid grid-cols-4 gap-1.5 h-32 items-end">
      {[40, 55, 38, 72, 48, 80, 65, 95].map((h,i)=>(
        <div key={i} className="rounded-t-md" style={{height:`${h}%`, background: i%2 ? '#2D7DD2' : '#1B3A6B'}}/>
      ))}
    </div>
    <div className="grid grid-cols-3 mt-5 gap-3">
      {[['ROAS','4.2x'],['CPL','-38%'],['CTR','+64%']].map(([k,v])=>(
        <div key={k} className="rounded-lg bg-secondary p-3">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{k}</p>
          <p className="font-heading font-bold text-navy">{v}</p>
        </div>
      ))}
    </div>
  </Card>
);

export const SEOVisual = () => (
  <Card>
    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Organic Traffic · Last 6 Months</p>
    <svg viewBox="0 0 300 140" className="w-full">
      <defs>
        <linearGradient id="seoG" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#2D7DD2" stopOpacity="0.35"/>
          <stop offset="100%" stopColor="#2D7DD2" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d="M0 110 L50 100 L100 90 L150 70 L200 55 L250 32 L300 18 L300 140 L0 140 Z" fill="url(#seoG)"/>
      <path d="M0 110 L50 100 L100 90 L150 70 L200 55 L250 32 L300 18" stroke="#1B3A6B" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {[110,100,90,70,55,32,18].map((y,i)=>(
        <circle key={i} cx={i*50} cy={y} r="3" fill="#F4C430"/>
      ))}
    </svg>
    <div className="flex justify-between mt-4 text-xs text-muted-foreground">
      <span>Jan</span><span>Mar</span><span>Jun</span>
    </div>
    <div className="mt-5 flex items-center gap-3 p-3 rounded-lg bg-gold/15">
      <span className="text-2xl font-heading font-extrabold text-navy">+68%</span>
      <span className="text-xs text-navy/80">Organic sessions vs. baseline</span>
    </div>
  </Card>
);

export const ContentVisual = () => (
  <Card>
    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Content Pipeline</p>
    <div className="space-y-3">
      {[
        { t: 'Pillar article · "Attribution in 2025"', s: 'Published', c: 'bg-gold' },
        { t: 'Ad copy test set · 12 variants', s: 'In review', c: 'bg-blue' },
        { t: 'Landing page · Spring launch', s: 'Design', c: 'bg-navy' },
        { t: 'Short-form video scripts · 8', s: 'Drafting', c: 'bg-muted-foreground/40' },
      ].map((row,i)=>(
        <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border bg-white">
          <div className="flex items-center gap-3">
            <span className={`w-2 h-2 rounded-full ${row.c}`}/>
            <span className="text-sm text-navy">{row.t}</span>
          </div>
          <span className="text-xs text-muted-foreground">{row.s}</span>
        </div>
      ))}
    </div>
  </Card>
);

export const EmailVisual = () => (
  <Card>
    <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Lifecycle Flow</p>
    <div className="relative">
      {[
        { label: 'Welcome', pct: '62%' },
        { label: 'Abandoned cart', pct: '38%' },
        { label: 'Post-purchase', pct: '44%' },
        { label: 'Win-back', pct: '27%' },
      ].map((row,i)=>(
        <div key={i} className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full bg-navy text-gold grid place-items-center text-xs font-bold">{i+1}</div>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-navy mb-1">
              <span className="font-medium">{row.label}</span>
              <span className="text-muted-foreground">Open rate {row.pct}</span>
            </div>
            <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-gradient-to-r from-navy to-blue" style={{width: row.pct}}/>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="mt-4 rounded-lg bg-gold/15 p-3 text-center">
      <p className="font-heading font-extrabold text-navy text-xl">42% avg. open rate</p>
      <p className="text-xs text-navy/70">vs. 21% industry benchmark</p>
    </div>
  </Card>
);