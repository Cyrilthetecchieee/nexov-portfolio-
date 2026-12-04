'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MOTION_DURATION, MOTION_EASE, NEXOV_MOTION_CONFIG } from '@/lib/motionConfig';

declare global {
  interface Window {
    __nexovLoaded?: boolean;
    __nexovToast?: (message: string) => void;
    __nexovScrollTo?: (target: string | number) => void;
    __nexovNavigate?: (href: string) => void;
  }
}

/**
 * Global Engineered-Luxury Motion Engine
 * - Lenis smooth scroll (lerp: 0.1) synced with GSAP ScrollTrigger
 * - 2px gold scroll-progress line at top of viewport
 * - Shared reveal system ([data-reveal], [data-split], [data-draw]) firing once at 85% viewport
 * - Route-change emerald curtain wipe with centered gold Nexov mark (View Transitions API + fallback)
 * - 3% film grain overlay + prefers-reduced-motion safety
 */
export default function MotionEngine() {
  const pathname = usePathname();
  const router = useRouter();
  const progressRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathRef = useRef<string>(pathname);

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number>(0);

  // Toast API
  useEffect(() => {
    window.__nexovToast = (msg: string) => {
      setToastMsg(msg);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2800);
    };
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      delete window.__nexovToast;
    };
  }, []);

  // Route transition helper: View Transitions API + emerald curtain fallback
  useEffect(() => {
    const runCurtainTransition = (href: string) => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion || !NEXOV_MOTION_CONFIG.viewTransitions) {
        router.push(href);
        return;
      }

      const curtain = curtainRef.current;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void | Promise<void>) => { finished: Promise<void> };
      };

      if (curtain) {
        gsap.killTweensOf(curtain);
        gsap.fromTo(
          curtain,
          { yPercent: 100, opacity: 1, pointerEvents: 'auto' },
          {
            yPercent: 0,
            duration: 0.36,
            ease: MOTION_EASE.transition,
            onComplete: () => {
              if (doc.startViewTransition) {
                doc.startViewTransition(() => {
                  router.push(href);
                });
              } else {
                router.push(href);
              }
            },
          }
        );
      } else if (doc.startViewTransition) {
        doc.startViewTransition(() => {
          router.push(href);
        });
      } else {
        router.push(href);
      }
    };

    window.__nexovNavigate = runCurtainTransition;
    return () => {
      delete window.__nexovNavigate;
    };
  }, [router]);

  // Reveal curtain out when pathname changes
  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;

    const curtain = curtainRef.current;
    if (!curtain) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      gsap.set(curtain, { yPercent: -100, opacity: 0, pointerEvents: 'none' });
      return;
    }

    gsap.to(curtain, {
      yPercent: -100,
      duration: 0.52,
      delay: 0.08,
      ease: MOTION_EASE.entrance,
      onComplete: () => {
        gsap.set(curtain, { yPercent: 100, opacity: 0, pointerEvents: 'none' });
      },
    });
  }, [pathname]);

  // Lenis + GSAP ScrollTrigger + Shared Reveal System + Scroll Progress
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const html = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Top 2px Gold Scroll Progress
    let progressRaf = 0;
    const updateProgress = () => {
      progressRaf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
    };
    const onNativeScroll = () => {
      if (!progressRaf) progressRaf = requestAnimationFrame(updateProgress);
    };

    // 2. Lenis Smooth Scroll (lerp: 0.1) synced with ScrollTrigger
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (NEXOV_MOTION_CONFIG.smoothScroll && !reduceMotion) {
      lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      lenisRef.current = lenis;

      lenis.on('scroll', () => {
        ScrollTrigger.update();
        updateProgress();
      });

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener('scroll', onNativeScroll, { passive: true });
    }

    updateProgress();

    // Scroll helper for internal anchor links
    window.__nexovScrollTo = (target: string | number) => {
      if (typeof target === 'number') {
        if (lenis && !reduceMotion) {
          lenis.scrollTo(target, { duration: 1.0 });
        } else {
          window.scrollTo({ top: target, behavior: reduceMotion ? 'auto' : 'smooth' });
        }
        return;
      }

      const el = document.querySelector(target);
      if (!el) return;
      if (lenis && !reduceMotion) {
        lenis.scrollTo(el as HTMLElement, { offset: -72, duration: 1.05 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    };

    // 3. Shared Reveal System (data-reveal, data-split, data-draw)
    let revealCtx: gsap.Context | null = null;
    const initReveals = () => {
      if (revealCtx) revealCtx.revert();

      if (reduceMotion) {
        revealCtx = gsap.context(() => {
          document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
            gsap.fromTo(
              el,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.35,
                scrollTrigger: { trigger: el, start: 'top 90%', once: true },
              }
            );
          });
          document.querySelectorAll<HTMLElement>('[data-draw]').forEach((el) => {
            gsap.set(el, { scaleX: 1, opacity: 1 });
          });
        });
        ScrollTrigger.refresh();
        return;
      }

      revealCtx = gsap.context(() => {
        document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
          const delay = Number(el.dataset.revealDelay || '0');
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: MOTION_DURATION.element,
              delay,
              ease: MOTION_EASE.entrance,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });

        document.querySelectorAll<HTMLElement>('[data-split]').forEach((heading) => {
          const lines = heading.querySelectorAll<HTMLElement>('.reveal-mask-inner');
          const targets = lines.length > 0 ? lines : [heading];
          gsap.fromTo(
            targets,
            { yPercent: 105, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: MOTION_DURATION.element,
              stagger: MOTION_DURATION.stagger,
              ease: MOTION_EASE.entrance,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: heading,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });

        document.querySelectorAll<HTMLElement>('[data-draw]').forEach((line) => {
          gsap.fromTo(
            line,
            { scaleX: 0, opacity: 0.25 },
            {
              scaleX: 1,
              opacity: 0.65,
              duration: MOTION_DURATION.element,
              ease: MOTION_EASE.entrance,
              scrollTrigger: {
                trigger: line,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      });

      ScrollTrigger.refresh();
    };

    let refreshTimer = 0;
    const onLoaded = () => {
      window.__nexovLoaded = true;
      initReveals();
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 450);
    };

    window.addEventListener('nexov:loaded', onLoaded);
    if (!html.classList.contains('is-loading') || window.__nexovLoaded) {
      window.__nexovLoaded = true;
      initReveals();
    }

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('nexov:loaded', onLoaded);
      window.removeEventListener('resize', onResize);
      if (progressRaf) cancelAnimationFrame(progressRaf);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      if (resizeTimer) window.clearTimeout(resizeTimer);
      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
      if (revealCtx) revealCtx.revert();
      delete window.__nexovScrollTo;
    };
  }, [pathname]);

  return (
    <>
      {NEXOV_MOTION_CONFIG.grain && <div className="nexov-grain" aria-hidden="true" />}

      {NEXOV_MOTION_CONFIG.scrollProgress && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] z-[9400] pointer-events-none"
          style={{ backgroundColor: 'rgba(212, 175, 90, 0.14)' }}
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left"
            style={{
              background: 'linear-gradient(90deg, var(--bronze), var(--gold), var(--gold-light))',
              transform: 'scaleX(0)',
            }}
          />
        </div>
      )}

      {/* Route Transition Emerald Curtain Wipe with Centered Gold Nexov Mark */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-[9800] flex items-center justify-center pointer-events-none"
        style={{
          backgroundColor: 'var(--bg-deep)',
          transform: 'translateY(100%)',
          opacity: 0,
        }}
      >
        <div className="flex flex-col items-center gap-4">
          <svg width="56" height="56" viewBox="0 0 36 36" fill="none">
            <path d="M18 2L34 18L18 34L2 18L18 2Z" stroke="#D4AF5A" strokeWidth="1.4" fill="#0A2E26" />
            <path d="M11 11L25 25" stroke="#F3EFC8" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M25 11L11 25" stroke="#E8C878" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="18" cy="18" r="2.8" fill="#D4AF5A" />
          </svg>
          <span className="font-mono-tech text-[11px] tracking-[0.28em]" style={{ color: 'var(--gold-light)' }}>
            NEXOV
          </span>
        </div>
      </div>

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9550] inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-medium shadow-2xl"
          style={{
            backgroundColor: 'var(--bg-ink)',
            border: '1px solid var(--gold)',
            color: 'var(--ivory)',
            boxShadow: '0 14px 36px rgba(10, 46, 38, 0.7)',
          }}
        >
          <span
            className="h-5 w-5 rounded-full flex items-center justify-center text-[11px] font-bold"
            style={{ backgroundColor: 'var(--gold-light)', color: 'var(--bg-ink)' }}
            aria-hidden="true"
          >
            ✓
          </span>
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
