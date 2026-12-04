export interface TimelineEntry {
  id: string;
  phase: string;
  title: string;
  milestone: string;
}

export const timeline: TimelineEntry[] = [
  {
    id: 'phase-1',
    phase: '01 · Origin',
    title: 'Studio Craft & MVP Delivery',
    milestone: 'Launched core UI/UX design and rapid web MVP engineering.',
  },
  {
    id: 'phase-2',
    phase: '02 · Traction',
    title: '10+ Clients · 15+ Shipped Builds',
    milestone: 'Expanded into custom web apps, e-commerce platforms, and brand systems.',
  },
  {
    id: 'phase-3',
    phase: '03 · Scale',
    title: '30+ Clients Worldwide · 50+ Launches',
    milestone: 'Added cross-platform iOS & Android mobile engineering and REST API architecture.',
  },
  {
    id: 'phase-4',
    phase: '04 · Velocity',
    title: '200+ Projects · 98% Satisfaction',
    milestone: 'Standardized full-stack delivery pipelines, technical SEO, and design systems.',
  },
  {
    id: 'phase-5',
    phase: '05 · Ecosystem',
    title: 'Unified Nexov Studio, Labs & Digital',
    milestone: 'Brought design, engineering, and growth together under one cohesive three-colour identity.',
  },
];
