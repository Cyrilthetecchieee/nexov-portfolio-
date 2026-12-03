"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { serviceCategories, developmentServices } from '@/data/services';

export default function ServiceCatalogSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('development');
  const activeCategory =
    serviceCategories.find((c) => c.id === activeCategoryId) ?? serviceCategories[0];

  const scrollToHire = () => {
    const el = document.querySelector('#hire');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="service-catalog-heading"
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
        padding: '40px 20px 88px',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        .service-detail-card {
          background: #FFFFFF;
          color: #024F47;
          border: 1px solid rgba(2, 79, 71, 0.1);
          transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
        }
        .service-detail-card:hover {
          background: #024F47;
          color: #FFFFFF;
          transform: translateY(-2px);
        }
        .service-detail-card:hover .service-card-num,
        .service-detail-card:hover .service-card-title,
        .service-detail-card:hover .service-card-desc {
          color: #FFFFFF;
        }
        .service-detail-card:hover .service-card-num {
          background: rgba(251, 251, 220, 0.14);
        }
      `}</style>

      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '36px',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: '14px',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <span
              style={{
                width: '8px',
                height: '8px',
                backgroundColor: '#034F46',
                borderRadius: '2px',
                display: 'inline-block',
              }}
              aria-hidden="true"
            />
            <span
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 400,
                fontSize: '18px',
                color: '#010101',
              }}
            >
              Service Categories
            </span>
          </div>

          <h2
            id="service-catalog-heading"
            style={{
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(34px, 4.5vw, 56px)',
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: '#034F46',
              margin: 0,
            }}
          >
            Full-Spectrum Capabilities
          </h2>
        </div>

        {/* 6 Category Tabs / Cards */}
        <div
          role="tablist"
          aria-label="Service Categories"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {serviceCategories.map((cat) => {
            const isActive = cat.id === activeCategoryId;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(cat.id)}
                style={{
                  textAlign: 'left',
                  padding: '18px 20px',
                  borderRadius: '20px',
                  backgroundColor: isActive ? '#024F47' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#024F47',
                  border: isActive
                    ? '1px solid #024F47'
                    : '1px solid rgba(2, 79, 71, 0.12)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  transition: 'all 0.2s ease',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span
                    style={{
                      fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                      fontWeight: 700,
                      fontSize: '22px',
                      lineHeight: 1.2,
                    }}
                  >
                    {cat.name}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '3px 10px',
                      borderRadius: '999px',
                      width: 'fit-content',
                      backgroundColor: isActive
                        ? 'rgba(251, 251, 220, 0.16)'
                        : '#F7F6F6',
                      color: isActive ? '#FBFBDC' : '#024F47',
                    }}
                  >
                    {cat.subBrand}
                  </span>
                </div>

                <span
                  aria-label={`${cat.count} services`}
                  style={{
                    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                    fontWeight: 700,
                    fontSize: '26px',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    backgroundColor: isActive ? '#FBFBDC' : '#F7F6F6',
                    color: '#024F47',
                    flexShrink: 0,
                  }}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Services Grid */}
        <div role="tabpanel" aria-label={activeCategory.name}>
          {activeCategory.id === 'development' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {developmentServices.map((service, idx) => (
                <motion.article
                  key={service.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: (idx % 3) * 0.05 }}
                  className="service-detail-card"
                  style={{
                    borderRadius: '24px',
                    padding: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '14px',
                    boxSizing: 'border-box',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      className="service-card-num"
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontWeight: 700,
                        fontSize: '13px',
                        padding: '5px 12px',
                        borderRadius: '999px',
                        backgroundColor: '#F7F6F6',
                        color: '#024F47',
                      }}
                    >
                      {service.number}
                    </span>
                  </div>

                  <h3
                    className="service-card-title"
                    style={{
                      fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                      fontWeight: 700,
                      fontSize: '28px',
                      lineHeight: '32px',
                      margin: 0,
                      color: '#024F47',
                    }}
                  >
                    {service.title}
                  </h3>

                  <p
                    className="service-card-desc"
                    style={{
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 400,
                      fontSize: '15px',
                      lineHeight: '23px',
                      margin: 0,
                      color: '#024F47',
                      opacity: 0.9,
                    }}
                  >
                    {service.description}
                  </p>
                </motion.article>
              ))}
            </div>
          ) : (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: '36px 28px',
                border: '1px solid rgba(2, 79, 71, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '14px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '999px',
                    backgroundColor: '#024F47',
                    color: '#FBFBDC',
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  {activeCategory.subBrand}
                </span>
                <span
                  style={{
                    padding: '4px 12px',
                    borderRadius: '999px',
                    backgroundColor: '#F7F6F6',
                    color: '#024F47',
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  {activeCategory.count} Services
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                  fontWeight: 700,
                  fontSize: '32px',
                  lineHeight: 1.15,
                  color: '#024F47',
                  margin: 0,
                }}
              >
                {activeCategory.name}
              </h3>

              <p
                style={{
                  margin: 0,
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: '15px',
                  lineHeight: '24px',
                  color: '#024F47',
                  backgroundColor: '#FBFBDC',
                  padding: '8px 14px',
                  borderRadius: '10px',
                }}
              >
                {activeCategory.serviceListPlaceholder}
              </p>

              <button
                type="button"
                className="animated-btn"
                onClick={scrollToHire}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '4px',
                  gap: '4px',
                  border: '1px solid #024F47',
                  borderRadius: '999px',
                  background: 'transparent',
                  cursor: 'pointer',
                  marginTop: '6px',
                }}
              >
                <span
                  style={{
                    padding: '8px 20px',
                    backgroundColor: '#024F47',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                    fontWeight: 700,
                    fontSize: '16px',
                  }}
                >
                  Start a Project
                </span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
