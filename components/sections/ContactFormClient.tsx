'use client';

import React, { useState } from 'react';
import { contactPageContent } from '@/data/site';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FloatingFieldProps {
  id: string;
  name: string;
  label: string;
  type?: 'text' | 'email';
  value: string;
  onChange: (val: string) => void;
  multiline?: boolean;
}

function FloatingField({ id, name, label, type = 'text', value, onChange, multiline = false }: FloatingFieldProps) {
  const [focused, setFocused] = useState(false);
  const lifted = focused || value.length > 0;

  return (
    <div className="relative pt-5">
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          top: lifted ? '0px' : '22px',
          fontSize: lifted ? '11px' : '15px',
          letterSpacing: lifted ? '0.18em' : '0.01em',
          textTransform: lifted ? 'uppercase' : 'none',
          fontFamily: lifted ? 'var(--font-mono)' : 'var(--font-body)',
          color: focused ? 'var(--gold-light)' : 'var(--ivory-70)',
        }}
      >
        {label} *
      </label>

      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={4}
          required
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent border-0 border-b py-2.5 text-[16px] outline-none resize-y min-h-[110px]"
          style={{
            borderColor: 'var(--ivory-12)',
            color: 'var(--ivory)',
            fontFamily: 'var(--font-body)',
          }}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required
          value={value}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent border-0 border-b py-2.5 text-[16px] outline-none"
          style={{
            borderColor: 'var(--ivory-12)',
            color: 'var(--ivory)',
            fontFamily: 'var(--font-body)',
          }}
        />
      )}

      {/* Gold Underline Fill on Focus */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] origin-left transition-transform duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          background: 'linear-gradient(90deg, var(--gold), var(--gold-light))',
          transform: focused ? 'scaleX(1)' : 'scaleX(0)',
        }}
      />
    </div>
  );
}

/**
 * Contact Form with Floating Labels, Gold Focus Underlines & Self-Drawing Success Checkmark
 */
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
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-7">
      <style>{`
        @keyframes nexovCheckDraw {
          from { stroke-dashoffset: 32; }
          to { stroke-dashoffset: 0; }
        }
        .nexov-check-path {
          stroke-dasharray: 32;
          stroke-dashoffset: 32;
          animation: nexovCheckDraw 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div className="sr-only" aria-hidden="true">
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

      <FloatingField id="contact-name" name="name" label="Your Name" value={name} onChange={setName} />
      <FloatingField id="contact-email" name="email" label="Email Address" type="email" value={email} onChange={setEmail} />
      <FloatingField id="contact-message" name="message" label="Message" value={message} onChange={setMessage} multiline />

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl px-4 py-3.5 text-[14px] font-medium flex items-center gap-3"
          style={{
            backgroundColor: status === 'error' ? 'rgba(220, 38, 38, 0.14)' : 'rgba(212, 175, 90, 0.12)',
            color: 'var(--ivory)',
            border: status === 'error' ? '1px solid rgba(248, 113, 113, 0.45)' : '1px solid var(--gold)',
          }}
        >
          {status === 'success' && (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="10" stroke="#D4AF5A" strokeWidth="1.5" />
              <path
                d="M7.5 12.5L10.5 15.5L16.5 9"
                stroke="#E8C878"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="nexov-check-path"
              />
            </svg>
          )}
          <span>{feedback}</span>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-gold disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span>{status === 'loading' ? 'Sending...' : contactPageContent.submitLabel}</span>
          <span className="btn-arrow" aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
