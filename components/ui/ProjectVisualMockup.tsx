'use client';

import React, { useState } from 'react';
import { ProjectItem } from '@/data/projects';

interface ProjectVisualMockupProps {
  project: ProjectItem;
  className?: string;
}

/**
 * Self-contained project visual showcase:
 * - Uses `/assets/work/<slug>.webp` if `screenshotPath` is provided and loads cleanly
 * - Otherwise renders a bespoke interactive UI/brand/mobile SVG+CSS mockup in the Nexov palette
 */
export default function ProjectVisualMockup({ project, className = '' }: ProjectVisualMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotPath && !imgFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <img
          src={project.screenshotPath}
          alt={`${project.title} — ${project.category} showcase for ${project.client}`}
          width={800}
          height={500}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none ${className}`}
      style={{
        background: 'linear-gradient(145deg, var(--emerald-deep) 0%, var(--emerald-void) 100%)',
      }}
      aria-label={`${project.title} interactive interface preview`}
    >
      {/* Subtle radial gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(207, 162, 76, 0.24) 0%, transparent 70%)',
        }}
      />

      {project.visualType === 'dashboard' && <DashboardMockup />}
      {project.visualType === 'ecommerce-platform' && <EcommercePlatformMockup />}
      {project.visualType === 'fitness-mobile' && <FitnessMobileMockup />}
      {project.visualType === 'brand-board' && <BrandBoardMockup />}
      {project.visualType === 'agency-web' && <AgencyWebMockup />}
      {project.visualType === 'wallet-mobile' && <WalletMobileMockup />}
      {project.visualType === 'fashion-store' && <FashionStoreMockup />}
      {project.visualType === 'identity-grid' && <IdentityGridMockup />}
    </div>
  );
}

function BrowserFrame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div
      className="h-full w-full rounded-xl overflow-hidden flex flex-col"
      style={{
        backgroundColor: 'rgba(1, 38, 34, 0.92)',
        border: '1px solid rgba(207, 162, 76, 0.32)',
        boxShadow: '0 16px 36px rgba(1, 22, 19, 0.5)',
      }}
    >
      <div
        className="flex items-center gap-2 px-3 py-2 border-b"
        style={{ borderColor: 'rgba(251, 251, 220, 0.12)', backgroundColor: 'rgba(2, 79, 71, 0.45)' }}
      >
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#E4C472' }} />
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: 'rgba(251, 251, 220, 0.55)' }} />
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: '#0A6A60' }} />
        </div>
        <div
          className="ml-2 flex-1 rounded-full px-2.5 py-0.5 text-[9px] font-medium truncate"
          style={{
            backgroundColor: 'rgba(1, 38, 34, 0.7)',
            color: 'rgba(251, 251, 220, 0.72)',
            border: '1px solid rgba(251, 251, 220, 0.08)',
          }}
        >
          {url}
        </div>
      </div>
      <div className="flex-1 p-3 overflow-hidden">{children}</div>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="h-full w-full p-3.5">
      <BrowserFrame url="app.designflow.io/telemetry">
        <div className="h-full grid grid-cols-12 gap-2.5">
          {/* Sidebar */}
          <div
            className="col-span-3 rounded-lg p-2 flex flex-col justify-between"
            style={{ backgroundColor: 'rgba(2, 79, 71, 0.52)', border: '1px solid rgba(251, 251, 220, 0.1)' }}
          >
            <div className="flex flex-col gap-1.5">
              <div className="h-2.5 w-10 rounded-full" style={{ backgroundColor: '#E4C472' }} />
              <div className="h-1.5 w-full rounded-full mt-1" style={{ backgroundColor: 'rgba(251, 251, 220, 0.7)' }} />
              <div className="h-1.5 w-4/5 rounded-full" style={{ backgroundColor: 'rgba(251, 251, 220, 0.28)' }} />
              <div className="h-1.5 w-3/4 rounded-full" style={{ backgroundColor: 'rgba(251, 251, 220, 0.28)' }} />
              <div className="h-1.5 w-4/5 rounded-full" style={{ backgroundColor: 'rgba(251, 251, 220, 0.28)' }} />
            </div>
            <div className="rounded-md p-1.5" style={{ backgroundColor: 'rgba(207, 162, 76, 0.16)' }}>
              <div className="h-1.5 w-8 rounded-full" style={{ backgroundColor: '#E4C472' }} />
            </div>
          </div>

          {/* Main Workspace */}
          <div className="col-span-9 flex flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Velocity', val: '+42%' },
                { label: 'QA Pass', val: '99.4%' },
                { label: 'Tokens', val: '184' },
              ].map((kpi, idx) => (
                <div
                  key={kpi.label}
                  className="rounded-lg p-2"
                  style={{
                    backgroundColor: idx === 0 ? 'rgba(207, 162, 76, 0.16)' : 'rgba(251, 251, 220, 0.06)',
                    border: idx === 0 ? '1px solid rgba(228, 196, 114, 0.4)' : '1px solid rgba(251, 251, 220, 0.1)',
                  }}
                >
                  <div className="text-[8px] uppercase tracking-wider" style={{ color: 'rgba(251, 251, 220, 0.68)' }}>
                    {kpi.label}
                  </div>
                  <div className="text-[12px] font-bold mt-0.5" style={{ color: idx === 0 ? '#E4C472' : '#FBFBDC' }}>
                    {kpi.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Chart Card */}
            <div
              className="flex-1 rounded-lg p-2.5 flex flex-col justify-between"
              style={{ backgroundColor: 'rgba(251, 251, 220, 0.05)', border: '1px solid rgba(251, 251, 220, 0.1)' }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-semibold" style={{ color: '#FBFBDC' }}>
                  Sprint Readiness
                </span>
                <span className="text-[8px] px-1.5 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(207, 162, 76, 0.2)', color: '#E4C472' }}>
                  Live
                </span>
              </div>
              <svg viewBox="0 0 220 62" className="w-full h-12 overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="df-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#CFA24C" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#CFA24C" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 48 C30 42, 50 26, 78 30 C105 34, 125 14, 154 18 C178 21, 196 8, 220 6 L220 62 L0 62 Z"
                  fill="url(#df-fill)"
                />
                <path
                  d="M0 48 C30 42, 50 26, 78 30 C105 34, 125 14, 154 18 C178 21, 196 8, 220 6"
                  fill="none"
                  stroke="#E4C472"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="154" cy="18" r="3.5" fill="#FBFBDC" stroke="#CFA24C" strokeWidth="1.5" />
                <circle cx="220" cy="6" r="3.5" fill="#E4C472" />
              </svg>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function EcommercePlatformMockup() {
  return (
    <div className="h-full w-full p-3.5">
      <BrowserFrame url="shopnexov.retailx.com">
        <div className="h-full flex flex-col gap-2">
          <div
            className="rounded-lg px-3 py-2 flex items-center justify-between"
            style={{
              background: 'linear-gradient(120deg, rgba(2, 79, 71, 0.85), rgba(10, 106, 96, 0.45))',
              border: '1px solid rgba(207, 162, 76, 0.35)',
            }}
          >
            <div>
              <div className="text-[8px] uppercase tracking-widest" style={{ color: '#E4C472' }}>
                Drop 04 · Edge Sync
              </div>
              <div className="text-[11px] font-bold" style={{ color: '#FBFBDC' }}>
                3x Conversion Architecture
              </div>
            </div>
            <span
              className="rounded-full px-2.5 py-1 text-[9px] font-bold"
              style={{ backgroundColor: '#E4C472', color: '#012622' }}
            >
              Checkout
            </span>
          </div>

          <div className="flex-1 grid grid-cols-3 gap-2">
            {[
              { title: 'Studio Kit', price: '$148' },
              { title: 'Field Pack', price: '$210' },
              { title: 'Desk Set', price: '$96' },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="rounded-lg p-2 flex flex-col justify-between"
                style={{
                  backgroundColor: 'rgba(251, 251, 220, 0.06)',
                  border: '1px solid rgba(251, 251, 220, 0.12)',
                }}
              >
                <div
                  className="h-10 rounded-md flex items-center justify-center"
                  style={{
                    background:
                      idx === 1
                        ? 'linear-gradient(135deg, rgba(207, 162, 76, 0.28), rgba(2, 79, 71, 0.7))'
                        : 'rgba(2, 79, 71, 0.6)',
                  }}
                >
                  <div
                    className="h-5 w-5 rounded-md rotate-12"
                    style={{ border: '1.5px solid #E4C472', backgroundColor: 'rgba(251, 251, 220, 0.12)' }}
                  />
                </div>
                <div className="flex items-center justify-between gap-1 pt-1">
                  <span className="text-[8px] font-semibold truncate" style={{ color: '#FBFBDC' }}>
                    {item.title}
                  </span>
                  <span className="text-[8px] font-bold" style={{ color: '#E4C472' }}>
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function FitnessMobileMockup() {
  return (
    <div className="h-full w-full p-3.5 flex items-center justify-center gap-3">
      {/* Phone Frame */}
      <div
        className="h-full w-[132px] rounded-[22px] p-2 flex flex-col gap-2"
        style={{
          backgroundColor: '#012622',
          border: '2px solid rgba(207, 162, 76, 0.55)',
          boxShadow: '0 14px 32px rgba(0, 0, 0, 0.45)',
        }}
      >
        <div className="h-1 w-9 rounded-full mx-auto" style={{ backgroundColor: 'rgba(251, 251, 220, 0.28)' }} />
        <div className="flex items-center justify-center py-1">
          <svg width="62" height="62" viewBox="0 0 64 64" aria-hidden="true">
            <circle cx="32" cy="32" r="26" stroke="rgba(251,251,220,0.14)" strokeWidth="5" fill="none" />
            <circle
              cx="32"
              cy="32"
              r="26"
              stroke="#E4C472"
              strokeWidth="5"
              strokeDasharray="132 165"
              strokeLinecap="round"
              fill="none"
              transform="rotate(-90 32 32)"
            />
            <circle
              cx="32"
              cy="32"
              r="18"
              stroke="#0A6A60"
              strokeWidth="4.5"
              strokeDasharray="92 115"
              strokeLinecap="round"
              fill="none"
              transform="rotate(-90 32 32)"
            />
            <text x="32" y="35" textAnchor="middle" fill="#FBFBDC" fontSize="11" fontWeight="700">
              84%
            </text>
          </svg>
        </div>
        <div className="flex flex-col gap-1.5 mt-auto">
          {['Zone 4 Tempo · 38m', 'Offline Sync Ready'].map((row) => (
            <div
              key={row}
              className="rounded-lg px-2 py-1 text-[8px] font-semibold truncate"
              style={{ backgroundColor: 'rgba(2, 79, 71, 0.75)', color: '#FBFBDC', border: '1px solid rgba(207,162,76,0.22)' }}
            >
              {row}
            </div>
          ))}
        </div>
      </div>

      {/* Companion Metric Cards */}
      <div className="hidden sm:flex flex-col gap-2 w-28">
        <div className="rounded-xl p-2.5" style={{ backgroundColor: 'rgba(251, 251, 220, 0.08)', border: '1px solid rgba(251, 251, 220, 0.14)' }}>
          <div className="text-[8px] uppercase tracking-wider" style={{ color: '#E4C472' }}>
            Downloads
          </div>
          <div className="text-[14px] font-bold" style={{ color: '#FBFBDC' }}>
            50,000+
          </div>
        </div>
        <div className="rounded-xl p-2.5" style={{ backgroundColor: '#FBFBDC', color: '#012622' }}>
          <div className="text-[8px] uppercase tracking-wider font-bold" style={{ color: '#A68542' }}>
            Rating
          </div>
          <div className="text-[14px] font-bold">4.9 ★</div>
        </div>
      </div>
    </div>
  );
}

function BrandBoardMockup() {
  return (
    <div className="h-full w-full p-3.5 grid grid-cols-12 gap-2.5">
      <div
        className="col-span-7 rounded-xl p-3 flex flex-col justify-between"
        style={{ backgroundColor: '#FBFBDC', color: '#012622' }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[8px] uppercase tracking-[0.16em] font-bold" style={{ color: '#A68542' }}>
            Monogram 04
          </span>
          <span className="text-[8px] font-semibold">Aa Bb Cc</span>
        </div>
        <div className="flex items-center justify-center my-auto">
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <rect x="8" y="8" width="48" height="48" rx="14" stroke="#024F47" strokeWidth="2.2" />
            <circle cx="32" cy="32" r="14" stroke="#CFA24C" strokeWidth="2.2" />
            <path d="M22 32L32 22L42 32L32 42L22 32Z" fill="#024F47" />
          </svg>
        </div>
        <div className="font-display text-[15px] font-bold tracking-tight leading-none">
          Lumina Editorial
        </div>
      </div>

      <div className="col-span-5 flex flex-col gap-2">
        {[
          { hex: '#024F47', name: 'Emerald' },
          { hex: '#CFA24C', name: 'Gold' },
          { hex: '#FBFBDC', name: 'Cream' },
        ].map((sw) => (
          <div
            key={sw.hex}
            className="flex-1 rounded-xl p-2 flex items-center gap-2"
            style={{ backgroundColor: 'rgba(251, 251, 220, 0.08)', border: '1px solid rgba(251, 251, 220, 0.14)' }}
          >
            <span
              className="h-6 w-6 rounded-md shrink-0"
              style={{ backgroundColor: sw.hex, border: '1px solid rgba(251,251,220,0.25)' }}
            />
            <div className="min-w-0">
              <div className="text-[9px] font-bold truncate" style={{ color: '#FBFBDC' }}>
                {sw.name}
              </div>
              <div className="text-[8px]" style={{ color: '#E4C472' }}>
                {sw.hex}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgencyWebMockup() {
  return (
    <div className="h-full w-full p-3.5">
      <BrowserFrame url="https://nexov.in">
        <div className="h-full flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between">
            <span className="font-wordmark text-[10px] tracking-[0.2em]" style={{ color: '#E4C472' }}>
              NEXOV
            </span>
            <span className="text-[8px] px-2 py-0.5 rounded-full" style={{ backgroundColor: '#E4C472', color: '#012622', fontWeight: 700 }}>
              60FPS Motion
            </span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 items-center flex-1">
            <div className="col-span-7 flex flex-col gap-1.5">
              <div className="font-display text-[17px] leading-[1.05] font-semibold" style={{ color: '#FBFBDC' }}>
                Digital <em style={{ color: '#E4C472' }}>Experiences</em>
              </div>
              <div className="h-1.5 w-4/5 rounded-full" style={{ backgroundColor: 'rgba(251, 251, 220, 0.35)' }} />
              <div className="h-1.5 w-3/5 rounded-full" style={{ backgroundColor: 'rgba(251, 251, 220, 0.2)' }} />
            </div>
            <div
              className="col-span-5 h-full rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(207, 162, 76, 0.2), rgba(2, 79, 71, 0.7))', border: '1px solid rgba(207, 162, 76, 0.4)' }}
            >
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <path d="M18 2L34 18L18 34L2 18L18 2Z" stroke="#CFA24C" strokeWidth="1.8" />
                <path d="M11 11L25 25" stroke="#FBFBDC" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M25 11L11 25" stroke="#E4C472" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function WalletMobileMockup() {
  return (
    <div className="h-full w-full p-3.5 flex items-center justify-center gap-3">
      <div
        className="h-full w-[148px] rounded-[22px] p-2.5 flex flex-col gap-2"
        style={{
          backgroundColor: '#012622',
          border: '2px solid rgba(207, 162, 76, 0.5)',
        }}
      >
        <div
          className="rounded-xl p-2.5"
          style={{
            background: 'linear-gradient(135deg, #E4C472 0%, #CFA24C 60%, #A68542 100%)',
            color: '#012622',
          }}
        >
          <div className="text-[8px] font-bold uppercase tracking-wider">PayEase Vault</div>
          <div className="text-[15px] font-extrabold mt-0.5">$24,890.00</div>
        </div>
        <div className="flex flex-col gap-1.5 mt-auto">
          {[
            { name: 'Instant Settle', amt: '+$1,240' },
            { name: 'Merchant API', amt: 'Verified' },
          ].map((tx) => (
            <div
              key={tx.name}
              className="rounded-lg px-2 py-1.5 flex items-center justify-between text-[8px]"
              style={{ backgroundColor: 'rgba(251, 251, 220, 0.08)', color: '#FBFBDC' }}
            >
              <span>{tx.name}</span>
              <span style={{ color: '#E4C472', fontWeight: 700 }}>{tx.amt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FashionStoreMockup() {
  return (
    <div className="h-full w-full p-3.5">
      <BrowserFrame url="stylevault.store/lookbook">
        <div className="h-full grid grid-cols-12 gap-2.5">
          <div
            className="col-span-5 rounded-lg p-2.5 flex flex-col justify-between"
            style={{ backgroundColor: '#FBFBDC', color: '#012622' }}
          >
            <span className="text-[8px] font-bold uppercase tracking-wider" style={{ color: '#A68542' }}>
              Capsule 07
            </span>
            <div className="my-auto flex flex-col items-center">
              <div className="h-10 w-8 rounded-t-xl" style={{ backgroundColor: '#024F47' }} />
              <div className="h-1.5 w-10 rounded-full mt-1" style={{ backgroundColor: '#CFA24C' }} />
            </div>
            <span className="text-[9px] font-bold">Tailored Fit</span>
          </div>
          <div className="col-span-7 flex flex-col gap-2">
            <div
              className="flex-1 rounded-lg p-2 flex flex-col justify-between"
              style={{ backgroundColor: 'rgba(2, 79, 71, 0.65)', border: '1px solid rgba(207, 162, 76, 0.35)' }}
            >
              <span className="text-[9px] font-semibold" style={{ color: '#FBFBDC' }}>
                Smart Size Guidance
              </span>
              <div className="flex gap-1.5">
                {['S', 'M', 'L', 'XL'].map((sz, idx) => (
                  <span
                    key={sz}
                    className="px-2 py-0.5 rounded text-[8px] font-bold"
                    style={{
                      backgroundColor: idx === 1 ? '#E4C472' : 'rgba(251, 251, 220, 0.12)',
                      color: idx === 1 ? '#012622' : '#FBFBDC',
                    }}
                  >
                    {sz}
                  </span>
                ))}
              </div>
            </div>
            <div
              className="rounded-lg px-2.5 py-1.5 flex items-center justify-between"
              style={{ backgroundColor: 'rgba(207, 162, 76, 0.18)', border: '1px solid rgba(228, 196, 114, 0.4)' }}
            >
              <span className="text-[8px] font-semibold" style={{ color: '#FBFBDC' }}>
                Lighthouse Score
              </span>
              <span className="text-[10px] font-bold" style={{ color: '#E4C472' }}>
                98 / 100
              </span>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function IdentityGridMockup() {
  return (
    <div className="h-full w-full p-3.5 grid grid-cols-3 gap-2">
      {[
        { title: 'Grid 8px', accent: true },
        { title: '120+ Icons', accent: false },
        { title: 'Tokens', accent: false },
        { title: 'Print Spec', accent: false },
        { title: 'Zenith Mark', accent: true },
        { title: 'React UI', accent: false },
      ].map((tile, idx) => (
        <div
          key={tile.title}
          className="rounded-xl p-2 flex flex-col justify-between"
          style={{
            backgroundColor: tile.accent ? 'rgba(207, 162, 76, 0.18)' : 'rgba(251, 251, 220, 0.06)',
            border: tile.accent ? '1px solid rgba(228, 196, 114, 0.45)' : '1px solid rgba(251, 251, 220, 0.12)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: tile.accent ? '#E4C472' : '#0A6A60' }} />
            <span className="text-[8px]" style={{ color: 'rgba(251, 251, 220, 0.55)' }}>
              0{idx + 1}
            </span>
          </div>
          <span className="text-[9px] font-semibold truncate" style={{ color: '#FBFBDC' }}>
            {tile.title}
          </span>
        </div>
      ))}
    </div>
  );
}
