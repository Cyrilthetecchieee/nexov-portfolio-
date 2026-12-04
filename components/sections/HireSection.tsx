'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hireBriefConfig, siteConfig } from '@/data/site';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motionConfig';

const FAQ_ITEMS = [
  {
    q: 'What services does NEXOV provide?',
    a: 'We deliver UI/UX design, web design and full-stack development, web apps, mobile apps (iOS & Android), custom software, branding, technical SEO, and digital marketing.',
  },
  {
    q: 'Which technologies do you build with?',
    a: 'Our core stack includes React, Next.js, Vue, TypeScript, Tailwind CSS, Node.js, Express, Python, Django, Laravel, PostgreSQL, MongoDB, MySQL, Firebase, Flutter, React Native, Swift, Kotlin, AWS, Docker, Git, Figma, and Adobe XD.',
  },
  {
    q: 'How does your process work?',
    a: 'Every project moves through four structured phases: Research & Discovery, Ideation & Architecture, Design & Engineering, and Launch & Growth.',
  },
  {
    q: 'Do you handle both design and engineering?',
    a: 'Yes. Brand identity, research, wireframes, design systems, frontend, mobile, backend APIs, and cloud deployment are executed together by one cohesive studio team.',
  },
  {
    q: 'How do we start a project?',
    a: 'Use the 3-step Build Your Brief builder above to generate a pre-filled WhatsApp message or email to hello@nexov.in, or book a call directly via Calendly.',
  },
];

/**
 * 5.10 Final CTA — "Let's build something extraordinary" + 3-Step Interactive Brief + Hairline FAQ
 * - Full-viewport section with soft gold radial light rising from the bottom
 * - Word-by-word masked scroll reveal on the headline
 * - 2 glass surfaces total (Builder + Live Specification)
 */
export default function HireSection() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Website', 'UI/UX']);
  const [budgetIndex, setBudgetIndex] = useState<number>(2);
  const [timeline, setTimeline] = useState<string>('1 to 2 months');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(-1);

  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const stepBodyRef = useRef<HTMLDivElement>(null);

  const activeBudget = hireBriefConfig.budgetStops[budgetIndex] ?? hireBriefConfig.budgetStops[2];
  const activeTimelineObj =
    hireBriefConfig.timelines.find((t) => t.label === timeline) ?? hireBriefConfig.timelines[1];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = sectionRef.current;
    const h2 = headlineRef.current;
    if (!root || !h2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const words = h2.querySelectorAll<HTMLElement>('[data-cta-word]');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: MOTION_DURATION.section,
          stagger: MOTION_DURATION.stagger,
          ease: MOTION_EASE.entrance,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: h2,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = stepBodyRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      el,
      { opacity: 0.25, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, ease: MOTION_EASE.entrance, clearProps: 'transform,opacity' }
    );
  }, [step]);

  const toggleService = (label: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(label)) {
        return prev.length > 1 ? prev.filter((item) => item !== label) : prev;
      }
      return [...prev, label];
    });
  };

  const briefText = useMemo(() => {
    const scopeList = selectedServices.length > 0 ? selectedServices.join(', ') : 'General Project';
    return [
      'Hi Nexov team,',
      '',
      'Here is my project brief:',
      `• Services Needed: ${scopeList}`,
      `• Estimated Budget: ${activeBudget.label} (${activeBudget.tag})`,
      `• Target Timeline: ${activeTimelineObj.label} (${activeTimelineObj.detail})`,
      '',
      'Would love to discuss next steps!',
    ].join('\n');
  }, [selectedServices, activeBudget, activeTimelineObj]);

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(briefText)}`;
  const emailSubject = `Project Brief: ${selectedServices.join(' + ')} (${activeBudget.label})`;
  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(briefText)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
    } catch {}
    setCopiedEmail(true);
    window.__nexovToast?.('Email copied: hello@nexov.in');
    setTimeout(() => setCopiedEmail(false), 2600);
  };

  const displayStepNumber = Math.min(step, 3);
  const progressPercent = step === 4 ? 100 : Math.round((displayStepNumber / 3) * 100);

  return (
    <section
      id="hire"
      ref={sectionRef}
      aria-labelledby="hire-heading"
      className="relative nexov-section min-h-[100svh] flex flex-col justify-center overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-ink)',
        backgroundImage:
          'radial-gradient(ellipse 75% 48% at 50% 100%, rgba(212, 175, 90, 0.16) 0%, rgba(19, 79, 66, 0.08) 48%, transparent 74%)',
        color: 'var(--ivory)',
      }}
    >
      <style>{`
        .hire-gold-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            var(--gold-light) 0%,
            var(--gold) var(--slider-pct),
            rgba(243, 239, 200, 0.14) var(--slider-pct),
            rgba(243, 239, 200, 0.14) 100%
          );
          outline: none;
          cursor: pointer;
        }
        .hire-gold-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 999px;
          background: var(--gold-light);
          border: 2px solid var(--bg-ink);
          box-shadow: 0 0 0 1.5px var(--gold);
          cursor: pointer;
        }
        .hire-gold-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 999px;
          background: var(--gold-light);
          border: 2px solid var(--bg-ink);
          box-shadow: 0 0 0 1.5px var(--gold);
          cursor: pointer;
        }
      `}</style>

      <div className="nexov-container relative z-10 flex flex-col gap-16">
        {/* Grand Editorial CTA Headline + Direct Channels */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="flex flex-col gap-5 max-w-[780px]">
            <div className="section-eyebrow">
              <span className="section-numeral">FINAL BRIEF</span>
              <span>·</span>
              <span>{hireBriefConfig.eyebrow}</span>
            </div>

            <h2
              id="hire-heading"
              ref={headlineRef}
              className="font-display m-0 font-semibold tracking-[-0.015em]"
              style={{
                fontSize: 'clamp(2.75rem, 6.2vw, 5.75rem)',
                lineHeight: 0.96,
                color: 'var(--ivory)',
              }}
            >
              {["Let's", 'build', 'something'].map((word) => (
                <React.Fragment key={word}>
                  <span className="reveal-mask">
                    <span data-cta-word className="reveal-mask-inner">
                      {word}
                    </span>
                  </span>{' '}
                </React.Fragment>
              ))}
              <span className="reveal-mask">
                <em data-cta-word className="reveal-mask-inner italic font-semibold" style={{ color: 'var(--gold-light)' }}>
                  extraordinary
                </em>
              </span>
            </h2>

            <p className="m-0 max-w-[54ch] text-[16px] md:text-[17px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
              {hireBriefConfig.subtitle}
            </p>
          </div>

          {/* Direct Contact Links */}
          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-3 bg-transparent border-0 p-0 cursor-pointer text-left"
              aria-label={`Copy ${siteConfig.email} to clipboard`}
            >
              <span
                className="font-display text-[26px] md:text-[34px] font-semibold transition-colors duration-250 group-hover:text-[var(--gold-light)]"
                style={{ color: copiedEmail ? 'var(--gold-light)' : 'var(--ivory)' }}
              >
                {siteConfig.email}
              </span>
              <span className="font-mono-tech text-[11px]" style={{ color: 'var(--gold)' }}>
                {copiedEmail ? 'COPIED ✓' : 'COPY'}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-5 font-mono-tech">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="nexov-link-underline no-underline"
                style={{ color: 'var(--ivory-70)' }}
              >
                WhatsApp ↗
              </a>
              <a
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nexov-link-underline no-underline"
                style={{ color: 'var(--gold-light)' }}
              >
                Book a Call ↗
              </a>
            </div>
          </div>
        </div>

        {/* 2-Glass-Surface Brief Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Surface 1: 3-Step Interactive Builder */}
          <div className="lg:col-span-7 nexov-glass p-6 md:p-9 flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                  {step === 4 ? 'BRIEF READY' : `STEP 0${displayStepNumber} / 03`}
                </span>
                <div className="flex items-center gap-2">
                  {[1, 2, 3].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStep(s as 1 | 2 | 3)}
                      aria-label={`Jump to step ${s}`}
                      className="h-1.5 rounded-full transition-all duration-300 cursor-pointer border-0"
                      style={{
                        width: step === s || (step === 4 && s === 3) ? '28px' : '10px',
                        backgroundColor: s <= displayStepNumber ? 'var(--gold-light)' : 'var(--ivory-12)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="h-[1px] w-full overflow-hidden" style={{ backgroundColor: 'var(--ivory-12)' }}>
                <div
                  className="h-full transition-all duration-350"
                  style={{
                    width: `${progressPercent}%`,
                    background: 'linear-gradient(90deg, var(--bronze), var(--gold), var(--gold-light))',
                  }}
                />
              </div>
            </div>

            <div ref={stepBodyRef}>
              {step === 1 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-display m-0 text-[30px] font-semibold leading-[1.08]" style={{ color: 'var(--ivory)' }}>
                      What do you need?
                    </h3>
                    <p className="mt-1 mb-0 text-[14px]" style={{ color: 'var(--ivory-70)' }}>
                      Select one or more capabilities — no typing required.
                    </p>
                  </div>

                  <div role="group" aria-label="Services needed" className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 border-y" style={{ borderColor: 'var(--ivory-12)' }}>
                    {hireBriefConfig.services.map((srv) => {
                      const checked = selectedServices.includes(srv.label);
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleService(srv.label)}
                          className="text-left py-4 px-3 flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer bg-transparent border-0 border-b"
                          style={{
                            borderColor: 'var(--ivory-12)',
                            backgroundColor: checked ? 'rgba(212, 175, 90, 0.08)' : 'transparent',
                          }}
                        >
                          <div>
                            <div className="text-[15px] font-semibold" style={{ color: checked ? 'var(--gold-light)' : 'var(--ivory)' }}>
                              {srv.label}
                            </div>
                            <div className="text-[12.5px]" style={{ color: 'var(--ivory-70)' }}>
                              {srv.hint}
                            </div>
                          </div>
                          <span
                            aria-hidden="true"
                            className="font-mono-tech text-[12px]"
                            style={{ color: checked ? 'var(--gold-light)' : 'var(--ivory-45)' }}
                          >
                            {checked ? '[✓]' : '[ ]'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col gap-6">
                  <div>
                    <h3 className="font-display m-0 text-[30px] font-semibold leading-[1.08]" style={{ color: 'var(--ivory)' }}>
                      Estimated budget range
                    </h3>
                    <p className="mt-1 mb-0 text-[14px]" style={{ color: 'var(--ivory-70)' }}>
                      Drag the slider or select a preset tier.
                    </p>
                  </div>

                  <div className="py-4 flex flex-col gap-5 border-y" style={{ borderColor: 'var(--ivory-12)' }}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-display text-[36px] font-semibold tabular-nums" style={{ color: 'var(--gold-light)' }}>
                        {activeBudget.label}
                      </span>
                      <span className="font-mono-tech" style={{ color: 'var(--ivory-70)' }}>
                        {activeBudget.tag} Tier
                      </span>
                    </div>

                    <label htmlFor="hire-budget-slider" className="sr-only">
                      Select project budget range
                    </label>
                    <input
                      id="hire-budget-slider"
                      type="range"
                      min={0}
                      max={hireBriefConfig.budgetStops.length - 1}
                      step={1}
                      value={budgetIndex}
                      onChange={(e) => setBudgetIndex(Number(e.target.value))}
                      className="hire-gold-slider"
                      style={
                        {
                          '--slider-pct': `${(budgetIndex / (hireBriefConfig.budgetStops.length - 1)) * 100}%`,
                        } as React.CSSProperties
                      }
                    />

                    <div className="flex flex-wrap gap-2">
                      {hireBriefConfig.budgetStops.map((stop) => {
                        const active = stop.value === budgetIndex;
                        return (
                          <button
                            key={stop.label}
                            type="button"
                            onClick={() => setBudgetIndex(stop.value)}
                            className="font-mono-tech rounded-full px-3 py-1.5 transition-colors cursor-pointer"
                            style={{
                              backgroundColor: active ? 'var(--gold)' : 'transparent',
                              color: active ? 'var(--bg-ink)' : 'var(--ivory-70)',
                              border: active ? '1px solid var(--gold)' : '1px solid var(--ivory-12)',
                            }}
                          >
                            {stop.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col gap-5">
                  <div>
                    <h3 className="font-display m-0 text-[30px] font-semibold leading-[1.08]" style={{ color: 'var(--ivory)' }}>
                      Target timeline
                    </h3>
                    <p className="mt-1 mb-0 text-[14px]" style={{ color: 'var(--ivory-70)' }}>
                      Pick the delivery pace that fits your launch window.
                    </p>
                  </div>

                  <div role="radiogroup" aria-label="Target timeline" className="grid grid-cols-1 sm:grid-cols-2 border-y" style={{ borderColor: 'var(--ivory-12)' }}>
                    {hireBriefConfig.timelines.map((item) => {
                      const selected = timeline === item.label;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setTimeline(item.label)}
                          className="text-left py-4 px-3 flex items-center justify-between gap-3 transition-colors duration-200 cursor-pointer bg-transparent border-0 border-b"
                          style={{
                            borderColor: 'var(--ivory-12)',
                            backgroundColor: selected ? 'rgba(212, 175, 90, 0.08)' : 'transparent',
                          }}
                        >
                          <div>
                            <div className="text-[15px] font-semibold" style={{ color: selected ? 'var(--gold-light)' : 'var(--ivory)' }}>
                              {item.label}
                            </div>
                            <div className="text-[12.5px]" style={{ color: 'var(--ivory-70)' }}>
                              {item.detail}
                            </div>
                          </div>
                          <span className="font-mono-tech text-[12px]" style={{ color: selected ? 'var(--gold-light)' : 'var(--ivory-45)' }}>
                            {selected ? '(●)' : '( )'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="flex flex-col gap-6 py-2">
                  <div>
                    <h3 className="font-display m-0 text-[30px] font-semibold leading-[1.08]" style={{ color: 'var(--ivory)' }}>
                      Send your brief in{' '}
                      <em className="italic" style={{ color: 'var(--gold-light)' }}>
                        one tap
                      </em>
                    </h3>
                    <p className="mt-1 mb-0 text-[14px]" style={{ color: 'var(--ivory-70)' }}>
                      Your choices are pre-filled. Choose your preferred channel:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold w-full justify-center"
                    >
                      <span>WhatsApp</span>
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </a>
                    <a href={mailtoHref} className="btn-outline-cream w-full justify-center">
                      <span>Email Brief</span>
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </a>
                    <a
                      href={siteConfig.calendlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-cream w-full justify-center"
                    >
                      <span>Book a Call</span>
                      <span className="btn-arrow" aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
                  className="btn-outline-cream py-2.5 px-5 text-[13px]"
                >
                  <span aria-hidden="true">←</span>
                  <span>Back</span>
                </button>
              ) : (
                <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                  30-SECOND BRIEF
                </span>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}
                  className="btn-gold py-2.5 px-6 text-[13.5px]"
                >
                  <span>{step === 3 ? 'Generate My Brief' : 'Continue'}</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="nexov-link-underline font-mono-tech bg-transparent border-0 cursor-pointer"
                  style={{ color: 'var(--gold-light)' }}
                >
                  Edit Choices
                </button>
              )}
            </div>
          </div>

          {/* Surface 2: Live Specification Summary */}
          <div className="lg:col-span-5 nexov-glass p-6 md:p-8 flex flex-col gap-6">
            <div className="flex items-center justify-between pb-4 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
              <div>
                <div className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                  LIVE SPECIFICATION
                </div>
                <h3 className="font-display m-0 text-[28px] font-semibold" style={{ color: 'var(--ivory)' }}>
                  Your Brief
                </h3>
              </div>
              <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                NEXOV
              </span>
            </div>

            <div className="flex flex-col divide-y divide-[var(--ivory-12)]">
              <div className="py-3.5 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                    01 · Capabilities
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="font-mono-tech bg-transparent border-0 cursor-pointer"
                    style={{ color: 'var(--gold-light)' }}
                  >
                    Edit
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedServices.map((srv) => (
                    <span
                      key={srv}
                      className="font-mono-tech px-2.5 py-1 rounded-full"
                      style={{
                        border: '1px solid rgba(212, 175, 90, 0.3)',
                        color: 'var(--ivory)',
                      }}
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </div>

              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <div>
                  <div className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                    02 · Budget
                  </div>
                  <div className="mt-1 font-display text-[22px] font-semibold tabular-nums" style={{ color: 'var(--gold-light)' }}>
                    {activeBudget.label}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="font-mono-tech bg-transparent border-0 cursor-pointer"
                  style={{ color: 'var(--gold-light)' }}
                >
                  Edit
                </button>
              </div>

              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <div>
                  <div className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
                    03 · Timeline
                  </div>
                  <div className="mt-1 font-display text-[22px] font-semibold" style={{ color: 'var(--ivory)' }}>
                    {activeTimelineObj.label}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="font-mono-tech bg-transparent border-0 cursor-pointer"
                  style={{ color: 'var(--gold-light)' }}
                >
                  Edit
                </button>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold flex-1 justify-center py-2.5 px-4 text-[13px]"
              >
                <span>WhatsApp</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
              <a
                href={mailtoHref}
                className="btn-outline-cream flex-1 justify-center py-2.5 px-4 text-[13px]"
              >
                <span>Email</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        {/* Hairline-Divided FAQ Index (Zero Boxes) */}
        <div className="pt-6 border-t" style={{ borderColor: 'var(--ivory-12)' }}>
          <div className="font-mono-tech mb-4" style={{ color: 'var(--gold)' }}>
            FREQUENT QUESTIONS
          </div>
          <div className="divide-y divide-[var(--ivory-12)] border-b" style={{ borderColor: 'var(--ivory-12)' }}>
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left bg-transparent border-0 cursor-pointer"
                  >
                    <span className="font-display text-[21px] md:text-[23px] font-semibold" style={{ color: isOpen ? 'var(--gold-light)' : 'var(--ivory)' }}>
                      {item.q}
                    </span>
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
                  <div
                    className="grid transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <p className="m-0 pb-4 max-w-[65ch] text-[14.5px] leading-[1.6]" style={{ color: 'var(--ivory-70)' }}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
