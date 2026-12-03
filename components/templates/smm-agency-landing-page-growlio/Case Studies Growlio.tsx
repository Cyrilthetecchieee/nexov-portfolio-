"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { aboutContent } from '@/data/site';

const CaseStudy = () => {
  const [scale, setScale] = useState(1);
  const [activeStudyIndex, setActiveStudyIndex] = useState(0);

  const navRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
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

  const activeData = projects[activeStudyIndex] ?? projects[0];
  const activeTags = [
    activeData.category,
    `Client: ${activeData.client}`,
    `Year: ${activeData.year}`,
  ];

  const techItems = aboutContent.techLogos;

  const renderLogos = () => (
    <>
      {techItems.map((tech, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '7px', height: '7px', backgroundColor: '#034F46', borderRadius: '2px' }} />
          <span style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '19px', color: '#034F46', letterSpacing: '-0.2px', whiteSpace: 'nowrap' }}>
            {tech}
          </span>
        </div>
      ))}
    </>
  );

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!navRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - navRef.current.offsetLeft);
    setScrollLeft(navRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !navRef.current) return;
    e.preventDefault();
    const x = e.pageX - navRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    navRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollToWorksGrid = () => {
    const el = document.querySelector('#works-grid');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const renderProjectCover = (study: typeof activeData) => (
    <div style={{
      width: '100%',
      height: '100%',
      borderRadius: '16px',
      background: 'linear-gradient(135deg, #024F47 0%, #033C36 60%, #1A1B1B 100%)',
      padding: '28px 32px',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        right: '-30px',
        top: '-40px',
        width: '220px',
        height: '220px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(128,222,187,0.2) 0%, rgba(128,222,187,0) 70%)'
      }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2, gap: '12px', flexWrap: 'wrap' }}>
        <span style={{
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#024F47',
          backgroundColor: '#FBFBDC',
          padding: '6px 14px',
          borderRadius: '999px'
        }}>
          {study.category}
        </span>
        <span style={{
          fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
          fontSize: '28px',
          fontWeight: 700,
          color: '#80DEBB'
        }}>
          Project {study.number}
        </span>
      </div>
      <div style={{ zIndex: 2 }}>
        <h4 style={{
          margin: 0,
          fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
          fontSize: isMobile ? '28px' : '42px',
          lineHeight: 1.1,
          fontWeight: 700,
          color: '#FEFFFF'
        }}>
          {study.title}
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '8px' }}>
          <p style={{
            margin: 0,
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: '15px',
            color: 'rgba(251, 251, 220, 0.85)'
          }}>
            {study.client} · {study.year}
          </p>
          <span style={{
            fontFamily: "'Inter Tight', sans-serif",
            fontSize: '12px',
            color: 'rgba(251, 251, 220, 0.72)',
            backgroundColor: 'rgba(255,255,255,0.1)',
            padding: '4px 10px',
            borderRadius: '999px'
          }}>
            {study.coverImage}
          </span>
        </div>
      </div>
    </div>
  );

  const renderShowcaseBanner = () => (
    <div style={{
      width: '100%',
      height: '100%',
      borderRadius: '24px',
      background: 'linear-gradient(135deg, #1A1B1B 0%, #024F47 100%)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      padding: isMobile ? '32px 20px' : '48px',
      boxSizing: 'border-box',
      textAlign: 'center',
      gap: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '8px', height: '8px', backgroundColor: '#80DEBB', borderRadius: '2px' }} />
        <span style={{ fontFamily: "'Inter Tight', sans-serif", fontSize: '15px', color: '#FBFBDC', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          NEXOV Portfolio
        </span>
      </div>
      <h3 style={{
        margin: 0,
        fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
        fontSize: isMobile ? '32px' : '58px',
        lineHeight: isMobile ? '36px' : '62px',
        color: '#FEFFFF',
        maxWidth: '680px',
        fontWeight: 700
      }}>
        Building Digital Experiences That Move Businesses Forward.
      </h3>
      <button
        type="button"
        className="animated-btn"
        onClick={scrollToWorksGrid}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '5px',
          gap: '4px',
          border: '1.5px solid #FBFBDC',
          borderRadius: '999px',
          cursor: 'pointer',
          background: 'transparent'
        }}
      >
        <div style={{
          padding: '8px 22px',
          backgroundColor: '#FBFBDC',
          borderRadius: '999px',
          fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
          fontWeight: 700,
          fontSize: '18px',
          color: '#024F47'
        }}>
          Explore All Projects
        </div>
        <div style={{
          width: '40px',
          height: '40px',
          backgroundColor: '#FBFBDC',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <svg width="10" height="14" viewBox="0 0 9 12" fill="none" aria-hidden="true">
            <path d="M1 1L7.5 6L1 11" stroke="#024F47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
          </svg>
        </div>
      </button>
    </div>
  );

  if (isMobile) {
    return (
      <section id="works" style={{ width: '100%', backgroundColor: '#FAFBDD', padding: '60px 20px 30px', boxSizing: 'border-box' }}>
        <style>
          {`
            @keyframes scrollMarquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .hide-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}
        </style>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Our Work</span>
          </div>
          <motion.h2 
            style={{ ...styles.mainTitle, width: '100%', fontSize: '36px', lineHeight: '42px' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"Ideas We've Brought to Life.".split(" ").map((word, i, arr) => (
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
          </motion.h2>
          <motion.p style={{ ...styles.subTitle, width: '100%', textAlign: 'center' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Selected UI/UX, web, e-commerce, mobile, and branding projects crafted for ambitious teams.
          </motion.p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div 
            ref={navRef}
            style={{ 
              ...styles.navBar, 
              width: '100%',
              padding: '12px 16px',
              height: 'auto',
              cursor: isDragging ? 'grabbing' : 'grab' 
            }} 
            className="hide-scrollbar"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {projects.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <button
                  type="button"
                  key={pill.id}
                  onClick={() => setActiveStudyIndex(index)}
                  style={{ 
                    ...styles.navPill, 
                    backgroundColor: isActive ? '#034F46' : '#F7F6F6',
                    color: isActive ? '#FFFFFF' : '#034F46',
                    fontSize: '16px',
                    padding: '8px 16px',
                    border: 'none'
                  }}
                >
                  {pill.title}
                </button>
              );
            })}
          </div>

          <motion.div 
            style={{ width: '100%', backgroundColor: '#FFFFFF', borderRadius: '24px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', boxSizing: 'border-box' }}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ width: '100%', minHeight: '210px', borderRadius: '16px', overflow: 'hidden' }}>
              {renderProjectCover(activeData)}
            </div>

            <div>
              <h3 style={{ ...styles.cardLogoText, fontSize: '26px', marginBottom: '10px' }}>{activeData.client}</h3>
              <p style={{ ...styles.cardDescription, fontSize: '16px', lineHeight: '24px', marginBottom: '18px' }}>
                {activeData.shortDescription}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                {activeTags.map((tag, idx) => (
                  <div key={idx} style={{ ...styles.metricPill, fontSize: '14px', padding: '6px 12px' }}>
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
              <Link
                href={`/works/${activeData.slug}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 600,
                  fontSize: '15px',
                  color: '#024F47',
                  textDecoration: 'underline',
                }}
              >
                View Case Study →
              </Link>
            </div>
          </motion.div>

          <div style={{ ...styles.logoBarWrapper, width: '100%' }}>
            <div style={styles.logoBarScroller}>
              <div style={styles.marqueeTrack}>
                {renderLogos()}
              </div>
              <div style={styles.marqueeTrack}>
                {renderLogos()}
              </div>
            </div>
          </div>

          <motion.div 
            style={{ width: '100%', minHeight: '280px', borderRadius: '24px', overflow: 'hidden', marginTop: '10px' }}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            {renderShowcaseBanner()}
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="works" style={styles.fullWidthWrapper}>
      <style>
        {`
          @keyframes scrollMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
      <div style={{ 
        ...styles.container, 
        transform: `scale(${scale})`,
        marginBottom: `${-1593 * (1 - scale)}px`
      }}>
        
        <div style={styles.headerFrame}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Our Work</span>
          </div>

          <div style={styles.titleGroup}>
            <motion.h2 
              style={styles.mainTitle}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {"Ideas We've Brought to Life.".split(" ").map((word, i, arr) => (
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
            </motion.h2>
            <motion.p style={styles.subTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Selected UI/UX, web, e-commerce, mobile, and branding projects crafted for ambitious teams.
            </motion.p>
          </div>
        </div>

        <div style={styles.contentWrapper}>
          
          <div 
            ref={navRef}
            style={{ 
              ...styles.navBar, 
              cursor: isDragging ? 'grabbing' : 'grab' 
            }} 
            className="hide-scrollbar"
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
          >
            {projects.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <button
                  type="button"
                  key={pill.id}
                  onClick={() => setActiveStudyIndex(index)}
                  style={{ 
                    ...styles.navPill, 
                    backgroundColor: isActive ? '#034F46' : '#F7F6F6',
                    color: isActive ? '#FFFFFF' : '#034F46',
                    border: 'none'
                  }}
                >
                  {pill.title}
                </button>
              );
            })}
          </div>

          <motion.div 
            style={styles.topCard}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            
            <div style={styles.cardMainImageWrapper}>
              {renderProjectCover(activeData)}
            </div>

            <div style={styles.cardLogoWrapper}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                <h3 style={styles.cardLogoText}>{activeData.client}</h3>
                <Link
                  href={`/works/${activeData.slug}`}
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#024F47',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    backgroundColor: '#FBFBDC',
                    textDecoration: 'none',
                    border: '1px solid rgba(2,79,71,0.18)',
                  }}
                >
                  View Case Study →
                </Link>
              </div>
            </div>

            <div style={styles.cardTextGroup}>
              <p style={styles.cardDescription}>{activeData.shortDescription}</p>

              <motion.div 
                key={`metrics-desktop-${activeStudyIndex}`}
                style={styles.metricsRow}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {activeTags.map((tag, idx) => (
                  <div key={idx} style={styles.metricPill}>
                    <span>{tag}</span>
                  </div>
                ))}
              </motion.div>
            </div>

          </motion.div>

          <div style={styles.logoBarWrapper}>
            <div style={styles.logoBarScroller}>
              <div style={styles.marqueeTrack}>
                {renderLogos()}
              </div>
              <div style={styles.marqueeTrack}>
                {renderLogos()}
              </div>
            </div>
          </div>

          <motion.div 
            style={styles.bottomCard}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >
            {renderShowcaseBanner()}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#FAFBDD',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  container: {
    width: '1600px',
    height: '1593px',
    position: 'relative',
    transformOrigin: 'top center',
    flexShrink: 0, 
  },
  headerFrame: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    position: 'absolute',
    width: '844px',
    height: '182px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '80px',
  },
  pillRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '6px',
    height: '24px',
  },
  pillSquare: {
    width: '8px',
    height: '8px',
    backgroundColor: '#034F46',
    borderRadius: '2px',
  },
  pillText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '24px',
    textAlign: 'center',
    textTransform: 'capitalize',
    color: '#000101',
    whiteSpace: 'nowrap',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    width: '844px',
    height: '138px',
  },
  mainTitle: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '70px',
    lineHeight: '70px',
    textAlign: 'center',
    letterSpacing: '-0.02em',
    color: '#034F46',
    margin: 0,
    width: '844px',
  },
  subTitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textAlign: 'center',
    color: '#034F46',
    margin: 0,
    width: '580px',
  },
  contentWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '9px',
    position: 'absolute',
    width: '945px',
    height: '1191px',
    left: '50%',
    transform: 'translateX(-50%)',
    top: '322px',
  },
  navBar: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '10px',
    width: '945px',
    height: '72px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    flexShrink: 0,
    padding: '0 20px',
    overflowX: 'auto',
    boxSizing: 'border-box',
    userSelect: 'none',
  },
  navPill: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '6px 18px',
    borderRadius: '999px',
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '28px',
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    transition: 'all 0.2s ease-in-out',
  },
  topCard: {
    width: '945px',
    height: '510px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    position: 'relative',
    flexShrink: 0,
  },
  cardMainImageWrapper: {
    position: 'absolute',
    width: '640px',
    height: '261px',
    left: '30px',
    top: '30px',
  },
  cardLogoWrapper: {
    position: 'absolute',
    width: '210px',
    minHeight: '62px',
    left: '705px',
    top: '30px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  cardLogoText: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '26px',
    color: '#034F46',
    margin: 0,
  },
  cardTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '16px',
    position: 'absolute',
    width: '840px',
    height: '138px',
    left: '30px',
    top: '342px',
  },
  cardDescription: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '20px',
    lineHeight: '28px',
    color: '#034F46',
    margin: 0,
    width: '100%',
  },
  metricsRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    flexWrap: 'wrap',
  },
  metricPill: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '6px 16px',
    backgroundColor: '#F7F6F6',
    borderRadius: '999px',
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '17px',
    lineHeight: '26px',
    color: '#034F46',
    whiteSpace: 'nowrap',
  },
  logoBarWrapper: {
    width: '945px',
    height: '72px',
    backgroundColor: '#FFFFFF',
    borderRadius: '999px',
    flexShrink: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
  },
  logoBarScroller: {
    display: 'flex',
    width: 'max-content',
    animation: 'scrollMarquee 24s linear infinite',
  },
  marqueeTrack: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: '48px',
    paddingRight: '48px',
    width: 'max-content',
    flexShrink: 0,
  },
  bottomCard: {
    width: '945px',
    height: '510px',
    backgroundColor: '#FFFFFF',
    borderRadius: '24px',
    position: 'relative',
    flexShrink: 0,
  }
};

export default CaseStudy;
