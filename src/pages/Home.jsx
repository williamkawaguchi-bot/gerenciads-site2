import React from 'react';
import useReveal from '@/hooks/useReveal';
import Hero from '@/components/home/Hero';
import StatsBar from '@/components/home/StatsBar';
import ServicesGrid from '@/components/home/ServicesGrid';
import WhyUs from '@/components/home/WhyUs';
import FeaturedCase from '@/components/home/FeaturedCase';
import BlogTeaser from '@/components/home/BlogTeaser';
import CTABanner from '@/components/home/CTABanner';

export default function Home() {
  useReveal();
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <WhyUs />
      <FeaturedCase />
      <BlogTeaser />
      <CTABanner />
    </>
  );
}