"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ecosystemBrands } from '@/data/site';

const Pricing = () => {
  const scrollToContact = () => {
    const el = document.querySelector('#hire');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="ecosystem" className="pricing-section">
      <style>{`
        .pricing-section {
          width: 100%;
          background: #FBFBDC;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 80px 0;
          font-family: 'Inter Tight', sans-serif;
          position: relative;
        }

        .pricing-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
          margin-bottom: 60px;
        }

        .pricing-tag {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 6px;
        }

        .pricing-tag-dot {
          width: 8px;
          height: 8px;
          background: #024F47;
          border-radius: 2px;
        }

        .pricing-tag-text {
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          text-align: center;
          color: #010000;
        }

        .pricing-title-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .pricing-title {
          font-family: 'Goudy Old Style', serif;
          font-weight: 700;
          font-size: 70px;
          line-height: 70px;
          text-align: center;
          letter-spacing: -0.02em;
          color: #024F47;
          margin: 0;
        }

        .pricing-subtitle {
          font-weight: 400;
          font-size: 16px;
          line-height: 26px;
          text-align: center;
          color: #024F47;
          max-width: 540px;
          margin: 0;
        }

        .pricing-cards {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 899px;
        }

        .pricing-card {
          width: 100%;
          background: #FFFFFF;
          border-radius: 24px;
          display: flex;
          flex-direction: row;
          padding: 30px;
          position: relative;
          box-sizing: border-box;
          justify-content: space-between;
          transition: all 0.3s ease;
        }

        .pricing-card:hover {
          background: #024F47;
        }

        .pricing-card:hover .plan-name,
        .pricing-card:hover .price-amount,
        .pricing-card:hover .plan-description,
        .pricing-card:hover .included-title,
        .pricing-card:hover .feature-text {
          color: #FFFFFF;
        }

        .pricing-card:hover .price-period {
          color: rgba(255, 255, 255, 0.7);
        }

        .pricing-card:hover .feature-dot {
          background: #FFFFFF;
        }
        
        .pricing-card.enterprise {
          background: #024F47;
          color: #FFFFFF;
        }

        .card-left {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 368px;
        }

        .enterprise .card-left {
          width: 368px;
        }

        .plan-name {
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          color: #024F47;
          margin: 0;
        }
        
        .enterprise .plan-name {
          color: #FFFFFF;
        }

        .plan-price-container {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .price-row {
          display: flex;
          flex-direction: row;
          align-items: flex-end;
          gap: 8px;
        }

        .price-amount {
          font-family: 'Goudy Old Style', serif;
          font-weight: 700;
          font-size: 40px;
          line-height: 50px;
          letter-spacing: -0.02em;
          color: #024F47;
          margin: 0;
        }
        
        .enterprise .price-amount {
          color: #FFFFFF;
        }

        .price-period {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          text-align: center;
          color: #688783;
          margin: 0 0 6px 0;
        }

        .plan-description {
          font-weight: 400;
          font-size: 18px;
          line-height: 24px;
          color: #024F47;
          margin: 0;
        }
        
        .enterprise .plan-description {
          color: #FFFFFF;
        }

        .get-started-btn {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 4px;
          gap: 2px;
          border: 1px solid #024F47;
          border-radius: 999px;
          width: max-content;
          cursor: pointer;
          margin-top: 32px;
          transition: border-color 0.3s ease;
        }

        .btn-text-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          padding: 6px 16px;
          background: #024F47;
          border-radius: 999px;
          transition: background-color 0.3s ease;
        }

        .btn-text {
          font-family: 'Goudy Old Style', serif;
          font-weight: 700;
          font-size: 16px;
          line-height: 26px;
          color: #FFFFFF;
          margin: 0;
          transition: color 0.3s ease;
        }

        .btn-arrow-container {
          width: 38px;
          height: 38px;
          background: #024F47;
          border-radius: 999px;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: background-color 0.3s ease;
        }

        .btn-arrow-path {
          stroke: #FFFFFF;
          transition: stroke 0.3s ease;
        }

        .pricing-card.enterprise .get-started-btn,
        .pricing-card:hover .get-started-btn {
          border-color: #FBFBDC;
        }

        .pricing-card.enterprise .btn-text-container,
        .pricing-card:hover .btn-text-container,
        .pricing-card.enterprise .btn-arrow-container,
        .pricing-card:hover .btn-arrow-container {
          background: #FBFBDC;
        }

        .pricing-card.enterprise .btn-text,
        .pricing-card:hover .btn-text {
          color: #024F47;
        }

        .pricing-card.enterprise .btn-arrow-path,
        .pricing-card:hover .btn-arrow-path {
          stroke: #024F47;
        }

        .card-right {
          display: flex;
          flex-direction: column;
          gap: 20px;
          width: 260px;
        }

        .enterprise .card-right {
          width: 260px;
        }

        .included-title {
          font-weight: 500;
          font-size: 18px;
          line-height: 24px;
          color: #024F47;
          margin: 0;
        }
        
        .enterprise .included-title {
          color: #FFFFFF;
        }

        .features-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .feature-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 8px;
        }

        .feature-dot {
          width: 8px;
          height: 8px;
          background: #024F47;
          border-radius: 2px;
          flex-shrink: 0;
        }
        
        .enterprise .feature-dot {
          background: #FFFFFF;
        }

        .feature-text {
          font-weight: 400;
          font-size: 16px;
          line-height: 24px;
          color: #024F47;
          margin: 0;
        }
        
        .enterprise .feature-text {
          color: #FFFFFF;
        }

        @media (max-width: 900px) {
          .pricing-section {
            padding: 60px 20px;
          }
          .pricing-cards {
            width: 100%;
          }
          .pricing-card {
            flex-direction: column;
            gap: 40px;
          }
          .card-left, .enterprise .card-left, .card-right, .enterprise .card-right {
            width: 100%;
          }
          .pricing-title {
            font-size: 40px;
            line-height: 46px;
          }
        }
      `}</style>

      <div className="pricing-header">
        <div className="pricing-tag">
          <div className="pricing-tag-dot"></div>
          <div className="pricing-tag-text">NEXOV Ecosystem</div>
        </div>
        <div className="pricing-title-container">
          <motion.h2 
            className="pricing-title"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
              hidden: {}
            }}
          >
            {"One Vision. Multiple Possibilities.".split(" ").map((word, i, arr) => (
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
          <motion.p className="pricing-subtitle"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            The NEXOV ecosystem brings together different creative and technical capabilities under one vision.
          </motion.p>
        </div>
      </div>

      <motion.div 
        className="pricing-cards"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.1 }}
        variants={{
          visible: { transition: { staggerChildren: 0.15 } },
          hidden: {}
        }}
      >
        {ecosystemBrands.map((brand) => (
          <motion.div
            key={brand.id}
            className={`pricing-card${brand.featured ? ' enterprise' : ''}`}
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
            }}
          >
            <div className="card-left">
              <h3 className="plan-name">{brand.step}</h3>
              <div className="plan-price-container">
                <div className="price-row">
                  <p className="price-amount">{brand.name}</p>
                </div>
                <p className="plan-description">{brand.role}</p>
              </div>
              <button
                type="button"
                className="get-started-btn animated-btn"
                onClick={scrollToContact}
                style={{ background: 'transparent' }}
              >
                <div className="btn-text-container">
                  <p className="btn-text">Start a Project</p>
                </div>
                <div className="btn-arrow-container" aria-hidden="true">
                  <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path className="btn-arrow-path" d="M1 1L7.5 6L1 11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 2"/>
                  </svg>
                </div>
              </button>
            </div>
            <div className="card-right">
              <h4 className="included-title">Capabilities</h4>
              <div className="features-list">
                {brand.capabilities.map((item) => (
                  <div key={item} className="feature-item">
                    <div className="feature-dot"></div>
                    <p className="feature-text">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Pricing;
