"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { timeline } from '@/data/timeline';

export default function TimelineSection() {
  return (
    <section
      id="experience"
      aria-labelledby="timeline-heading"
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
        padding: '84px 20px 40px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '48px',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            textAlign: 'center',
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
                lineHeight: '24px',
                color: '#010101',
              }}
            >
              Experience · 2023 – 2026
            </span>
          </div>

          <h2
            id="timeline-heading"
            style={{
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(36px, 5vw, 64px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#034F46',
              margin: 0,
            }}
          >
            Growth Timeline
          </h2>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative">
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '20px',
              left: '8%',
              right: '8%',
              height: '2px',
              backgroundColor: 'rgba(2, 79, 71, 0.2)',
            }}
          />
          <div className="grid grid-cols-5 gap-5 relative">
            {timeline.map((entry, idx) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '18px',
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '999px',
                    backgroundColor: idx === timeline.length - 1 ? '#024F47' : '#FFFFFF',
                    border: '2px solid #024F47',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 600,
                    fontSize: '13px',
                    color: idx === timeline.length - 1 ? '#FBFBDC' : '#024F47',
                    zIndex: 2,
                  }}
                >
                  0{idx + 1}
                </div>

                <div
                  style={{
                    width: '100%',
                    flex: 1,
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                    padding: '24px',
                    boxSizing: 'border-box',
                    border: '1px solid rgba(2, 79, 71, 0.1)',
                    boxShadow: '0 8px 24px rgba(2, 79, 71, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                      fontWeight: 700,
                      fontSize: '30px',
                      lineHeight: 1.1,
                      color: '#024F47',
                    }}
                  >
                    {entry.year}
                  </span>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 400,
                      fontSize: '15px',
                      lineHeight: '22px',
                      color: '#024F47',
                    }}
                  >
                    {entry.milestone}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="flex flex-col gap-5 lg:hidden relative pl-6">
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '12px',
              bottom: '12px',
              left: '11px',
              width: '2px',
              backgroundColor: 'rgba(2, 79, 71, 0.2)',
            }}
          />
          {timeline.map((entry, idx) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              style={{
                position: 'relative',
                backgroundColor: '#FFFFFF',
                borderRadius: '20px',
                padding: '20px 22px',
                border: '1px solid rgba(2, 79, 71, 0.1)',
                boxShadow: '0 6px 20px rgba(2, 79, 71, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-18px',
                  top: '24px',
                  width: '12px',
                  height: '12px',
                  borderRadius: '50%',
                  backgroundColor: idx === timeline.length - 1 ? '#024F47' : '#FBFBDC',
                  border: '2px solid #024F47',
                }}
              />
              <span
                style={{
                  fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                  fontWeight: 700,
                  fontSize: '28px',
                  lineHeight: 1.1,
                  color: '#024F47',
                }}
              >
                {entry.year}
              </span>
              <p
                style={{
                  margin: 0,
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 400,
                  fontSize: '15px',
                  lineHeight: '22px',
                  color: '#024F47',
                }}
              >
                {entry.milestone}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
