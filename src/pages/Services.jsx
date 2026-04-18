import React from 'react';
import useReveal from '@/hooks/useReveal';
import PageHero from '@/components/shared/PageHero';
import ServiceSection from '@/components/services/ServiceSection';
import ComparisonTable from '@/components/services/ComparisonTable';
import CTABanner from '@/components/home/CTABanner';
import { PaidMediaVisual, SEOVisual, ContentVisual, EmailVisual } from '@/components/services/ServiceVisuals';
import { Target, Search, PenTool, Mail } from 'lucide-react';

const services = [
  {
    icon: Target,
    subtitle: 'Paid Media',
    title: 'Performance campaigns engineered for profitable scale.',
    description: 'We architect and optimize paid acquisition across Google, Meta, TikTok, and LinkedIn Ads. Every campaign is structured around ROAS, CPL, and incremental lift — not impressions.',
    features: ['Google Ads (Search, PMax, YouTube)', 'Meta Ads (Facebook + Instagram)', 'TikTok & LinkedIn campaigns', 'Continuous A/B creative testing', 'Advanced audience segmentation', 'Attribution & incrementality testing'],
    kpi: 'Average 4.2x ROAS across managed accounts',
    visual: <PaidMediaVisual />,
  },
  {
    icon: Search,
    subtitle: 'SEO',
    title: 'Organic growth that compounds month over month.',
    description: 'Technical SEO, on-page optimization, and strategic link building that aligns with search intent. Local SEO for service businesses, topical authority for content-led brands.',
    features: ['Technical audits & Core Web Vitals', 'On-page & content optimization', 'Backlink acquisition', 'Local SEO & Google Business', 'Topic clusters & pillar strategy', 'GSC & GA4 reporting'],
    kpi: '68% average organic traffic increase in 6 months',
    visual: <SEOVisual />,
  },
  {
    icon: PenTool,
    subtitle: 'Content Creation',
    title: 'Content that earns attention — and conversions.',
    description: 'Blog posts, ad copy, landing pages, video scripts, and social content produced by specialists who understand performance marketing as deeply as they understand story.',
    features: ['SEO-optimized blog content', 'Direct-response ad copy', 'High-converting landing pages', 'Short-form video scripts', 'Social & newsletter content', 'Content repurposing system'],
    kpi: '3.1x engagement lift across channels',
    visual: <ContentVisual />,
  },
  {
    icon: Mail,
    subtitle: 'Email Marketing',
    title: 'The highest-ROI channel, managed properly.',
    description: 'Segmentation, automated drip flows, behavioral triggers, and deliverability maintenance. We turn your list into the most predictable revenue channel you own.',
    features: ['Welcome & onboarding flows', 'Abandoned cart & browse recovery', 'Post-purchase & winback flows', 'Behavioral triggers & RFM', 'Deliverability & list hygiene', 'A/B testing & revenue reporting'],
    kpi: '42% avg. open rate vs. 21% industry benchmark',
    visual: <EmailVisual />,