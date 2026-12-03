"use client";

import React, { useState } from 'react';
import { contactPageContent } from '@/data/site';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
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

    if (!message.trim()) {
      setStatus('error');
      setFeedback('Please enter a message.');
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
          message: message.trim(),
          honeypot,
          source: 'contact',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Unable to send message. Please try again.');
        return;
      }

      setStatus('success');
      setFeedback(
        data.message ||
          "Thank you! Your message has been received. We'll get back to you within 24 hours."
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Unable to send right now. Please email hello@nexov.in directly.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label
          htmlFor="contact-name"
          style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
        >
          Your Name *
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={fieldStyle}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label
          htmlFor="contact-email"
          style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
        >
          Email Address *
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          style={fieldStyle}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label
          htmlFor="contact-message"
          style={{ fontFamily: "'Inter Tight', sans-serif", fontWeight: 600, fontSize: '14px', color: '#024F47' }}
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          style={{ ...fieldStyle, resize: 'vertical', minHeight: '130px' }}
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
            {status === 'loading' ? 'Sending...' : contactPageContent.submitLabel}
          </span>
        </button>
      </div>
    </form>
  );
}

const fieldStyle: React.CSSProperties = {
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
