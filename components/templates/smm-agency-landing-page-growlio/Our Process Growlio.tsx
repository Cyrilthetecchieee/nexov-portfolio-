"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

const ProcessDiscoverDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: 1, backgroundColor: '#F9FBF8', borderRadius: '16px', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'center' }}>
      <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '20px', color: '#101927' }}>Discovery & Requirements</h4>
      <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
        <div style={{ 
          width: '140px', height: '140px', borderRadius: '50%', 
          background: 'conic-gradient(#119C74 0% 40%, #23B787 40% 75%, #68D1AD 75% 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0
        }}>
          <div style={{ width: '100px', height: '100px', backgroundColor: '#F9FBF8', borderRadius: '50%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: 'Inter Tight', fontWeight: 700, fontSize: '22px', color: '#101927', lineHeight: '1.2' }}>Step 01</span>
            <span style={{ fontFamily: 'Inter Tight', fontWeight: 500, fontSize: '12px', color: '#6A7381' }}>Discover</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1, marginLeft: '24px' }}>
          {[
            { label: 'Goals', pct: 100, fill: '#119C74' },
            { label: 'Users', pct: 85, fill: '#23B787' },
            { label: 'Scope', pct: 75, fill: '#68D1AD' },
            { label: 'Stack', pct: 65, fill: '#80DEBB' }
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '48px', fontFamily: 'Inter Tight', fontSize: '14px', color: '#101927', fontWeight: 500 }}>{item.label}</span>
              <div style={{ flex: 1, height: '12px', backgroundColor: '#E3EDE6', borderRadius: '999px', overflow: 'hidden' }}>
                <div style={{ width: `${item.pct}%`, height: '100%', backgroundColor: item.fill, borderRadius: '999px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', height: '180px' }}>
      <div style={{ flex: '1.2', backgroundColor: '#FEFFFF', borderRadius: '16px', border: '1px solid #F3F4F7', boxShadow: '0px 2px 10px rgba(0,0,0,0.02)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '17px', color: '#101927' }}>Key Focus</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', flex: 1 }}>
          {['Business Goals', 'Target Audience', 'Requirements', 'Challenges'].map((focus) => (
            <div key={focus} style={{ backgroundColor: '#F9FBF8', borderRadius: '10px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter Tight', fontSize: '12px', fontWeight: 600, color: '#024F47', textAlign: 'center' }}>
              {focus}
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: '1', backgroundColor: '#FEFFFF', borderRadius: '16px', border: '1px solid #F3F4F7', boxShadow: '0px 2px 10px rgba(0,0,0,0.02)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '17px', color: '#101927' }}>Alignment</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '4px' }}>
          {[85, 70, 90].map((pct, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: '#024F47', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FEFFFF', fontSize: '11px', fontWeight: 700 }}>
                0{idx + 1}
              </div>
              <div style={{ flex: 1, height: '10px', backgroundColor: '#E5E7EB', borderRadius: '999px', overflow: 'hidden' }}>
                <div style={{ width: `${pct}%`, height: '100%', backgroundColor: '#119C74', borderRadius: '999px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const ProcessStrategizeDesign = () => {
  const gridCols = ['UX', 'UI', 'Flow', 'Wire', 'Grid', 'Type', 'Sys'];
  const gridCells = [
    ['green-dark', 'gray', 'green-light', 'gray', 'green-mid', 'gray', 'gray'],
    ['gray', 'green-mid', 'gray', 'green-dark', 'gray', 'green-light', 'gray'],
    ['green-light', 'gray', 'green-dark', 'gray', 'gray', 'green-mid', 'gray'],
    ['gray', 'gray', 'green-mid', 'gray', 'green-dark', 'gray', 'green-light']
  ];

  const getCellColor = (type: string) => {
    if (type === 'green-dark') return '#119C74';
    if (type === 'green-mid') return '#23B787';
    if (type === 'green-light') return '#80DEBB';
    return '#F3F4F7';
  };

  return (
    <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
      <div style={{ flex: 1, backgroundColor: '#F9FBF8', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'row', gap: '12px' }}>
        <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ margin: '0 0 12px 4px', fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '17px', color: '#101927' }}>Product Architecture</h4>
          <div style={{ flex: 1, backgroundColor: '#FEFFFF', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
              {gridCols.map(col => (
                <div key={col} style={{ textAlign: 'center', fontFamily: 'Inter Tight', fontSize: '10px', color: '#6A7381', fontWeight: 600 }}>{col}</div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px', flex: 1 }}>
              {gridCells.map((row, rIdx) =>
                row.map((cell, cIdx) => (
                  <div key={`${rIdx}-${cIdx}`} style={{ aspectRatio: '1/1', backgroundColor: getCellColor(cell), borderRadius: '6px' }} />
                ))
              )}
            </div>
          </div>
        </div>

        <div style={{ flex: 1, backgroundColor: '#FEFFFF', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <h4 style={{ margin: '0 0 12px 0', fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '16px', color: '#101927' }}>Design Layers</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', justifyContent: 'center', flex: 1 }}>
            {[
              { label: 'User Flows', color: '#119C74' },
              { label: 'Wireframes', color: '#23B787' },
              { label: 'Prototypes', color: '#68D1AD' },
              { label: 'Visual UI', color: '#80DEBB' }
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }} />
                <span style={{ fontFamily: 'Inter Tight', fontSize: '13px', color: '#101927', fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', height: '165px' }}>
        <div style={{ flex: 1, backgroundColor: '#FEFFFF', borderRadius: '16px', border: '1px solid #F3F4F7', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '16px', color: '#101927' }}>UX Structure</h4>
          {['Information Architecture', 'Interactive Concepts', 'Design System Tokens'].map((step) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '2px', backgroundColor: '#119C74' }} />
              <span style={{ fontFamily: 'Inter Tight', fontSize: '12px', fontWeight: 500, color: '#364151' }}>{step}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, backgroundColor: '#FEFFFF', borderRadius: '16px', border: '1px solid #F3F4F7', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '16px', color: '#101927' }}>Tools & Craft</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {['Figma', 'Responsive', 'Accessible', 'Intuitive', 'Modern UI'].map((pill) => (
              <span key={pill} style={{ backgroundColor: '#E8F4F1', color: '#024F47', borderRadius: '999px', padding: '5px 10px', fontFamily: 'Inter Tight', fontSize: '11px', fontWeight: 600 }}>
                {pill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProcessCreateLaunchDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: '1.15', backgroundColor: '#F9FBF8', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '17px', color: '#101927' }}>Engineering Build Pipeline</h4>
      <div style={{ flex: 1, backgroundColor: '#101927', borderRadius: '12px', padding: '16px', fontFamily: 'monospace', fontSize: '12px', color: '#80DEBB', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '8px' }}>
        <div>$ nexov build --production</div>
        <div style={{ color: '#FEFFFF' }}>✓ Frontend UI · Next.js & TypeScript</div>
        <div style={{ color: '#FEFFFF' }}>✓ Mobile SDK · React Native & Flutter</div>
        <div style={{ color: '#68D1AD' }}>✓ Backend API · Node.js, Prisma & PostgreSQL</div>
      </div>
    </div>

    <div style={{ flex: 1, backgroundColor: '#FEFFFF', borderRadius: '16px', border: '1px solid #F3F4F7', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '16px', color: '#101927' }}>Development Modules</h4>
      {[
        'Responsive Frontend Components',
        'REST API & Database Integration',
        'Cross-Browser & Device Verification',
        'Performance & Security Checks'
      ].map((item, idx) => (
        <div key={idx} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
          <span style={{ fontFamily: 'Inter Tight', fontSize: '13px', fontWeight: 500, color: '#364151' }}>{item}</span>
          <div style={{ width: '18px', height: '18px', backgroundColor: '#119C74', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#FEFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ProcessAnalyzeGrowDesign = () => (
  <div style={{ width: '100%', height: '100%', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxSizing: 'border-box' }}>
    <div style={{ flex: '1.15', backgroundColor: '#FEFFFF', borderRadius: '16px', border: '1px solid #F3F4F7', padding: '18px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <h4 style={{ margin: 0, fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '18px', color: '#101927' }}>Deployment & Stability</h4>
        <span style={{ fontFamily: 'Inter Tight', fontSize: '11px', fontWeight: 600, color: '#119C74', backgroundColor: '#E8F4F1', padding: '4px 10px', borderRadius: '999px' }}>Production Ready</span>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <svg width="100%" height="100%" viewBox="0 0 300 120">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#119C74" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#119C74" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 90, 150, 210, 270].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="100" stroke="#F3F4F7" strokeWidth="1" strokeDasharray="4 4" />
          ))}
          <path d="M 20 95 L 65 80 L 115 65 L 170 52 L 225 36 L 280 22 L 280 115 L 20 115 Z" fill="url(#chartGrad)" />
          <path d="M 20 95 L 65 80 L 115 65 L 170 52 L 225 36 L 280 22" fill="none" stroke="#119C74" strokeWidth="3" />
          {[[20, 95], [65, 80], [115, 65], [170, 52], [225, 36], [280, 22]].map((pt, i) => (
            <circle key={i} cx={pt[0]} cy={pt[1]} r="4" fill="#119C74" stroke="#FEFFFF" strokeWidth="2" />
          ))}
        </svg>
      </div>
    </div>

    <div style={{ flex: 1, backgroundColor: '#F9FBF8', borderRadius: '16px', padding: '18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
      {[
        { title: 'Cloud Deploy', sub: 'Vercel & Production' },
        { title: 'Clean Handover', sub: 'Docs & Ownership' },
        { title: 'Maintenance', sub: 'Updates & Monitoring' },
        { title: 'Digital Growth', sub: 'SEO & Enhancements' }
      ].map((card) => (
        <div key={card.title} style={{ backgroundColor: '#FEFFFF', borderRadius: '12px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '4px', border: '1px solid #EDF2F7' }}>
          <span style={{ fontFamily: 'Inter Tight', fontSize: '13px', fontWeight: 700, color: '#024F47' }}>{card.title}</span>
          <span style={{ fontFamily: 'Inter Tight', fontSize: '11px', color: '#6A7381' }}>{card.sub}</span>
        </div>
      ))}
    </div>
  </div>
);

const Process = () => {
  const [scale, setScale] = useState(1);
  const [viewportWidth, setViewportWidth] = useState(1600);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const targetRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.25) setActiveStepIndex(0);
    else if (latest < 0.5) setActiveStepIndex(1);
    else if (latest < 0.75) setActiveStepIndex(2);
    else setActiveStepIndex(3);
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
        setViewportWidth(window.innerWidth);
      } else {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const clientW = document.documentElement.clientWidth;
        setViewportWidth(clientW);
        let scaleX = screenWidth / 1600;
        let scaleY = screenHeight / 906;
        let newScale = Math.min(scaleX, scaleY);
        if (newScale > 1.2) newScale = 1.2;
        setScale(newScale);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const steps = [
    { 
      name: 'Discover', 
      title: '01. Discover', 
      desc: 'We understand your goals, audience, requirements, and challenges before defining the right solution.',
      design: <ProcessDiscoverDesign />
    },
    { 
      name: 'Plan & Design', 
      title: '02. Plan & Design', 
      desc: 'We structure the experience, create user flows, and develop thoughtful interfaces and product concepts.',
      design: <ProcessStrategizeDesign />
    },
    { 
      name: 'Build', 
      title: '03. Build', 
      desc: 'We transform approved designs into functional digital products using modern development technologies.',
      design: <ProcessCreateLaunchDesign />
    },
    { 
      name: 'Launch & Support', 
      title: '04. Launch & Support', 
      desc: 'We deploy the finished product and provide the necessary handover and ongoing support.',
      design: <ProcessAnalyzeGrowDesign />
    }
  ];

  const metrics = [
    { value: '01', label: 'Discover' },
    { value: '02', label: 'Plan & Design' },
    { value: '03', label: 'Build' },
    { value: '04', label: 'Launch & Support' },
    { value: '2023', label: 'Est. Coimbatore, India' },
    { value: 'NEXOV', label: 'Digital Product Studio' }
  ];

  const renderMetrics = () => (
    <>
      {metrics.map((metric, idx) => (
        <div key={idx} style={styles.metricGroup}>
          <span style={styles.metricValue}>{metric.value}</span>
          <span style={styles.metricLabel}>/ {metric.label}</span>
        </div>
      ))}
    </>
  );

  if (isMobile) {
    return (
      <div id="process" style={{ width: '100%', backgroundColor: '#034E47', padding: '60px 20px', boxSizing: 'border-box' }}>
        <style>
          {`
            @keyframes processMarquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}
        </style>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>How We Work</span>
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
            {"From First Thought to Final Product.".split(" ").map((word, i, arr) => (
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
          <motion.p style={{ ...styles.subTitle, width: '100%' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            We combine thoughtful design, modern technology, and purposeful development to turn ideas into meaningful digital products.
          </motion.p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', marginBottom: '60px' }}>
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.1 }}
              transition={{ duration: 0.6 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span style={{ color: '#80DEBB', fontFamily: 'Inter Tight', fontWeight: 600, fontSize: '18px' }}>0{idx + 1}. {step.name}</span>
                
                <motion.h3 
                  style={{ ...styles.rightTitle, fontSize: '28px', lineHeight: '36px' }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                    hidden: {}
                  }}
                >
                  {step.title.split(" ").map((word, i, arr) => (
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
                  style={{ ...styles.rightDesc, fontSize: '16px' }}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  variants={{
                    visible: { transition: { staggerChildren: 0.015 } },
                    hidden: {}
                  }}
                >
                  {step.desc.split(" ").map((word, i, arr) => (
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
                </motion.p>
              </div>
              <div style={{ width: '100%', aspectRatio: '1/1', backgroundColor: '#FEFFFF', borderRadius: '24px', overflow: 'hidden' }}>
                {step.design}
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ width: '100%', overflow: 'hidden' }}>
          <div style={styles.metricsMarqueeScroller}>
            <div style={styles.metricsTrack}>
              {renderMetrics()}
            </div>
            <div style={styles.metricsTrack}>
              {renderMetrics()}
            </div>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div id="process" ref={targetRef} style={styles.fullWidthWrapper}>
      <style>
        {`
          @keyframes processMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>
      <div style={{
        ...(styles.stickyWindow as React.CSSProperties),
        height: `${1077 * scale}px`
      }}>
        <div style={{ 
          ...styles.container, 
          transform: `scale(${scale})`
        }}>
        
        <div style={{
          ...styles.topGreenArea,
          width: `${viewportWidth / scale}px`,
          left: '50%',
          transform: 'translateX(-50%)'
        }}></div>

        <div style={styles.headerFrame}>
          <div style={styles.pillRow}>
            <div style={styles.pillSquare}></div>
            <span style={styles.pillText}>How We Work</span>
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
              {"From First Thought to Final Product.".split(" ").map((word, i, arr) => (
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
              We combine thoughtful design, modern technology, and purposeful development to turn ideas into meaningful digital products.
            </motion.p>
          </div>
        </div>

        <div style={styles.leftNavContainer}>
          <div style={styles.navTrack}>
            <div style={{ 
              ...styles.navIndicator, 
              top: `${activeStepIndex * 53}px` 
            }}></div>
          </div>
          
          <div style={styles.navTextList}>
            {steps.map((step, index) => {
              const isActive = index === activeStepIndex;
              return (
                <div 
                  key={index}
                  onClick={() => setActiveStepIndex(index)}
                  style={{
                    ...styles.navItem,
                    color: isActive ? '#FEFFFF' : '#018E7D',
                    cursor: 'pointer',
                    transition: 'color 0.3s ease'
                  }}
                >
                  {step.name}
                </div>
              );
            })}
          </div>
        </div>

        <div style={styles.centerImageBox}>
          <div style={{ width: '100%', height: '100%', backgroundColor: '#FEFFFF', borderRadius: '24px', overflow: 'hidden' }}>
            {steps[activeStepIndex].design || null}
          </div>
        </div>

        <div style={styles.rightTextBox}>
          <motion.h3 
            key={`title-${activeStepIndex}`}
            style={styles.rightTitle}
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {steps[activeStepIndex].title.split(" ").map((word, i, arr) => (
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
            key={`desc-${activeStepIndex}`}
            style={styles.rightDesc}
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.015 } },
              hidden: {}
            }}
          >
            {steps[activeStepIndex].desc.split(" ").map((word, i, arr) => (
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
          </motion.p>
        </div>

        <div style={{
          ...styles.metricsMarqueeWrapper,
          width: `${viewportWidth / scale}px`,
          left: '50%',
          transform: 'translateX(-50%)'
        }}>
          <div style={styles.metricsMarqueeScroller}>
            <div style={styles.metricsTrack}>
              {renderMetrics()}
            </div>
            <div style={styles.metricsTrack}>
              {renderMetrics()}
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
    backgroundColor: '#1B1A1A',
    position: 'relative',
    height: '400vh',
  },
  stickyWindow: {
    position: 'sticky',
    top: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    backgroundColor: '#1B1A1A'
  },
  container: {
    width: '1600px',
    height: '1077px',
    position: 'relative',
    transformOrigin: 'top center',
    flexShrink: 0, 
  },
  topGreenArea: {
    position: 'absolute',
    width: '1600px',
    height: '906px',
    left: '0px',
    top: '0px',
    backgroundColor: '#034E47',
    borderRadius: '0px 0px 60px 60px',
  },
  headerFrame: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    position: 'absolute',
    width: '960px',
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
    backgroundColor: '#FEFFFF',
    borderRadius: '2px',
  },
  pillText: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '18px',
    lineHeight: '24px',
    textTransform: 'capitalize',
    color: '#FEFFFF',
    whiteSpace: 'nowrap',
  },
  titleGroup: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '16px',
    width: '960px',
  },
  mainTitle: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '68px',
    lineHeight: '70px',
    letterSpacing: '-0.02em',
    color: '#FEFFFF',
    margin: 0,
    textAlign: 'center',
  },
  subTitle: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#FEFFFF',
    margin: 0,
    textAlign: 'center',
    width: '580px',
  },
  leftNavContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '22px',
    position: 'absolute',
    width: '210px',
    height: '183px',
    left: '140px',
    top: '322px',
  },
  navTrack: {
    width: '12px',
    height: '183px',
    backgroundColor: '#016559',
    borderRadius: '999px',
    position: 'relative',
    flexShrink: 0,
  },
  navIndicator: {
    position: 'absolute',
    width: '12px',
    height: '47px',
    left: '0px',
    backgroundColor: '#FEFFFF',
    borderRadius: '999px',
    transition: 'top 0.3s ease',
  },
  navTextList: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '29px',
    width: '176px',
  },
  navItem: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '20px',
    lineHeight: '24px',
    height: '24px',
    whiteSpace: 'nowrap',
  },
  centerImageBox: {
    position: 'absolute',
    width: '466px',
    height: '504px',
    left: 'calc(50% - 233px)',
    top: '322px',
    backgroundColor: '#FEFFFF',
    borderRadius: '24px',
  },
  rightTextBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '8px',
    position: 'absolute',
    width: '429px',
    height: '140px',
    left: '1091px',
    top: '680px',
  },
  rightTitle: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '40px',
    lineHeight: '50px',
    color: '#FEFFFF',
    margin: 0,
  },
  rightDesc: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#FEFFFF',
    margin: 0,
  },
  metricsMarqueeWrapper: {
    position: 'absolute',
    left: '0',
    top: '961px',
    width: '1600px',
    height: '50px',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
  },
  metricsMarqueeScroller: {
    display: 'flex',
    width: 'max-content',
    animation: 'processMarquee 30s linear infinite',
  },
  metricsTrack: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '48px',
    paddingRight: '48px',
    width: 'max-content',
    flexShrink: 0,
  },
  metricGroup: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: '6px',
  },
  metricValue: {
    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
    fontWeight: 700,
    fontSize: '56px',
    lineHeight: '50px',
    color: '#FEFFFF',
  },
  metricLabel: {
    fontFamily: "'Inter Tight', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    lineHeight: '26px',
    color: '#C6C6C7',
    whiteSpace: 'nowrap',
    marginBottom: '6px',
  }
};

export default Process;
