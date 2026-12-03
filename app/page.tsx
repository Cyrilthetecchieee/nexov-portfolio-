"use client";

import React from 'react';
import Header from '@/components/templates/smm-agency-landing-page-growlio/Header Growlio';
import About from '@/components/templates/smm-agency-landing-page-growlio/About Us Growlio';
import Services from '@/components/templates/smm-agency-landing-page-growlio/Our Services Growlio';
import CaseStudy from '@/components/templates/smm-agency-landing-page-growlio/Case Studies Growlio';
import Whychooseus from '@/components/templates/smm-agency-landing-page-growlio/Why Choose Us Growlio';
import Process from '@/components/templates/smm-agency-landing-page-growlio/Our Process Growlio';
import Pricing from '@/components/templates/smm-agency-landing-page-growlio/Pricing Growlio';
import Testimonials from '@/components/templates/smm-agency-landing-page-growlio/Testimonials Growlio';
import FAQ from '@/components/templates/smm-agency-landing-page-growlio/FAQ Growlio';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';

export default function Page() {
  return (
    <main style={{ width: '100%', overflowX: 'clip' }}>
      <Header />
      <About />
      <Services />
      <CaseStudy />
      <Whychooseus />
      <Process />
      <Pricing />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
