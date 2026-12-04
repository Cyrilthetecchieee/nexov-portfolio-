export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

export interface HeroHighlight {
  title: string;
  subtitle: string;
  rating: string;
}

export interface EcosystemBrand {
  id: string;
  step: string;
  name: string;
  role: string;
  description: string;
  capabilities: string[];
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  shortName: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface SocialLink {
  name: string;
  label: string;
  href: string;
}

export const siteConfig = {
  brand: 'Nexov',
  logoText: 'NEXOV',
  descriptor: 'Technology Solutions',
  location: 'Coimbatore, India',
  baseUrl: 'https://nexov.in',
  email: 'hello@nexov.in',
  whatsappNumber: '[WHATSAPP_NUMBER]',
  calendlyLabel: 'calendly.com/nexov',
  calendlyUrl: 'https://calendly.com/nexov',
  tagline:
    'We design intuitive interfaces & engineer user-centric digital experiences — where precision meets craft.',
  secondaryLine: 'Passionate about crafting bold, fast, and memorable digital products.',
  seo: {
    homeTitle: 'NEXOV — Technology Solutions & Digital Studio',
    homeDescription:
      'Nexov designs and builds websites, web apps, mobile apps, UI/UX, full-stack and backend systems, branding, SEO, and digital marketing from Coimbatore, India.',
    keywords: [
      'web development',
      'mobile app development',
      'UI/UX design',
      'full stack development',
      'custom software',
      'branding',
      'SEO',
      'digital marketing',
      'Coimbatore',
    ],
  },
  navLinks: [
    { label: 'About', href: '/#about' },
    { label: 'Capabilities', href: '/#services' },
    { label: 'Works', href: '/#works' },
    { label: 'Stack', href: '/#stack' },
    { label: 'Process', href: '/#process' },
  ] as NavLinkItem[],
  navCta: {
    label: 'Start a Project',
    href: '/#hire',
  },
  socials: [
    { name: 'GitHub', label: 'github.com/nexov', href: 'https://github.com/nexov' },
    { name: 'LinkedIn', label: 'linkedin.com/company/nexov', href: 'https://linkedin.com/company/nexov' },
    { name: 'Instagram', label: 'instagram.com/nexov', href: 'https://instagram.com/nexov' },
    { name: 'X', label: 'x.com/nexov', href: 'https://x.com/nexov' },
    { name: 'Discord', label: 'discord.gg/nexov', href: 'https://discord.gg/nexov' },
  ] as SocialLink[],
  footerColumns: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/#about' },
        { label: 'Selected Works', href: '/#works' },
        { label: 'Our Process', href: '/#process' },
        { label: 'Hire Nexov', href: '/#hire' },
      ],
    },
    {
      title: 'Capabilities',
      links: [
        { label: 'UI/UX Design', href: '/#services' },
        { label: 'Web Design & Dev', href: '/#services' },
        { label: 'Mobile Apps', href: '/#services' },
        { label: 'Full-Stack & APIs', href: '/#services' },
        { label: 'Branding & SEO', href: '/#services' },
      ],
    },
    {
      title: 'Ecosystem',
      links: [
        { label: 'Nexov Labs', href: '/#about' },
        { label: 'Nexov Studio', href: '/#about' },
        { label: 'Nexov Digital', href: '/#about' },
        { label: 'Contact Page', href: '/contact' },
      ],
    },
  ] as FooterColumn[],
  footerBottom: {
    copyright: '© Nexov. All rights reserved.',
    location: 'Coimbatore, India',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
      { label: 'Contact', href: '/contact' },
    ] as FooterLinkItem[],
    madeWith: 'Crafted by Nexov',
  },
};

export const heroContent = {
  eyebrow: 'Full-Stack Digital Engineering & Design',
  headingLead: 'We Build Digital',
  headingAccent: 'Experiences',
  subheading:
    'Modern, fast, and visually arresting websites, web apps, and mobile products engineered with precision from Coimbatore, India.',
  primaryCta: { label: 'Build Your Brief', href: '/#hire' },
  secondaryCta: { label: 'Explore Selected Works', href: '/#works' },
  highlights: [
    {
      title: 'UI/UX Design',
      subtitle: 'Crafted for real users',
      rating: '4.9',
    },
    {
      title: 'Web Engineering',
      subtitle: 'From concept to launch',
      rating: '4.8',
    },
    {
      title: 'Mobile Apps',
      subtitle: 'iOS & Android delivered',
      rating: '4.9',
    },
  ] as HeroHighlight[],
};

export const aboutContent = {
  label: 'Who We Are',
  headingLead: 'A Creative Mindset.',
  headingAccent: 'An Engineering Approach.',
  description:
    'At Nexov, we pair brand craft with deep full-stack engineering. We partner with ambitious teams that refuse generic templates and want digital products built to stand out and perform.',
  techLogos: [
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Node.js',
    'PostgreSQL',
    'Flutter',
    'React Native',
    'Figma',
  ],
};

export const ecosystemBrands: EcosystemBrand[] = [
  {
    id: 'nexov',
    step: '01 · Core',
    name: 'Nexov',
    role: 'Technology Solutions',
    description: 'End-to-end architecture, consultation, and scalable software delivery.',
    capabilities: [
      'Full-Stack Systems',
      'Custom Software',
      'Technical Architecture',
      'Coimbatore, India',
    ],
  },
  {
    id: 'nexov-labs',
    step: '02 · Engineering',
    name: 'Nexov Labs',
    role: 'Product & Platform Engineering',
    description: 'High-throughput web applications, native/cross-platform apps, and APIs.',
    capabilities: [
      'Web App Engineering',
      'iOS & Android Apps',
      'REST & GraphQL APIs',
      'Cloud & DevOps',
    ],
  },
  {
    id: 'nexov-studio',
    step: '03 · Design',
    name: 'Nexov Studio',
    role: 'UI/UX & Brand Systems',
    description: 'Editorial interfaces, design systems, and unmistakable visual identities.',
    capabilities: [
      'UI/UX Product Design',
      'Design Systems',
      'Brand Identity',
      'Interactive Prototyping',
    ],
  },
  {
    id: 'nexov-digital',
    step: '04 · Growth',
    name: 'Nexov Digital',
    role: 'SEO & Growth Engineering',
    description: 'Technical search performance, conversion optimization, and digital campaigns.',
    featured: true,
    capabilities: [
      'Technical & On-Page SEO',
      'Digital Marketing',
      'Conversion Analytics',
      'Performance Audits',
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    shortName: 'Research & Discovery',
    title: '01 Research & Discovery',
    description:
      'We dive deep into your business goals, target audience, and technical constraints — gathering the clarity required to build something lasting.',
    deliverables: ['Product Goals', 'User Research', 'Technical Audit', 'Scope Blueprint'],
  },
  {
    number: '02',
    shortName: 'Ideation & Architecture',
    title: '02 Ideation & Architecture',
    description:
      'We map out information architecture, user flows, wireframes, and system schemas so every decision is intentional before a single pixel or endpoint ships.',
    deliverables: ['User Flows', 'Wireframes', 'Design Tokens', 'Data Schema'],
  },
  {
    number: '03',
    shortName: 'Design & Engineering',
    title: '03 Design & Engineering',
    description:
      'We craft high-contrast interfaces and build modular, type-safe frontend, mobile, and backend systems in rapid, transparent sprints.',
    deliverables: ['High-Fidelity UI', 'Frontend & Mobile', 'API & Database', 'Motion Polish'],
  },
  {
    number: '04',
    shortName: 'Launch & Growth',
    title: '04 Launch & Growth',
    description:
      'We deploy with strict performance and SEO verification, deliver clean documentation, and stay beside you to scale and iterate after launch.',
    deliverables: ['Cloud Deploy', 'SEO & Speed', 'Clean Handover', 'Ongoing Support'],
  },
];

export const hireBriefConfig = {
  eyebrow: 'Available for Select Projects',
  headingLead: 'Build Your',
  headingAccent: 'Brief',
  subtitle:
    'No long forms. Select what you are building in three quick steps and generate a ready-to-send brief in one tap.',
  services: [
    { id: 'website', label: 'Website', hint: 'Marketing & editorial sites' },
    { id: 'web-app', label: 'Web App', hint: 'Dashboards & SaaS platforms' },
    { id: 'mobile-app', label: 'Mobile App', hint: 'iOS & Android native/hybrid' },
    { id: 'ui-ux', label: 'UI/UX', hint: 'Research, systems & Figma' },
    { id: 'branding', label: 'Branding', hint: 'Identity, logo & guidelines' },
    { id: 'marketing', label: 'Marketing', hint: 'SEO & growth campaigns' },
  ],
  budgetStops: [
    { value: 0, label: 'Under $1,000', tag: 'Starter' },
    { value: 1, label: '$1,000 – $3,000', tag: 'Focused' },
    { value: 2, label: '$3,000 – $8,000', tag: 'Growth' },
    { value: 3, label: '$8,000 – $15,000', tag: 'Scale' },
    { value: 4, label: '$15,000+', tag: 'Enterprise' },
  ],
  timelines: [
    { id: 'urgent', label: 'Urgent', detail: '2–3 weeks sprint' },
    { id: '1-2-months', label: '1 to 2 months', detail: 'Standard release cadence' },
    { id: '3-plus-months', label: '3+ months', detail: 'Full platform build' },
    { id: 'flexible', label: 'Flexible', detail: 'Let’s plan together' },
  ],
};

export const contactPageContent = {
  eyebrow: 'Direct Channels',
  heading: 'Contact Nexov',
  text: 'Prefer email? Write directly to hello@nexov.in or jump back to our 3-step Build Your Brief experience.',
  submitLabel: 'Send Message',
};
