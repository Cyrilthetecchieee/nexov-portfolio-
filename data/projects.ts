export type ProjectCategory =
  | 'UI/UX'
  | 'E-Commerce'
  | 'Mobile App'
  | 'Branding'
  | 'Web Design';

export type ProjectVisualType =
  | 'dashboard'
  | 'ecommerce-platform'
  | 'fitness-mobile'
  | 'brand-board'
  | 'agency-web'
  | 'wallet-mobile'
  | 'fashion-store'
  | 'identity-grid';

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  visualType: ProjectVisualType;
  screenshotPath?: string;
  shortDescription: string;
  challenge: string;
  solution: string;
  servicesDelivered: string[];
  techStack: string[];
  results: string[];
  liveUrl: string;
  testimonialId: string | null;
  featured: boolean;
}

export const projectCategories: ('All' | ProjectCategory)[] = [
  'All',
  'UI/UX',
  'E-Commerce',
  'Mobile App',
  'Branding',
  'Web Design',
];

export const projects: ProjectItem[] = [
  {
    id: 'designflow-dashboard',
    slug: 'designflow-dashboard',
    number: '01',
    title: 'DesignFlow Dashboard',
    category: 'UI/UX',
    year: '2025',
    client: 'TechCorp Inc.',
    visualType: 'dashboard',
    shortDescription:
      'A unified product-ops analytics cockpit built to streamline sprint telemetry, design reviews, and release readiness across distributed teams.',
    challenge:
      'Product managers and designers were switching between four fragmented tools to track sprint health, component adoption, and QA blockers.',
    solution:
      'We designed a high-density modular workspace in Figma and engineered a real-time React & TypeScript dashboard with role-based views and keyboard shortcuts.',
    servicesDelivered: ['UI/UX Design', 'Design System', 'Frontend Engineering'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Figma'],
    results: [
      '42% faster weekly release sign-off',
      'Unified 18 product telemetry widgets',
      'WCAG AA dark & light contrast compliance',
    ],
    liveUrl: 'https://nexov.in/works/designflow-dashboard',
    testimonialId: 'tc-designflow',
    featured: true,
  },
  {
    id: 'shopnexov-platform',
    slug: 'shopnexov-platform',
    number: '02',
    title: 'ShopNexov Platform',
    category: 'E-Commerce',
    year: '2025',
    client: 'RetailX Ltd.',
    visualType: 'ecommerce-platform',
    shortDescription:
      'High-conversion headless storefront with instant catalog filtering, multi-currency checkout, and live warehouse inventory sync.',
    challenge:
      'Legacy storefront load times exceeded 4.5 seconds on mobile, causing steep cart abandonment during seasonal flash drops.',
    solution:
      'Engineered an edge-cached Next.js storefront backed by Node.js microservices and PostgreSQL inventory locking with sub-second page transitions.',
    servicesDelivered: ['E-Commerce Architecture', 'UI/UX Design', 'Full-Stack Dev'],
    techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    results: [
      '3x conversion lift post-launch',
      'Sub-1.1s Largest Contentful Paint',
      'Zero downtime across peak drop traffic',
    ],
    liveUrl: 'https://nexov.in/works/shopnexov-platform',
    testimonialId: 'sr-shopnexov',
    featured: false,
  },
  {
    id: 'fittrack-pro',
    slug: 'fittrack-pro',
    number: '03',
    title: 'FitTrack Pro',
    category: 'Mobile App',
    year: '2025',
    client: 'HealthFirst',
    visualType: 'fitness-mobile',
    shortDescription:
      'Cross-platform iOS & Android coaching companion featuring adaptive workout rings, biometric sync, and offline session logging.',
    challenge:
      'Gym environments often have poor connectivity, and users needed zero-lag gesture tracking without draining device battery.',
    solution:
      'Built in Flutter with local-first SQLite caching, Firebase real-time coaching sync, and custom 60fps ring visualizations.',
    servicesDelivered: ['Mobile App Dev', 'UI/UX Design', 'Cloud Sync'],
    techStack: ['Flutter', 'Firebase', 'Figma'],
    results: [
      '50,000+ downloads in month one',
      '4.9★ average store rating',
      '100% offline-capable workout logging',
    ],
    liveUrl: 'https://nexov.in/works/fittrack-pro',
    testimonialId: 'ak-fittrack',
    featured: false,
  },
  {
    id: 'lumina-brand-identity',
    slug: 'lumina-brand-identity',
    number: '04',
    title: 'Lumina Brand Identity',
    category: 'Branding',
    year: '2024',
    client: 'Lumina Studios',
    visualType: 'brand-board',
    shortDescription:
      'Complete brand architecture, geometric monogram, editorial typography pairings, and digital-first design guidelines.',
    challenge:
      'Lumina Studios needed an unmistakable visual language that transitioned seamlessly from physical print packaging to WebGL digital experiences.',
    solution:
      'Crafted an interlocking emblem system, bespoke display typography hierarchy, and interactive brand book for internal and partner teams.',
    servicesDelivered: ['Brand Strategy', 'Logo & Monogram', 'Design Guidelines'],
    techStack: ['Figma', 'Adobe XD'],
    results: [
      'Deployed across 24 brand touchpoints',
      'Unified packaging & web visual language',
      'Modular component kit for partner agencies',
    ],
    liveUrl: 'https://nexov.in/works/lumina-brand-identity',
    testimonialId: 'ml-lumina',
    featured: true,
  },
  {
    id: 'nexov-agency-site',
    slug: 'nexov-agency-site',
    number: '05',
    title: 'Nexov Agency Site',
    category: 'Web Design',
    year: '2025',
    client: 'Nexov',
    visualType: 'agency-web',
    shortDescription:
      'Flagship three-colour digital studio experience combining a woven-knot Web/SVG preloader, GSAP motion choreography, and interactive project briefing.',
    challenge:
      'Generic agency sites blur together; Nexov needed a fast, expressive showcase that proved engineering craft before a client ever booked a call.',
    solution:
      'Designed an emerald, cream, and gold editorial system paired with custom pointer spotlights, horizontal work galleries, and a 3-step brief builder.',
    servicesDelivered: ['Creative Direction', 'Motion Design', 'Full-Stack Web'],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Figma'],
    results: [
      '60fps GPU-composited motion system',
      'Zero-typing interactive brief workflow',
      'Full WCAG AA contrast & keyboard nav',
    ],
    liveUrl: 'https://nexov.in',
    testimonialId: null,
    featured: true,
  },
  {
    id: 'payease-wallet',
    slug: 'payease-wallet',
    number: '06',
    title: 'PayEase Wallet',
    category: 'Mobile App',
    year: '2024',
    client: 'FinTech Solutions',
    visualType: 'wallet-mobile',
    shortDescription:
      'Biometric mobile wallet and instant merchant settlement app engineered with clear spend analytics and virtual card controls.',
    challenge:
      'First-time digital wallet users struggled with cluttered transfer flows and opaque transaction fee breakdowns.',
    solution:
      'Streamlined transfers into a two-tap flow using React Native, backed by hardened Node.js APIs and PostgreSQL ledger consistency.',
    servicesDelivered: ['Mobile Engineering', 'FinTech UX', 'Backend APIs'],
    techStack: ['React Native', 'Node.js', 'PostgreSQL', 'TypeScript'],
    results: [
      '64% reduction in transfer drop-off',
      'End-to-end encrypted biometric unlock',
      'Real-time merchant ledger reconciliation',
    ],
    liveUrl: 'https://nexov.in/works/payease-wallet',
    testimonialId: null,
    featured: false,
  },
  {
    id: 'stylevault-store',
    slug: 'stylevault-store',
    number: '07',
    title: 'StyleVault Store',
    category: 'E-Commerce',
    year: '2024',
    client: 'Fashion Co.',
    visualType: 'fashion-store',
    shortDescription:
      'Editorial apparel commerce experience featuring interactive lookbooks, predictive size guidance, and streamlined one-page checkout.',
    challenge:
      'High return rates from unclear sizing and slow media carousels eroded mobile conversion across curated collections.',
    solution:
      'Built an image-optimized Next.js storefront with smart fit presets, instant variant switching, and lightweight edge caching.',
    servicesDelivered: ['Web Design', 'E-Commerce Dev', 'Performance SEO'],
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Node.js'],
    results: [
      '28% drop in size-related returns',
      '2.4x faster mobile collection browsing',
      '98/100 Lighthouse Performance score',
    ],
    liveUrl: 'https://nexov.in/works/stylevault-store',
    testimonialId: null,
    featured: false,
  },
  {
    id: 'zenith-visual-identity',
    slug: 'zenith-visual-identity',
    number: '08',
    title: 'Zenith Visual Identity',
    category: 'Branding',
    year: '2024',
    client: 'Zenith Corp.',
    visualType: 'identity-grid',
    shortDescription:
      'Enterprise rebrand and modular visual system spanning corporate decks, product icons, web typography, and event collateral.',
    challenge:
      'Following rapid B2B expansion, Zenith’s legacy visual assets lacked cohesion across sales decks, developer docs, and product UI.',
    solution:
      'Established a disciplined geometric grid, unified icon language, and tokenized colour specification ready for both print and React UI libraries.',
    servicesDelivered: ['Brand Identity', 'Icon System', 'Design Tokens'],
    techStack: ['Figma', 'Adobe XD'],
    results: [
      '120+ custom vector icons & marks',
      'Turnkey slide & web token library',
      'Consistent enterprise brand recognition',
    ],
    liveUrl: 'https://nexov.in/works/zenith-visual-identity',
    testimonialId: null,
    featured: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ProjectItem {
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
}
