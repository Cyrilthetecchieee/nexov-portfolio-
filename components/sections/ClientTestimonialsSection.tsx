"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { testimonials } from '@/data/testimonials';

export default function ClientTestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="client-testimonials-heading"
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
        padding: '48px 20px 80px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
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
                backgroundColor: '#024F47',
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
                color: '#010000',
              }}
            >
              Testimonials
            </span>
          </div>

          <h2
            id="client-testimonials-heading"
            style={{
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(36px, 5vw, 68px)',
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: '#024F47',
              margin: 0,
            }}
          >
            Trusted by Client Partners
          </h2>
        </div>

        {/* 4 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '24px',
                padding: '32px',
                border: '1px solid rgba(2, 79, 71, 0.1)',
                boxShadow: '0 8px 24px rgba(2, 79, 71, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                {/* Top row: Category + Stars */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      padding: '5px 12px',
                      borderRadius: '999px',
                      backgroundColor: '#F7F6F6',
                      color: '#024F47',
                      fontFamily: "'Inter Tight', sans-serif",
                      fontWeight: 600,
                      fontSize: '13px',
                    }}
                  >
                    {item.category}
                  </span>

                  <span
                    aria-label={`${item.rating} out of 5 stars`}
                    style={{
                      color: '#024F47',
                      fontSize: '16px',
                      letterSpacing: '2px',
                      fontWeight: 700,
                    }}
                  >
                    {'★'.repeat(item.rating)}
                  </span>
                </div>

                {/* Quote */}
                <blockquote
                  style={{
                    margin: 0,
                    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                    fontSize: '23px',
                    lineHeight: '32px',
                    color: '#024F47',
                  }}
                >
                  “{item.quote}”
                </blockquote>
              </div>

              {/* Author + Linked Project */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(2, 79, 71, 0.08)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    aria-hidden="true"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '999px',
                      backgroundColor: '#024F47',
                      color: '#FBFBDC',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                      fontWeight: 700,
                      fontSize: '17px',
                      flexShrink: 0,
                    }}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "'Inter Tight', sans-serif",
                        fontWeight: 600,
                        fontSize: '16px',
                        color: '#024F47',
                      }}
                    >
                      {item.name}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: '13px',
                        color: '#688783',
                      }}
                    >
                      {item.roleCompany}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/works/${item.projectSlug}`}
                  style={{
                    fontFamily: "'Inter Tight', sans-serif",
                    fontWeight: 600,
                    fontSize: '13px',
                    color: '#024F47',
                    backgroundColor: '#FBFBDC',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: '1px solid rgba(2, 79, 71, 0.16)',
                    textDecoration: 'none',
                  }}
                >
                  {item.projectTitle} →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
