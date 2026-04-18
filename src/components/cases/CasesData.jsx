export const filters = ['All', 'Paid Media', 'SEO', 'Email', 'E-commerce', 'B2B'];

export const cases = [
  {
    id: 'fashionhub',
    client: 'FashionHub',
    industry: 'E-commerce',
    tags: ['Paid Media', 'E-commerce'],
    challenge: 'Plateaued at 1.4x ROAS despite rising ad spend. Creative fatigue and overlapping audiences across Meta and Google.',
    solution: 'Rebuilt account structure, launched a 12-variant creative testing system, introduced TOF/MOF/BOF audiences.',
    kpis: [
      { label: 'ROAS',    value: '1.4x → 4.8x' },
      { label: 'CAC',     value: '-62%' },
      { label: 'Revenue', value: '+218%' },
    ],
    results: 'Within 90 days FashionHub became profitable at scale, unlocked creative-driven growth, and 3x\'d daily spend without CAC degradation.',
  },
  {
    id: 'legaledge',
    client: 'LegalEdge',
    industry: 'B2B Services',
    tags: ['SEO', 'B2B'],
    challenge: 'Invisible on search for high-intent legal keywords. Organic pipeline contributed under 8% of new leads.',
    solution: 'Technical SEO remediation, topic-cluster content strategy, and strategic link building across legal publications.',
    kpis: [
      { label: 'Organic traffic',  value: '+340%' },
      { label: 'Top-3 keywords',   value: '14 new' },
      { label: 'Qualified leads',  value: '+89%' },
    ],
    results: 'Organic became LegalEdge\'s #1 lead channel, delivering predictable pipeline at a fraction of paid CAC.',
  },
  {
    id: 'nutrilife',
    client: 'NutriLife',
    industry: 'Health & Wellness',
    tags: ['Email', 'E-commerce'],
    challenge: 'Under-monetized email list of 180k subscribers. Flat broadcast-only strategy with 18% open rate.',
    solution: 'Built 7 lifecycle flows, RFM-based segmentation, deliverability overhaul, and revenue-focused A/B testing.',
    kpis: [
      { label: 'Open rate',        value: '18% → 44%' },
      { label: 'Revenue / email',  value: '+3.2x' },
      { label: 'Email % of rev.',  value: '11% → 31%' },
    ],
    results: 'Email became NutriLife\'s highest-margin channel, powering retention and VIP tier economics.',
  },
  {
    id: 'buildpro',
    client: 'BuildPro',
    industry: 'SaaS',
    tags: ['Paid Media', 'B2B'],
    challenge: 'Rising CPA on Google Ads and low SQL conversion rate. Sales team reporting low lead quality.',
    solution: 'Intent-based keyword overhaul, lead-scoring integration, offline conversion uploads, and LinkedIn ABM layer.',
    kpis: [
      { label: 'CPA',         value: '-54%' },
      { label: 'MQLs',        value: '+127%' },
      { label: 'SQL rate',    value: '+38%' },
    ],
    results: 'BuildPro cut CAC in half while increasing pipeline velocity, hitting ARR targets a full quarter early.',
  },
  {
    id: 'citymart',
    client: 'CityMart',
    industry: 'Omnichannel Retail',
    tags: ['Paid Media', 'SEO', 'Email', 'E-commerce'],
    challenge: 'Fragmented funnel across paid, organic, and email. Conversion rate stuck at 1.1% with flat LTV.',
    solution: 'Unified full-funnel strategy: awareness video, middle-funnel retargeting, SEO-led demand, lifecycle email.',
    kpis: [
      { label: 'CVR',   value: '1.1% → 3.8%' },
      { label: 'ROAS',  value: '5.1x' },
      { label: 'LTV',   value: '+67%' },
    ],
    results: 'CityMart achieved best-ever quarter and opened 4 new regional markets on the back of unit-economic gains.',
  },
  {
    id: 'edupath',
    client: 'EduPath',
    industry: 'EdTech',
    tags: ['SEO', 'Content'],
    challenge: 'Low content velocity and minimal organic visibility for course-related search terms. Paid CAC rising.',
    solution: 'Content engine producing 12 SEO articles/month, pillar-cluster architecture, programmatic landing pages.',
    kpis: [
      { label: 'Blog traffic',  value: '+410%' },
      { label: 'Enrollments',   value: '+92%' },
      { label: 'Organic % mix', value: '9% → 38%' },
    ],
    results: 'EduPath built a durable organic moat, reducing reliance on paid acquisition and lifting overall margins.',
  },
];

export const testimonials = [
  { quote: 'The most measurable agency we have ever worked with. ROAS jumped in week three and kept climbing.',
    name: 'Carolina Mendes', title: 'CMO', company: 'FashionHub' },
  { quote: 'They treated our pipeline like their own P&L. Best investment in our GTM stack this year.',
    name: 'Daniel Reis',     title: 'VP Growth', company: 'BuildPro' },
  { quote: 'Transparent, fast, and brilliant on creative. Our list went from cost center to revenue engine.',
    name: 'Patricia Liu',    title: 'Head of E-commerce', company: 'NutriLife' },
];