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
            Terms of Service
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
            All project deliverables, timelines, intellectual property transfers, and payment milestones are governed by individual written Statements of Work agreed between {siteConfig.brand} and each client partner prior to kickoff.
          </p>
          <p className="m-0 text-[15px] leading-[1.65]" style={{ color: 'var(--cream-soft)' }}>
            For questions regarding these terms, contact{' '}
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
