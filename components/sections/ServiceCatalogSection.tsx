'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { capabilities, CapabilityItem } from '@/data/services';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motionConfig';

const ENGINEERING_STANDARDS = [
  { num: '01', title: 'Thoughtful Design', detail: 'Editorial hierarchy and zero template clichés.' },
  { num: '02', title: 'Purposeful Development', detail: 'Clean, modular TypeScript, Next.js & native apps.' },
  { num: '03', title: 'End-to-End Approach', detail: 'Strategy, design, APIs, and cloud in one studio.' },
  { num: '04', title: 'Growth-Oriented', detail: 'Core Web Vitals, technical SEO & analytics.' },
  { num: '05', title: 'User-Focused Craft', detail: 'WCAG AA contrast and fluid 60fps interaction.' },
];

function CapabilityVisual({ icon }: { icon: CapabilityItem['icon'] }) {
  const strokeProps = {
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  return (
    <svg viewBox="0 0 180 180" className="w-36 h-36 mx-auto" fill="none" aria-hidden="true">
      <circle cx="90" cy="90" r="78" stroke="rgba(243,239,200,0.12)" strokeWidth="1" strokeDasharray="3 6" />
      <rect x="28" y="28" width="124" height="124" rx="20" stroke="rgba(212,175,90,0.24)" strokeWidth="1" />
      <g transform="translate(54 54) scale(3)" style={{ color: 'var(--gold-light)' }}>
        {icon === 'design' && (
          <>
            <path d="M12 19l7-7 3 3-7 7-3-3z" {...strokeProps} />
            <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" {...strokeProps} />
            <circle cx="11" cy="11" r="2" {...strokeProps} />
          </>
        )}
        {icon === 'web' && (
          <>
            <rect x="2" y="3" width="20" height="14" rx="2" {...strokeProps} />
            <line x1="8" y1="21" x2="16" y2="21" {...strokeProps} />
            <line x1="12" y1="17" x2="12" y2="21" {...strokeProps} />
          </>
        )}
        {icon === 'webapp' && (
          <>
            <rect x="3" y="3" width="7" height="7" rx="1.5" {...strokeProps} />
            <rect x="14" y="3" width="7" height="7" rx="1.5" {...strokeProps} />
            <rect x="14" y="14" width="7" height="7" rx="1.5" {...strokeProps} />
            <rect x="3" y="14" width="7" height="7" rx="1.5" {...strokeProps} />
          </>
        )}
        {icon === 'mobile' && (
          <>
            <rect x="6" y="2" width="12" height="20" rx="2.5" {...strokeProps} />
            <line x1="12" y1="18" x2="12.01" y2="18" {...strokeProps} />
          </>
        )}
        {icon === 'fullstack' && (
          <>
            <ellipse cx="12" cy="5" rx="9" ry="3" {...strokeProps} />
            <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" {...strokeProps} />
            <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" {...strokeProps} />
          </>
        )}
        {icon === 'software' && (
          <>
            <polyline points="16 18 22 12 16 6" {...strokeProps} />
            <polyline points="8 6 2 12 8 18" {...strokeProps} />
          </>
        )}
        {icon === 'branding' && (
          <>
            <polygon points="12 2 19 9 12 22 5 9 12 2" {...strokeProps} />
            <line x1="5" y1="9" x2="19" y2="9" {...strokeProps} />
          </>
        )}
        {icon === 'seo' && (
          <>
            <circle cx="11" cy="11" r="8" {...strokeProps} />
            <line x1="21" y1="21" x2="16.65" y2="16.65" {...strokeProps} />
            <path d="M8 11l2 2 4-4" {...strokeProps} />
          </>
        )}
        {icon === 'marketing' && (
          <>
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" {...strokeProps} />
            <polyline points="16 7 22 7 22 13" {...strokeProps} />
          </>
        )}
      </g>
    </svg>
  );
}

/**
 * 5.4 Services / Capabilities — Interactive Index List + Sticky Preview
 * - Hairline-separated rows (01–09) with accordion expansion on click/hover
 * - Active service title shifts right and turns gold
 * - Single sticky glass preview panel on desktop cross-fades cleanly
 * - Full keyboard & screen-reader accessibility
 */
export default function ServiceCatalogSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const previewRef = useRef<HTMLDivElement>(null);
  const activeService = capabilities[activeIdx] ?? capabilities[0];

  useEffect(() => {
    const panel = previewRef.current;
    if (!panel) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      panel,
      { opacity: 0.25, y: 10 },
      { opacity: 1, y: 0, duration: MOTION_DURATION.micro + 0.15, ease: MOTION_EASE.entrance, clearProps: 'transform,opacity' }
    );
  }, [activeIdx]);

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((idx + 1) % capabilities.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((idx - 1 + capabilities.length) % capabilities.length);
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="capabilities-heading"
      className="nexov-section"
      style={{
        background: 'linear-gradient(180deg, #0A2E26 0%, #134F42 100%)',
        color: 'var(--ivory)',
      }}
    >
      <div className="nexov-container flex flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="flex flex-col gap-4 max-w-[700px]">
            <div className="section-eyebrow">
              <span className="section-numeral">02 / 06</span>
              <span>·</span>
              <span>Capabilities</span>
            </div>

            <h2
              id="capabilities-heading"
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
                  Full-Spectrum{' '}
                  <em className="italic font-semibold" style={{ color: 'var(--gold-light)' }}>
                    Capabilities
                  </em>
                </span>
              </span>
            </h2>
          </div>

          <p data-reveal className="m-0 max-w-[44ch] text-[16px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
            Nine focused disciplines spanning product design, full-stack engineering, and growth under one roof.
          </p>
        </div>

        {/* Interactive Index + Sticky Desktop Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Index Rows (Zero Boxes — Hairlines Only) */}
          <div className="lg:col-span-7 flex flex-col border-t" style={{ borderColor: 'var(--ivory-12)' }}>
            {capabilities.map((cap, idx) => {
              const isOpen = idx === activeIdx;
              const panelId = `cap-panel-${cap.id}`;
              return (
                <div
                  key={cap.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className="border-b transition-colors duration-300"
                  style={{ borderColor: isOpen ? 'rgba(212, 175, 90, 0.42)' : 'var(--ivory-12)' }}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setActiveIdx(idx)}
                    onKeyDown={(e) => handleRowKeyDown(e, idx)}
                    className="w-full py-5 md:py-6 px-1 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5 min-w-0">
                      <span
                        className="font-mono-tech shrink-0 transition-colors duration-300"
                        style={{ color: isOpen ? 'var(--gold-light)' : 'var(--ivory-45)' }}
                      >
                        {cap.number}
                      </span>
                      <span
                        className="font-display font-semibold tracking-[-0.01em] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        style={{
                          fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
                          lineHeight: 1.05,
                          color: isOpen ? 'var(--gold-light)' : 'var(--ivory)',
                          transform: isOpen ? 'translateX(12px)' : 'translateX(0)',
                        }}
                      >
                        {cap.title}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="font-mono-tech text-[14px] shrink-0 transition-transform duration-300"
                      style={{
                        color: isOpen ? 'var(--gold-light)' : 'var(--ivory-45)',
                        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      }}
                    >
                      +
                    </span>
                  </button>

                  {/* Accordion Body */}
                  <div
                    id={panelId}
                    role="region"
                    aria-label={cap.title}
                    className="grid transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="pb-6 pl-10 md:pl-14 pr-4 flex flex-col gap-4">
                        <p className="m-0 max-w-[56ch] text-[15px] md:text-[16px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
                          {cap.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {cap.chips.map((chip) => (
                            <span
                              key={chip}
                              className="font-mono-tech px-3 py-1 rounded-full"
                              style={{
                                border: '1px solid rgba(212, 175, 90, 0.28)',
                                color: 'var(--ivory)',
                                backgroundColor: 'rgba(10, 46, 38, 0.45)',
                              }}
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Desktop Preview Panel (1 Glass Surface) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="nexov-glass nexov-glass-hover p-8 flex flex-col justify-between gap-8 min-h-[440px]">
              <div ref={previewRef} className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                    CAPABILITY · {activeService.number}
                  </span>
                  <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                    NEXOV STUDIO
                  </span>
                </div>

                <div className="py-4">
                  <CapabilityVisual icon={activeService.icon} />
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-display m-0 text-[30px] font-semibold leading-[1.08]" style={{ color: 'var(--ivory)' }}>
                    {activeService.title}
                  </h3>
                  <p className="m-0 text-[14.5px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
                    {activeService.description}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t flex items-center justify-between" style={{ borderColor: 'var(--ivory-12)' }}>
                <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                  {activeService.chips.join(' · ')}
                </span>
                <Link href="/#hire" className="btn-gold py-2.5 px-5 text-[13px] shrink-0">
                  <span>Scope This</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Hairline Strip: Studio Engineering Principles (Zero Boxes) */}
        <div className="pt-8 border-t" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {ENGINEERING_STANDARDS.map((item) => (
              <div key={item.num} data-reveal className="flex flex-col gap-1.5">
                <span className="font-mono-tech" style={{ color: 'var(--gold)' }}>
                  {item.num}
                </span>
                <h3 className="font-display m-0 text-[20px] font-semibold" style={{ color: 'var(--ivory)' }}>
                  {item.title}
                </h3>
                <p className="m-0 text-[13.5px] leading-[1.55]" style={{ color: 'var(--ivory-70)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
