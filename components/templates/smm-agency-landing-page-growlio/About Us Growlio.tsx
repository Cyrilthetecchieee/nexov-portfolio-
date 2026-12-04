'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aboutContent, ecosystemBrands, siteConfig } from '@/data/site';

const MANIFESTO_FACTS = [
  { label: 'FULL-STACK STUDIO', value: 'Design, Web & Mobile' },
  { label: 'COIMBATORE, INDIA', value: 'Building for teams worldwide' },
  { label: '200+ PROJECTS', value: '98% client satisfaction' },
];

/**
 * 5.3 About / Manifesto
 * - One large serif statement where each word lights up from 20% to 100% ivory on scroll
 * - Beside it: 3 key facts with mono labels + hairline-separated Nexov Ecosystem summary (zero boxes)
 */
export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    const stmt = statementRef.current;
    if (!el || !stmt) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = stmt.querySelectorAll<HTMLElement>('[data-manifesto-word]');

    if (reduceMotion) {
      gsap.set(words, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: stmt,
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: 0.35,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const scrollToWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (window.__nexovScrollTo) {
      window.__nexovScrollTo('#works');
    } else {
      document.querySelector('#works')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const leadTokens = aboutContent.headingLead.split(' ');
  const accentTokens = aboutContent.headingAccent.split(' ');
  const descTokens = `${aboutContent.description} ${siteConfig.tagline}`.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="nexov-section"
      style={{
        background: 'linear-gradient(180deg, #0D3A30 0%, #0A2E26 100%)',
        color: 'var(--ivory)',
      }}
    >
      <div className="nexov-container flex flex-col gap-16">
        <div className="flex items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="section-eyebrow">
            <span className="section-numeral">01 / 06</span>
            <span>·</span>
            <span>{aboutContent.label}</span>
          </div>
          <span className="font-mono-tech hidden sm:inline" style={{ color: 'var(--ivory-70)' }}>
            {siteConfig.secondaryLine}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Scroll-Scrubbed Serif Manifesto Statement */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h2 id="about-heading" className="sr-only">
              {aboutContent.headingLead} {aboutContent.headingAccent}
            </h2>

            <p
              ref={statementRef}
              className="font-display m-0 font-medium tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(1.85rem, 3.3vw, 3.1rem)',
                lineHeight: 1.18,
                color: 'var(--ivory)',
              }}
            >
              {leadTokens.map((w, i) => (
                <span key={`l-${i}`} data-manifesto-word className="inline-block mr-[0.26em]">
                  {w}
                </span>
              ))}
              {accentTokens.map((w, i) => (
                <em
                  key={`a-${i}`}
                  data-manifesto-word
                  className="inline-block mr-[0.26em] italic font-semibold"
                  style={{ color: 'var(--gold-light)' }}
                >
                  {w}
                </em>
              ))}
              <span className="block h-4" aria-hidden="true" />
              <span className="text-[0.72em] font-normal leading-[1.35]">
                {descTokens.map((w, i) => (
                  <span key={`d-${i}`} data-manifesto-word className="inline-block mr-[0.25em]">
                    {w}
                  </span>
                ))}
              </span>
            </p>

            <div data-reveal className="pt-2">
              <Link href="/#works" onClick={scrollToWorks} className="btn-gold">
                <span>Explore Our Work</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right: 3 Key Facts + Hairline Ecosystem Index (Zero Boxes) */}
          <div className="lg:col-span-5 flex flex-col gap-10 lg:border-l lg:pl-10" style={{ borderColor: 'var(--ivory-12)' }}>
            <dl className="m-0 flex flex-col divide-y divide-[var(--ivory-12)] border-y" style={{ borderColor: 'var(--ivory-12)' }}>
              {MANIFESTO_FACTS.map((fact) => (
                <div key={fact.label} data-reveal className="py-5 flex flex-col gap-1.5">
                  <dt className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                    {fact.label}
                  </dt>
                  <dd className="m-0 font-display text-[24px] font-semibold leading-tight" style={{ color: 'var(--ivory)' }}>
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Hairline-divided Studio Arms (preserves Ecosystem copy without boxes) */}
            <div data-reveal className="flex flex-col gap-3">
              <div className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                Nexov Ecosystem
              </div>
              <div className="flex flex-col divide-y divide-[var(--ivory-12)] border-t" style={{ borderColor: 'var(--ivory-12)' }}>
                {ecosystemBrands.map((arm) => (
                  <div key={arm.id} className="py-3 flex items-baseline justify-between gap-4">
                    <div>
                      <span className="font-display text-[20px] font-semibold" style={{ color: 'var(--ivory)' }}>
                        {arm.name}
                      </span>
                      <span className="ml-2.5 text-[13px]" style={{ color: 'var(--ivory-70)' }}>
                        — {arm.role}
                      </span>
                    </div>
                    <span className="font-mono-tech text-[10.5px] shrink-0" style={{ color: 'var(--gold)' }}>
                      {arm.step.split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
