'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { processSteps } from '@/data/site';

/**
 * 5.7 Process — Sticky Stacking Cards
 * - Desktop (≥768px, no reduced-motion): Steps 01–04 pin sequentially; each card slides over the last
 *   while the previous card scales down slightly, accompanied by a vertical gold progress line on the left.
 * - Mobile (<768px) & reduced-motion: Clean non-sticky vertical flow.
 */
export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackWrapRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const stackWrap = stackWrapRef.current;
    if (!section || !stackWrap) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (reduceMotion || !isDesktop) {
      if (lineFillRef.current) {
        gsap.set(lineFillRef.current, { scaleY: 1 });
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: stackWrap,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.4,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('[data-process-card]', stackWrap);
      cards.forEach((card, idx) => {
        if (idx === cards.length - 1) return;
        const nextCard = cards[idx + 1];
        gsap.to(card, {
          scale: 0.94,
          opacity: 0.48,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="nexov-section"
      style={{
        background: 'linear-gradient(180deg, #0D3A30 0%, #134F42 100%)',
        color: 'var(--ivory)',
      }}
    >
      <div className="nexov-container flex flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="flex flex-col gap-4 max-w-[680px]">
            <div className="section-eyebrow">
              <span className="section-numeral">05 / 06</span>
              <span>·</span>
              <span>How We Work</span>
            </div>

            <h2
              id="process-heading"
              data-split
              className="font-display m-0 font-semibold tracking-[-0.01em]"
              style={{
                fontSize: 'var(--text-title)',
                lineHeight: 0.98,
                color: 'var(--ivory)',
              }}
            >
              <span className="reveal-mask">
                <span className="reveal-mask-inner">
                  From First Thought to{' '}
                  <em className="italic font-semibold" style={{ color: 'var(--gold-light)' }}>
                    Final Product
                  </em>
                </span>
              </span>
            </h2>
          </div>

          <p data-reveal className="m-0 max-w-[44ch] text-[16px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
            Four disciplined stages take your product from discovery and architecture to launch and continuous growth.
          </p>
        </div>

        {/* Sticky Stacking Cards + Left Gold Progress Rail */}
        <div ref={stackWrapRef} className="relative pl-6 md:pl-12">
          {/* Background Rail */}
          <div
            aria-hidden="true"
            className="absolute left-1.5 md:left-3 top-2 bottom-2 w-[1.5px]"
            style={{ backgroundColor: 'var(--ivory-12)' }}
          />
          {/* Animated Gold Fill Rail */}
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="absolute left-1.5 md:left-3 top-2 bottom-2 w-[1.5px] origin-top"
            style={{
              background: 'linear-gradient(180deg, var(--gold-light), var(--gold))',
            }}
          />

          <div className="flex flex-col gap-8 md:gap-14">
            {processSteps.map((step, idx) => (
              <article
                key={step.number}
                data-process-card
                className="md:sticky nexov-glass p-7 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 origin-top"
                style={{
                  top: `${104 + idx * 18}px`,
                  backgroundColor: 'rgba(10, 46, 38, 0.88)',
                  zIndex: idx + 1,
                }}
              >
                <div className="flex flex-col gap-4 max-w-[600px]">
                  <div className="flex items-center gap-4">
                    <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                      STEP {step.number} / 04
                    </span>
                    <span className="h-px w-10" style={{ backgroundColor: 'var(--ivory-12)' }} aria-hidden="true" />
                    <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                      NEXOV PIPELINE
                    </span>
                  </div>

                  <h3
                    className="font-display m-0 font-semibold tracking-[-0.01em]"
                    style={{
                      fontSize: 'clamp(1.85rem, 3vw, 2.75rem)',
                      lineHeight: 1.05,
                      color: 'var(--ivory)',
                    }}
                  >
                    {step.shortName}
                  </h3>

                  <p className="m-0 text-[15.5px] md:text-[16.5px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
                    {step.description}
                  </p>
                </div>

                <div className="flex flex-col gap-5 lg:w-[340px] shrink-0 lg:border-l lg:pl-8" style={{ borderColor: 'var(--ivory-12)' }}>
                  <span className="font-mono-tech" style={{ color: 'var(--gold)' }}>
                    Deliverables
                  </span>
                  <ul className="m-0 p-0 list-none grid grid-cols-2 gap-y-2.5 gap-x-4">
                    {step.deliverables.map((d) => (
                      <li key={d} className="text-[13.5px] font-medium flex items-center gap-2" style={{ color: 'var(--ivory)' }}>
                        <span className="h-1 w-1 rounded-full shrink-0" style={{ backgroundColor: 'var(--gold-light)' }} aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-2">
                    <Link href="/#hire" className="nexov-link-underline font-mono-tech inline-flex items-center gap-2 no-underline" style={{ color: 'var(--gold-light)' }}>
                      <span>Start This Phase</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
