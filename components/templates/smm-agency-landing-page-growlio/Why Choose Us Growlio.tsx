"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Whychooseus = () => {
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

  const scrollToContact = () => {
    const el = document.querySelector('#hire');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const approachItems = [
    {
      text: 'Thoughtful Design',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#034F46" strokeWidth="1.5">
          <path d="M12 19l7-7 3 3-7 7-3-3z"/>
          <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
          <path d="M2 2l7.586 7.586"/>
          <circle cx="11" cy="11" r="2"/>
        </svg>
      )
    },
    {
      text: 'Purposeful Development',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#034F46" strokeWidth="1.5">
          <polyline points="16 18 22 12 16 6"/>
          <polyline points="8 6 2 12 8 18"/>
        </svg>
      )
    },
    {
      text: 'End-to-End Approach',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#034F46" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        </svg>
      )
    },
    {
      text: 'Growth-Oriented Solutions',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#034F46" strokeWidth="1.5">
          <line x1="18" y1="20" x2="18" y2="10"/>
          <line x1="12" y1="20" x2="12" y2="4"/>
          <line x1="6" y1="20" x2="6" y2="14"/>
        </svg>
      )
    },
    {
      text: 'User-Focused Experiences',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#034F46" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <circle cx="12" cy="12" r="6"/>
          <circle cx="12" cy="12" r="2"/>
        </svg>
      )
    }
  ];

  if (isMobile) {
    return (
      <div style={{ width: '100%', backgroundColor: '#FAFBDD', padding: '60px 20px', boxSizing: 'border-box' }}>
        
        <motion.div 
          style={{ width: '100%', aspectRatio: '16/9', borderRadius: '16px', overflow: 'hidden', marginBottom: '40px' }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <img src="/visuals/why-nexov-banner.svg" alt="Why Work With NEXOV" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Why Work With Us</span>
          </div>

          <motion.h2 
            style={{ ...styles.mainTitle, width: '100%', fontSize: '40px', lineHeight: '46px' }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"More Than Development. A Better Digital Partner.".split(" ").map((word, i, arr) => (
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

          <motion.p style={{ ...styles.subTitle, width: '100%', textAlign: 'left' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We believe great digital products come from understanding the problem, thinking creatively, and building with purpose.
          </motion.p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>What Sets Us Apart</span>
          </div>

          <motion.div 
            style={styles.approachList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {}
            }}
          >
            {approachItems.map((item, index) => (
              <motion.div 
                key={index} 
                style={styles.approachItem}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
                }}
              >
                <div style={styles.approachIconBox}>
                  {item.icon}
                </div>
                <span style={styles.approachItemText}>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.p 
          style={{ ...styles.bottomRightText, position: 'relative', left: 'auto', top: 'auto', width: '100%', height: 'auto', textAlign: 'left' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Every experience starts with understanding the people who will use it — from concept and design to modern development, deployment, and digital products built to evolve alongside your business.
        </motion.p>

        <motion.button
          type="button"
          className="animated-btn" 
          onClick={scrollToContact}
          style={{ ...styles.ctaWrapper, position: 'relative', left: 'auto', top: 'auto', marginTop: '40px', backgroundColor: 'transparent' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <div style={styles.ctaIconBox} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFEFE" strokeWidth="2">
              <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
            </svg>
          </div>
          <div style={styles.ctaTextBox}>
            <span style={styles.ctaText}>Discuss Your Project</span>
          </div>
        </motion.button>

      </div>
    );
  }

  return (
    <div style={styles.fullWidthWrapper}>
      <div style={{ 
        ...styles.container, 
        transform: `scale(${scale})`,
        marginBottom: `${-1248 * (1 - scale)}px`
      }}>
        
        <motion.div 
          style={styles.topImage}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
        >
          <img src="/visuals/why-nexov-banner.svg" alt="Why Work With NEXOV" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </motion.div>

        <div style={styles.leftColumn}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>Why Work With Us</span>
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
              {"More Than Development. A Better Digital Partner.".split(" ").map((word, i, arr) => (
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
              We believe great digital products come from understanding the problem, thinking creatively, and building with purpose.
            </motion.p>
          </div>
        </div>

        <button
          type="button"
          className="animated-btn"
          style={{ ...styles.ctaWrapper, backgroundColor: 'transparent' }}
          onClick={scrollToContact}
        >
          <div style={styles.ctaIconBox} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFEFE" strokeWidth="2">
              <path d="M13 17l5-5-5-5M6 17l5-5-5-5" />
            </svg>
          </div>
          <div style={styles.ctaTextBox}>
            <span style={styles.ctaText}>Discuss Your Project</span>
          </div>
        </button>

        <div style={styles.rightColumn}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>What Sets Us Apart</span>
          </div>

          <motion.div 
            style={styles.approachList}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } },
              hidden: {}
            }}
          >
            {approachItems.map((item, index) => (
              <motion.div 
                key={index} 
                style={styles.approachItem}
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
                }}
              >
                <div style={styles.approachIconBox}>
                  {item.icon}
                </div>
                <span style={styles.approachItemText}>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.p 
          style={styles.bottomRightText}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          Every experience starts with understanding the people who will use it — from concept and design to modern development, deployment, and digital products built to evolve alongside your business.
        </motion.p>

      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  fullWidthWrapper: {
    width: '100%',
    backgroundColor: '#FAFBDD',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    overflow: 'hidden',
  },
  container: {
    width: '1600px',
    height: '1248px',
    position: 'relative',
    transformOrigin: 'top center',
    flexShrink: 0, 
  },
  topImage: {
    position: 'absolute',
    width: '1600px',
    height: '709px',
    left: '0px',
    top: '0px',
  },
  leftColumn: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: '20px',
    position: 'absolute',
    width: '720px',
    left: '80px',
    top: '769px',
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
    textTransform: 'capitalize',
    color: '#010101',
    whiteSpace: 'nowrap',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: '16px',
    width: '720px',
  },
  mainTitle: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '66px',
    lineHeight: '68px',
    letterSpacing: '-0.02em',
    color: '#034F46',
    margin: 0,
    width: '720px',
  },
  subTitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#034F46',
    margin: 0,
    width: '598px',
  },
  ctaWrapper: {
    boxSizing: 'border-box',
    display: 'inline-flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '4px',
    gap: '4px',
    position: 'absolute',
    height: '56px',
    left: '80px',
    top: '1128px',
    border: '1px solid #034F46',
    borderRadius: '999px',
    cursor: 'pointer',
    width: 'max-content',
  },
  ctaIconBox: {
    width: '46px',
    height: '46px',
    backgroundColor: '#034F46',
    borderRadius: '999px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  ctaTextBox: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    padding: '10px 22px',
    gap: '5px',
    height: '46px',
    backgroundColor: '#034F46',
    borderRadius: '999px',
    justifyContent: 'center',
    boxSizing: 'border-box',
  },
  ctaText: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#FFFEFE',
    margin: 0,
    whiteSpace: 'nowrap',
  },
  rightColumn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '20px',
    position: 'absolute',
    width: '340px',
    height: '245px',
    left: '1091px',
    top: '769px',
  },
  approachList: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '14px',
    width: '340px',
  },
  approachItem: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px',
    width: '340px',
    height: '29px',
  },
  approachIconBox: {
    width: '29px',
    height: '29px',
    backgroundColor: 'rgba(3, 79, 70, 0.04)',
    borderRadius: '6px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  approachItemText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '20px',
    lineHeight: '22px',
    color: '#034F46',
    whiteSpace: 'nowrap',
  },
  bottomRightText: {
    position: 'absolute',
    width: '429px',
    height: '104px',
    left: '1091px',
    top: '1064px',
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#034F46',
    margin: 0,
  }
};

export default Whychooseus;
