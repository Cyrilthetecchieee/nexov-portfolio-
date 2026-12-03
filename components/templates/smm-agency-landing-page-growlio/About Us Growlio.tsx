"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { aboutContent, siteConfig } from '@/data/site';

const TechBadgeIcon = ({ name }: { name: string }) => {
  switch (name) {
    case 'Figma':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8" aria-hidden="true">
          <path d="M9 3h6a3 3 0 0 1 0 6H9V3z" />
          <path d="M9 9h6a3 3 0 0 1 0 6H9V9z" />
          <path d="M9 3a3 3 0 0 0 0 6" />
          <path d="M9 9a3 3 0 0 0 0 6" />
          <path d="M9 15a3 3 0 1 0 3 3v-3H9z" />
        </svg>
      );
    case 'HTML':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8" aria-hidden="true">
          <polygon points="4 3 20 3 18.5 19 12 21 5.5 19 4 3" />
          <path d="M8 8h8l-.5 5-3.5 1-3.5-1" />
        </svg>
      );
    case 'CSS':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M9 9h6M9 12h4M9 15h6" />
        </svg>
      );
    case 'JavaScript':
      return (
        <div style={{ width: '20px', height: '20px', border: '1.8px solid #FFFFEA', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }} aria-hidden="true">
          <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, fontSize: '10px', color: '#FFFFEA' }}>JS</span>
        </div>
      );
    case 'React':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#FFFFEA" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg width="20" height="14" viewBox="0 0 24 16" fill="#FFFFEA" aria-hidden="true">
          <path d="M12 0C8.8 0 6.8 1.6 6 4.8C7.2 3.2 8.6 2.6 10.2 3C11.1 3.2 11.8 3.9 12.5 4.7C13.7 5.9 15.1 7.2 18 7.2C21.2 7.2 23.2 5.6 24 2.4C22.8 4 21.4 4.6 19.8 4.2C18.9 4 18.2 3.3 17.5 2.5C16.3 1.3 14.9 0 12 0ZM6 7.2C2.8 7.2 0.8 8.8 0 12C1.2 10.4 2.6 9.8 4.2 10.2C5.1 10.4 5.8 11.1 6.5 11.9C7.7 13.1 9.1 14.4 12 14.4C15.2 14.4 17.2 12.8 18 9.6C16.8 11.2 15.4 11.8 13.8 11.4C12.9 11.2 12.2 10.5 11.5 9.7C10.3 8.5 8.9 7.2 6 7.2Z" />
        </svg>
      );
    case 'Flutter':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8" aria-hidden="true">
          <path d="M14 3L5 12l3 3L20 3h-6z" />
          <path d="M14 13l-4 4 4 4h6l-4-4 4-4h-6z" />
        </svg>
      );
    case 'Swift':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8" aria-hidden="true">
          <path d="M19 16c-3 3-9 2-13-2 3 1 6 0 8-2-3-2-5-5-7-8 4 3 7 5 10 6-1-3-3-5-5-7 5 3 9 8 7 13z" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8" aria-hidden="true">
          <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        </svg>
      );
  }
};

const About = () => {
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const baseWidth = 1600;
        let newScale = screenWidth / baseWidth;
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollToWork = () => {
    const el = document.querySelector('#works');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      style={
        isMobile
          ? { ...styles.fullWidthWrapper, height: 'auto', paddingBottom: '0' }
          : { ...styles.fullWidthWrapper, height: `${889 * scale}px`, overflow: 'hidden' }
      }
    >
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
        {/* Top Core Technologies Strip */}
        <div
          style={
            isMobile
              ? {
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '18px 24px',
                  width: '100%',
                  padding: '24px 20px',
                  boxSizing: 'border-box',
                  marginTop: '12px',
                }
              : styles.logosRow
          }
        >
          {aboutContent.techLogos.map((tech) => (
            <div key={tech} style={{ display: 'flex', alignItems: 'center', gap: '7px', flexShrink: 0 }}>
              <TechBadgeIcon name={tech} />
              <span
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 600,
                  fontSize: isMobile ? '16px' : '18px',
                  color: '#FFFFEA',
                  letterSpacing: '-0.2px',
                  whiteSpace: 'nowrap',
                }}
              >
                {tech}
              </span>
            </div>
          ))}
        </div>

        {/* Dark Section */}
        <div
          style={
            isMobile
              ? {
                  width: '100%',
                  backgroundColor: '#1A1B1B',
                  borderRadius: '40px 40px 0px 0px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '44px 20px 56px',
                  boxSizing: 'border-box',
                  marginTop: '12px',
                }
              : styles.darkSection
          }
        >
          <div
            style={
              isMobile
                ? {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '32px',
                    width: '100%',
                  }
                : styles.infoRow
            }
          >
            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '28px', width: isMobile ? '100%' : 'auto' }}>
              <motion.p
                style={isMobile ? { ...styles.infoTextLeft, width: '100%', textAlign: 'center' } : styles.infoTextLeft}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                {aboutContent.description}
              </motion.p>
              <img
                src="/visuals/about-design.svg"
                alt="Nexov design-driven interface thinking"
                style={isMobile ? { ...styles.teamImage, width: '100%', maxWidth: '280px', height: 'auto', aspectRatio: '1/1' } : styles.teamImage}
              />
            </div>

            <h2 id="about-heading" style={isMobile ? { ...styles.aboutUsHeading, width: 'auto' } : styles.aboutUsHeading}>
              {aboutContent.label}
            </h2>

            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '28px', width: isMobile ? '100%' : 'auto' }}>
              <img
                src="/visuals/about-eng.svg"
                alt="Nexov modern full-stack engineering"
                style={isMobile ? { ...styles.teamImage, width: '100%', maxWidth: '280px', height: 'auto', aspectRatio: '1/1' } : styles.teamImage}
              />
              <motion.p
                style={isMobile ? { ...styles.infoTextRight, width: '100%', textAlign: 'center' } : styles.infoTextRight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                {siteConfig.tagline} {siteConfig.secondaryLine}
              </motion.p>
            </div>
          </div>

          <div
            style={
              isMobile
                ? {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '30px',
                    width: '100%',
                    marginTop: '40px',
                  }
                : styles.statementWrapper
            }
          >
            <motion.h3
              style={
                isMobile
                  ? {
                      ...styles.mainStatement,
                      width: '100%',
                      fontSize: '36px',
                      lineHeight: '42px',
                    }
                  : styles.mainStatement
              }
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {},
              }}
            >
              {'A Creative Mindset. An Engineering Approach.'.split(' ').map((word, i, arr) => (
                <React.Fragment key={i}>
                  <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                    <motion.span
                      variants={{
                        hidden: { y: '100%', opacity: 0 },
                        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < arr.length - 1 && ' '}
                </React.Fragment>
              ))}
            </motion.h3>

            <a
              href="#works"
              className="animated-btn"
              style={{ ...styles.ctaButtonWrapper, textDecoration: 'none' }}
              onClick={(e) => {
                e.preventDefault();
                scrollToWork();
              }}
            >
              <div style={styles.ctaIconCircle} aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5L13 12L6 19" stroke="#034E46" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                  <path d="M13 5L20 12L13 19" stroke="#034E46" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                </svg>
              </div>
              <div style={styles.ctaTextPill}>
                <span style={styles.ctaText}>Explore Our Work</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: '100%',
    backgroundColor: '#034E46',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '1600px',
    height: '889px',
    position: 'relative',
    transformOrigin: 'center center',
    flexShrink: 0,
  },
  logosRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '34px',
    position: 'absolute',
    width: '1360px',
    height: '33px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '50px',
  },
  darkSection: {
    position: 'absolute',
    width: '1600px',
    height: '756px',
    left: '0px',
    top: '133px',
    backgroundColor: '#1A1B1B',
    borderRadius: '60px 60px 0px 0px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  infoRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0px',
    gap: '48px',
    width: '1420px',
    minHeight: '162px',
    marginTop: '76px',
  },
  infoTextLeft: {
    width: '380px',
    fontFamily: '"Inter", sans-serif',
    fontWeight: 500,
    fontSize: '15px',
    lineHeight: '145%',
    color: '#E1E1E1',
    margin: 0,
    textAlign: 'left',
  },
  infoTextRight: {
    width: '380px',
    fontFamily: '"Inter", sans-serif',
    fontWeight: 500,
    fontSize: '15px',
    lineHeight: '145%',
    color: '#E1E1E1',
    margin: 0,
    textAlign: 'right',
  },
  teamImage: {
    width: '162px',
    height: '162px',
    borderRadius: '8px',
    objectFit: 'cover',
  },
  aboutUsHeading: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 400,
    fontSize: '40px',
    color: '#FEFFFF',
    textAlign: 'center',
    margin: 0,
    width: '170px',
    flexShrink: 0,
  },
  statementWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '48px',
    width: '1405px',
    marginTop: '54px',
  },
  mainStatement: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 400,
    fontSize: '90px',
    lineHeight: '90px',
    textAlign: 'center',
    letterSpacing: '-0.02em',
    color: '#FEFFFF',
    margin: 0,
    width: '1405px',
  },
  ctaButtonWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '4px',
    gap: '2px',
    border: '1.5px solid #FEFFFF',
    borderRadius: '999px',
    cursor: 'pointer',
    backgroundColor: 'transparent',
  },
  ctaIconCircle: {
    width: '46px',
    height: '46px',
    backgroundColor: '#FEFFFF',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaTextPill: {
    height: '46px',
    padding: '0 20px',
    backgroundColor: '#FEFFFF',
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaText: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '16px',
    color: '#034E46',
  },
};

export default About;
