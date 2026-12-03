"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { siteConfig, heroContent } from '@/data/site';

const svgUrls = [
  '/icons/1.svg',
  '/icons/2.svg',
  '/icons/3.svg',
  '/icons/4.svg',
  '/icons/5.svg',
  '/icons/6.svg',
  '/icons/7.svg',
  '/icons/8.svg',
  '/icons/9.svg',
];

const socialIcons = [
  { rotate: '12.56deg', left: '-285px', top: '551px' },
  { rotate: '12.56deg', left: '-202px', top: '575px' },
  { rotate: '12.56deg', left: '-119px', top: '599px' },
  { rotate: '12.56deg', left: '-36px', top: '623px' },
  { rotate: '3.6deg', left: '47px', top: '647px' },
  { rotate: '1.56deg', left: '134px', top: '662px' },
  { rotate: '0deg', left: '220px', top: '665px' },
  { rotate: '0.09deg', left: '307px', top: '662px' },
  { rotate: '-9.48deg', left: '387px', top: '644px' },
  { rotate: '-14.55deg', left: '470px', top: '619px' },
  { rotate: '-21.55deg', left: '548px', top: '589px' },
  { rotate: '-26.7deg', left: '626px', top: '548px' },
  { rotate: '-35.98deg', left: '694px', top: '502px' },
  { rotate: '-37.93deg', left: '764px', top: '449px' },
  { rotate: '-37.93deg', left: '832px', top: '397px' },
  { rotate: '-37.93deg', left: '900px', top: '345px' },
  { rotate: '-36.97deg', left: '966px', top: '296px' },
  { rotate: '-36.43deg', left: '1035px', top: '249px' },
  { rotate: '-10.98deg', left: '1125px', top: '220px' },
  { rotate: '2.44deg', left: '1234px', top: '225px' },
  { rotate: '5.94deg', left: '1313px', top: '228px' },
  { rotate: '12deg', left: '1396px', top: '236px' },
  { rotate: '15.54deg', left: '1474px', top: '259px' },
  { rotate: '15.2deg', left: '1550px', top: '284px' },
  { rotate: '15.2deg', left: '1626px', top: '309px' },
  { rotate: '15.2deg', left: '1702px', top: '334px' },
  { rotate: '15.2deg', left: '1778px', top: '359px' },
].map((icon, idx) => ({ ...icon, url: svgUrls[idx % 9] }));

const scrollToSection = (href: string) => {
  const hashIndex = href.indexOf('#');
  const selector = hashIndex >= 0 ? href.slice(hashIndex) : href;
  const el = document.querySelector(selector);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const Header = () => {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);

      if (mobile) {
        setScale(1);
      } else {
        const availableWidth = window.innerWidth - 160;
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 805;
        newScale = Math.min(newScale, heightScale);
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      id="home"
      style={
        isMobile
          ? {
              ...styles.fullWidthWrapper,
              height: 'auto',
              minHeight: '100vh',
              padding: '20px',
              boxSizing: 'border-box',
              position: 'relative',
            }
          : styles.fullWidthWrapper
      }
    >
      <style>{`
        .cta-btn:hover {
          opacity: 0.9;
        }

        @keyframes textSlideUp {
          0% { transform: translateY(0); opacity: 1; }
          40% { transform: translateY(-10px); opacity: 0; }
          50% { transform: translateY(10px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }

        .nav-item {
          cursor: pointer;
          text-decoration: none;
        }
        
        .nav-item span {
          display: inline-block;
        }

        .nav-item:hover span {
          animation: textSlideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>

      <div
        style={
          isMobile
            ? {
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }
            : { ...styles.container, transform: `scale(${scale})` }
        }
      >
        {/* Navigation Bar */}
        <nav
          aria-label="Primary Navigation"
          style={
            isMobile
              ? {
                  display: 'flex',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  padding: '20px',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxSizing: 'border-box',
                  zIndex: 50,
                  backgroundColor: isMenuOpen ? '#FBFBDC' : 'transparent',
                }
              : styles.navBar
          }
        >
          <Link href="/" style={{ ...styles.logoGroup, textDecoration: 'none' }}>
            <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M11 0L21.3923 10L11 20L0.607696 10L11 0Z" fill="#024F47" />
              <path d="M11 4.5L16.5 10L11 15.5L5.5 10L11 4.5Z" fill="#FBFBDC" />
            </svg>
            <span style={styles.logoText}>{siteConfig.logoText}</span>
          </Link>

          {!isMobile && (
            <div style={styles.menuGroup}>
              {siteConfig.navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={styles.menuItem}
                  className="nav-item"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                >
                  <div style={styles.menuDot} aria-hidden="true"></div>
                  <span style={styles.menuText}>{item.label}</span>
                </a>
              ))}
            </div>
          )}

          {isMobile ? (
            <button
              type="button"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              style={{
                cursor: 'pointer',
                padding: '8px',
                background: 'transparent',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#024F47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            </button>
          ) : (
            <a
              href={siteConfig.navCta.href}
              style={styles.startProject}
              className="nav-item"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(siteConfig.navCta.href);
              }}
            >
              <div style={{ ...styles.menuDot, backgroundColor: '#024F47' }} aria-hidden="true"></div>
              <span style={styles.startProjectText}>{siteConfig.navCta.label}</span>
              <div style={{ ...styles.menuDot, backgroundColor: '#024F47' }} aria-hidden="true"></div>
            </a>
          )}

          {/* Mobile Dropdown Menu */}
          {isMobile && isMenuOpen && (
            <div
              style={{
                position: 'absolute',
                top: '72px',
                left: 0,
                width: '100%',
                backgroundColor: '#FBFBDC',
                display: 'flex',
                flexDirection: 'column',
                padding: '20px',
                gap: '24px',
                boxSizing: 'border-box',
                borderBottom: '1px solid rgba(3, 79, 70, 0.1)',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)',
              }}
            >
              {siteConfig.navLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMenuOpen(false);
                    scrollToSection(item.href);
                  }}
                >
                  <div style={{ width: '6px', height: '6px', backgroundColor: '#024F47', borderRadius: '50%' }} aria-hidden="true"></div>
                  <span style={{ fontFamily: 'Inter Tight', fontSize: '18px', fontWeight: 500, color: '#024F47' }}>{item.label}</span>
                </a>
              ))}
              <a
                href={siteConfig.navCta.href}
                style={{ ...styles.startProject, alignSelf: 'flex-start', marginTop: '10px', textDecoration: 'none' }}
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  scrollToSection(siteConfig.navCta.href);
                }}
              >
                <div style={{ ...styles.menuDot, backgroundColor: '#024F47' }} aria-hidden="true"></div>
                <span style={styles.startProjectText}>{siteConfig.navCta.label}</span>
              </a>
            </div>
          )}
        </nav>

        {/* Hero Content */}
        <div
          style={
            isMobile
              ? {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '18px',
                  width: '100%',
                  paddingTop: '104px',
                  paddingBottom: '28px',
                  zIndex: 20,
                }
              : styles.heroContent
          }
        >
          {/* Eyebrow */}
          <div style={styles.eyebrowRow}>
            <div style={styles.eyebrowSquare} aria-hidden="true"></div>
            <span style={styles.eyebrowText}>{heroContent.eyebrow}</span>
          </div>

          <motion.h1
            style={
              isMobile
                ? {
                    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                    fontWeight: 700,
                    fontSize: '44px',
                    lineHeight: '1.08',
                    color: '#024F47',
                    margin: 0,
                  }
                : styles.heroTitle
            }
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.08 } },
              hidden: {},
            }}
          >
            {heroContent.heading.split(' ').map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'top' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '-100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.h1>

          <motion.p
            style={
              isMobile
                ? {
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 500,
                    fontSize: '16px',
                    lineHeight: '1.5',
                    color: '#024F47',
                    margin: 0,
                    maxWidth: '520px',
                  }
                : styles.heroSubtitle
            }
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.02, delayChildren: 0.25 } },
              hidden: {},
            }}
          >
            {heroContent.subheading.split(' ').map((word, i, arr) => (
              <React.Fragment key={i}>
                <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'top' }}>
                  <motion.span
                    variants={{
                      hidden: { y: '-100%', opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
                {i < arr.length - 1 && ' '}
              </React.Fragment>
            ))}
          </motion.p>

          {/* Hero CTA Buttons */}
          <div
            style={
              isMobile
                ? {
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '12px',
                    marginTop: '4px',
                  }
                : styles.heroButtonsRow
            }
          >
            <a
              href={heroContent.primaryCta.href}
              className="animated-btn"
              style={isMobile ? { ...styles.ctaWrapper, marginTop: 0, textDecoration: 'none' } : { ...styles.ctaWrapper, textDecoration: 'none' }}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(heroContent.primaryCta.href);
              }}
            >
              <div style={styles.ctaIconCircle} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5L13 12L6 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                  <path d="M13 5L20 12L13 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                </svg>
              </div>
              <div style={styles.ctaTextPill}>
                <span style={styles.ctaText}>{heroContent.primaryCta.label}</span>
              </div>
            </a>

            <a
              href={heroContent.secondaryCta.href}
              className="animated-btn"
              style={styles.secondaryCtaWrapper}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(heroContent.secondaryCta.href);
              }}
            >
              <span style={styles.secondaryCtaText}>{heroContent.secondaryCta.label}</span>
            </a>
          </div>

          {/* 3 Highlight Cards */}
          <div
            style={
              isMobile
                ? {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                    gap: '12px',
                    width: '100%',
                    marginTop: '8px',
                    textAlign: 'left',
                  }
                : styles.highlightsGrid
            }
          >
            {heroContent.highlights.map((card) => (
              <div key={card.title} style={styles.highlightCard}>
                <div style={styles.highlightTopRow}>
                  <span style={styles.highlightTitle}>{card.title}</span>
                  <span style={styles.highlightRating} aria-label={`Rated ${card.rating} out of 5`}>
                    ★ {card.rating}
                  </span>
                </div>
                <p style={styles.highlightSub}>{card.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Curved Technology & Capability Icons - Hidden on Mobile */}
        {!isMobile && (
          <motion.div
            style={styles.iconsContainer}
            initial={{ y: 200, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            {socialIcons.map((icon, idx) => {
              const N = socialIcons.length;
              const startIdx = idx + 1;

              const getSequence = (arr: (number | string)[], sIdx: number) => {
                const seq = [];
                for (let i = 0; i <= arr.length; i++) {
                  seq.push(arr[(sIdx + i) % arr.length]);
                }
                return seq;
              };

              const xSeq = getSequence(
                socialIcons.map((s) => parseInt(s.left, 10)),
                startIdx
              );
              const ySeq = getSequence(
                socialIcons.map((s) => parseInt(s.top, 10)),
                startIdx
              );
              const rotateSeq = getSequence(
                socialIcons.map((s) => s.rotate),
                startIdx
              );

              const segments = socialIcons.map((p1, i) => {
                if (i === N - 1) return 0.0001;
                const p2 = socialIcons[i + 1];
                const dx = parseInt(p2.left, 10) - parseInt(p1.left, 10);
                const dy = parseInt(p2.top, 10) - parseInt(p1.top, 10);
                return Math.sqrt(dx * dx + dy * dy);
              });

              const totalDistance = segments.reduce((sum, val) => sum + val, 0);
              const segmentTimes = segments.map((d) => d / totalDistance);

              const times = [0];
              let currentTime = 0;
              for (let i = 0; i < N; i++) {
                const currentSegmentIdx = (startIdx + i) % N;
                currentTime += segmentTimes[currentSegmentIdx];
                if (currentTime > 1) currentTime = 1;
                times.push(currentTime);
              }
              times[times.length - 1] = 1;

              return (
                <motion.div
                  key={idx}
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    width: '70.44px',
                    height: '70.44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 10,
                    opacity: 1,
                  }}
                  animate={{ x: xSeq, y: ySeq, rotate: rotateSeq, opacity: 1 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear', times: times }}
                >
                  <img
                    src={icon.url}
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Hero Visual Container */}
        <motion.div
          style={
            isMobile
              ? {
                  width: '100%',
                  maxWidth: '460px',
                  aspectRatio: '480 / 680',
                  backgroundColor: '#024F47',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  position: 'relative',
                }
              : styles.heroImageContainer
          }
          initial={{ y: 100, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            style={
              isMobile
                ? {
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '6px 12px',
                    position: 'absolute',
                    right: '12px',
                    top: '12px',
                    backgroundColor: '#FFFEFE',
                    borderRadius: '999px',
                    zIndex: 20,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }
                : styles.viewsBadge
            }
          >
            <span style={styles.viewsText}>{siteConfig.descriptor}</span>
          </div>
          <img
            src="/visuals/hero-showcase.svg"
            alt="NEXOV digital product and full-stack interface showcase"
            style={isMobile ? { ...styles.heroImage, borderRadius: 'inherit' } : styles.heroImage}
          />
        </motion.div>
      </div>
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: '100%',
    height: '100vh',
    backgroundColor: '#FBFBDC',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  container: {
    width: '1440px',
    height: '805px',
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0,
  },
  navBar: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'absolute',
    width: '100%',
    height: '24px',
    top: '30px',
    left: '0px',
    zIndex: 20,
  },
  logoGroup: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
  },
  logoText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 600,
    fontSize: '22px',
    textTransform: 'uppercase',
    color: '#010101',
    letterSpacing: '0.02em',
  },
  menuGroup: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '32px',
    position: 'absolute',
    left: '50%',
    transform: 'translateX(-50%)',
  },
  menuItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    textDecoration: 'none',
  },
  menuDot: {
    width: '6px',
    height: '6px',
    backgroundColor: '#010101',
    borderRadius: '1px',
  },
  menuText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    color: '#010101',
  },
  startProject: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'opacity 0.2s',
    textDecoration: 'none',
  },
  startProjectText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    color: '#010101',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '14px',
    position: 'absolute',
    width: '700px',
    left: '0px',
    top: '94px',
    zIndex: 20,
  },
  eyebrowRow: {
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
  },
  eyebrowSquare: {
    width: '8px',
    height: '8px',
    backgroundColor: '#024F47',
    borderRadius: '2px',
  },
  eyebrowText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '22px',
    color: '#024F47',
  },
  heroTitle: {
    width: '700px',
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontStyle: 'normal',
    fontWeight: 700,
    fontSize: '78px',
    lineHeight: '76px',
    letterSpacing: '-0.02em',
    color: '#024F47',
    margin: 0,
  },
  heroSubtitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '1.55',
    color: '#024F47',
    margin: 0,
    maxWidth: '520px',
  },
  heroButtonsRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '12px',
    marginTop: '4px',
  },
  ctaWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '5px',
    gap: '6px',
    border: '1.5px solid #024F47',
    borderRadius: '100px',
    cursor: 'pointer',
  },
  ctaIconCircle: {
    width: '48px',
    height: '48px',
    backgroundColor: '#024F47',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaTextPill: {
    height: '48px',
    padding: '0 26px',
    backgroundColor: '#024F47',
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontFamily: "'Goudy Bookletter 1911', 'Goudy Old Style', serif",
    fontWeight: 700,
    fontSize: '20px',
    color: '#FFFEFE',
    letterSpacing: '0.01em',
    whiteSpace: 'nowrap',
  },
  secondaryCtaWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '60px',
    padding: '0 28px',
    border: '1.5px solid #024F47',
    borderRadius: '100px',
    backgroundColor: '#FFFFFF',
    textDecoration: 'none',
    cursor: 'pointer',
  },
  secondaryCtaText: {
    fontFamily: "'Goudy Bookletter 1911', 'Goudy Old Style', serif",
    fontWeight: 700,
    fontSize: '20px',
    color: '#024F47',
    whiteSpace: 'nowrap',
  },
  highlightsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
    width: '532px',
    marginTop: '8px',
  },
  highlightCard: {
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(2, 79, 71, 0.12)',
    borderRadius: '16px',
    padding: '12px 14px',
    boxSizing: 'border-box',
    boxShadow: '0 6px 18px rgba(2, 79, 71, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  highlightTopRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '6px',
  },
  highlightTitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 600,
    fontSize: '14px',
    color: '#024F47',
    whiteSpace: 'nowrap',
  },
  highlightRating: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 600,
    fontSize: '12px',
    color: '#024F47',
    backgroundColor: '#FBFBDC',
    padding: '2px 7px',
    borderRadius: '999px',
    whiteSpace: 'nowrap',
  },
  highlightSub: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '12px',
    lineHeight: '1.35',
    color: '#024F47',
    opacity: 0.85,
    margin: 0,
  },
  iconsContainer: {
    position: 'absolute',
    width: '1600px',
    height: '805px',
    left: '-80px',
    top: '0px',
    pointerEvents: 'none',
  },
  heroImageContainer: {
    position: 'absolute',
    width: '480px',
    height: '680px',
    right: '0px',
    bottom: '0px',
    backgroundColor: '#024F47',
    borderRadius: '40px 40px 0px 0px',
    zIndex: 15,
  },
  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '40px 40px 0px 0px',
  },
  viewsBadge: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '8px 20px',
    position: 'absolute',
    right: '24px',
    top: '24px',
    backgroundColor: '#FFFEFE',
    borderRadius: '999px',
    zIndex: 20,
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  },
  viewsText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 600,
    fontSize: '14px',
    color: '#024F47',
  },
};

export default Header;
