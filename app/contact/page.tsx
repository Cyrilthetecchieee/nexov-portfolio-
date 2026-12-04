import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import InnerHeader from '@/components/layout/InnerHeader';
import ContactFormClient from '@/components/sections/ContactFormClient';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { contactPageContent, siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ${siteConfig.brand} (${siteConfig.email}) in ${siteConfig.location} for web, mobile, UI/UX, branding, and digital marketing projects.`,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact | ${siteConfig.logoText}`,
    description: contactPageContent.text,
    url: `${siteConfig.baseUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--emerald-void)', color: 'var(--cream)' }}>
      <InnerHeader />

      <main className="mx-auto max-w-[860px] px-5 py-16 md:py-24">
        <div className="flex flex-col gap-4 mb-10">
          <div className="section-eyebrow" style={{ color: 'var(--gold-bright)' }}>
            <span className="h-2 w-2 rotate-45" style={{ backgroundColor: 'var(--gold)' }} aria-hidden="true" />
            <span>{contactPageContent.eyebrow}</span>
          </div>

          <h1
            className="font-display m-0 font-semibold tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(44px, 6vw, 72px)',
              lineHeight: 1.04,
              color: 'var(--cream)',
            }}
          >
            {contactPageContent.heading}
          </h1>

          <p className="m-0 text-[16px] md:text-[17px] leading-[1.65]" style={{ color: 'var(--cream-soft)' }}>
            Prefer email? Write to{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold underline" style={{ color: 'var(--gold-bright)' }}>
              {siteConfig.email}
            </a>
            . Starting a project? Try the 3-step{' '}
            <Link href="/#hire" className="font-semibold underline" style={{ color: 'var(--gold-bright)' }}>
              Build Your Brief
            </Link>
            .
          </p>
        </div>

        <div
          className="rounded-[28px] p-6 md:p-10"
          style={{
            backgroundColor: 'var(--emerald-deep)',
            border: '1px solid var(--gold-border)',
            boxShadow: '0 24px 56px rgba(0, 0, 0, 0.35)',
          }}
        >
          <ContactFormClient />
        </div>
      </main>

      <Footer />
    </div>
  );
}
