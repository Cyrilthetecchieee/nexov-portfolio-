"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { toolsStack, hardwareSetup } from '@/data/tools';

export default function ToolsChipGridSection() {
  return (
    <section
      aria-labelledby="tools-stack-heading"
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
        padding: '20px 20px 80px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        {/* Stack Icon Chip Grid */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <h3
              id="tools-stack-heading"
              style={{
                margin: 0,
                fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                fontWeight: 700,
                fontSize: '34px',
                color: '#024F47',
              }}
            >
              Tools & Stack
            </h3>
            <span
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                color: '#688783',
              }}
            >
              Production toolchain behind every build
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {toolsStack.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '20px',
                  padding: '20px 22px',
                  border: '1px solid rgba(2, 79, 71, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  boxShadow: '0 6px 20px rgba(2, 79, 71, 0.04)',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    backgroundColor: item.bg === '#FFFFFF' ? '#024F47' : item.bg,
                    color: item.bg === '#FFFFFF' ? '#FBFBDC' : item.fg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                    fontWeight: 700,
                    fontSize: '20px',
                    flexShrink: 0,
                  }}
                >
                  {item.badge}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <h4
                      style={{
                        margin: 0,
                        fontFamily: "'Inter Tight', sans-serif",
                        fontWeight: 600,
                        fontSize: '17px',
                        color: '#024F47',
                      }}
                    >
                      {item.tool}
                    </h4>
                    <span
                      style={{
                        fontFamily: "'Inter Tight', sans-serif",
                        fontWeight: 600,
                        fontSize: '11px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        padding: '3px 9px',
                        borderRadius: '999px',
                        backgroundColor: '#F7F6F6',
                        color: '#024F47',
                      }}
                    >
                      {item.type}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Inter Tight', sans-serif",
                      fontSize: '14px',
                      lineHeight: '20px',
                      color: '#024F47',
                      opacity: 0.82,
                    }}
                  >
                    {item.use}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hardware (Optional Workstation Section) */}
        <div
          style={{
            backgroundColor: '#1A1B1B',
            borderRadius: '24px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '2px',
                  backgroundColor: '#80DEBB',
                  display: 'inline-block',
                }}
                aria-hidden="true"
              />
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                  fontWeight: 700,
                  fontSize: '26px',
                  color: '#FEFFFF',
                }}
              >
                Workstation Hardware
              </h3>
            </div>
            <span
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: '13px',
                color: '#C6C6C7',
              }}
            >
              Daily development environment
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {hardwareSetup.map((hw) => (
              <div
                key={hw.id}
                style={{
                  backgroundColor: '#232525',
                  border: '1px solid rgba(251, 251, 220, 0.1)',
                  borderRadius: '16px',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 600,
                    fontSize: '16px',
                    color: '#FBFBDC',
                  }}
                >
                  {hw.name}
                </span>
                <span
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontSize: '13px',
                    lineHeight: '20px',
                    color: '#C6C6C7',
                  }}
                >
                  {hw.specs}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
