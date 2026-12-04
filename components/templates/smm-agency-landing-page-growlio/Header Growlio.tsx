'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InnerHeader from '@/components/layout/InnerHeader';
import { heroContent } from '@/data/site';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motionConfig';

const scrollToHref = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  if (href.startsWith('/#')) {
    e.preventDefault();
    const sel = href.slice(1);
    if (window.__nexovScrollTo) {
      window.__nexovScrollTo(sel);
    } else {
      document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' });
    }
  }
};

/**
 * 5.2 Hero Signature Visual — Layered-SVG Nexov Ribbon Knot
 * - Ribbons draw themselves in on entrance
 * - Slow breathing idle loop + sweeping gold specular highlight
 * - Rotates subtly with scroll while shifting aside
 */
function NexovHeroKnot({ knotRef }: { knotRef: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={knotRef}
      className="relative flex items-center justify-center w-full max-w-[460px] mx-auto aspect-square select-none"
      aria-hidden="true"
    >
      {/* Subtle gold radial aura behind the knot */}
      <div
        className="absolute inset-[14%] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(212, 175, 90, 0.22) 0%, rgba(19, 79, 66, 0.08) 52%, transparent 72%)',
        }}
      />

      <svg
        data-hero-knot-svg
        width="440"
        height="440"
        viewBox="0 0 440 440"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="hero-ribbon-ivory" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3EFC8" />
            <stop offset="55%" stopColor="#DCD5AA" />
            <stop offset="100%" stopColor="#A9A27C" />
          </linearGradient>
          <linearGradient id="hero-ribbon-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8C878" />
            <stop offset="50%" stopColor="#D4AF5A" />
            <stop offset="100%" stopColor="#9A7340" />
          </linearGradient>
          <linearGradient id="hero-specular" x1="-1" y1="0" x2="2" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#FFFDF2" stopOpacity="0" />
            <stop offset="46%" stopColor="#FFFDF2" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFDF2" stopOpacity="0.65" />
            <stop offset="54%" stopColor="#FFFDF2" stopOpacity="0" />
            <stop offset="100%" stopColor="#FFFDF2" stopOpacity="0" />
          </linearGradient>
          <filter id="knot-depth" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#0A2E26" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Precision Outer Calibration Ring */}
        <circle
          cx="220"
          cy="220"
          r="194"
          stroke="rgba(243, 239, 200, 0.12)"
          strokeWidth="1"
          strokeDasharray="3 9"
        />
        <path
          d="M220 26L414 220L220 414L26 220L220 26Z"
          stroke="rgba(212, 175, 90, 0.22)"
          strokeWidth="1"
        />

        {/* Interwoven 4-Ribbon Nexov Knot */}
        <g filter="url(#knot-depth)">
          {/* Strand 1: Top-Left Outer (Ivory) */}
          <path
            data-knot-strand
            d="M110 82 C 62 146, 134 218, 220 220 C 306 222, 348 294, 262 368"
            stroke="url(#hero-ribbon-ivory)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* Strand 2: Top-Right Outer (Gold) */}
          <path
            data-knot-strand
            d="M330 82 C 378 146, 306 218, 220 220 C 134 222, 92 294, 178 368"
            stroke="url(#hero-ribbon-gold)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          {/* Strand 3: Inner Cross Ivory */}
          <path
            data-knot-strand
            d="M178 72 C 92 146, 134 218, 220 220 C 306 222, 378 294, 330 358"
            stroke="url(#hero-ribbon-ivory)"
            strokeWidth="24"
            strokeLinecap="round"
          />
          {/* Strand 4: Inner Cross Gold (Overpass) */}
          <path
            data-knot-strand
            d="M262 72 C 348 146, 306 218, 220 220 C 134 222, 62 294, 110 358"
            stroke="url(#hero-ribbon-gold)"
            strokeWidth="24"
            strokeLinecap="round"
          />

          {/* Moving Gold Specular Highlight Overlay */}
          <path
            data-knot-specular
            d="M262 72 C 348 146, 306 218, 220 220 C 134 222, 62 294, 110 358"
            stroke="url(#hero-specular)"
            strokeWidth="24"
            strokeLinecap="round"
          />
        </g>

        {/* Center Precision Pin */}
        <circle cx="220" cy="220" r="8" fill="#0A2E26" stroke="#E8C878" strokeWidth="2" />
      </svg>
    </div>
  );
}

/**
 * 5.2 Hero ("The First 3 Seconds")
 * - Left: Mono eyebrow, fluid serif headline (96-144px scale, one italic gold word), 1-line subhead, 2 CTAs
 * - Right: Single signature visual (Nexov knot ribbon SVG) — zero dashboard cards or particles
 * - Bottom: Slim hairline-separated 3 service ratings + animated vertical Scroll indicator
 * - Scroll camera feel: headline scales down & fades slightly while knot drifts right
 */
export default function Header() {
  const heroRef = useRef<HTMLElement>(null);
  const headlineWrapRef = useRef<HTMLDivElement>(null);
  const knotRef = useRef<HTMLDivElement>(null);
  const scrollLineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = heroRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    const splitLines = root.querySelectorAll<HTMLElement>('[data-hero-line]');
    const animEls = root.querySelectorAll<HTMLElement>('[data-hero-anim]');
    const strands = root.querySelectorAll<SVGPathElement>('[data-knot-strand]');
    const knotSvg = root.querySelector<SVGSVGElement>('[data-hero-knot-svg]');
    const specular = root.querySelector<SVGPathElement>('[data-knot-specular]');

    let entranceCtx: gsap.Context | null = null;
    let scrollCtx: gsap.Context | null = null;

    const playEntrance = () => {
      if (reduceMotion) {
        gsap.set([splitLines, animEls], { opacity: 1, y: 0, yPercent: 0 });
        return;
      }

      entranceCtx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.entrance } });

        tl.fromTo(
          splitLines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: MOTION_DURATION.section,
            stagger: MOTION_DURATION.stagger,
            clearProps: 'transform,opacity',
          },
          0
        );

        tl.fromTo(
          animEls,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: MOTION_DURATION.element,
            stagger: MOTION_DURATION.stagger,
            clearProps: 'transform,opacity',
          },
          0.16
        );

        // Draw knot ribbons in smoothly
        strands.forEach((strand, idx) => {
          const len = strand.getTotalLength();
          gsap.set(strand, { strokeDasharray: len, strokeDashoffset: len });
          tl.to(
            strand,
            {
              strokeDashoffset: 0,
              duration: 1.25,
              ease: MOTION_EASE.entrance,
            },
            0.1 + idx * 0.09
          );
        });

        // Slow breathing idle loop on knot
        if (knotSvg) {
          gsap.to(knotSvg, {
            scale: 1.03,
            duration: 3.4,
            repeat: -1,
            yoyo: true,
            ease: MOTION_EASE.ambient,
          });
        }

        // Specular highlight subtle breath
        if (specular) {
          gsap.fromTo(
            specular,
            { opacity: 0.15 },
            {
              opacity: 0.85,
              duration: 2.6,
              repeat: -1,
              yoyo: true,
              ease: MOTION_EASE.ambient,
            }
          );
        }

        // Scroll indicator vertical gold line pulse
        if (scrollLineRef.current) {
          gsap.fromTo(
            scrollLineRef.current,
            { scaleY: 0, transformOrigin: 'top center' },
            {
              scaleY: 1,
              duration: 1.35,
              repeat: -1,
              ease: MOTION_EASE.transition,
            }
          );
        }
      }, root);
    };

    if (window.__nexovLoaded || !document.documentElement.classList.contains('is-loading')) {
      playEntrance();
    } else {
      window.addEventListener('nexov:loaded', playEntrance, { once: true });
    }

    // Desktop camera-forward scroll parallax (disabled <768px and reduced motion)
    if (!reduceMotion && isDesktop) {
      scrollCtx = gsap.context(() => {
        if (headlineWrapRef.current) {
          gsap.to(headlineWrapRef.current, {
            scale: 0.94,
            opacity: 0.3,
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
        if (knotRef.current) {
          gsap.to(knotRef.current, {
            x: 42,
            rotate: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }, root);
    }

    return () => {
      window.removeEventListener('nexov:loaded', playEntrance);
      if (entranceCtx) entranceCtx.revert();
      if (scrollCtx) scrollCtx.revert();
    };
  }, []);

  const leadWords = heroContent.headingLead.split(' ');

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden"
      style={{
        backgroundColor: 'var(--bg)',
        backgroundImage:
          'radial-gradient(ellipse 68% 58% at 76% 32%, rgba(212, 175, 90, 0.14) 0%, rgba(19, 79, 66, 0) 64%), linear-gradient(180deg, #134F42 0%, #134F42 78%, #0D3A30 100%)',
      }}
    >
      <InnerHeader transparent />

      <div className="nexov-container relative z-10 flex-1 flex flex-col justify-center pt-28 pb-10 md:pt-36 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div ref={headlineWrapRef} className="lg:col-span-7 flex flex-col items-start gap-6">
            <div data-hero-anim className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
              {heroContent.eyebrow}
            </div>

            <h1
              className="font-display m-0 font-semibold tracking-[-0.01em]"
              style={{
                fontSize: 'clamp(3.25rem, 7.6vw, 7.75rem)',
                lineHeight: 0.96,
                color: 'var(--ivory)',
              }}
            >
              <span className="block">
                {leadWords.slice(0, 2).map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    <span className="reveal-mask">
                      <span data-hero-line className="reveal-mask-inner">
                        {word}
                      </span>
                    </span>
                    {idx === 0 ? ' ' : null}
                  </React.Fragment>
                ))}
              </span>{' '}
              <span className="block">
                {leadWords.slice(2).map((word, idx) => (
                  <React.Fragment key={`${word}-${idx}`}>
                    <span className="reveal-mask">
                      <span data-hero-line className="reveal-mask-inner">
                        {word}
                      </span>
                    </span>{' '}
                  </React.Fragment>
                ))}
                <span className="reveal-mask">
                  <em
                    data-hero-line
                    className="reveal-mask-inner italic font-semibold"
                    style={{ color: 'var(--gold-light)' }}
                  >
                    {heroContent.headingAccent}
                  </em>
                </span>
              </span>
            </h1>

            <p
              data-hero-anim
              className="m-0 max-w-[54ch] text-[16px] md:text-[18.5px] leading-[1.6]"
              style={{ color: 'var(--ivory-70)' }}
            >
              {heroContent.subheading}
            </p>

            <div data-hero-anim className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={heroContent.primaryCta.href}
                onClick={(e) => scrollToHref(e, heroContent.primaryCta.href)}
                className="btn-gold"
              >
                <span>{heroContent.primaryCta.label}</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>

              <Link
                href={heroContent.secondaryCta.href}
                onClick={(e) => scrollToHref(e, heroContent.secondaryCta.href)}
                className="btn-outline-cream"
              >
                <span>{heroContent.secondaryCta.label}</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Right Signature Visual — Layered-SVG Nexov Knot Ribbon */}
          <div className="lg:col-span-5">
            <NexovHeroKnot knotRef={knotRef} />
          </div>
        </div>
      </div>

      {/* Bottom Slim Service Ratings Row + Scroll Indicator */}
      <div className="nexov-container relative z-10 pb-8 md:pb-10">
        <div
          className="pt-6 border-t flex flex-col md:flex-row md:items-center justify-between gap-6"
          style={{ borderColor: 'var(--ivory-12)' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x divide-[var(--ivory-12)] flex-1">
            {heroContent.highlights.map((item, idx) => (
              <div
                key={item.title}
                className={`flex items-baseline justify-between sm:justify-start gap-4 ${
                  idx === 0 ? 'sm:pr-8' : idx === 1 ? 'sm:px-8' : 'sm:pl-8'
                }`}
              >
                <div>
                  <div className="text-[14px] font-semibold" style={{ color: 'var(--ivory)' }}>
                    {item.title}
                  </div>
                  <div className="text-[12.5px]" style={{ color: 'var(--ivory-70)' }}>
                    {item.subtitle}
                  </div>
                </div>
                <span
                  className="font-mono-tech tabular-nums shrink-0"
                  style={{ color: 'var(--gold-light)' }}
                  aria-label={`Rated ${item.rating} out of 5`}
                >
                  ★ {item.rating}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#about"
            onClick={(e) => scrollToHref(e, '/#about')}
            className="hidden md:inline-flex items-center gap-3 no-underline shrink-0 pl-8"
            style={{ color: 'var(--ivory-70)' }}
            aria-label="Scroll to manifesto"
          >
            <span className="font-mono-tech text-[11px]">Scroll</span>
            <span
              className="relative h-8 w-[1px] overflow-hidden"
              style={{ backgroundColor: 'var(--ivory-12)' }}
              aria-hidden="true"
            >
              <span
                ref={scrollLineRef}
                className="absolute inset-0 block"
                style={{ backgroundColor: 'var(--gold-light)' }}
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
