'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/site';
import { NexovKnotMark } from '@/components/layout/InnerHeader';

/**
 * 5.11 Footer
 * - Hairline-divided link columns
 * - Back-to-top button with circular gold SVG scroll-progress ring
 * - Giant NEXOV wordmark spanning full width, rising & unmasking on scroll
 * - Copyright line in mono
 */
export default function Footer() {
  const pathname = usePathname();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const [wordmarkRevealed, setWordmarkRevealed] = useState(false);

  useEffect(() => {
    const circle = progressCircleRef.current;
    const circumference = 2 * Math.PI * 19;
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (!circle) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      circle.style.strokeDashoffset = `${(circumference * (1 - ratio)).toFixed(2)}`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });

    const wm = wordmarkRef.current;
    let io: IntersectionObserver | null = null;
    if (wm) {
      io = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setWordmarkRevealed(true);
            io?.disconnect();
          }
        },
        { threshold: 0.15 }
      );
      io.observe(wm);
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      io?.disconnect();
    };
  }, []);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === '/' && href.startsWith('/#')) {
      e.preventDefault();
      const sel = href.slice(1);
      if (window.__nexovScrollTo) {
        window.__nexovScrollTo(sel);
      } else {
        document.querySelector(sel)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (!href.startsWith('http') && !href.startsWith('mailto:') && window.__nexovNavigate) {
      e.preventDefault();
      window.__nexovNavigate(href);
    }
  };

  const scrollToTop = () => {
    if (window.__nexovScrollTo) {
      window.__nexovScrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const circumference = 2 * Math.PI * 19;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden pt-20 pb-10"
      style={{
        background: 'linear-gradient(180deg, #0A2E26 0%, #0D3A30 100%)',
        color: 'var(--ivory)',
        borderTop: '1px solid var(--ivory-12)',
      }}
    >
      <div className="nexov-container flex flex-col gap-12">
        {/* Hairline-Divided Link Columns */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b"
          style={{ borderColor: 'var(--ivory-12)' }}
        >
          <div className="lg:col-span-4 flex flex-col gap-4 lg:pr-8 lg:border-r" style={{ borderColor: 'var(--ivory-12)' }}>
            <Link
              href="/"
              onClick={(e) => handleAnchorClick(e, '/')}
              className="inline-flex items-center gap-3 no-underline w-fit"
            >
              <NexovKnotMark size={28} />
              <span className="font-wordmark text-[22px] font-semibold tracking-[0.22em]" style={{ color: 'var(--ivory)' }}>
                {siteConfig.logoText}
              </span>
            </Link>
            <p className="m-0 text-[14px] leading-[1.6] max-w-[34ch]" style={{ color: 'var(--ivory-70)' }}>
              {siteConfig.tagline}
            </p>
            <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
              {siteConfig.location}
            </span>
          </div>

          {siteConfig.footerColumns.map((col) => (
            <div key={col.title} className="lg:col-span-2 flex flex-col gap-3.5 lg:border-r lg:pr-4" style={{ borderColor: 'var(--ivory-12)' }}>
              <h3 className="font-mono-tech m-0" style={{ color: 'var(--gold-light)' }}>
                {col.title}
              </h3>
              <ul className="m-0 p-0 list-none flex flex-col gap-2.5">
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="nexov-link-underline inline-block text-[13.5px] no-underline transition-colors hover:text-[var(--gold-light)]"
                      style={{ color: 'var(--ivory-70)' }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2 flex flex-col gap-3.5">
            <h3 className="font-mono-tech m-0" style={{ color: 'var(--gold-light)' }}>
              Connect
            </h3>
            <ul className="m-0 p-0 list-none flex flex-col gap-2.5 text-[13.5px]">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="nexov-link-underline no-underline transition-colors hover:text-[var(--gold-light)]"
                  style={{ color: 'var(--ivory-70)' }}
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nexov-link-underline no-underline transition-colors hover:text-[var(--gold-light)]"
                  style={{ color: 'var(--ivory-70)' }}
                >
                  {siteConfig.calendlyLabel}
                </a>
              </li>
              <li style={{ color: 'var(--ivory-45)' }}>
                WhatsApp: {siteConfig.whatsappNumber}
              </li>
            </ul>
          </div>
        </div>

        {/* Socials + Back-to-Top Circular Gold Progress Ring */}
        <div
          className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b"
          style={{ borderColor: 'var(--ivory-12)' }}
        >
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nexov-link-underline font-mono-tech no-underline transition-colors hover:text-[var(--gold-light)]"
                style={{ color: 'var(--ivory-70)' }}
              >
                {s.name}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-3 bg-transparent border-0 cursor-pointer p-1"
            style={{ color: 'var(--ivory)' }}
          >
            <span className="font-mono-tech transition-colors group-hover:text-[var(--gold-light)]">
              Back to top
            </span>
            <span className="relative h-11 w-11 flex items-center justify-center">
              <svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90" aria-hidden="true">
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="rgba(10, 46, 38, 0.7)"
                  stroke="rgba(243, 239, 200, 0.14)"
                  strokeWidth="1.5"
                />
                <circle
                  ref={progressCircleRef}
                  cx="22"
                  cy="22"
                  r="19"
                  fill="none"
                  stroke="#E8C878"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={circumference.toFixed(2)}
                  strokeDashoffset={circumference.toFixed(2)}
                />
              </svg>
              <span
                className="absolute text-[14px] font-bold transition-transform duration-300 group-hover:-translate-y-0.5"
                style={{ color: 'var(--gold-light)' }}
                aria-hidden="true"
              >
                ↑
              </span>
            </span>
          </button>
        </div>

        {/* Giant Full-Width NEXOV Wordmark Rising & Unmasking */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className="overflow-hidden select-none text-center py-2"
        >
          <div
            className="font-wordmark font-semibold tracking-[0.22em] transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              fontSize: 'clamp(3.75rem, 15.5vw, 13.5rem)',
              lineHeight: 0.9,
              color: 'var(--ivory)',
              transform: wordmarkRevealed ? 'translateY(0)' : 'translateY(65%)',
              opacity: wordmarkRevealed ? 0.95 : 0,
            }}
          >
            NEXOV
          </div>
        </div>

        {/* Mono Copyright Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
          <span>
            {siteConfig.footerBottom.copyright} · {siteConfig.footerBottom.location}
          </span>

          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.footerBottom.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={(e) => handleAnchorClick(e, l.href)}
                className="nexov-link-underline no-underline transition-colors hover:text-[var(--gold-light)]"
                style={{ color: 'var(--ivory-70)' }}
              >
                {l.label}
              </Link>
            ))}
            <span style={{ color: 'var(--gold)' }}>{siteConfig.footerBottom.madeWith}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
