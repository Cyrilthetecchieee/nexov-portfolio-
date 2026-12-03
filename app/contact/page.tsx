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
    <div style={{ minHeight: '100vh', backgroundColor: '#FBFBDC', color: '#024F47' }}>
      <InnerHeader />

      <main style={{ maxWidth: '860px', margin: '0 auto', padding: '64px 20px 96px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '36px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: '#024F47',
                borderRadius: '2px',
                display: 'inline-block',
              }}
              aria-hidden="true"
            />
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: '17px', color: '#010101' }}>
              {contactPageContent.eyebrow}
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(44px, 6vw, 72px)',
              lineHeight: 1.04,
              letterSpacing: '-0.02em',
              color: '#024F47',
            }}
          >
            {contactPageContent.heading}
          </h1>

          <p
            style={{
              margin: 0,
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: '17px',
              lineHeight: '26px',
              color: '#024F47',
            }}
          >
            Prefer email? Write to{' '}
            <a href={`mailto:${siteConfig.email}`} style={{ color: '#024F47', fontWeight: 600 }}>
              {siteConfig.email}
            </a>
            . Starting a project? Use the{' '}
            <Link href="/#hire" style={{ color: '#024F47', fontWeight: 600 }}>
              hire form
            </Link>
            .
          </p>
        </div>

        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(24px, 4vw, 40px)',
            border: '1px solid rgba(2, 79, 71, 0.12)',
            boxShadow: '0 14px 36px rgba(2, 79, 71, 0.05)',
          }}
        >
          <ContactFormClient />
        </div>
      </main>

      <Footer />
    </div>
  );
}
