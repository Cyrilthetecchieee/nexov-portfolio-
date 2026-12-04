'use client';

import React from 'react';
import { stackTools } from '@/data/tools';
import TechLogoIcon from '@/components/ui/TechLogoIcon';

/**
 * Legacy-compatible Technology Orbit showcase updated to the current stackTools schema.
 */
export default function Testimonials() {
  const featured = stackTools.slice(0, 9);

  return (
    <section
      aria-label="Core Technology Highlights"
      className="py-16 px-5 md:px-8"
      style={{ backgroundColor: 'var(--emerald-deep)', color: 'var(--cream)' }}
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 sm:grid-cols-3 gap-4">
        {featured.map((tool) => (
          <div
            key={tool.id}
            className="rounded-2xl p-5 flex items-center gap-4"
            style={{
              backgroundColor: 'var(--emerald-void)',
              border: '1px solid var(--gold-border)',
            }}
          >
            <span style={{ color: 'var(--gold-bright)' }}>
              <TechLogoIcon nameOrId={tool.id} size={24} />
            </span>
            <div>
              <h3 className="font-display m-0 text-[20px] font-semibold" style={{ color: 'var(--cream)' }}>
                {tool.name}
              </h3>
              <p className="m-0 text-[13px]" style={{ color: 'var(--cream-soft)' }}>
                {tool.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
