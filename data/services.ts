export interface CapabilityItem {
  number: string;
  id: string;
  title: string;
  description: string;
  chips: [string, string, string];
  featured?: boolean;
  icon:
    | 'design'
    | 'web'
    | 'webapp'
    | 'mobile'
    | 'fullstack'
    | 'software'
    | 'branding'
    | 'seo'
    | 'marketing';
}

export const capabilities: CapabilityItem[] = [
  {
    number: '01',
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description:
      'Intuitive interfaces shaped through user research, wireframes, and interactive Figma systems crafted around real human behaviour.',
    chips: ['Figma Systems', 'Prototyping', 'User Flows'],
    featured: true,
    icon: 'design',
  },
  {
    number: '02',
    id: 'web-design-dev',
    title: 'Web Design & Development',
    description:
      'High-speed, editorial websites engineered from concept to deployment with sharp motion and responsive precision.',
    chips: ['Next.js', 'GSAP Motion', 'Responsive'],
    featured: true,
    icon: 'web',
  },
  {
    number: '03',
    id: 'web-apps',
    title: 'Web Apps',
    description:
      'Scalable dashboards, client portals, and SaaS platforms built with secure authentication and real-time workflows.',
    chips: ['React & TS', 'Dashboards', 'Auth & RBAC'],
    icon: 'webapp',
  },
  {
    number: '04',
    id: 'mobile-apps',
    title: 'Mobile Apps (iOS & Android)',
    description:
      'Fluid native and cross-platform mobile applications engineered for smooth 60fps gestures and offline reliability.',
    chips: ['Flutter', 'React Native', 'Swift & Kotlin'],
    icon: 'mobile',
  },
  {
    number: '05',
    id: 'full-stack-backend',
    title: 'Full-Stack & Backend/API',
    description:
      'End-to-end architecture pairing clean frontends with resilient REST APIs, database schemas, and cloud infrastructure.',
    chips: ['Node.js', 'PostgreSQL', 'AWS & Docker'],
    featured: true,
    icon: 'fullstack',
  },
  {
    number: '06',
    id: 'custom-software',
    title: 'Custom Software',
    description:
      'Bespoke internal CRMs, booking engines, and operational tools tailored directly to how your business runs.',
    chips: ['Custom CRM', 'Automation', 'Integrations'],
    icon: 'software',
  },
  {
    number: '07',
    id: 'branding',
    title: 'Branding',
    description:
      'Distinctive visual identities, custom marks, colour systems, and typographic guidelines built to stay memorable.',
    chips: ['Logo Marks', 'Visual Identity', 'Guidelines'],
    icon: 'branding',
  },
  {
    number: '08',
    id: 'seo',
    title: 'SEO',
    description:
      'Technical and on-page search engineering—semantic markup, Core Web Vitals, and structured metadata that rank.',
    chips: ['Technical SEO', 'Core Web Vitals', 'Schema'],
    icon: 'seo',
  },
  {
    number: '09',
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description:
      'Performance campaigns, landing funnels, and analytics instrumentation engineered to turn traffic into measurable pipeline.',
    chips: ['Campaigns', 'Funnels', 'Analytics'],
    icon: 'marketing',
  },
];
