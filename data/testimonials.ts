export interface TestimonialItem {
  id: string;
  rating: number;
  category: string;
  name: string;
  initials: string;
  roleCompany: string;
  projectTitle: string;
  projectSlug: string;
  quote: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: 'tc-designflow',
    rating: 5,
    category: 'UI/UX',
    name: 'Thomas Carter',
    initials: 'TC',
    roleCompany: 'CEO, TechCorp Inc.',
    projectTitle: 'DesignFlow Dashboard',
    projectSlug: 'designflow-dashboard',
    quote:
      'Nexov transformed our product from a rough concept into a polished, production-ready platform. The attention to detail in every interaction was remarkable.',
  },
  {
    id: 'sr-shopnexov',
    rating: 5,
    category: 'E-Commerce',
    name: 'Sarah Rahman',
    initials: 'SR',
    roleCompany: 'Head of Product, RetailX Ltd.',
    projectTitle: 'ShopNexov Platform',
    projectSlug: 'shopnexov-platform',
    quote:
      'Our conversion rate tripled after the ShopNexov platform went live. The team delivered ahead of schedule and the quality exceeded every expectation.',
  },
  {
    id: 'ak-fittrack',
    rating: 5,
    category: 'Mobile App',
    name: 'Arjun Kumar',
    initials: 'AK',
    roleCompany: 'Founder, HealthFirst',
    projectTitle: 'FitTrack Pro',
    projectSlug: 'fittrack-pro',
    quote:
      "FitTrack hit 50,000 downloads in the first month. Nexov's mobile expertise and clean architecture made the entire build process smooth and transparent.",
  },
  {
    id: 'ml-lumina',
    rating: 5,
    category: 'Branding',
    name: 'Maya Lopes',
    initials: 'ML',
    roleCompany: 'Creative Director, Lumina Studios',
    projectTitle: 'Lumina Brand Identity',
    projectSlug: 'lumina-brand-identity',
    quote:
      'The Lumina identity system was everything we imagined and more. Nexov Studio captured our voice perfectly — every touchpoint feels intentional and alive.',
  },
];

export function getTestimonialById(id: string | null): TestimonialItem | undefined {
  if (!id) return undefined;
  return testimonials.find((t) => t.id === id);
}
