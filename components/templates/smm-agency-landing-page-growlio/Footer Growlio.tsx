"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      
      if (!mobile) {
        const availableWidth = window.innerWidth - 160; 
        let newScale = availableWidth / 1440;
        setScale(newScale);
      } else {
        setScale(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const calculatePupilOffset = (eyeCenterX: number, eyeCenterY: number) => {
    if (!containerRef.current) return { x: 0, y: 0 };
    
    const rect = containerRef.current.getBoundingClientRect();
    const absEyeX = rect.left + (eyeCenterX * scale);
    const absEyeY = rect.top + (eyeCenterY * scale);
    
    const dx = (mousePos.x - absEyeX) / scale;
    const dy = (mousePos.y - absEyeY) / scale;
    
    const angle = Math.atan2(dy, dx);
    
    const Rx = (263.87 - 98.62) / 2;
    const Ry = (438 - 98.62) / 2;
    
    const maxDist = (Rx * Ry) / Math.sqrt(Math.pow(Ry * Math.cos(angle), 2) + Math.pow(Rx * Math.sin(angle), 2));
    const distToMouse = Math.sqrt(dx * dx + dy * dy);
    const dist = Math.min(distToMouse * 0.3, maxDist);
    
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist
    };
  };

  const leftPupilOffset = calculatePupilOffset(557, 1020);
  const rightPupilOffset = calculatePupilOffset(883, 1020);

  const floatingIcons = [
    { url: '/icons/1.svg', left: '87px', top: '197px' },
    { url: '/icons/2.svg', left: '369px', top: '104px' },
    { url: '/icons/3.svg', left: '219px', top: '456px' },
    { url: '/icons/4.svg', left: '14px', top: '614px' },
    { url: '/icons/5.svg', left: '1056px', top: '259px' },
    { url: '/icons/6.svg', left: '1325px', top: '129px' },
  ];

  const navItems = [
    { label: 'Home', target: '#home' },
    { label: 'About', target: '#about' },
    { label: 'Services', target: '#services' },
    { label: 'Work', target: '#work' },
    { label: 'Contact', target: '#contact' },
  ];

  const serviceItems = [
    'UI/UX Design',
    'Web Development',
    'Mobile Applications',
    'Backend Development',
    'Digital Growth',
  ];

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        .footer-section-wrapper {
          width: 100%;
          background: #1B1B1A;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          overflow: hidden;
          font-family: 'Inter Tight', sans-serif;
          position: relative;
        }

        .footer-container {
          width: 1440px;
          height: 1793px;
          position: absolute;
          top: 0;
          transform-origin: top center;
          flex-shrink: 0;
        }

        .footer-ellipse {
          position: absolute;
          width: 1989px;
          height: 1989px;
          left: calc(50% - 1989px/2);
          top: 601px;
          background: #024F47;
          border-radius: 50%;
        }

        .footer-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0px;
          gap: 40px;
          position: absolute;
          width: 740px;
          left: 350px;
          top: 130px;
        }

        .footer-title {
          font-family: 'Goudy Old Style', serif;
          font-weight: 400;
          font-size: 148px;
          line-height: 136px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #FBFADC;
          margin: 0;
        }

        .get-started-btn {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px;
          gap: 3px;
          border: 1.5px solid #FBFADC;
          border-radius: 999px;
          cursor: pointer;
          transition: opacity 0.2s;
          text-decoration: none;
        }

        .get-started-btn:hover {
          opacity: 0.9;
        }

        .btn-text-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 9px 24px;
          background: #FBFADC;
          border-radius: 999px;
        }

        .btn-text {
          font-family: 'Goudy Old Style', serif;
          font-weight: 700;
          font-size: 24px;
          color: #024F47;
          margin: 0;
          white-space: nowrap;
        }

        .btn-arrow-container {
          width: 58px;
          height: 58px;
          background: #FBFADC;
          border-radius: 999px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .eyes-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 62px;
          position: absolute;
          width: 590px;
          height: 438px;
          left: calc(50% - 590px/2);
          top: 801px;
        }

        .eye {
          width: 263.87px;
          height: 438px;
          background: #FFFFFF;
          border-radius: 50%;
          position: relative;
          overflow: hidden;
        }

        .pupil {
          position: absolute;
          width: 98.62px;
          height: 98.62px;
          background: #1B1B1A;
          border-radius: 50%;
          left: calc(50% - 98.62px/2);
          top: calc(50% - 98.62px/2);
          transition: transform 0.1s ease-out;
        }

        .floating-icon {
          position: absolute;
          width: 70px;
          height: 70px;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .floating-icon img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .footer-links-row {
          position: absolute;
          width: 100%;
          height: 220px;
          left: 0;
          top: 1472px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 13px;
          position: absolute;
        }

        .col-title {
          font-weight: 500;
          font-size: 20px;
          line-height: 28px;
          text-transform: uppercase;
          color: #FFFFFF;
          margin: 0;
        }

        .col-links {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .link-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          transition: opacity 0.2s;
          text-decoration: none;
        }
        
        .link-item:hover {
          opacity: 0.7;
        }

        .link-dot {
          width: 8px;
          height: 8px;
          background: #FFFFFF;
          border-radius: 2px;
          flex-shrink: 0;
        }

        .link-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #FFFFFF;
          margin: 0;
        }

        .company-info {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 240px;
        }

        .company-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #FFFFFF;
          margin: 0;
        }

        .copyright {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 1746px;
          font-weight: 300;
          font-size: 16px;
          color: #FFFFFF;
          margin: 0;
          white-space: nowrap;
        }

        .logo-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 15px;
          position: absolute;
          left: 579px;
          top: 1510px;
        }

        .logo-text {
          font-weight: 500;
          font-size: 60px;
          color: #FFFFFF;
          margin: 0;
        }
      `}</style>
      
      {isMobile ? (
        <div id="contact" style={{ width: '100%', backgroundColor: '#1B1B1A', display: 'flex', flexDirection: 'column', alignItems: 'center', overflow: 'hidden', position: 'relative', paddingTop: '60px' }}>
          
          <motion.h1 
            style={{ fontSize: '56px', lineHeight: '62px', textAlign: 'center', color: '#FBFADC', margin: '0 20px 40px', fontFamily: '"Goudy Old Style", serif' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Have Something in Mind?
          </motion.h1>
          
          <motion.a 
            href="mailto:hello@nexov.in?subject=Project%20Enquiry%20%E2%80%94%20NEXOV"
            className="get-started-btn animated-btn"
            style={{ marginBottom: '60px', zIndex: 2 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="btn-text-container">
              <p className="btn-text">Send Project Enquiry</p>
            </div>
            <div className="btn-arrow-container">
              <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795" stroke="#024F47" strokeWidth="3.08333" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3.08 3.08"/>
              </svg>
            </div>
          </motion.a>

          <div style={{ width: '100%', backgroundColor: '#024F47', padding: '60px 20px', display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center', borderRadius: '40px 40px 0 0', boxSizing: 'border-box' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', width: '100%', maxWidth: '400px' }}>
              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>Navigation</h4>
                <div className="col-links">
                  {navItems.map((item, idx) => (
                    <div key={idx} className="link-item" onClick={() => scrollTo(item.target)}>
                      <div className="link-dot"></div><p className="link-text" style={{ fontSize: '14px' }}>{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>Services</h4>
                <div className="col-links">
                  {serviceItems.map((item, idx) => (
                    <div key={idx} className="link-item" onClick={() => scrollTo('#services')}>
                      <div className="link-dot"></div><p className="link-text" style={{ fontSize: '14px' }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>Contact</h4>
                <div className="col-links">
                  <a href="mailto:hello@nexov.in" className="link-item">
                    <div className="link-dot"></div><p className="link-text" style={{ fontSize: '14px' }}>hello@nexov.in</p>
                  </a>
                  <div className="link-item">
                    <div className="link-dot"></div><p className="link-text" style={{ fontSize: '14px' }}>Coimbatore, India</p>
                  </div>
                  <a href="https://nexov.in" target="_blank" rel="noopener noreferrer" className="link-item">
                    <div className="link-dot"></div><p className="link-text" style={{ fontSize: '14px' }}>nexov.in</p>
                  </a>
                </div>
              </div>
              
              <div className="footer-col" style={{ position: 'relative' }}>
                <h4 className="col-title" style={{ fontSize: '16px' }}>NEXOV</h4>
                <div className="company-info" style={{ width: '100%' }}>
                  <p className="company-text" style={{ fontSize: '14px', lineHeight: '20px' }}>Creating meaningful digital experiences through thoughtful design, modern development, and technology.</p>
                </div>
              </div>
            </div>

            <div className="logo-container" style={{ position: 'relative', left: 'auto', top: 'auto', marginTop: '20px' }}>
              <svg width="40" height="37" viewBox="0 0 66 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M33 0L64.1769 30.5L33 61L1.82309 30.5L33 0Z" fill="#FFFFFF"/>
                <path d="M33 13.725L49.5 30.5L33 47.275L16.5 30.5L33 13.725Z" fill="#024F47"/>
              </svg>
              <h2 className="logo-text" style={{ fontSize: '36px' }}>NEXOV</h2>
            </div>
            
            <p className="copyright" style={{ position: 'relative', left: 'auto', top: 'auto', transform: 'none', textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>© 2026 NEXOV. All rights reserved.</p>
          </div>
        </div>
      ) : (
        <div id="contact" className="footer-section-wrapper" style={{ height: 1793 * scale }}>
          <div className="footer-container" ref={containerRef} style={{ transform: `scale(${scale})` }}>
            <motion.div 
              className="footer-ellipse"
              initial={{ y: 800, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            ></motion.div>

            {floatingIcons.map((icon, idx) => (
              <div 
                key={idx} 
                className="floating-icon"
                style={{
                  left: icon.left,
                  top: icon.top
                }}
              >
                <img 
                  src={icon.url} 
                  alt={`NEXOV icon ${idx + 1}`} 
                />
              </div>
            ))}

            <div className="footer-header">
              <motion.h1 
                className="footer-title"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.6 } },
                  hidden: {}
                }}
              >
                {"Have Something in Mind?".split(" ").map((word, i, arr) => (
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
              
              <motion.a 
                href="mailto:hello@nexov.in?subject=Project%20Enquiry%20%E2%80%94%20NEXOV"
                className="get-started-btn animated-btn"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                <div className="btn-text-container">
                  <p className="btn-text">Send Project Enquiry</p>
                </div>
                <div className="btn-arrow-container">
                  <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795" stroke="#024F47" strokeWidth="3.08333" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3.08 3.08"/>
                  </svg>
                </div>
              </motion.a>
            </div>

            <div className="eyes-container">
              <div className="eye">
                <div 
                  className="pupil" 
                  style={{ transform: `translate(${leftPupilOffset.x}px, ${leftPupilOffset.y}px)` }}
                ></div>
              </div>
              <div className="eye">
                <div 
                  className="pupil"
                  style={{ transform: `translate(${rightPupilOffset.x}px, ${rightPupilOffset.y}px)` }}
                ></div>
              </div>
            </div>

            <motion.div 
              className="footer-links-row"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.1 }}
              variants={{
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } },
                hidden: {}
              }}
            >
              {/* Navigation Column */}
              <motion.div 
                className="footer-col" 
                style={{ left: '0px' }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <h4 className="col-title">Navigation</h4>
                <div className="col-links">
                  {navItems.map((item, idx) => (
                    <div key={idx} className="link-item" onClick={() => scrollTo(item.target)}>
                      <div className="link-dot"></div>
                      <p className="link-text">{item.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Company Info Column */}
              <motion.div 
                className="footer-col" 
                style={{ left: '160px' }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <h4 className="col-title">NEXOV</h4>
                <div className="company-info">
                  <p className="company-text">Creating meaningful digital experiences through thoughtful design, modern development, and technology.</p>
                </div>
              </motion.div>

              {/* Contact Column */}
              <motion.div 
                className="footer-col" 
                style={{ left: '990px' }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <h4 className="col-title">Contact</h4>
                <div className="col-links">
                  <a href="mailto:hello@nexov.in" className="link-item">
                    <div className="link-dot"></div>
                    <p className="link-text">hello@nexov.in</p>
                  </a>
                  <div className="link-item">
                    <div className="link-dot"></div>
                    <p className="link-text">Coimbatore, India</p>
                  </div>
                  <a href="https://nexov.in" target="_blank" rel="noopener noreferrer" className="link-item">
                    <div className="link-dot"></div>
                    <p className="link-text">https://nexov.in</p>
                  </a>
                </div>
              </motion.div>

              {/* Services Column */}
              <motion.div 
                className="footer-col" 
                style={{ left: '1220px' }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
              >
                <h4 className="col-title">Services</h4>
                <div className="col-links">
                  {serviceItems.map((item, idx) => (
                    <div key={idx} className="link-item" onClick={() => scrollTo('#services')}>
                      <div className="link-dot"></div>
                      <p className="link-text">{item}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            <motion.div 
              className="logo-container"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <svg width="66" height="61" viewBox="0 0 66 61" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M33 0L64.1769 30.5L33 61L1.82309 30.5L33 0Z" fill="#FFFFFF"/>
                <path d="M33 13.725L49.5 30.5L33 47.275L16.5 30.5L33 13.725Z" fill="#024F47"/>
              </svg>
              <h2 className="logo-text">NEXOV</h2>
            </motion.div>

            <motion.p 
              className="copyright"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              © 2026 NEXOV. All rights reserved.
            </motion.p>
          </div>
        </div>
      )}
    </>
  );
};

export default Footer;
