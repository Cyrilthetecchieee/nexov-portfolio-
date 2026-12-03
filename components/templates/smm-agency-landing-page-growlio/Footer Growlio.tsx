"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { siteConfig } from '@/data/site';

const Footer = () => {
  const pathname = usePathname();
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
        const newScale = availableWidth / 1440;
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
    const absEyeX = rect.left + eyeCenterX * scale;
    const absEyeY = rect.top + eyeCenterY * scale;

    const dx = (mousePos.x - absEyeX) / scale;
    const dy = (mousePos.y - absEyeY) / scale;

    const angle = Math.atan2(dy, dx);

    const Rx = (263.87 - 98.62) / 2;
    const Ry = (438 - 98.62) / 2;

    const maxDist =
      (Rx * Ry) /
      Math.sqrt(Math.pow(Ry * Math.cos(angle), 2) + Math.pow(Rx * Math.sin(angle), 2));
    const distToMouse = Math.sqrt(dx * dx + dy * dy);
    const dist = Math.min(distToMouse * 0.3, maxDist);

    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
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

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === '/' && href.startsWith('/#')) {
      e.preventDefault();
      const target = document.querySelector(href.slice(1));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer>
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
          height: 210px;
          left: 0;
          top: 1435px;
        }

        .footer-col {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 12px;
          position: absolute;
        }

        .col-title {
          font-weight: 500;
          font-size: 18px;
          line-height: 26px;
          text-transform: uppercase;
          color: #FFFFFF;
          margin: 0;
        }

        .col-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .link-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 7px;
          cursor: pointer;
          transition: opacity 0.2s;
          text-decoration: none;
        }
        
        .link-item:hover {
          opacity: 0.75;
        }

        .link-dot {
          width: 7px;
          height: 7px;
          background: #FFFFFF;
          border-radius: 2px;
          flex-shrink: 0;
        }

        .link-text {
          font-weight: 400;
          font-size: 15px;
          line-height: 22px;
          color: #FFFFFF;
          margin: 0;
        }

        .logo-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 14px;
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 1470px;
        }

        .logo-text {
          font-weight: 500;
          font-size: 54px;
          color: #FFFFFF;
          margin: 0;
        }
      `}</style>

      {isMobile ? (
        <div
          id="contact"
          style={{
            width: '100%',
            backgroundColor: '#1B1B1A',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            overflow: 'hidden',
            position: 'relative',
            paddingTop: '60px',
          }}
        >
          <motion.h2
            style={{
              fontSize: '52px',
              lineHeight: '58px',
              textAlign: 'center',
              color: '#FBFADC',
              margin: '0 20px 36px',
              fontFamily: '"Goudy Old Style", serif',
              fontWeight: 400,
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            Have Something in Mind?
          </motion.h2>

          <Link
            href="/#hire"
            onClick={(e) => handleAnchorClick(e, '/#hire')}
            className="get-started-btn animated-btn"
            style={{ marginBottom: '56px', zIndex: 2 }}
          >
            <div className="btn-text-container">
              <p className="btn-text">Start a Project</p>
            </div>
            <div className="btn-arrow-container" aria-hidden="true">
              <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795"
                  stroke="#024F47"
                  strokeWidth="3.08333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="3.08 3.08"
                />
              </svg>
            </div>
          </Link>

          <div
            style={{
              width: '100%',
              backgroundColor: '#024F47',
              padding: '52px 20px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
              alignItems: 'center',
              borderRadius: '40px 40px 0 0',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                gap: '28px',
                width: '100%',
                maxWidth: '580px',
              }}
            >
              {siteConfig.footerColumns.map((col) => (
                <div key={col.title} className="footer-col" style={{ position: 'relative' }}>
                  <h3 className="col-title" style={{ fontSize: '15px' }}>
                    {col.title}
                  </h3>
                  <div className="col-links">
                    {col.links.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={(e) => handleAnchorClick(e, item.href)}
                        className="link-item"
                      >
                        <div className="link-dot" aria-hidden="true"></div>
                        <span className="link-text" style={{ fontSize: '14px' }}>
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              <div className="footer-col" style={{ position: 'relative' }}>
                <h3 className="col-title" style={{ fontSize: '15px' }}>
                  Connect
                </h3>
                <div className="col-links">
                  <a href={`mailto:${siteConfig.email}`} className="link-item">
                    <div className="link-dot" aria-hidden="true"></div>
                    <span className="link-text" style={{ fontSize: '14px' }}>
                      {siteConfig.email}
                    </span>
                  </a>
                  <a
                    href={siteConfig.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-item"
                  >
                    <div className="link-dot" aria-hidden="true"></div>
                    <span className="link-text" style={{ fontSize: '14px' }}>
                      {siteConfig.calendlyLabel}
                    </span>
                  </a>
                  <div className="link-item" style={{ cursor: 'default' }}>
                    <div className="link-dot" aria-hidden="true"></div>
                    <span className="link-text" style={{ fontSize: '13px' }}>
                      WhatsApp: {siteConfig.whatsapp}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="logo-container" style={{ position: 'relative', left: 'auto', top: 'auto', transform: 'none', marginTop: '8px' }}>
              <svg width="36" height="33" viewBox="0 0 66 61" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M33 0L64.1769 30.5L33 61L1.82309 30.5L33 0Z" fill="#FFFFFF" />
                <path d="M33 13.725L49.5 30.5L33 47.275L16.5 30.5L33 13.725Z" fill="#024F47" />
              </svg>
              <span className="logo-text" style={{ fontSize: '34px' }}>
                {siteConfig.logoText}
              </span>
            </div>

            {/* Socials */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 16px', maxWidth: '580px' }}>
              {siteConfig.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#FBFBDC', fontSize: '13px', textDecoration: 'underline' }}
                >
                  {s.label}
                </a>
              ))}
              <span style={{ color: 'rgba(251, 251, 220, 0.75)', fontSize: '12px' }}>
                [CONFIRM: all handles]
              </span>
            </div>

            {/* Bottom Legal & Meta */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '8px 14px',
                textAlign: 'center',
                fontSize: '13px',
                color: '#FFFFFF',
                borderTop: '1px solid rgba(255, 255, 255, 0.16)',
                paddingTop: '18px',
                width: '100%',
              }}
            >
              <span>{siteConfig.footerBottom.copyright}</span>
              <span>· {siteConfig.footerBottom.established}</span>
              <span>· {siteConfig.footerBottom.location}</span>
              {siteConfig.footerBottom.links.map((l) => (
                <Link key={l.href} href={l.href} style={{ color: '#FBFBDC', textDecoration: 'underline' }}>
                  {l.label}
                </Link>
              ))}
              <span>· {siteConfig.footerBottom.madeWith}</span>
            </div>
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
                  top: icon.top,
                }}
                aria-hidden="true"
              >
                <img src={icon.url} alt="" />
              </div>
            ))}

            <div className="footer-header">
              <motion.h2
                className="footer-title"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.4 } },
                  hidden: {},
                }}
              >
                {'Have Something in Mind?'.split(' ').map((word, i, arr) => (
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
              </motion.h2>

              <Link
                href="/#hire"
                onClick={(e) => handleAnchorClick(e, '/#hire')}
                className="get-started-btn animated-btn"
              >
                <div className="btn-text-container">
                  <p className="btn-text">Start a Project</p>
                </div>
                <div className="btn-arrow-container" aria-hidden="true">
                  <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M1.5415 1.54199L11.8123 9.76074L1.5415 17.9795"
                      stroke="#024F47"
                      strokeWidth="3.08333"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="3.08 3.08"
                    />
                  </svg>
                </div>
              </Link>
            </div>

            <div className="eyes-container" aria-hidden="true">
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

            <div className="footer-links-row">
              {/* Company Column */}
              <div className="footer-col" style={{ left: '20px' }}>
                <h3 className="col-title">{siteConfig.footerColumns[0].title}</h3>
                <div className="col-links">
                  {siteConfig.footerColumns[0].links.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="link-item"
                    >
                      <div className="link-dot" aria-hidden="true"></div>
                      <span className="link-text">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Services Column */}
              <div className="footer-col" style={{ left: '215px' }}>
                <h3 className="col-title">{siteConfig.footerColumns[1].title}</h3>
                <div className="col-links">
                  {siteConfig.footerColumns[1].links.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="link-item"
                    >
                      <div className="link-dot" aria-hidden="true"></div>
                      <span className="link-text">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Ecosystem Column */}
              <div className="footer-col" style={{ left: '940px' }}>
                <h3 className="col-title">{siteConfig.footerColumns[2].title}</h3>
                <div className="col-links">
                  {siteConfig.footerColumns[2].links.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="link-item"
                    >
                      <div className="link-dot" aria-hidden="true"></div>
                      <span className="link-text">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Connect Column */}
              <div className="footer-col" style={{ left: '1165px', width: '255px' }}>
                <h3 className="col-title">Connect</h3>
                <div className="col-links">
                  <a href={`mailto:${siteConfig.email}`} className="link-item">
                    <div className="link-dot" aria-hidden="true"></div>
                    <span className="link-text">{siteConfig.email}</span>
                  </a>
                  <a
                    href={siteConfig.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-item"
                  >
                    <div className="link-dot" aria-hidden="true"></div>
                    <span className="link-text">{siteConfig.calendlyLabel}</span>
                  </a>
                  <div className="link-item" style={{ cursor: 'default', alignItems: 'flex-start' }}>
                    <div className="link-dot" style={{ marginTop: '7px' }} aria-hidden="true"></div>
                    <span className="link-text" style={{ fontSize: '13px', lineHeight: '19px' }}>
                      WhatsApp: {siteConfig.whatsapp}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="logo-container">
              <svg width="60" height="55" viewBox="0 0 66 61" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M33 0L64.1769 30.5L33 61L1.82309 30.5L33 0Z" fill="#FFFFFF" />
                <path d="M33 13.725L49.5 30.5L33 47.275L16.5 30.5L33 13.725Z" fill="#024F47" />
              </svg>
              <span className="logo-text">{siteConfig.logoText}</span>
            </div>

            {/* Social Handles Bar */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                top: '1676px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '20px',
                whiteSpace: 'nowrap',
              }}
            >
              {siteConfig.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#FBFBDC', fontSize: '14px', textDecoration: 'underline' }}
                >
                  {s.label}
                </a>
              ))}
              <span style={{ color: 'rgba(251, 251, 220, 0.78)', fontSize: '13px' }}>
                [CONFIRM: all handles]
              </span>
            </div>

            {/* Bottom Copyright & Legal Row */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                top: '1732px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '14px',
                color: '#FFFFFF',
                fontWeight: 300,
                fontSize: '15px',
                whiteSpace: 'nowrap',
              }}
            >
              <span>{siteConfig.footerBottom.copyright}</span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.footerBottom.established}</span>
              <span aria-hidden="true">·</span>
              <span>{siteConfig.footerBottom.location}</span>
              <span aria-hidden="true">·</span>
              {siteConfig.footerBottom.links.map((l, i) => (
                <React.Fragment key={l.href}>
                  <Link href={l.href} style={{ color: '#FBFBDC', textDecoration: 'underline', fontWeight: 400 }}>
                    {l.label}
                  </Link>
                  {i < siteConfig.footerBottom.links.length - 1 && <span aria-hidden="true">·</span>}
                </React.Fragment>
              ))}
              <span aria-hidden="true">·</span>
              <span>{siteConfig.footerBottom.madeWith}</span>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
