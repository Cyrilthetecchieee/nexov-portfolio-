I have completed Step 1 (INSPECT) across 1440px, 768px, and 375px viewports on http://localhost:3000 and prepared Step 2 (PLAN) for your      
  approval.
  ──────
  1. Site Inspection Summary
  Viewport Metrics (Current State)

  • 1440px: 14,437px total height, 0px horizontal overflow.
  • 768px: 17,767px total height, 0px horizontal overflow.
  • 375px: 24,318px total height, 0px horizontal overflow.
  • Global Clutter Observed:
      • Custom cursor dot & ring (components/layout/CustomCursorAndEffects.tsx) + magnetic wrappers (components/ui/MagneticButton.tsx).
      • Right-edge floating side-dot pill (Section quick navigation) overlapping hero cards, work cards, ecosystem cards, FAQ items, and        
      footer links across viewports.
      • Gold ember particle canvases (components/ui/GoldParticlesCanvas.tsx) and stray floating rotated squares/circles.
      • Rotated square diamond bullets before nav links (components/layout/InnerHeader.tsx) and footer links
      (components/templates/smm-agency-landing-page-growlio/Footer Growlio.tsx).
      • Next.js dev indicator (N badge) visible in bottom-left (next.config.mjs).
      • Unused dependency framer-motion in package.json and render-blocking CDN GSAP <Script> tags in app/layout.tsx.
  Section-by-Section Audit (1440px Measured)

   #  │ Section                                                   │ Height │ Box Count       │ What Feels Cluttered / Static / Redundant        
  ────┼───────────────────────────────────────────────────────────┼────────┼─────────────────┼───────────────────────────────────────────────   
   —  │ Navigation (components/layout/InnerHeader.tsx)            │ Fixed  │ —               │ Full-width bar instead of centered floating      
      │                                                           │        │                 │ glass pill after 80px; square diamond bullets    
      │                                                           │        │                 │ before every link.
   1  │ Hero (#home,                                              │ 605px  │ 7               │ Mock SaaS dashboard card (NEXOV STUDIO, bar      
      │ components/templates/smm-agency-landing-page-growlio/Head │        │                 │ chart, nested cards) + particle canvas +
      │ er Growlio.tsx)                                           │        │                 │ stray shapes + tech-stack marquee immediately    
      │                                                           │        │                 │ below.
   2  │ About (#about,                                            │ 440px  │ 1 + marquee     │ Cramped tech-stack marquee bar at top; static    
      │ components/templates/smm-agency-landing-page-growlio/Abou │        │                 │ split text without scroll-scrubbed reveal or     
      │ t Us Growlio.tsx)                                         │        │                 │ mono key facts.
   3  │ Stats (Key Metrics, components/sections/StatsSection.tsx) │ 196px  │ 4               │ Four bordered tilt boxes; disconnected from      
      │                                                           │        │                 │ the growth timeline below it.
   4  │ Timeline (#experience,                                    │ 480px  │ 5               │ 5 bordered phase cards (>4 boxes) beneath a      
      │ components/sections/TimelineSection.tsx)                  │        │                 │ static rail.
   5  │ Capabilities (#services,                                  │ 1366px │ 10              │ Giant 9-card bento grid on cream surface (>4     
      │ components/sections/ServiceCatalogSection.tsx)            │        │                 │ boxes); duplicates Craft Pillars right below.    
   6  │ Craft Pillars (#pillars,                                  │ 737px  │ 9               │ Duplicate services section with 5 bordered       
      │ components/templates/smm-agency-landing-page-growlio/Our  │        │                 │ tab boxes + right tilt card + nested metric      
      │ Services Growlio.tsx)                                     │        │                 │ boxes.
   7  │ Our Work (#works,                                         │ 893px  │ 48              │ Horizontal drag track with nested sub-boxes      
      │ components/templates/smm-agency-landing-page-growlio/Case │        │                 │ inside cards; duplicates Selected Works right    
      │  Studies Growlio.tsx)                                     │        │                 │ below.
   8  │ Selected Works (#selected-works,                          │ 1796px │ 47              │ Redundant 8-card filterable grid duplicating     
      │ components/sections/ProjectsGridSection.tsx)              │        │                 │ all 8 projects from #works.
   9  │ Why Nexov (#why-nexov,                                    │ 752px  │ 3               │ Overlapping manifesto/approach content with      
      │ components/templates/smm-agency-landing-page-growlio/Why  │        │                 │ left tilt card + 5 rows.
      │ Choose Us Growlio.tsx)                                    │        │                 │
   10 │ Process (#process,                                        │ 2114px │ 12              │ Massive empty emerald gap below the pinned       
      │ components/templates/smm-agency-landing-page-growlio/Our  │        │                 │ panel; 4 bordered step tabs + 4 deliverable      
      │ Process Growlio.tsx)                                      │        │                 │ sub-boxes.
   11 │ Ecosystem (#ecosystem,                                    │ 656px  │ 8               │ 4 bordered arm cards with nested pill chips.     
      │ components/templates/smm-agency-landing-page-growlio/Pric │        │                 │
      │ ing Growlio.tsx)                                          │        │                 │
   12 │ Testimonials (#testimonials,                              │ 733px  │ 6               │ Quote card + 4 stacked bordered selector
      │ components/sections/ClientTestimonialsSection.tsx)        │        │                 │ boxes on the right.
   13 │ Tech Stack (#stack,                                       │ 1209px │ 27 + 2 marquees │ 25 bordered glass tiles + spotlight bar + 2      
      │ components/sections/ToolsChipGridSection.tsx)             │        │                 │ duplicate bottom marquees.
   14 │ FAQ (#faq,                                                │ 599px  │ 6               │ 5 bordered accordion boxes (>4 boxes).
      │ components/templates/smm-agency-landing-page-growlio/FAQ  │        │                 │
      │ Growlio.tsx)                                              │        │                 │
   15 │ Hire / Brief (#hire, components/sections/HireSection.tsx) │ 949px  │ 15              │ 6 bordered service boxes + 2 panels +
      │                                                           │        │                 │ budget/timeline sub-boxes + particles.
   —  │ Footer (#contact,                                         │ 914px  │ 1 + eyes        │ Mouse-tracking cartoon eyes clash with luxury    
      │ components/templates/smm-agency-landing-page-growlio/Foot │        │                 │ engineering aesthetic; diamond bullets on        
      │ er Growlio.tsx)                                           │        │                 │ links.
  ──────
  2. Elevation Plan (Before → After)

  Architecture, Tokens & Motion Engine

  • Design Tokens (app/globals.css): Establish the exact Engineered Luxury palette (--bg: #134F42, --bg-deep: #0D3A30, --bg-ink: #0A2E26, --    
  gold: #D4AF5A, --gold-light: #E8C878, --bronze: #9A7340, --ivory: #F3EFC8, --ivory-70, --ivory-12), fluid clamp() typography scale,
  next/font/google (Cormorant Garamond, Cinzel, Manrope, JetBrains Mono) with zero layout shift, 12-column 1280px grid, 8px spacing scale,      
  global 3% film grain, and subtle 64px blueprint grid utility for technical sections.
  • Hard Removals: Delete custom cursor code/CSS, side dot nav pill, GoldParticlesCanvas, MagneticWrap pull wrappers, stray squares/dots,       
  diamond link bullets, hero/stack marquees, duplicate sections (#pillars, #works duplicate, #why-nexov bloat, etc.), unused framer-motion,     
  and set devIndicators: false in next.config.mjs.
  • Libraries:
      • Add lenis (smooth scroll, lerp: 0.1, synced to GSAP ScrollTrigger).
      • Add gsap (client-only ESM import with ScrollTrigger instead of render-blocking CDN scripts).
      • Remove framer-motion.
  • Shared Motion Engine: Top 2px gold scroll-progress bar, unified [data-reveal], [data-split], and [data-draw] GSAP ScrollTrigger observers   
  (fire once at 85% viewport, transform/opacity only), continuous emerald shade blending across sections, View Transitions API emerald
  curtain wipe with centered gold Nexov mark on route changes, and complete prefers-reduced-motion bypass (static/fade only).

  Tech Stack Section Choice: Option (B) — Tabbed Console

  • Why (B) over (A): You have 25 production technologies across 5–6 domains (Design, Frontend, Backend, Mobile, Cloud & Database), each with   
  a monochrome SVG icon and one-line architectural summary (data/tools.ts). A tabbed technical console over the faint 64px blueprint grid       
  keeps every tool crisp, readable, and keyboard-accessible on 1440px, 768px, and 375px without orbital text collision or cramped rings,        
  while embodying the "engineering lab" aesthetic.

  Section-by-Section Plan (Preserving All Content, ≤ 4 Boxes/Section)

  1. 5.1 Navigation
      • Before: Full-width sticky bar with diamond bullets.
      • After: Transparent at top; morphs after 80px scroll into a centered floating glass pill (backdrop-blur 16px, bg rgba(10,46,38,.5),      
      1px ivory-12 border); hides on scroll down / reveals on scroll up; sliding gold active-section underline; "Start a Project" button with   
      gold fill sweep + 4px sliding arrow; full-screen emerald mobile overlay with staggered serif links.
  2. 5.2 Hero
      • Before: Split hero with mock SaaS dashboard card, particle canvas, floating shapes, and bottom tech marquee.
      • After: Left: mono tag FULL-STACK DIGITAL ENGINEERING & DESIGN, line-masked serif headline "We Build Digital Experiences" (96–144px      
      fluid, italic gold Experiences), subheading, and two CTA buttons. Right: ONE signature interactive layered-SVG Nexov knot ribbon visual   
      whose strands draw themselves in, breathe with a moving gold specular highlight, and rotate slightly with scroll (zero mock cards).       
      Bottom: slim hairline-divided row of the 3 service ratings (4.9, 4.8, 4.9) + animated vertical-line "Scroll" cue. On scroll, headline     
      gently scales down/fades while the knot shifts smoothly.
  3. 5.3 About / Manifesto (incorporating Studio Arms & Principles cleanly)
      • Before: Static split about block + tech marquee + separate #why-nexov & #ecosystem card blocks.
      • After: Scroll-scrubbed manifesto statement where each word lights from 20% to 100% ivory as you scroll, paired with mono key facts      
      (EST. 2023 · COIMBATORE, INDIA · 200+ PROJECTS) and a hairline-separated index of the 4 Nexov arms (Nexov, Nexov Labs, Nexov Studio,      
      Nexov Digital) + core principles—zero bordered boxes.
  4. 5.4 Services / Capabilities (unifying #services + #pillars)
      • Before: Two separate boxed sections (9-card bento grid + 5-card split tabs = 19 boxes).
      • After: Single interactive numbered index list (01–09 / 01–06 grouped cleanly with hairlines, 0 boxes). Hover/tap/keyboard expands       
      accordion row with description + 3 deliverable chips, shifting title right in gold. Desktop sticky right preview panel cross-fades a      
      custom animated architectural SVG diagram for the active discipline.
  5. 5.5 Selected Works (unifying #works + #selected-works)
      • Before: Redundant horizontal drag carousel + 8-card cream grid (95 total sub-boxes).
      • After: "Selected Works" title pins & scales, handing over on >=768px to a ScrollTrigger-pinned horizontal-scroll gallery (mobile        
      <768px uses a swipeable snap carousel with zero pinning). Each full-bleed panel features slow-zoom visual, mono number (01–08), serif     
      title, category · year · client, hover "View Case Study →" reveal, plus live "03 / 08" counter and gold progress line. All
      /works/[slug] case study routes stay intact and upgraded to the new token system.
  6. 5.6 Tech Stack (Option B: Tabbed Console)
      • Before: 25 bordered tiles + 2 opposing marquees.
      • After: Blueprint-grid technical console with keyboard-accessible tabs (Design, Frontend, Backend, Mobile, Cloud & DB). Active tab       
      staggers in tools as ivory monochrome SVG logos + name + one-line summary separated by hairlines (logos illuminate gold on hover). Zero   
      marquees.
  7. 5.7 Process
      • Before: Oversized 2114px section with a large blank emerald void and 12 boxes.
      • After: Sticky stacking cards (01–04: Research & Discovery, Ideation & Architecture, Design & Engineering, Launch & Growth) where each   
      glass card (<= 4 total) slides smoothly over the previous with subtle scale-down, accompanied by a filling vertical gold progress line    
      on the left. Simplified stacked cards on mobile <768px.
  8. 5.8 Stats / Impact (unifying Stats + Evolution Timeline)
      • Before: 4 bordered stat cards + 5 bordered timeline cards.
      • After: Giant tabular-numeral serif counters (200+, 30+, 3+, 98%) in one hairline-divided row (0 boxes) counting up on view, followed    
      by a single continuous gold timeline (2023 → 2026) drawn on scroll with the 5 studio milestones appearing as the line reaches them.       
  9. 5.9 Testimonials
      • Before: Quote card + 4 right-hand selector boxes.
      • After: Single large serif italic quote stage with initials avatar, name, role/company, and case study link; cross-fades every 6s with   
      a slim gold progress line, manual prev/next arrows, keyboard support, and pause on hover/focus.
  10. 5.10 Final CTA & Project Brief (preserving Build Your Brief + FAQ cleanly)
      • Before: 15-box brief builder + 6-box FAQ + particles.
      • After: Full-viewport "Let's build something extraordinary" word-by-word scroll reveal over rising soft gold radial light, primary CTA + 
      direct channels (copyable hello@nexov.in, WhatsApp, Calendly), plus a streamlined, hairline-divided 3-step Build Your Brief console       
      (and hairline-only FAQ drawer/accordion so all copy remains intact with zero box clutter).
  11. 5.11 Footer
      • Before: Tracking cartoon eyes, diamond link bullets, social pills.
      • After: Full-width NEXOV wordmark rising & unmasking on scroll, hairline-divided link columns, "Back to top" circular gold SVG scroll-   
      progress ring, and mono copyright/meta bar.

  ──────
  Ready for your approval. Please confirm if you'd like me to proceed with this plan (and let me know if you prefer FAQ kept as a minimal       
  hairline accordion before Final CTA or inside a compact drawer), and I will begin Step 3 (BUILD) starting with the design tokens, fonts,      
  and Lenis + GSAP motion engine.