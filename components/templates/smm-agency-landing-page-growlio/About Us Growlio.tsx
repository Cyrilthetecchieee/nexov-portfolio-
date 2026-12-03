"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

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
    const el = document.querySelector('#work');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div id="about" style={isMobile ? { ...styles.fullWidthWrapper, height: 'auto', minHeight: '100vh', paddingBottom: '0' } : { ...styles.fullWidthWrapper, height: `${889 * scale}px`, minHeight: '100vh' }}>
      <div style={isMobile ? {
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      } : { ...styles.container, transform: `scale(${scale})` }}>
        
        {/* Top Core Technologies Strip */}
        <div style={isMobile ? {
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          width: '100%',
          padding: '20px',
          boxSizing: 'border-box',
          marginTop: '20px'
        } : styles.logosRow}>
          
          {/* Next.js */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '22px', height: '22px', border: '2px solid #FFFFEA', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: '12px', color: '#FFFFEA' }}>N</span>
            </div>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '20px', color: '#FFFFEA', letterSpacing: '-0.3px' }}>Next.js</span>
          </div>
          
          {/* React */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.6">
              <circle cx="12" cy="12" r="2" fill="#FFFFEA"/>
              <ellipse cx="12" cy="12" rx="10" ry="4"/>
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
              <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>
            </svg>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '20px', color: '#FFFFEA', letterSpacing: '-0.3px' }}>React</span>
          </div>

          {/* TypeScript */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '22px', height: '22px', border: '2px solid #FFFFEA', borderRadius: '4px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <span style={{ fontFamily: 'Arial, sans-serif', fontWeight: 700, fontSize: '11px', color: '#FFFFEA' }}>TS</span>
            </div>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: '20px', color: '#FFFFEA', letterSpacing: '-0.3px' }}>TypeScript</span>
          </div>

          {/* Tailwind CSS */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="22" height="16" viewBox="0 0 24 16" fill="#FFFFEA">
              <path d="M12 0C8.8 0 6.8 1.6 6 4.8C7.2 3.2 8.6 2.6 10.2 3C11.1 3.2 11.8 3.9 12.5 4.7C13.7 5.9 15.1 7.2 18 7.2C21.2 7.2 23.2 5.6 24 2.4C22.8 4 21.4 4.6 19.8 4.2C18.9 4 18.2 3.3 17.5 2.5C16.3 1.3 14.9 0 12 0ZM6 7.2C2.8 7.2 0.8 8.8 0 12C1.2 10.4 2.6 9.8 4.2 10.2C5.1 10.4 5.8 11.1 6.5 11.9C7.7 13.1 9.1 14.4 12 14.4C15.2 14.4 17.2 12.8 18 9.6C16.8 11.2 15.4 11.8 13.8 11.4C12.9 11.2 12.2 10.5 11.5 9.7C10.3 8.5 8.9 7.2 6 7.2Z"/>
            </svg>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '20px', color: '#FFFFEA', letterSpacing: '-0.3px' }}>Tailwind</span>
          </div>

          {/* Node.js */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8">
              <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/>
            </svg>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 500, fontSize: '18px', color: '#FFFFEA', letterSpacing: '0.5px' }}>Node.js</span>
          </div>

          {/* PostgreSQL */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFEA" strokeWidth="1.8">
              <ellipse cx="12" cy="6" rx="8" ry="3"/>
              <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6"/>
              <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"/>
            </svg>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '19px', color: '#FFFFEA', letterSpacing: '-0.3px' }}>PostgreSQL</span>
          </div>

          {/* Vercel */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFFEA">
              <path d="M12 2L24 22H0L12 2Z" />
            </svg>
            <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, fontSize: '20px', color: '#FFFFEA', letterSpacing: '-0.5px' }}>Vercel</span>
          </div>
        </div>

        {/* Dark Section */}
        <div style={isMobile ? {
          width: '100%',
          backgroundColor: '#1A1B1B',
          borderRadius: '40px 40px 0px 0px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '40px 20px',
          boxSizing: 'border-box',
          marginTop: '20px'
        } : styles.darkSection}>
          
          <div style={isMobile ? {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '40px',
            width: '100%'
          } : styles.infoRow}>
            
            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '30px', width: '100%' }}>
              <motion.p style={isMobile ? { ...styles.infoTextLeft, width: '100%', textAlign: 'center' } : styles.infoTextLeft}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                NEXOV is a digital development company bringing together design, technology, and innovation to create meaningful digital experiences for ambitious businesses.
              </motion.p>
              <img src="/visuals/about-design.svg" alt="Design-driven thinking" style={isMobile ? { ...styles.teamImage, width: '100%', height: 'auto', aspectRatio: '1/1' } : styles.teamImage} />
            </div>

            <h2 style={isMobile ? { ...styles.aboutUsHeading, width: 'auto' } : styles.aboutUsHeading}>Who We Are</h2>

            <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '30px', width: '100%' }}>
              <img src="/visuals/about-eng.svg" alt="Modern development practices" style={isMobile ? { ...styles.teamImage, width: '100%', height: 'auto', aspectRatio: '1/1' } : styles.teamImage} />
              <motion.p style={isMobile ? { ...styles.infoTextRight, width: '100%', textAlign: 'center' } : styles.infoTextRight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6 }}
              >
                From branding and user experience to web and mobile application development, we focus on products that look good, work seamlessly, and grow with your business.
              </motion.p>
            </div>

          </div>

          <div style={isMobile ? {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '30px',
            width: '100%',
            marginTop: '40px'
          } : styles.statementWrapper}>
            <motion.h1 
              style={isMobile ? {
                ...styles.mainStatement,
                width: '100%',
                fontSize: '36px',
                lineHeight: '40px'
              } : styles.mainStatement}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {"A Creative Mindset. An Engineering Approach.".split(" ").map((word, i, arr) => (
                <React.Fragment key={i}>
                  <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                    <motion.span
                      variants={{
                        hidden: { y: '100%', opacity: 0 },
                        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < arr.length - 1 && ' '}
                </React.Fragment>
              ))}
            </motion.h1>

            <div className="animated-btn" style={styles.ctaButtonWrapper} onClick={scrollToWork}>
              <div style={styles.ctaIconCircle}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 5L13 12L6 19" stroke="#034E46" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                  <path d="M13 5L20 12L13 19" stroke="#034E46" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                </svg>
              </div>
              <div style={styles.ctaTextPill}>
                <span style={styles.ctaText}>Explore Our Work</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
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
    gap: '46px',
    position: 'absolute',
    width: '1140px',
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
    gap: '64px',
    width: '1405px',
    height: '162px',
    marginTop: '80px',
  },
  infoTextLeft: {
    width: '360px',
    fontFamily: '"Inter", sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '140%',
    color: '#E1E1E1',
    margin: 0,
    textAlign: 'left',
    marginTop: '-4px'
  },
  infoTextRight: {
    width: '360px',
    fontFamily: '"Inter", sans-serif',
    fontWeight: 500,
    fontSize: '16px',
    lineHeight: '140%',
    color: '#E1E1E1',
    margin: 0,
    textAlign: 'right',
    marginTop: '-4px'
  },
  teamImage: {
    width: '162px',
    height: '162px',
    borderRadius: '8px',
    objectFit: 'cover'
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
    gap: '50px',
    width: '1405px',
    marginTop: '60px',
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
    width: '1405px'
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
    justifyContent: 'center'
  },
  ctaTextPill: {
    height: '46px',
    padding: '0 20px',
    backgroundColor: '#FEFFFF',
    borderRadius: '100px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  ctaText: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '16px',
    color: '#034E46',
  },
};

export default About;
