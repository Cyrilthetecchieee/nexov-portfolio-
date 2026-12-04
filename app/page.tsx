import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/templates/smm-agency-landing-page-growlio/Header Growlio';
import About from '@/components/templates/smm-agency-landing-page-growlio/About Us Growlio';
import ServiceCatalogSection from '@/components/sections/ServiceCatalogSection';
import CaseStudy from '@/components/templates/smm-agency-landing-page-growlio/Case Studies Growlio';
import ToolsChipGridSection from '@/components/sections/ToolsChipGridSection';
import Process from '@/components/templates/smm-agency-landing-page-growlio/Our Process Growlio';
import StatsSection from '@/components/sections/StatsSection';
import ClientTestimonialsSection from '@/components/sections/ClientTestimonialsSection';
import HireSection from '@/components/sections/HireSection';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: siteConfig.seo.homeTitle,
  description: siteConfig.seo.homeDescription,
  keywords: siteConfig.seo.keywords,
  alternates: {
    canonical: '/',
  },
};

export default function Page() {
  return (
    <div style={{ width: '100%', overflowX: 'clip' }}>
      <Header />
      <main>
        <About />
        <ServiceCatalogSection />
        <CaseStudy />
        <ToolsChipGridSection />
        <Process />
        <StatsSection />
        <ClientTestimonialsSection />
        <HireSection />
      </main>
      <Footer />
    </div>
  );
}
