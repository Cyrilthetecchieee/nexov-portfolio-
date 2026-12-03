"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { hireContent } from '@/data/site';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function HireSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(hireContent.servicesNeeded[0]);
  const [budget, setBudget] = useState(hireContent.budgetRanges[1]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback('');

    if (!name.trim()) {
      setStatus('error');
      setFeedback('Please enter your name.');
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          service,
          budget,
          message: message.trim(),
          honeypot,
          source: 'hire',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ||
          "Thank you! Your project inquiry has been received. We'll get back to you within 24 hours."
      );
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Unable to send right now. Please write directly to hello@nexov.in.');
    }
  };

  return (
    <section
      id="hire"
      aria-labelledby="hire-heading"
      style={{
        width: '100%',
        backgroundColor: '#FBFBDC',
        padding: '80px 20px 96px',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gap: '32px',
        }}
        className="grid-cols-1 lg:grid-cols-12 items-start"
      >
        {/* Left Column: Heading + Contact Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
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
                fontWeight: 500,
                fontSize: '16px',
                color: '#024F47',
              }}
            >
              {hireContent.eyebrow}
            </span>
          </div>

          <motion.h2
            id="hire-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            style={{
              margin: 0,
              fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
              fontWeight: 700,
              fontSize: 'clamp(42px, 5vw, 68px)',
              lineHeight: 1.03,
              letterSpacing: '-0.02em',
              color: '#024F47',
            }}
          >
            {hireContent.heading}
          </motion.h2>

          <p
            style={{
              margin: 0,
              fontFamily: "'Inter Tight', sans-serif",
              fontSize: '16px',
              lineHeight: '26px',
              color: '#024F47',
              maxWidth: '460px',
            }}
          >
            {hireContent.text}
          </p>

          {/* Contact Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '6px' }}>
            {hireContent.contactCards.map((card) => {
              const cardContent = (
                <div
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '20px',
                    padding: '18px 22px',
                    border: '1px solid rgba(2, 79, 71, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    boxShadow: '0 6px 18px rgba(2, 79, 71, 0.04)',
                  }}
                >
                  <div>
                    <p
                      style={{
                        margin: '0 0 2px',
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: '12px',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        color: '#688783',
                      }}
                    >
                      {card.label}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: '16px',
                        fontWeight: 600,
                        color: '#024F47',
                      }}
                    >
                      {card.value}
                    </p>
                  </div>
                  {card.href && (
                    <span
                      aria-hidden="true"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '999px',
                        backgroundColor: '#024F47',
                        color: '#FBFBDC',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '15px',
                        flexShrink: 0,
                      }}
                    >
                      →
                    </span>
                  )}
                </div>
              );

              if (!card.href) {
                return <div key={card.label}>{cardContent}</div>;
              }

              const isExternal = card.href.startsWith('http');
              return (
                <a
                  key={card.label}
                  href={card.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="animated-btn"
                  style={{ textDecoration: 'none' }}
                >
                  {cardContent}
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Column: Project Inquiry Form */}
        <div
          className="lg:col-span-7"
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '24px',
            padding: 'clamp(24px, 4vw, 40px)',
            border: '1px solid rgba(2, 79, 71, 0.12)',
            boxShadow: '0 14px 36px rgba(2, 79, 71, 0.05)',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ marginBottom: '24px' }}>
            <h3
              style={{
                margin: '0 0 6px',
                fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                fontWeight: 700,
                fontSize: '34px',
                lineHeight: 1.15,
                color: '#024F47',
              }}
            >
              {hireContent.formTitle}
            </h3>
            <p
              style={{
                margin: 0,
                fontFamily: "'Inter Tight', sans-serif",
                fontSize: '15px',
                color: '#688783',
              }}
            >
              {hireContent.formNote}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            {/* Honeypot spam protection */}
            <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
              <label htmlFor="hire-website">Website</label>
              <input
                id="hire-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="hire-name"
                  style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
                >
                  Your Name *
                </label>
                <input
                  id="hire-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="hire-email"
                  style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
                >
                  Email Address *
                </label>
                <input
                  id="hire-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  style={inputStyle}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="hire-company"
                  style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
                >
                  Company / Project Name
                </label>
                <input
                  id="hire-company"
                  name="company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company or project"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label
                  htmlFor="hire-service"
                  style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
                >
                  Service Needed
                </label>
                <select
                  id="hire-service"
                  name="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  style={inputStyle}
                >
                  {hireContent.servicesNeeded.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Budget Range Single Choice */}
            <fieldset style={{ border: 'none', margin: 0, padding: 0 }}>
              <legend
                style={{
                  fontFamily: "'Inter Tight', sans-serif",
                  fontWeight: 600,
                  fontSize: '14px',
                  color: '#024F47',
                  marginBottom: '8px',
                }}
              >
                Budget Range
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {hireContent.budgetRanges.map((range) => {
                  const selected = budget === range;
                  return (
                    <label
                      key={range}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '10px 12px',
                        borderRadius: '14px',
                        backgroundColor: selected ? '#024F47' : '#F7F6F6',
                        color: selected ? '#FFFFFF' : '#024F47',
                        border: selected
                          ? '1px solid #024F47'
                          : '1px solid rgba(2, 79, 71, 0.12)',
                        fontFamily: "'Inter Tight', sans-serif",
                        fontSize: '14px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <input
                        type="radio"
                        name="budget"
                        value={range}
                        checked={selected}
                        onChange={() => setBudget(range)}
                        style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
                      />
                      <span>{range}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Message */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label
                htmlFor="hire-message"
                style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
              >
                Tell us about your project
              </label>
              <textarea
                id="hire-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your goals, timeline, and what you'd like to build..."
                style={{ ...inputStyle, resize: 'vertical', minHeight: '110px' }}
              />
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  padding: '12px 16px',
                  borderRadius: '14px',
                  fontFamily: "'Inter Tight', sans-serif",
                  fontSize: '14px',
                  fontWeight: 500,
                  backgroundColor: status === 'error' ? '#FEF2F2' : '#E8F4F1',
                  color: status === 'error' ? '#991B1B' : '#024F47',
                  border:
                    status === 'error'
                      ? '1px solid rgba(153, 27, 27, 0.2)'
                      : '1px solid rgba(2, 79, 71, 0.2)',
                }}
              >
                {feedback}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={status === 'loading'}
                className="animated-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '5px',
                  gap: '6px',
                  border: '1.5px solid #024F47',
                  borderRadius: '999px',
                  backgroundColor: 'transparent',
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                  opacity: status === 'loading' ? 0.7 : 1,
                }}
              >
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: '#024F47',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  aria-hidden="true"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path d="M6 5L13 12L6 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                    <path d="M13 5L20 12L13 19" stroke="white" strokeWidth="2.5" strokeLinecap="square" strokeDasharray="4 5" />
                  </svg>
                </span>
                <span
                  style={{
                    height: '44px',
                    padding: '0 26px',
                    borderRadius: '999px',
                    backgroundColor: '#024F47',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    fontFamily: "'Goudy Old Style', 'Goudy Bookletter 1911', serif",
                    fontWeight: 700,
                    fontSize: '19px',
                  }}
                >
                  {status === 'loading' ? 'Sending...' : hireContent.submitLabel}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  boxSizing: 'border-box',
  padding: '12px 14px',
  borderRadius: '14px',
  border: '1px solid rgba(2, 79, 71, 0.2)',
  backgroundColor: '#FAFBDD',
  fontFamily: "'Inter Tight', sans-serif",
  fontSize: '15px',
  color: '#024F47',
};
