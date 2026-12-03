"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const CheckIcon = () => <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>;

const Card1Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #FEF1F5 0%, #F3E8FE 50%, #FFE5E1 100%)', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '60%', height: '60%', background: 'radial-gradient(circle, rgba(255,192,203,0.3) 0%, rgba(255,192,203,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />
    <div style={{ position: 'absolute', bottom: '-20%', right: '-10%', width: '70%', height: '70%', background: 'radial-gradient(circle, rgba(230,230,250,0.6) 0%, rgba(230,230,250,0) 70%)', borderRadius: '50%', filter: 'blur(40px)' }} />

    <div style={{ position: 'absolute', inset: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div style={{ display: 'flex', gap: '15px', height: '55%' }}>
        <div style={{ flex: 1.2, backgroundColor: 'white', borderRadius: '16px', padding: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#1E293B', margin: '0 0 12px 0' }}>Design System</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            {['#024F47', '#F781A2', '#9F82FF', '#FBFBDC'].map((sw, idx) => (
              <div key={idx} style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: sw, border: '1px solid rgba(0,0,0,0.08)' }} />
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', alignItems: 'flex-end', height: '60px' }}>
            {[40, 55, 45, 70, 85, 95, 100].map((h, i) => (
              <div key={i} style={{ flex: 1, height: `${h}%`, background: 'linear-gradient(to top, #F573B6, #FA7185)', borderRadius: '4px', opacity: i > 3 ? 1 : 0.6 }} />
            ))}
          </div>
        </div>
        <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#1E293B', margin: '0 0 16px 0' }}>UX Wireframes</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#65748B', marginBottom: '12px', fontWeight: 600 }}>
            <span>Flow</span><span>Grid</span><span>Type</span><span>UI</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
            <div style={{ width: '40%', height: '16px', backgroundColor: '#F573B6', borderRadius: '8px' }}></div>
            <div style={{ width: '30%', height: '16px', backgroundColor: '#F1F4F9', borderRadius: '8px' }}></div>
            <div style={{ width: '30%', height: '16px', backgroundColor: '#F1F4F9', borderRadius: '8px' }}></div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '30%', height: '16px', backgroundColor: '#A78AFA', borderRadius: '8px' }}></div>
            <div style={{ width: '40%', height: '16px', backgroundColor: '#F1F4F9', borderRadius: '8px' }}></div>
            <div style={{ width: '30%', height: '16px', backgroundColor: '#FBBF25', borderRadius: '8px' }}></div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '15px', height: '45%' }}>
        <div style={{ flex: 1.2, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#1E293B', margin: 0 }}>Design Craft</p>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Figma', 'Prototypes', 'Brand', 'Visual UI'].map((tag) => (
              <span key={tag} style={{ padding: '6px 10px', borderRadius: '8px', backgroundColor: '#F8FAFC', fontSize: '11px', fontWeight: 600, color: '#024F47', border: '1px solid #E2E8F0' }}>{tag}</span>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#1E293B', margin: '0 0 12px 0' }}>Deliverables</p>
          {['UI/UX Design', 'Web Design', 'Graphic Design', 'Brand Identity'].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
              <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#10B881', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                <CheckIcon />
              </div>
              <span style={{ fontSize: '11px', color: '#324055', fontWeight: 600 }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Card2Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #F9F9FE 0%, #E8EDFB 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ position: 'absolute', inset: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      {/* Browser Mockup */}
      <div style={{ flex: 1.3, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 12px 30px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#F781A2' }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#FBBF25' }} />
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B881' }} />
          <div style={{ marginLeft: '8px', flex: 1, height: '18px', borderRadius: '999px', backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '10px', color: '#64748B', fontWeight: 600 }}>https://nexov.in</div>
        </div>
        <div style={{ flex: 1, borderRadius: '12px', backgroundColor: '#024F47', padding: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '58%' }}>
            <div style={{ width: '85%', height: '14px', borderRadius: '6px', backgroundColor: '#FBFBDC' }} />
            <div style={{ width: '65%', height: '10px', borderRadius: '5px', backgroundColor: 'rgba(251,251,220,0.6)' }} />
            <div style={{ width: '90px', height: '24px', borderRadius: '12px', backgroundColor: '#9F82FF', marginTop: '6px' }} />
          </div>
          <div style={{ width: '36%', height: '100%', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.12)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#FBFBDC', fontWeight: 700, fontSize: '18px' }}>
            {'</>'}
          </div>
        </div>
      </div>

      {/* Bottom Capabilities Row */}
      <div style={{ flex: 0.9, display: 'flex', gap: '12px' }}>
        {['Next.js & React', 'Responsive UI', 'Progressive Web'].map((label, idx) => (
          <div key={idx} style={{ flex: 1, backgroundColor: 'white', borderRadius: '14px', padding: '14px', boxShadow: '0 10px 25px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ width: '26px', height: '26px', borderRadius: '8px', backgroundColor: '#EDE9FE', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7C3AED', fontWeight: 800, fontSize: '12px' }}>0{idx + 1}</div>
            <p style={{ margin: 0, fontSize: '12px', fontWeight: 700, color: '#0E172B' }}>{label}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Card3Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #FEF1F5 0%, #FFE5E1 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    {/* Mobile Device Frame */}
    <div style={{ width: '180px', height: '88%', maxHeight: '350px', backgroundColor: '#1E293B', borderRadius: '28px', padding: '10px', boxShadow: '0 20px 40px rgba(0,0,0,0.14)', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
      <div style={{ flex: 1, backgroundColor: '#FFFFFF', borderRadius: '20px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div style={{ width: '48px', height: '5px', borderRadius: '3px', backgroundColor: '#E2E8F0', alignSelf: 'center' }} />
        <div style={{ height: '96px', borderRadius: '14px', backgroundColor: '#024F47', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <span style={{ color: '#FBFBDC', fontSize: '11px', fontWeight: 700 }}>Cross-Platform App</span>
          <span style={{ color: '#80DEBB', fontSize: '9px', fontWeight: 500 }}>iOS & Android</span>
        </div>
        {['React Native', 'Flutter SDK', 'Native Swift'].map((item, idx) => (
          <div key={idx} style={{ padding: '10px', borderRadius: '10px', backgroundColor: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#1E293B' }}>{item}</span>
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: '#10B881', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckIcon />
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Side Floating Pills */}
    <div style={{ position: 'absolute', left: '22px', top: '48px', backgroundColor: 'white', padding: '10px 14px', borderRadius: '14px', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', fontSize: '12px', fontWeight: 700, color: '#024F47' }}>
      React Native
    </div>
    <div style={{ position: 'absolute', right: '22px', bottom: '52px', backgroundColor: 'white', padding: '10px 14px', borderRadius: '14px', boxShadow: '0 10px 25px rgba(0,0,0,0.06)', fontSize: '12px', fontWeight: 700, color: '#024F47' }}>
      Flutter & Swift
    </div>
  </div>
);

const Card4Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #F0FDF5 0%, #F8FAFD 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ position: 'absolute', inset: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ flex: 1, backgroundColor: '#0F172A', borderRadius: '16px', padding: '18px', color: '#F8FAFC', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#80DEBB' }}>REST API & Architecture</span>
          <span style={{ fontSize: '10px', padding: '3px 8px', borderRadius: '999px', backgroundColor: 'rgba(16,185,129,0.2)', color: '#34D399', fontWeight: 700 }}>Active</span>
        </div>
        <div style={{ fontFamily: 'monospace', fontSize: '11px', lineHeight: '1.6', color: '#CBD5E1' }}>
          <div>POST /api/v1/products → 200 OK</div>
          <div>Prisma ORM · PostgreSQL Pool</div>
          <div>Secure Auth & Webhook Sync</div>
        </div>
      </div>
      <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {['Node.js Runtime', 'PostgreSQL DB', 'Prisma Schema', '3rd-Party APIs'].map((tech, idx) => (
          <div key={idx} style={{ borderRadius: '10px', backgroundColor: '#F1F5F9', padding: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#034F46' }} />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#0F172A' }}>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Card5Design = () => (
  <div style={{ position: 'relative', width: '100%', height: '100%', background: 'linear-gradient(135deg, #FBFBDC 0%, #E8F4F1 100%)', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <div style={{ position: 'absolute', inset: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ flex: 1.1, backgroundColor: 'white', borderRadius: '16px', padding: '18px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <p style={{ margin: 0, fontSize: '13px', fontWeight: 700, color: '#024F47' }}>Search Visibility & Care</p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '85px' }}>
          {[35, 48, 56, 68, 78, 90, 100].map((h, idx) => (
            <div key={idx} style={{ flex: 1, height: `${h}%`, borderRadius: '6px', backgroundColor: idx > 4 ? '#024F47' : '#68D1AD' }} />
          ))}
        </div>
      </div>
      <div style={{ flex: 0.9, backgroundColor: 'white', borderRadius: '16px', padding: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
        {['SEO & Digital Marketing', 'Domain & Cloud Hosting', 'Website Rebuilds & Ongoing Support'].map((item, idx) => (
          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#024F47', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
              <CheckIcon />
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#1E293B' }}>{item}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Services = () => {
  const [scale, setScale] = useState(1);
  const targetRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        let scaleX = screenWidth / 1600;
        let scaleY = screenHeight / 946; 
        let newScale = Math.min(scaleX, scaleY);
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const y1 = 0;
  const y2 = useTransform(scrollYProgress, [0, 0.25], [1200, 15]);
  const y3 = useTransform(scrollYProgress, [0.25, 0.5], [1200, 30]);
  const y4 = useTransform(scrollYProgress, [0.5, 0.75], [1200, 45]);
  const y5 = useTransform(scrollYProgress, [0.75, 0.99], [1200, 60]);

  const cardYs = [y1, y2, y3, y4, y5];

  const cards = [
    {
      bgColor: '#F781A2',
      badgeBg: '#F697B3',
      title: 'UI/UX & Digital Design',
      desc: 'Creating intuitive interfaces and meaningful user experiences through research, wireframes, prototyping, and visual design.',
      badges: ['UI/UX Design', 'Web Design', 'Graphic Design', 'Brand Identity'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFFEFF" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
          <path d="M12 2l4 4-4 4" />
        </svg>
      ),
      rightSide: <Card1Design />
    },
    {
      bgColor: '#9F82FF',
      badgeBg: '#BDA8FE',
      title: 'Web Development',
      desc: 'Building responsive, modern, and high-performance websites tailored to your business requirements.',
      badges: ['Web Design & Dev', 'Web Applications', 'Responsive Web', 'PWAs'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFFEFF" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
      rightSide: <Card2Design />
    },
    {
      bgColor: '#FD7BED',
      badgeBg: '#FC96EF',
      title: 'Mobile & App Development',
      desc: 'Developing user-friendly mobile applications and powerful software solutions for modern businesses.',
      badges: ['Mobile Apps', 'React Native', 'Flutter', 'Custom Software'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFFEFF" strokeWidth="1.5">
          <rect x="5" y="2" width="14" height="20" rx="3" ry="3" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
        </svg>
      ),
      rightSide: <Card3Design />
    },
    {
      bgColor: '#034F46',
      badgeBg: '#016558',
      title: 'Backend & Technology',
      desc: 'Building the infrastructure that powers reliable, secure, and scalable digital products.',
      badges: ['Full Stack', 'Backend & REST APIs', 'Database Integration', 'Integrations'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFFEFF" strokeWidth="1.5">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        </svg>
      ),
      rightSide: <Card4Design />
    },
    {
      bgColor: '#1A1B1B',
      badgeBg: '#2F3232',
      title: 'Digital Growth & Support',
      desc: 'Helping businesses improve their online visibility, maintain their digital products, and grow their online presence.',
      badges: ['SEO Services', 'Digital Marketing', 'Domain & Hosting', 'Maintenance & Support'],
      icon: (
        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#FFFEFF" strokeWidth="1.5">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
          <polyline points="16 7 22 7 22 13" />
        </svg>
      ),
      rightSide: <Card5Design />
    }
  ];

  if (isMobile) {
    return (
      <div id="services" style={{ width: '100%', backgroundColor: '#FBFBDC', padding: '60px 20px 32px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '60px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>What We Do</span>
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
            {"Everything You Need to Build Digital.".split(" ").map((word, i, arr) => (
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
            From the first idea to the final product, we bring together the expertise needed to create and grow your digital presence.
          </motion.p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {cards.map((card, idx) => (
            <motion.div 
              key={idx} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              style={{ 
                backgroundColor: card.bgColor,
                borderRadius: '32px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                color: 'white',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '60px', height: '60px' }}>
                {card.icon}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <motion.h3 
                  style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 700, fontSize: '28px', margin: 0, lineHeight: '32px' }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.5 }}
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                    hidden: {}
                  }}
                >
                  {card.title.split(" ").map((word, i, arr) => (
                    <React.Fragment key={i}>
                      <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                        <motion.span
                          variants={{
                            hidden: { y: '100%', opacity: 0 },
                            visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                      {i < arr.length - 1 && ' '}
                    </React.Fragment>
                  ))}
                </motion.h3>
                <motion.p 
                  style={{ fontFamily: '"Inter", sans-serif', fontWeight: 500, fontSize: '15px', lineHeight: '140%', margin: 0, opacity: 0.9 }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  {card.desc}
                </motion.p>
                <motion.div 
                  style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  {card.badges.map(badge => (
                    <div key={badge} style={{ ...styles.badge, backgroundColor: card.badgeBg }}>
                      {badge}
                    </div>
                  ))}
                </motion.div>
              </div>
              <div style={{ width: '100%', height: '300px', borderRadius: '16px', overflow: 'hidden' }}>
                {card.rightSide ? card.rightSide : null}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div id="services" ref={targetRef} style={styles.scrollTrack}>
      <div style={styles.stickyWindow}>
        <div style={{ ...styles.container, transform: `scale(${scale})` }}>
          
          <div style={styles.headerFrame}>
            <div style={styles.pillRow}>
              <div style={styles.pillSquare}></div>
              <span style={styles.pillText}>What We Do</span>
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
                {"Everything You Need to Build Digital.".split(" ").map((word, i, arr) => (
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
                From the first idea to the final product, we bring together the expertise needed to create and grow your digital presence.
              </motion.p>
            </div>
          </div>

          <div style={styles.cardsContainer}>
            {cards.map((card, idx) => (
              <motion.div 
                key={idx} 
                style={{ 
                  ...styles.card, 
                  backgroundColor: card.bgColor,
                  y: cardYs[idx],
                  zIndex: idx + 1
                }}
              >
                <div style={styles.cardIcon}>
                  {card.icon}
                </div>
                <div style={styles.cardContent}>
                  <div style={styles.cardTextGroup}>
                    <motion.h3 
                      style={styles.cardTitle}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.5 }}
                      variants={{
                        visible: { transition: { staggerChildren: 0.05 } },
                        hidden: {}
                      }}
                    >
                      {card.title.split(" ").map((word, i, arr) => (
                        <React.Fragment key={i}>
                          <span style={{ overflow: 'hidden', display: 'inline-flex', verticalAlign: 'bottom' }}>
                            <motion.span
                              variants={{
                                hidden: { y: '100%', opacity: 0 },
                                visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
                              }}
                            >
                              {word}
                            </motion.span>
                          </span>
                          {i < arr.length - 1 && ' '}
                        </React.Fragment>
                      ))}
                    </motion.h3>
                    <motion.p 
                      style={styles.cardDesc}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.5 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      {card.desc}
                    </motion.p>
                  </div>
                  <motion.div 
                    style={styles.badgesRow}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    {card.badges.map(badge => (
                      <div key={badge} style={{ ...styles.badge, backgroundColor: card.badgeBg }}>
                        {badge}
                      </div>
                    ))}
                  </motion.div>
                </div>
                <div style={{...styles.cardImage, overflow: 'hidden'}}>
                  {card.rightSide ? card.rightSide : null}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  scrollTrack: {
    width: '100%',
    height: '450vh',
    backgroundColor: '#FBFBDC',
    position: 'relative',
  },
  stickyWindow: {
    position: 'sticky',
    top: 0,
    width: '100%',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  container: {
    width: '1600px',
    height: '946px',
    position: 'relative',
    transformOrigin: 'center center',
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
    height: '252px',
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
    color: '#010101',
    whiteSpace: 'nowrap',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    width: '844px',
    height: '208px',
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
    width: '788px',
  },
  subTitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    textAlign: 'center',
    color: '#034F46',
    margin: 0,
    width: '648px',
  },
  cardsContainer: {
    position: 'absolute',
    width: '1240px',
    height: '474px',
    left: '188px',
    top: '392px',
  },
  card: {
    width: '1240px',
    height: '474px',
    borderRadius: '16px',
    position: 'absolute',
    left: 0,
    top: 0,
    flexShrink: 0,
    boxShadow: '0px -10px 30px rgba(0,0,0,0.05)',
  },
  cardIcon: {
    position: 'absolute',
    width: '85px',
    height: '82px',
    left: '40px',
    top: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '18px',
    position: 'absolute',
    width: '660px',
    left: '40px',
    top: '235px',
  },
  cardTextGroup: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '6px',
    width: '640px',
  },
  cardTitle: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '40px',
    lineHeight: '46px',
    color: '#FFFEFF',
    margin: 0,
  },
  cardDesc: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '24px',
    color: '#FFFEFF',
    margin: 0,
    maxWidth: '580px',
  },
  badgesRow: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '8px',
    width: '100%',
    flexWrap: 'wrap',
  },
  badge: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '4px 12px',
    borderRadius: '999px',
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '15px',
    lineHeight: '24px',
    color: '#FFFEFF',
    whiteSpace: 'nowrap',
  },
  cardImage: {
    position: 'absolute',
    width: '476px',
    height: '454px',
    left: '754px',
    top: '10px',
    backgroundColor: '#FFFEFF',
    borderRadius: '12px',
  }
};

export default Services;
