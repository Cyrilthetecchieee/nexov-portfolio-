'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { stackTools, StackCategory } from '@/data/tools';
import TechLogoIcon from '@/components/ui/TechLogoIcon';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motionConfig';

type ConsoleTab = {
  id: Exclude<StackCategory, 'All'>;
  label: string;
  code: string;
};

const CONSOLE_TABS: ConsoleTab[] = [
  { id: 'Design', label: 'Design', code: '01' },
  { id: 'Frontend', label: 'Frontend', code: '02' },
  { id: 'Backend', label: 'Backend', code: '03' },
  { id: 'Database', label: 'Database', code: '04' },
  { id: 'Mobile', label: 'Mobile', code: '05' },
  { id: 'Cloud & DevOps', label: 'Cloud', code: '06' },
];

/**
 * 5.6 Tech Stack — Option (B) Tabbed Console on Blueprint Grid
 * - Styled like a technical terminal on a faint 64px blueprint grid
 * - Tabs: Design | Frontend | Backend | Database | Mobile | Cloud
 * - Staggers tools as ivory monochrome SVG logos + name + one-line use; turns gold on hover
 * - Zero cramped tool-dump rows or duplicate marquees
 */
export default function ToolsChipGridSection() {
  const [activeTab, setActiveTab] = useState<ConsoleTab['id']>('Frontend');
  const listRef = useRef<HTMLDivElement>(null);

  const activeTools = stackTools.filter((t) => t.category === activeTab);
  const activeMeta = CONSOLE_TABS.find((t) => t.id === activeTab) ?? CONSOLE_TABS[0];

  useLayoutEffect(() => {
    const container = listRef.current;
    if (!container) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = container.querySelectorAll<HTMLElement>('[data-console-tool]');
    gsap.fromTo(
      items,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: MOTION_DURATION.element * 0.6,
        stagger: 0.06,
        ease: MOTION_EASE.entrance,
        clearProps: 'transform,opacity',
      }
    );
  }, [activeTab]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = CONSOLE_TABS[(idx + 1) % CONSOLE_TABS.length];
      setActiveTab(next.id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = CONSOLE_TABS[(idx - 1 + CONSOLE_TABS.length) % CONSOLE_TABS.length];
      setActiveTab(prev.id);
    }
  };

  return (
    <section
      id="stack"
      aria-labelledby="tools-stack-heading"
      className="nexov-section bg-blueprint-grid"
      style={{
        backgroundColor: 'var(--bg-deep)',
        color: 'var(--ivory)',
      }}
    >
      <div className="nexov-container flex flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-4 max-w-[680px]">
            <div className="section-eyebrow">
              <span className="section-numeral">04 / 06</span>
              <span>·</span>
              <span>Our Stack</span>
            </div>

            <h2
              id="tools-stack-heading"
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
                  Production-Grade{' '}
                  <em className="italic font-semibold" style={{ color: 'var(--gold-light)' }}>
                    Technologies
                  </em>
                </span>
              </span>
            </h2>
          </div>

          <p data-reveal className="m-0 max-w-[42ch] text-[16px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
            Every layer of our frontend, backend, mobile, database, cloud, and design toolchain.
          </p>
        </div>

        {/* Single Tabbed Engineering Console (1 Glass Surface) */}
        <div className="nexov-glass overflow-hidden">
          {/* Console Top Bar + Tabs */}
          <div
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-6 py-4 border-b"
            style={{
              borderColor: 'var(--ivory-12)',
              backgroundColor: 'rgba(10, 46, 38, 0.55)',
            }}
          >
            <div className="font-mono-tech flex items-center gap-3" style={{ color: 'var(--ivory-70)' }}>
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'var(--gold-light)' }} aria-hidden="true" />
              <span>NEXOV_CONSOLE // LAYER_{activeMeta.code}</span>
            </div>

            <div
              role="tablist"
              aria-label="Technology stack categories"
              className="flex flex-wrap items-center gap-1"
            >
              {CONSOLE_TABS.map((tab, idx) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`stack-tab-${tab.code}`}
                    aria-selected={isActive}
                    aria-controls={`stack-panel-${tab.code}`}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className="font-mono-tech px-3.5 py-2 rounded-full transition-all duration-250 cursor-pointer border-0"
                    style={{
                      backgroundColor: isActive ? 'var(--gold)' : 'transparent',
                      color: isActive ? 'var(--bg-ink)' : 'var(--ivory-70)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Console Tool Matrix (Hairline Separated, Zero Inner Boxes) */}
          <div
            ref={listRef}
            id={`stack-panel-${activeMeta.code}`}
            role="tabpanel"
            aria-labelledby={`stack-tab-${activeMeta.code}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          >
            {activeTools.map((tool, idx) => (
              <div
                key={tool.id}
                data-console-tool
                className="group p-6 md:p-8 flex items-start gap-5 border-b md:border-r transition-colors duration-300"
                style={{ borderColor: 'var(--ivory-12)' }}
              >
                <div
                  className="pt-1 shrink-0 transition-colors duration-300 text-[var(--ivory)] group-hover:text-[var(--gold-light)]"
                >
                  <TechLogoIcon nameOrId={tool.id} size={28} />
                </div>

                <div className="flex flex-col gap-1.5 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3
                      className="font-display m-0 text-[24px] font-semibold leading-none transition-colors duration-300 group-hover:text-[var(--gold-light)]"
                      style={{ color: 'var(--ivory)' }}
                    >
                      {tool.name}
                    </h3>
                    <span className="font-mono-tech text-[10.5px]" style={{ color: 'var(--ivory-45)' }}>
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="m-0 text-[14px] leading-[1.55]" style={{ color: 'var(--ivory-70)' }}>
                    {tool.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Console Footer Status */}
          <div
            className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 border-t font-mono-tech"
            style={{
              borderColor: 'var(--ivory-12)',
              color: 'var(--ivory-45)',
            }}
          >
            <span>ACTIVE LAYER: {activeMeta.label.toUpperCase()}</span>
            <span style={{ color: 'var(--gold)' }}>{activeTools.length} MODULES LOADED</span>
          </div>
        </div>
      </div>
    </section>
  );
}
