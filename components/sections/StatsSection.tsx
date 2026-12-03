"use client";

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { stats, StatItem } from '@/data/stats';

function AnimatedCounter({ item, shouldStart }: { item: StatItem; shouldStart: boolean }) {
  const [value, setValue] = useState<number>(item.target);

  useEffect(() => {
    if (!shouldStart) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setValue(item.target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.max(1, Math.round(eased * item.target));
      setValue(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [shouldStart, item.target]);

  return (
    <span>
      {value}
      {item.suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });

  return (
    <section
      aria-label="Key Metrics"
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
      }}
    >
      <div
        className="rounded-b-[40px] md:rounded-b-[60px]"
        style={{
          width: '100%',
          backgroundColor: '#1A1B1B',
          padding: '24px 20px 72px',
          boxSizing: 'border-box',
        }}
      >
        <div
          ref={ref}
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              style={{
                backgroundColor: idx === 0 ? '#024F47' : '#232525',
                border: '1px solid rgba(251, 251, 220, 0.12)',
                borderRadius: '24px',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <div
                style={{
                  fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                  fontWeight: 700,
                  fontSize: 'clamp(38px, 4.5vw, 56px)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.02em',
                  color: '#FBFBDC',
                }}
              >
                <AnimatedCounter item={stat} shouldStart={isInView} />
              </div>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 500,
                  fontSize: '15px',
                  lineHeight: '22px',
                  color: '#C6C6C7',
                }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
        <p
          style={{
            margin: 0,
            textAlign: 'right',
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: '12px',
            color: 'rgba(251, 251, 220, 0.6)',
          }}
        >
          [CONFIRM: all stats]
        </p>
        </div>
      </div>
    </section>
  );
}
