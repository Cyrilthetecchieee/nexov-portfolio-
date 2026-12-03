export type ProjectCategory =
  | 'UI/UX'
  | 'E-Commerce'
  | 'Mobile App'
  | 'Branding'
  | 'Web Design';

export interface ProjectItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  coverImage: string;
  gallery: string[];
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
    year: '2024',
    client: 'TechCorp Inc.',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: 'tc-designflow',
    featured: true,
  },
  {
    id: 'shopnexov-platform',
    slug: 'shopnexov-platform',
    number: '02',
    title: 'ShopNexov Platform',
    category: 'E-Commerce',
    year: '2024',
    client: 'RetailX Ltd.',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: 'sr-shopnexov',
    featured: true,
  },
  {
    id: 'fittrack-pro',
    slug: 'fittrack-pro',
    number: '03',
    title: 'FitTrack Pro',
    category: 'Mobile App',
    year: '2024',
    client: 'HealthFirst',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: 'ak-fittrack',
    featured: true,
  },
  {
    id: 'lumina-brand-identity',
    slug: 'lumina-brand-identity',
    number: '04',
    title: 'Lumina Brand Identity',
    category: 'Branding',
    year: '2023',
    client: 'Lumina Studios',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: 'ml-lumina',
    featured: true,
  },
  {
    id: 'nexov-agency-site',
    slug: 'nexov-agency-site',
    number: '05',
    title: 'Nexov Agency Site',
    category: 'Web Design',
    year: '2023',
    client: 'Nexov',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: null,
    featured: false,
  },
  {
    id: 'payease-wallet',
    slug: 'payease-wallet',
    number: '06',
    title: 'PayEase Wallet',
    category: 'Mobile App',
    year: '2023',
    client: 'FinTech Solutions',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: null,
    featured: false,
  },
  {
    id: 'stylevault-store',
    slug: 'stylevault-store',
    number: '07',
    title: 'StyleVault Store',
    category: 'E-Commerce',
    year: '2023',
    client: 'Fashion Co.',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: null,
    featured: false,
  },
  {
    id: 'zenith-visual-identity',
    slug: 'zenith-visual-identity',
    number: '08',
    title: 'Zenith Visual Identity',
    category: 'Branding',
    year: '[CONFIRM: 2022 is before founding]',
    client: 'Zenith Corp.',
    coverImage: '[CONFIRM: coverImage]',
    gallery: ['[CONFIRM: gallery]'],
    shortDescription: '[CONFIRM: shortDescription]',
    challenge: '[CONFIRM: challenge]',
    solution: '[CONFIRM: solution]',
    servicesDelivered: ['[CONFIRM: servicesDelivered]'],
    techStack: ['[CONFIRM: techStack]'],
    results: ['[CONFIRM: results]'],
    liveUrl: '[CONFIRM: liveUrl]',
    testimonialId: null,
    featured: false,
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
