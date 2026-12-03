"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/data/site';

/**
 * Shared top navigation bar for inner pages (/works/[slug], /contact, legal pages)
 * reusing the exact typography, colors, and dot motifs from Header Growlio.
 */
export default function InnerHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
        borderBottom: '1px solid rgba(2, 79, 71, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <nav
        aria-label="Primary Navigation"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '22px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'relative',
          boxSizing: 'border-box',
        }}
      >
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          <svg width="22" height="20" viewBox="0 0 22 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M11 0L21.3923 10L11 20L0.607696 10L11 0Z" fill="#024F47" />
            <path d="M11 4.5L16.5 10L11 15.5L5.5 10L11 4.5Z" fill="#FBFBDC" />
          </svg>
          <span
            style={{
              fontFamily: "'Inter Tight', sans-serif",
              fontWeight: 600,
              fontSize: '22px',
              textTransform: 'uppercase',
              color: '#010101',
              letterSpacing: '0.02em',
            }}
          >
            {siteConfig.logoText}
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                textDecoration: 'none',
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 500,
                fontSize: '16px',
                color: '#010101',
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#010101',
                  borderRadius: '1px',
                  display: 'inline-block',
                }}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <Link
          href={siteConfig.navCta.href}
          className="hidden md:flex items-center gap-2"
          style={{
            textDecoration: 'none',
            fontFamily: "'Inter Tight', sans-serif",
            fontWeight: 500,
            fontSize: '16px',
            color: '#010101',
          }}
        >
          <span style={{ width: '6px', height: '6px', backgroundColor: '#024F47', borderRadius: '1px', display: 'inline-block' }} aria-hidden="true" />
          <span>{siteConfig.navCta.label}</span>
          <span style={{ width: '6px', height: '6px', backgroundColor: '#024F47', borderRadius: '1px', display: 'inline-block' }} aria-hidden="true" />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            padding: '8px',
            cursor: 'pointer',
          }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#024F47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="6" x2="20" y2="6"></line>
            <line x1="4" y1="18" x2="20" y2="18"></line>
          </svg>
        </button>
      </nav>

      {isMenuOpen && (
        <div
          className="md:hidden"
          style={{
            backgroundColor: '#FBFBDC',
            borderTop: '1px solid rgba(2, 79, 71, 0.1)',
            padding: '16px 24px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                textDecoration: 'none',
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: '17px',
                fontWeight: 500,
                color: '#024F47',
              }}
            >
              <span style={{ width: '6px', height: '6px', backgroundColor: '#024F47', borderRadius: '50%' }} aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          ))}
          <Link
            href={siteConfig.navCta.href}
            onClick={() => setIsMenuOpen(false)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              textDecoration: 'none',
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: '17px',
              fontWeight: 600,
              color: '#024F47',
              marginTop: '4px',
            }}
          >
            <span>{siteConfig.navCta.label}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
