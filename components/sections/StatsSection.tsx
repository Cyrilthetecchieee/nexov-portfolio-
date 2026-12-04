'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stats, StatItem } from '@/data/stats';
import { timeline } from '@/data/timeline';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motionConfig';

function AnimatedCounter({ item, shouldStart }: { item: StatItem; shouldStart: boolean }) {
  const [value, setValue] = useState<number>(item.target);

  useEffect(() => {
    if (!shouldStart) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(item.target);
      return;
    }

    const duration = 1150;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.max(1, Math.round(eased * item.target)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldStart, item.target]);

  return (
    <span className="tabular-nums">
      {value}
      {item.suffix}
    </span>
  );
}

/**
 * 5.8 Stats / Impact + Growth Timeline
 * - Huge serif numbers in one row separated by hairlines (zero boxes)
 * - Tabular numerals counting up on viewport entry
 * - Single gold timeline line drawing across with milestones appearing sequentially
 */
export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      return () => io.disconnect();
    }

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: MOTION_DURATION.section,
            ease: MOTION_EASE.transition,
            scrollTrigger: {
              trigger: lineRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      gsap.fromTo(
        el.querySelectorAll('[data-milestone]'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: MOTION_DURATION.element,
          stagger: 0.12,
          ease: MOTION_EASE.entrance,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el.querySelector('[data-timeline-row]'),
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      aria-label="Impact Metrics & Growth Timeline"
      className="nexov-section"
      style={{
        background: 'linear-gradient(180deg, #134F42 0%, #0D3A30 100%)',
        color: 'var(--ivory)',
      }}
    >
      <div className="nexov-container flex flex-col gap-20">
        {/* Huge Serif Stats Row Separated by Hairlines (Zero Boxes) */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border-y divide-y lg:divide-y-0 lg:divide-x divide-[var(--ivory-12)]"
          style={{ borderColor: 'var(--ivory-12)' }}
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              data-reveal
              className={`py-10 flex flex-col gap-3 ${
                idx === 0 ? 'lg:pr-10' : idx === stats.length - 1 ? 'lg:pl-10' : 'lg:px-10'
              } ${idx % 2 === 0 ? 'pr-4' : 'pl-4 lg:pl-10'}`}
            >
              <div
                className="font-display font-semibold tracking-[-0.02em]"
                style={{
                  fontSize: 'clamp(3rem, 6vw, 5.25rem)',
                  lineHeight: 0.95,
                  color: 'var(--gold-light)',
                }}
              >
                <AnimatedCounter item={stat} shouldStart={started} />
              </div>
              <div className="font-mono-tech" style={{ color: 'var(--ivory-70)' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Growth Timeline Single Gold Line */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div className="section-eyebrow">
              <span className="section-numeral">01 → 05</span>
              <span>·</span>
              <span>Studio Evolution</span>
            </div>
            <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
              BUILT PHASE BY PHASE
            </span>
          </div>

          <div data-timeline-row className="relative pt-4">
            {/* Base hairline */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-0 right-0 h-[1px]"
              style={{ backgroundColor: 'var(--ivory-12)' }}
            />
            {/* Drawn gold line */}
            <div
              ref={lineRef}
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-0 right-0 h-[1.5px] origin-left"
              style={{
                background: 'linear-gradient(90deg, var(--bronze), var(--gold), var(--gold-light))',
              }}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-2 lg:pt-8">
              {timeline.map((entry, idx) => (
                <article key={entry.id} data-milestone className="relative flex flex-col gap-2">
                  <span
                    aria-hidden="true"
                    className="hidden lg:block absolute -top-[27px] left-0 h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: idx === timeline.length - 1 ? 'var(--gold-light)' : 'var(--bg-deep)',
                      border: '1.5px solid var(--gold)',
                    }}
                  />
                  <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                    {entry.phase}
                  </span>
                  <h3 className="font-display m-0 text-[22px] font-semibold leading-[1.15]" style={{ color: 'var(--ivory)' }}>
                    {entry.title}
                  </h3>
                  <p className="m-0 text-[13.5px] leading-[1.55]" style={{ color: 'var(--ivory-70)' }}>
                    {entry.milestone}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
