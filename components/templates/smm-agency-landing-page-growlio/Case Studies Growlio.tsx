"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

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

  const caseStudiesData = [
    {
      index: '01',
      name: 'DesignFlow Dashboard',
      category: 'UI/UX Design',
      client: 'TechCorp Inc.',
      year: '2024',
      summary: 'UI/UX Design engagement crafted for TechCorp Inc., delivered in 2024.',
      tags: ['UI/UX Design', 'Client: TechCorp Inc.', 'Year: 2024']
    },
    {
      index: '02',
      name: 'ShopNexov Platform',
      category: 'E-Commerce',
      client: 'RetailX Ltd.',
      year: '2024',
      summary: 'E-Commerce digital platform developed for RetailX Ltd., delivered in 2024.',
      tags: ['E-Commerce', 'Client: RetailX Ltd.', 'Year: 2024']
    },
    {
      index: '03',
      name: 'FitTrack Pro',
      category: 'Mobile Application',
      client: 'HealthFirst',
      year: '2024',
      summary: 'Mobile Application solution built for HealthFirst, delivered in 2024.',
      tags: ['Mobile Application', 'Client: HealthFirst', 'Year: 2024']
    },
    {
      index: '04',
      name: 'Lumina Brand Identity',
      category: 'Branding',
      client: 'Lumina Studios',
      year: '2023',
      summary: 'Brand identity system created for Lumina Studios, delivered in 2023.',
      tags: ['Branding', 'Client: Lumina Studios', 'Year: 2023']
    }
  ];

  const activeData = caseStudiesData[activeStudyIndex];

  const techItems = [
    'Next.js', 'React', 'TypeScript', 'JavaScript', 'Tailwind CSS',
    'Node.js', 'PostgreSQL', 'Prisma', 'React Native', 'Flutter',
    'Swift', 'Figma', 'Vercel'
  ];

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

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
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
          Project {study.index}
        </span>
      </div>
      <div style={{ zIndex: 2 }}>
        <h4 style={{
          margin: 0,
          fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
          fontSize: isMobile ? '30px' : '44px',
          lineHeight: 1.1,
          fontWeight: 700,
          color: '#FEFFFF'
        }}>
          {study.name}
        </h4>
        <p style={{
          margin: '8px 0 0 0',
          fontFamily: "'Inter Tight', sans-serif",
          fontSize: '15px',
          color: 'rgba(251, 251, 220, 0.85)'
        }}>
          {study.client} · {study.year}
        </p>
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
      <div
        className="animated-btn"
        onClick={scrollToContact}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          padding: '5px',
          gap: '4px',
          border: '1.5px solid #FBFBDC',
          borderRadius: '999px',
          cursor: 'pointer'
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
          <svg width="10" height="14" viewBox="0 0 9 12" fill="none">
            <path d="M1 1L7.5 6L1 11" stroke="#024F47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
          </svg>
        </div>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <div id="work" style={{ width: '100%', backgroundColor: '#FAFBDD', padding: '60px 20px', boxSizing: 'border-box' }}>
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
            A selection of digital experiences, applications, and creative solutions developed to solve real-world challenges.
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
            {caseStudiesData.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <div 
                  key={index}
                  onClick={() => setActiveStudyIndex(index)}
                  style={{ 
                    ...styles.navPill, 
                    backgroundColor: isActive ? '#034F46' : '#F7F6F6',
                    color: isActive ? '#FFFFFF' : '#034F46',
                    fontSize: '16px',
                    padding: '8px 16px'
                  }}
                >
                  {pill.name}
                </div>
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
              <h3 style={{ ...styles.cardLogoText, fontSize: '26px', marginBottom: '12px' }}>{activeData.client}</h3>
              <motion.div 
                key={`desc-mobile-${activeStudyIndex}`}
                style={{ ...styles.cardDescription, fontSize: '16px', lineHeight: '24px', marginBottom: '20px' }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                variants={{
                  visible: { transition: { staggerChildren: 0.02 } },
                  hidden: {}
                }}
              >
                {activeData.summary.split(" ").map((word, i, arr) => (
                  <React.Fragment key={i}>
                    <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                      <motion.span
                        variants={{
                          hidden: { y: '100%', opacity: 0 },
                          visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {i < arr.length - 1 && ' '}
                  </React.Fragment>
                ))}
              </motion.div>
              <motion.div 
                key={`metrics-mobile-${activeStudyIndex}`}
                style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {activeData.tags.map((tag, idx) => (
                  <div key={idx} style={{ ...styles.metricPill, fontSize: '14px', padding: '6px 12px' }}>
                    <span>{tag}</span>
                  </div>
                ))}
              </motion.div>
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
      </div>
    );
  }

  return (
    <div id="work" style={styles.fullWidthWrapper}>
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
              A selection of digital experiences, applications, and creative solutions developed to solve real-world challenges.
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
            {caseStudiesData.map((pill, index) => {
              const isActive = index === activeStudyIndex;
              return (
                <div 
                  key={index}
                  onClick={() => setActiveStudyIndex(index)}
                  style={{ 
                    ...styles.navPill, 
                    backgroundColor: isActive ? '#034F46' : '#F7F6F6',
                    color: isActive ? '#FFFFFF' : '#034F46'
                  }}
                >
                  {pill.name}
                </div>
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
              <h3 style={styles.cardLogoText}>{activeData.client}</h3>
            </div>

            <div style={styles.cardTextGroup}>
              <motion.div 
                key={`desc-desktop-${activeStudyIndex}`}
                style={styles.cardDescription}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                variants={{
                  visible: { transition: { staggerChildren: 0.02 } },
                  hidden: {}
                }}
              >
                {activeData.summary.split(" ").map((word, i, arr) => (
                  <React.Fragment key={i}>
                    <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                      <motion.span
                        variants={{
                          hidden: { y: '100%', opacity: 0 },
                          visible: { y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }
                        }}
                      >
                        {word}
                      </motion.span>
                    </span>
                    {i < arr.length - 1 && ' '}
                  </React.Fragment>
                ))}
              </motion.div>

              <motion.div 
                key={`metrics-desktop-${activeStudyIndex}`}
                style={styles.metricsRow}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {activeData.tags.map((tag, idx) => (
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
    </div>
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
    height: '62px',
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
