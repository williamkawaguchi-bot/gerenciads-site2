import React from 'react';
import useReveal from '@/hooks/useReveal';
import PageHero from '@/components/shared/PageHero';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';
import FAQ from '@/components/contact/FAQ';

export default function Contact() {
  useReveal();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Grow Your Business Together"
        subtitle="Tell us about your brand and goals. We'll reply within one business day with either a quick answer or a link to book a strategy call."
      />

      <section className="pb-20">
        <div className="container-page grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="reveal"><ContactForm /></div>
          <div className="reveal" data-delay="150"><ContactInfo /></div>
        </div>
      </section>

      <FAQ />
    </>
  );
}