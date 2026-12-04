import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import InnerHeader from '@/components/layout/InnerHeader';
import Footer from '@/components/templates/smm-agency-landing-page-growlio/Footer Growlio';
import { siteConfig } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${siteConfig.brand} — ${siteConfig.descriptor} based in ${siteConfig.location}.`,
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.logoText}`,
    description: `Privacy Policy for ${siteConfig.brand}.`,
    url: `${siteConfig.baseUrl}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--emerald-void)', color: 'var(--cream)' }}>
      <InnerHeader />

      <main className="mx-auto max-w-[860px] px-5 py-16 md:py-24">
        <div className="flex flex-col gap-4 mb-8">
          <div className="section-eyebrow" style={{ color: 'var(--gold-bright)' }}>
            <span className="h-2 w-2 rotate-45" style={{ backgroundColor: 'var(--gold)' }} aria-hidden="true" />
            <span>Legal</span>
          </div>

          <h1
            className="font-display m-0 font-semibold tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(40px, 6vw, 68px)',
              lineHeight: 1.05,
              color: 'var(--cream)',
            }}
          >
            Privacy Policy
          </h1>
          <p className="m-0 text-[15px]" style={{ color: 'var(--cream-soft)' }}>
            {siteConfig.brand} · {siteConfig.location}
          </p>
        </div>

        <article
          className="rounded-[24px] p-6 md:p-10 flex flex-col gap-5"
          style={{
            backgroundColor: 'var(--emerald-deep)',
            border: '1px solid var(--gold-border)',
          }}
        >
          <p className="m-0 text-[16px] leading-[1.7]" style={{ color: 'var(--cream)' }}>
            {siteConfig.brand} respects your privacy. Information submitted via our interactive project brief or direct email is used solely to respond to your project inquiry and deliver requested technology solutions. We never sell or rent personal contact information to third parties.
          </p>
          <p className="m-0 text-[15px] leading-[1.65]" style={{ color: 'var(--cream-soft)' }}>
            For privacy inquiries, contact{' '}
            <a href={`mailto:${siteConfig.email}`} className="font-semibold underline" style={{ color: 'var(--gold-bright)' }}>
              {siteConfig.email}
            </a>{' '}
            or return to{' '}
            <Link href="/" className="font-semibold underline" style={{ color: 'var(--gold-bright)' }}>
              Home
            </Link>
            .
          </p>
        </article>
      </main>

      <Footer />
    </div>
  );
}
