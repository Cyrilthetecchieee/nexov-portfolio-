import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${siteConfig.brand} — ${siteConfig.descriptor} based in ${siteConfig.location}.`,
  alternates: {
    canonical: '/terms-of-service',
  },
  openGraph: {
    title: `Terms of Service | ${siteConfig.logoText}`,
    description: `Terms of Service for ${siteConfig.brand}.`,
    url: `${siteConfig.baseUrl}/terms-of-service`,
  },
};

export default function TermsOfServicePage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#FBFBDC', color: '#024F47' }}>
      <InnerHeader />

      <main style={{ maxWidth: '860px', margin: '0 auto', padding: '64px 20px 96px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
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
              Legal
            </span>
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(40px, 6vw, 68px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#024F47',
            }}
          >
            Terms of Service
          </h1>
          <p style={{ margin: 0, fontFamily: "'Inter Tight', sans-serif", fontSize: '15px', color: '#688783' }}>
            {siteConfig.brand} · {siteConfig.location} · Est. {siteConfig.founded}
          </p>
        </div>

        <article
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(24px, 4vw, 40px)',
            border: '1px solid rgba(2, 79, 71, 0.12)',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          <p style={{ margin: 0, fontFamily: "'Inter Tight', sans-serif", fontSize: '16px', lineHeight: '26px', color: '#024F47' }}>
            [CONFIRM: legal text]
          </p>
          <p style={{ margin: 0, fontFamily: "'Inter Tight', sans-serif", fontSize: '15px', lineHeight: '24px', color: '#688783' }}>
            For questions regarding these terms, contact{' '}
            <a href={`mailto:${siteConfig.email}`} style={{ color: '#024F47', fontWeight: 600 }}>
              {siteConfig.email}
            </a>{' '}
            or return to <Link href="/" style={{ color: '#024F47', fontWeight: 600 }}>Home</Link>.
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
}
