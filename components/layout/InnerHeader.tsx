'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/data/site';

export function NexovKnotMark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <path d="M18 2L34 18L18 34L2 18L18 2Z" stroke="#D4AF5A" strokeWidth="1.5" fill="#0A2E26" />
      <path d="M11 11L25 25" stroke="#F3EFC8" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M25 11L11 25" stroke="#E8C878" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="18" r="2.6" fill="#D4AF5A" />
    </svg>
  );
}

const NAV_SECTION_IDS = ['about', 'services', 'works', 'stack', 'process'];

/**
 * 5.1 Engineered-Luxury Navigation
 * - Transparent at top; transforms into a centered floating glass pill after 80px scroll
 * - Hides on scroll down, shows on scroll up
 * - Active-section sliding gold underline + clean hover underline (zero square bullets)
 * - Full-screen emerald mobile overlay with staggered serif links
 */
export default function InnerHeader({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPill, setIsPill] = useState(!transparent);
  const [isHidden, setIsHidden] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [underlineStyle, setUnderlineStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navContainerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsPill(!transparent || y > 80);

      if (!isMenuOpen) {
        if (y > 160 && y > lastY + 8) {
          setIsHidden(true);
        } else if (y < lastY - 6 || y <= 80) {
          setIsHidden(false);
        }
      }
      lastY = y;

      if (pathname === '/') {
        const probe = y + window.innerHeight * 0.35;
        let matched = -1;
        NAV_SECTION_IDS.forEach((id, idx) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= probe) {
            matched = idx;
          }
        });
        setActiveIndex(matched);
      } else {
        setActiveIndex(-1);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname, transparent, isMenuOpen]);

  useEffect(() => {
    const syncUnderline = () => {
      const container = navContainerRef.current;
      const activeEl = activeIndex >= 0 ? linkRefs.current[activeIndex] : null;
      if (!container || !activeEl || pathname !== '/') {
        setUnderlineStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
        return;
      }
      const cRect = container.getBoundingClientRect();
      const eRect = activeEl.getBoundingClientRect();
      setUnderlineStyle({
        left: eRect.left - cRect.left,
        width: eRect.width,
        opacity: 1,
      });
    };
    syncUnderline();
    window.addEventListener('resize', syncUnderline);
    return () => window.removeEventListener('resize', syncUnderline);
  }, [activeIndex, pathname, isPill]);

  useEffect(() => {
    const html = document.documentElement;
    if (isMenuOpen) {
      html.classList.add('menu-open');
      setIsHidden(false);
    } else {
      html.classList.remove('menu-open');
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [isMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, idx?: number) => {
    setIsMenuOpen(false);
    if (typeof idx === 'number') setActiveIndex(idx);

    if (pathname === '/' && href.startsWith('/#')) {
      e.preventDefault();
      const targetSel = href.slice(1);
      if (window.__nexovScrollTo) {
        window.__nexovScrollTo(targetSel);
      } else {
        document.querySelector(targetSel)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (!href.startsWith('http') && !href.startsWith('mailto:') && window.__nexovNavigate) {
      e.preventDefault();
      window.__nexovNavigate(href);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] px-4 md:px-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isHidden ? '-translate-y-[120%]' : 'translate-y-0'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            maxWidth: isPill ? '1160px' : '1280px',
            marginTop: isPill ? '14px' : '0px',
            padding: isPill ? '10px 22px' : '18px 8px',
            borderRadius: isPill ? '999px' : '0px',
            backgroundColor: isPill ? 'rgba(10, 46, 38, 0.68)' : 'transparent',
            backdropFilter: isPill ? 'blur(16px)' : undefined,
            WebkitBackdropFilter: isPill ? 'blur(16px)' : undefined,
            border: isPill ? '1px solid var(--ivory-12)' : '1px solid transparent',
            borderBottomColor: isPill ? 'var(--ivory-12)' : 'rgba(243, 239, 200, 0.08)',
            boxShadow: isPill ? '0 16px 40px rgba(10, 46, 38, 0.36)' : 'none',
          }}
        >
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="group inline-flex items-center gap-2.5 no-underline"
            style={{ color: 'var(--ivory)' }}
          >
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45">
              <NexovKnotMark size={24} />
            </span>
            <span
              className="font-wordmark text-[18px] md:text-[20px] font-semibold tracking-[0.2em]"
              style={{ color: 'var(--ivory)' }}
            >
              {siteConfig.logoText}
            </span>
          </Link>

          {/* Desktop Navigation Links — Zero Square Bullets, Active Gold Underline */}
          <div ref={navContainerRef} className="relative hidden lg:flex items-center gap-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 h-[1.5px] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                left: `${underlineStyle.left}px`,
                width: `${underlineStyle.width}px`,
                opacity: underlineStyle.opacity,
                background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
              }}
            />
            {siteConfig.navLinks.map((item, idx) => {
              const isActive = pathname === '/' && idx === activeIndex;
              return (
                <Link
                  key={item.label}
                  ref={(el) => {
                    linkRefs.current[idx] = el;
                  }}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, idx)}
                  className="nexov-link-underline py-1 text-[13.5px] font-medium tracking-[0.04em] no-underline transition-colors duration-250"
                  style={{ color: isActive ? 'var(--gold-light)' : 'var(--ivory-70)' }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center">
            <Link
              href={siteConfig.navCta.href}
              onClick={(e) => handleNavClick(e, siteConfig.navCta.href)}
              className="btn-gold py-2.5 px-5 text-[13px]"
            >
              <span>{siteConfig.navCta.label}</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-full p-2.5"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((v) => !v)}
            style={{
              backgroundColor: 'rgba(10, 46, 38, 0.72)',
              border: '1px solid var(--ivory-12)',
              color: 'var(--ivory)',
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? (
                <>
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </nav>
      </header>

      {/* Spacer for non-transparent inner pages */}
      {!transparent && <div className="h-[78px] md:h-[86px]" aria-hidden="true" />}

      {/* Full-Screen Emerald Mobile Menu with Large Staggered Serif Links */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!isMenuOpen}
        className={`lg:hidden fixed inset-0 z-[79] flex flex-col justify-between px-6 pt-28 pb-10 transition-opacity duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          backgroundColor: 'rgba(10, 46, 38, 0.98)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="flex flex-col">
          <div
            className="h-px w-full origin-left transition-transform duration-500"
            style={{
              backgroundColor: 'var(--ivory-12)',
              transform: isMenuOpen ? 'scaleX(1)' : 'scaleX(0)',
            }}
            aria-hidden="true"
          />

          <nav aria-label="Mobile links" className="flex flex-col pt-4">
            {siteConfig.navLinks.map((item, idx) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, idx)}
                className="flex items-baseline justify-between py-4 border-b no-underline transition-all duration-500"
                style={{
                  borderColor: 'var(--ivory-12)',
                  color: 'var(--ivory)',
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                  opacity: isMenuOpen ? 1 : 0,
                  transitionDelay: isMenuOpen ? `${70 + idx * 65}ms` : '0ms',
                }}
              >
                <span className="font-display text-[36px] font-semibold leading-none tracking-[-0.01em]">
                  {item.label}
                </span>
                <span className="font-mono-tech text-[11px]" style={{ color: 'var(--gold)' }}>
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>
        </div>

        <div
          className="flex flex-col gap-5 transition-all duration-500"
          style={{
            transform: isMenuOpen ? 'translateY(0)' : 'translateY(14px)',
            opacity: isMenuOpen ? 1 : 0,
            transitionDelay: isMenuOpen ? '380ms' : '0ms',
          }}
        >
          <Link
            href={siteConfig.navCta.href}
            onClick={(e) => handleNavClick(e, siteConfig.navCta.href)}
            className="btn-gold w-full justify-center"
          >
            <span>{siteConfig.navCta.label}</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <div className="flex items-center justify-between font-mono-tech text-[11px]" style={{ color: 'var(--ivory-70)' }}>
            <span>{siteConfig.email}</span>
            <span>{siteConfig.location}</span>
          </div>
        </div>
      </div>
    </>
  );
}
