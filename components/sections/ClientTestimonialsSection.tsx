'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { testimonials } from '@/data/testimonials';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motionConfig';

const AUTO_ADVANCE_MS = 6000;

/**
 * 5.9 Testimonials
 * - One quote at a time in large serif italic with initials avatar, name, role & company
 * - Cross-fades every 6s with a gold progress bar, manual arrows, and hover/focus pause
 */
export default function ClientTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);

  const current = testimonials[activeIndex] ?? testimonials[0];

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || isPaused) return;

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / AUTO_ADVANCE_MS);
      setProgress(ratio);
      if (ratio >= 1) {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    setProgress(0);
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, isPaused]);

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: MOTION_DURATION.element * 0.65, ease: MOTION_EASE.entrance, clearProps: 'transform,opacity' }
    );
  }, [activeIndex]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);

  return (
    <section
      id="testimonials"
      aria-labelledby="client-testimonials-heading"
      className="nexov-section"
      style={{
        background: 'linear-gradient(180deg, #0D3A30 0%, #0A2E26 100%)',
        color: 'var(--ivory)',
      }}
    >
      <div className="nexov-container flex flex-col gap-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="section-eyebrow">
            <span className="section-numeral">06 / 06</span>
            <span>·</span>
            <h2 id="client-testimonials-heading" className="m-0 font-mono-tech text-inherit">
              Client Voices
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono-tech tabular-nums" style={{ color: 'var(--ivory-70)' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="h-10 w-10 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-250 hover:border-[var(--gold-light)]"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid var(--ivory-12)',
                  color: 'var(--ivory)',
                }}
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="h-10 w-10 rounded-full flex items-center justify-center cursor-pointer transition-colors duration-250 hover:border-[var(--gold-light)]"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid var(--gold)',
                  color: 'var(--gold-light)',
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Single Centered Quote Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="flex flex-col gap-10 max-w-[980px]"
        >
          <div ref={quoteRef} className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                {current.category}
              </span>
              <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                · {current.projectTitle}
              </span>
            </div>

            <blockquote
              className="font-display italic m-0 font-medium tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.75rem)',
                lineHeight: 1.24,
                color: 'var(--ivory)',
              }}
            >
              “{current.quote}”
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-6 pt-4">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="h-12 w-12 rounded-full flex items-center justify-center font-mono-tech font-semibold shrink-0"
                  style={{
                    border: '1px solid var(--gold)',
                    backgroundColor: 'rgba(212, 175, 90, 0.14)',
                    color: 'var(--gold-light)',
                  }}
                >
                  {current.initials}
                </div>
                <div>
                  <div className="text-[16px] font-semibold" style={{ color: 'var(--ivory)' }}>
                    {current.name}
                  </div>
                  <div className="text-[13.5px]" style={{ color: 'var(--ivory-70)' }}>
                    {current.roleCompany}
                  </div>
                </div>
              </div>

              <Link
                href={`/works/${current.projectSlug}`}
                onClick={(e) => {
                  if (window.__nexovNavigate) {
                    e.preventDefault();
                    window.__nexovNavigate(`/works/${current.projectSlug}`);
                  }
                }}
                className="nexov-link-underline font-mono-tech inline-flex items-center gap-2 no-underline"
                style={{ color: 'var(--gold-light)' }}
              >
                <span>Read Case Study</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* 6-Second Gold Auto-Advance Progress Line */}
          <div className="h-[1.5px] w-full overflow-hidden" style={{ backgroundColor: 'var(--ivory-12)' }} aria-hidden="true">
            <div
              className="h-full w-full origin-left"
              style={{
                background: 'linear-gradient(90deg, var(--bronze), var(--gold), var(--gold-light))',
                transform: `scaleX(${progress.toFixed(4)})`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
