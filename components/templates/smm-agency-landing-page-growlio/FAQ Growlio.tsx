"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const FAQ = () => {
  const [scale, setScale] = useState(1);
  const [activeQuestion, setActiveQuestion] = useState(0);

  const faqs = [
    {
      question: 'What services does NEXOV provide?',
      answer: 'We deliver UI/UX design, web design and full-stack development, mobile apps, custom software, branding, digital marketing, and ongoing support.'
    },
    {
      question: 'Which technologies do you build with?',
      answer: 'We build with Next.js 15, React, TypeScript, JavaScript, HTML & CSS, Tailwind CSS, Node.js, PostgreSQL + Prisma, React Native, Flutter, Swift, Figma, and Vercel.'
    },
    {
      question: 'How does your process work?',
      answer: 'Every project moves through four structured phases: Research & Discovery, Ideation & Planning, Design & Development, and Launch & Deliver — taking your idea from concept to production.'
    },
    {
      question: 'Do you handle both design and engineering?',
      answer: 'Yes. We bring research, wireframes, brand identity, UI/UX design, full-stack development, and deployment together under one end-to-end process.'
    },
    {
      question: 'How do we start a project enquiry?',
      answer: 'Reach out via the Hire form or email hello@nexov.in with your project description, required service, and estimated budget — whether Under $500, $500 – $2k, $2k – $5k, or $5k+.'
    }
  ];

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        const availableWidth = window.innerWidth - 160; 
        let newScale = availableWidth / 1440;
        const availableHeight = window.innerHeight;
        const heightScale = availableHeight / 766;
        newScale = Math.min(newScale, heightScale);
        setScale(newScale);
      } else {
        setScale(1);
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

  return (
    <>
      <style>{`
        .faq-section-wrapper {
          width: 100%;
          background: #FBFBDC;
          display: flex;
          justify-content: center;
          align-items: center;
          overflow: hidden;
          font-family: 'Inter Tight', sans-serif;
        }

        .faq-container {
          width: 1440px;
          height: 766px;
          position: relative;
          transform-origin: center center;
          flex-shrink: 0;
        }

        .faq-header {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 0px;
          gap: 20px;
          position: absolute;
          width: 844.16px;
          height: 182px;
          left: calc(50% - 844.16px/2);
          top: 80px;
        }

        .faq-tag {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 6px;
        }

        .faq-tag-dot {
          width: 8px;
          height: 8px;
          background: #024F47;
          border-radius: 2px;
        }

        .faq-tag-text {
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          text-align: center;
          color: #010000;
        }

        .faq-title-container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 16px;
          width: 100%;
        }

        .faq-title {
          font-family: 'Goudy Old Style', serif;
          font-weight: 700;
          font-size: 70px;
          line-height: 70px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #024F47;
          margin: 0;
          width: 833px;
        }

        .faq-subtitle {
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          color: #024F47;
          max-width: 600px;
          margin: 0;
        }

        .faq-content {
          display: flex;
          flex-direction: row;
          align-items: stretch;
          padding: 0px;
          gap: 20px;
          position: absolute;
          width: 1092px;
          min-height: 364px;
          left: 184px; 
          top: 322px;
        }

        .questions-card {
          width: 536px;
          min-height: 364px;
          background: #024F47;
          border-radius: 16px;
          padding: 30px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        .questions-label {
          font-family: 'Goudy Old Style', serif;
          font-weight: 400;
          font-size: 20px;
          line-height: 30px;
          color: #FBFBDC;
          margin: 0;
        }

        .questions-list {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 12px;
          width: 100%;
        }

        .question-item {
          font-family: 'Goudy Old Style', serif;
          font-weight: 400;
          font-size: 22px;
          line-height: 30px;
          color: #FBFBDC;
          margin: 0;
          padding: 0;
          background: transparent;
          border: none;
          text-align: left;
          cursor: pointer;
          opacity: 0.55;
          transition: opacity 0.2s;
        }
        
        .question-item:hover {
          opacity: 0.85;
        }

        .question-item.active {
          opacity: 1;
        }

        .answer-card {
          width: 536px;
          min-height: 364px;
          background: #FFFFFF;
          border-radius: 16px;
          padding: 30px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
        }

        .answer-label {
          font-family: 'Goudy Old Style', serif;
          font-weight: 400;
          font-size: 20px;
          line-height: 30px;
          color: #024F47;
          margin: 0 0 18px 0;
        }

        .answer-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 0px;
          gap: 11px;
          width: 100%;
        }

        .answer-title {
          font-family: 'Goudy Old Style', serif;
          font-weight: 400;
          font-size: 26px;
          line-height: 34px;
          color: #024F47;
          margin: 0;
        }

        .answer-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 25px;
          color: #024F47;
          margin: 0;
        }

        .contact-cta {
          width: 100%;
          box-sizing: border-box;
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .contact-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #024F47;
          margin: 0;
        }

        .contact-btn {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 4px;
          gap: 2px;
          border: 1px solid #024F47;
          border-radius: 999px;
          background: transparent;
          cursor: pointer;
          transition: opacity 0.2s;
        }

        .contact-btn:hover {
          opacity: 0.8;
        }

        .btn-text-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px 16px;
          background: #FBFBDC;
          border-radius: 999px;
        }

        .btn-text {
          font-family: 'Goudy Old Style', serif;
          font-weight: 700;
          font-size: 16px;
          line-height: 26px;
          color: #024F47;
          margin: 0;
          white-space: nowrap;
        }

        .btn-arrow-container {
          width: 38px;
          height: 38px;
          background: #FBFBDC;
          border-radius: 999px;
          display: flex;
          justify-content: center;
          align-items: center;
        }
      `}</style>
      
      {isMobile ? (
        <div style={{ width: '100%', backgroundColor: '#FBFBDC', padding: '60px 20px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
            <div className="faq-tag">
              <div className="faq-tag-dot"></div>
              <div className="faq-tag-text">Let&apos;s Connect</div>
            </div>
            
            <motion.h2 
              className="faq-title"
              style={{ width: '100%', fontSize: '40px', lineHeight: '46px' }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              variants={{
                visible: { transition: { staggerChildren: 0.05 } },
                hidden: {}
              }}
            >
              {"Everything You Need to Know".split(" ").map((word, i, arr) => (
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
            <motion.p className="faq-subtitle"
              style={{ width: '100%', maxWidth: '100%' }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Have an idea, a project, or a challenge to solve? Let&apos;s talk about how we can turn it into something meaningful.
            </motion.p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
            <div className="questions-card" style={{ width: '100%', height: 'auto', padding: '30px', minHeight: '300px', boxSizing: 'border-box' }}>
              <p className="questions-label" style={{ position: 'relative', left: 0, top: 0, marginBottom: '20px' }}>Questions</p>
              <div className="questions-list" style={{ position: 'relative', left: 0, top: 0, width: '100%', height: 'auto' }}>
                {faqs.map((faq, idx) => (
                  <button
                    type="button"
                    key={idx}
                    aria-pressed={activeQuestion === idx}
                    className={`question-item ${activeQuestion === idx ? 'active' : ''}`}
                    onClick={() => setActiveQuestion(idx)}
                    style={{ fontSize: '20px', lineHeight: '28px' }}
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            </div>

            <div className="answer-card" style={{ width: '100%', height: 'auto', padding: '30px', minHeight: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxSizing: 'border-box' }}>
              <div>
                <p className="answer-label" style={{ position: 'relative', left: 0, top: 0, marginBottom: '20px' }}>Answer</p>
                <div className="answer-content" style={{ position: 'relative', left: 0, top: 0, width: '100%' }}>
                  <motion.h3 
                    className="answer-title"
                    style={{ fontSize: '24px', lineHeight: '32px' }}
                    key={`title-${activeQuestion}`}
                    initial="hidden"
                    animate="visible"
                    variants={{
                      visible: { transition: { staggerChildren: 0.02 } },
                      hidden: {}
                    }}
                  >
                    {faqs[activeQuestion].question.split(" ").map((word, i, arr) => (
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
                  </motion.h3>
                  
                  <motion.p 
                    className="answer-text"
                    key={`text-${activeQuestion}`}
                    initial="hidden"
                    animate="visible"
                    variants={{
                      visible: { transition: { staggerChildren: 0.01, delayChildren: 0.2 } },
                      hidden: {}
                    }}
                  >
                    {faqs[activeQuestion].answer.split(" ").map((word, i, arr) => (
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
              </div>
              
              <div className="contact-cta" style={{ position: 'relative', left: 0, top: 0, padding: 0, marginTop: '40px', flexWrap: 'wrap', gap: '15px', justifyContent: 'flex-start' }}>
                <p className="contact-text">Ready to build something meaningful?</p>
                
                <button type="button" className="contact-btn animated-btn" onClick={scrollToContact}>
                  <div className="btn-text-container">
                    <p className="btn-text">Start a Project</p>
                  </div>
                  <div className="btn-arrow-container" aria-hidden="true">
                    <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L7.5 6L1 11" stroke="#024F47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="faq-section-wrapper" style={{ height: `${766 * scale}px` }}>
          <div className="faq-container" style={{ transform: `scale(${scale})` }}>
            <div className="faq-header">
              <div className="faq-tag">
                <div className="faq-tag-dot"></div>
                <div className="faq-tag-text">Let&apos;s Connect</div>
              </div>
              <div className="faq-title-container">
                <motion.h2 
                  className="faq-title"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.5 }}
                  variants={{
                    visible: { transition: { staggerChildren: 0.05 } },
                    hidden: {}
                  }}
                >
                  {"Everything You Need to Know".split(" ").map((word, i, arr) => (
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
                <motion.p className="faq-subtitle"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Have an idea, a project, or a challenge to solve? Let&apos;s talk about how we can turn it into something meaningful.
                </motion.p>
              </div>
            </div>

            <div className="faq-content">
              <div className="questions-card">
                <p className="questions-label">Questions</p>
                <div className="questions-list">
                  {faqs.map((faq, idx) => (
                    <button
                      type="button"
                      key={idx}
                      aria-pressed={activeQuestion === idx}
                      className={`question-item ${activeQuestion === idx ? 'active' : ''}`}
                      onClick={() => setActiveQuestion(idx)}
                    >
                      {faq.question}
                    </button>
                  ))}
                </div>
              </div>

              <div className="answer-card">
                <div>
                  <p className="answer-label">Answer</p>
                  <div className="answer-content">
                    <motion.h3 
                      className="answer-title"
                      key={`title-${activeQuestion}`}
                      initial="hidden"
                      animate="visible"
                      variants={{
                        visible: { transition: { staggerChildren: 0.02 } },
                        hidden: {}
                      }}
                    >
                      {faqs[activeQuestion].question.split(" ").map((word, i, arr) => (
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
                    </motion.h3>
                    
                    <motion.p 
                      className="answer-text"
                      key={`text-${activeQuestion}`}
                      initial="hidden"
                      animate="visible"
                      variants={{
                        visible: { transition: { staggerChildren: 0.01, delayChildren: 0.2 } },
                        hidden: {}
                      }}
                    >
                      {faqs[activeQuestion].answer.split(" ").map((word, i, arr) => (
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
                </div>
                
                <div className="contact-cta">
                  <p className="contact-text">Ready to build something meaningful?</p>
                  
                  <button type="button" className="contact-btn animated-btn" onClick={scrollToContact}>
                    <div className="btn-text-container">
                      <p className="btn-text">Start a Project</p>
                    </div>
                    <div className="btn-arrow-container" aria-hidden="true">
                      <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 1L7.5 6L1 11" stroke="#024F47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                      </svg>
                    </div>
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default FAQ;
