'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projectCategories, ProjectCategory, projects } from '@/data/projects';
import ProjectVisualMockup from '@/components/ui/ProjectVisualMockup';

/**
 * 5.5 Selected Works (Unified Showcase)
 * - Desktop (≥768px, no reduced motion): Header scales & section pins while vertical scroll drives horizontal gallery
 * - Mobile (<768px) & reduced-motion: Clean swipeable snap carousel without pinning
 * - Live mono progress counter ("01 / 08") + animated gold progress line
 * - Hover: image zooms to 1.05, border warms to gold, "View Case Study →" pill reveals
 */
export default function CaseStudy() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    setActiveIndex(0);
    setScrollProgress(filteredProjects.length > 0 ? 1 / filteredProjects.length : 1);
  }, [selectedCategory, filteredProjects.length]);

  // Desktop vertical-driven horizontal scroll via ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const pinStage = pinStageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pinStage || !viewport || !track) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;

    if (reduceMotion || !isDesktop) {
      gsap.set(track, { x: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStage,
          start: 'top top',
          end: () => `+=${Math.max(500, getTravel() + 240)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            setScrollProgress(p);
            const count = filteredProjects.length;
            if (count > 0) {
              const idx = Math.min(count - 1, Math.floor(p * count));
              setActiveIndex(idx);
            }
          },
        },
      });

      if (titleRef.current) {
        tl.fromTo(
          titleRef.current,
          { scale: 1.06 },
          { scale: 1, duration: 0.18, ease: 'none' },
          0
        );
      }

      tl.to(
        track,
        {
          x: () => -getTravel(),
          ease: 'none',
          duration: 1,
        },
        0.06
      );
    }, section);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [filteredProjects.length, selectedCategory]);

  // Mobile snap scroll progress tracker
  const handleMobileScroll = () => {
    const vp = viewportRef.current;
    if (!vp) return;
    if (window.matchMedia('(min-width: 768px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const max = Math.max(1, vp.scrollWidth - vp.clientWidth);
    const ratio = Math.min(1, Math.max(0, vp.scrollLeft / max));
    setScrollProgress(ratio);
    const count = filteredProjects.length;
    if (count > 0) {
      setActiveIndex(Math.min(count - 1, Math.round(ratio * (count - 1))));
    }
  };

  const scrollMobileBy = (dir: -1 | 1) => {
    const vp = viewportRef.current;
    if (!vp) return;
    const step = vp.clientWidth * 0.85;
    vp.scrollBy({
      left: dir * step,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handleCaseStudyClick = (e: React.MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (window.__nexovNavigate) {
      e.preventDefault();
      window.__nexovNavigate(`/works/${slug}`);
    }
  };

  const progressScale = Math.max(
    filteredProjects.length > 0 ? 1 / filteredProjects.length : 1,
    scrollProgress
  );

  return (
    <section
      id="works"
      ref={sectionRef}
      aria-labelledby="our-work-heading"
      style={{
        background: 'linear-gradient(180deg, #134F42 0%, #0D3A30 100%)',
        color: 'var(--ivory)',
      }}
    >
      <div
        ref={pinStageRef}
        className="nexov-section min-h-[auto] md:min-h-[100svh] flex flex-col justify-center overflow-hidden"
      >
        <div className="nexov-container flex flex-col gap-8">
          {/* Header + Category Filter + Live Counter */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--ivory-12)' }}>
            <div className="flex flex-col gap-3 max-w-[660px]">
              <div className="section-eyebrow">
                <span className="section-numeral">03 / 06</span>
                <span>·</span>
                <span>Selected Works</span>
              </div>

              <h2
                id="our-work-heading"
                ref={titleRef}
                className="font-display m-0 font-semibold tracking-[-0.01em] origin-left"
                style={{
                  fontSize: 'var(--text-title)',
                  lineHeight: 0.98,
                  color: 'var(--ivory)',
                }}
              >
                Ideas We&apos;ve Brought{' '}
                <em className="italic font-semibold" style={{ color: 'var(--gold-light)' }}>
                  to Life
                </em>
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
              {/* Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1.5"
              >
                {projectCategories.map((category) => {
                  const active = category === selectedCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className="font-mono-tech rounded-full px-3 py-1.5 transition-colors duration-250 cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--gold)' : 'transparent',
                        color: active ? 'var(--bg-ink)' : 'var(--ivory-70)',
                        border: active ? '1px solid var(--gold)' : '1px solid var(--ivory-12)',
                      }}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Mono Counter */}
              <div
                className="font-mono-tech tabular-nums px-3.5 py-1.5 rounded-full"
                style={{
                  border: '1px solid var(--ivory-12)',
                  backgroundColor: 'rgba(10, 46, 38, 0.55)',
                  color: 'var(--ivory)',
                }}
                aria-live="polite"
              >
                <span style={{ color: 'var(--gold-light)' }}>
                  {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="mx-1.5" style={{ color: 'var(--ivory-45)' }}>
                  /
                </span>
                <span>{String(filteredProjects.length).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* Progress Track */}
          <div
            className="h-[1.5px] w-full overflow-hidden"
            style={{ backgroundColor: 'var(--ivory-12)' }}
            aria-hidden="true"
          >
            <div
              className="h-full origin-left transition-transform duration-150"
              style={{
                background: 'linear-gradient(90deg, var(--bronze), var(--gold), var(--gold-light))',
                transform: `scaleX(${progressScale.toFixed(4)})`,
              }}
            />
          </div>

          {/* Gallery Track (Scroll-Driven on Desktop, Swipeable Snap Carousel on Mobile) */}
          <div
            ref={viewportRef}
            onScroll={handleMobileScroll}
            className="nexov-scrollbar overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-2"
          >
            <div ref={trackRef} className="flex gap-6 md:gap-8 w-max">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group snap-start shrink-0 w-[84vw] sm:w-[68vw] md:w-[500px] lg:w-[560px] nexov-glass nexov-glass-hover p-5 md:p-6 flex flex-col justify-between gap-5"
                >
                  <Link
                    href={`/works/${project.slug}`}
                    onClick={(e) => handleCaseStudyClick(e, project.slug)}
                    aria-label={`View Case Study for ${project.title}`}
                    className="relative block aspect-[16/10] w-full rounded-[14px] overflow-hidden"
                    style={{ border: '1px solid var(--ivory-12)' }}
                  >
                    <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <ProjectVisualMockup project={project} />
                    </div>

                    {/* Hover Overlay + View Case Study CTA */}
                    <div
                      className="absolute inset-0 flex items-end justify-between p-4 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(10, 46, 38, 0.05) 30%, rgba(10, 46, 38, 0.88) 100%)',
                      }}
                    >
                      <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                        {project.techStack.slice(0, 3).join(' · ')}
                      </span>
                      <span className="btn-gold py-2 px-4 text-[12px]">
                        <span>View Case Study</span>
                        <span className="btn-arrow" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono-tech" style={{ color: 'var(--gold-light)' }}>
                        {project.number}
                      </span>
                      <span className="font-mono-tech truncate" style={{ color: 'var(--ivory-70)' }}>
                        {project.category} · {project.year} · {project.client}
                      </span>
                    </div>

                    <h3 className="font-display m-0 text-[28px] md:text-[32px] font-semibold leading-[1.05]" style={{ color: 'var(--ivory)' }}>
                      <Link
                        href={`/works/${project.slug}`}
                        onClick={(e) => handleCaseStudyClick(e, project.slug)}
                        className="no-underline text-inherit transition-colors duration-250 group-hover:text-[var(--gold-light)]"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="m-0 text-[14.5px] leading-[1.58] line-clamp-2" style={{ color: 'var(--ivory-70)' }}>
                      {project.shortDescription}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Mobile Prev / Next Carousel Controls */}
          <div className="flex md:hidden items-center justify-between pt-1">
            <span className="font-mono-tech" style={{ color: 'var(--ivory-45)' }}>
              Swipe to explore
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => scrollMobileBy(-1)}
                className="h-9 w-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'rgba(10, 46, 38, 0.7)',
                  border: '1px solid var(--ivory-12)',
                  color: 'var(--ivory)',
                }}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => scrollMobileBy(1)}
                className="h-9 w-9 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'var(--gold)',
                  border: '1px solid var(--gold)',
                  color: 'var(--bg-ink)',
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
