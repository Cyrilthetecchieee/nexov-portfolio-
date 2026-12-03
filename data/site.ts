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
  capabilities: string[];
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  shortName: string;
  title: string;
  description: string;
}

export interface SocialLink {
  name: string;
  label: string;
  href: string;
  placeholder: string;
}

export const siteConfig = {
  brand: 'Nexov',
  logoText: 'NEXOV',
  descriptor: 'Development Company',
  founded: 'June 2023',
  location: 'Coimbatore, India',
  baseUrl: 'https://nexov.in',
  email: 'hello@nexov.in',
  whatsapp: '[CONFIRM: phone, currently +91 98765 43210]',
  calendlyLabel: 'calendly.com/nexov',
  calendlyUrl: 'https://calendly.com/nexov',
  tagline:
    'We design intuitive interfaces & develop user-centric digital experiences — where creativity meets technical expertise.',
  secondaryLine: 'Passionate about crafting bold and memorable digital experiences.',
  seo: {
    homeTitle: 'NEXOV — Development Company',
    homeDescription:
      'Nexov designs and builds websites, web apps and mobile apps — UI/UX, full-stack development, branding and digital marketing.',
    keywords: [
      'web development',
      'mobile app development',
      'UI/UX design',
      'full stack development',
      'branding',
      'digital marketing',
      'Coimbatore',
    ],
  },
  navLinks: [
    { label: 'About', href: '/#about' },
    { label: 'Services', href: '/#services' },
    { label: 'Works', href: '/#works' },
    { label: 'Hire', href: '/#hire' },
  ] as NavLinkItem[],
  navCta: {
    label: 'Start a Project',
    href: '/#hire',
  },
  socials: [
    {
      name: 'GitHub',
      label: 'github.com/nexov',
      href: 'https://github.com/nexov',
      placeholder: '[CONFIRM: all handles]',
    },
    {
      name: 'LinkedIn',
      label: 'linkedin.com/company/nexov',
      href: 'https://linkedin.com/company/nexov',
      placeholder: '[CONFIRM: all handles]',
    },
    {
      name: 'Instagram',
      label: 'instagram.com/nexov',
      href: 'https://instagram.com/nexov',
      placeholder: '[CONFIRM: all handles]',
    },
    {
      name: 'X',
      label: 'x.com/nexov',
      href: 'https://x.com/nexov',
      placeholder: '[CONFIRM: all handles]',
    },
    {
      name: 'Discord',
      label: 'discord.gg/nexov',
      href: 'https://discord.gg/nexov',
      placeholder: '[CONFIRM: all handles]',
    },
  ] as SocialLink[],
  footerColumns: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/#about' },
        { label: 'Works', href: '/#works' },
        { label: 'Experience', href: '/#experience' },
        { label: 'Hire Us', href: '/#hire' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'UI/UX Design', href: '/#services' },
        { label: 'Web Development', href: '/#services' },
        { label: 'Mobile Apps', href: '/#services' },
        { label: 'Branding', href: '/#services' },
        { label: 'Digital Marketing', href: '/#services' },
      ],
    },
    {
      title: 'Ecosystem',
      links: [
        { label: 'Nexov Labs', href: '/#ecosystem' },
        { label: 'Nexov Studio', href: '/#ecosystem' },
        { label: 'Nexov Digital', href: '/#ecosystem' },
        { label: 'Free Consultation', href: '/#hire' },
      ],
    },
  ] as FooterColumn[],
  footerBottom: {
    copyright: '© 2023–2026 Nexov. All rights reserved.',
    established: 'Est. June 2023',
    location: 'Coimbatore, India',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
      { label: 'Contact', href: '/contact' },
    ] as FooterLinkItem[],
    madeWith: 'Made with ♥ by Nexov',
  },
};

export const heroContent = {
  eyebrow: 'Full Stack Development',
  heading: 'We Build Digital Experiences',
  subheading:
    'Modern, fast, and visually stunning products crafted with precision and expertise.',
  primaryCta: { label: 'Start a Project', href: '/#hire' },
  secondaryCta: { label: 'Hire Us', href: '/#hire' },
  highlights: [
    {
      title: 'UI/UX Design',
      subtitle: 'Crafted for real users',
      rating: '4.9',
    },
    {
      title: 'Web Design',
      subtitle: 'From concept to launch',
      rating: '4.8',
    },
    {
      title: 'Mobile App',
      subtitle: 'iOS & Android delivered',
      rating: '4.9',
    },
  ] as HeroHighlight[],
};

export const aboutContent = {
  label: 'Who We Are',
  description:
    "At Nexov, we bring over three years of expertise in branding, web design, and user experience. We partner with ambitious businesses that want to stand out and make a lasting impression. Let's build something extraordinary together!",
  techLogos: [
    'Figma',
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind CSS',
    'Flutter',
    'Swift',
    'Node.js',
  ],
};

export const ecosystemBrands: EcosystemBrand[] = [
  {
    id: 'nexov',
    step: '01 · Core',
    name: 'Nexov',
    role: 'Parent Brand',
    capabilities: [
      'Full Stack Development',
      'Business Websites',
      'Free Consultation',
      'Coimbatore, India · Est. June 2023',
    ],
  },
  {
    id: 'nexov-labs',
    step: '02 · Engineering',
    name: 'Nexov Labs',
    role: 'Digital Product Development',
    capabilities: [
      'Web App Dev',
      'Mobile App Dev',
      'Custom Software',
      'Backend & API',
      'PWA Development',
    ],
  },
  {
    id: 'nexov-studio',
    step: '03 · Design',
    name: 'Nexov Studio',
    role: 'UI/UX & Brand Design',
    capabilities: [
      'UI/UX Design',
      'Web Design & Dev',
      'Responsive Dev',
      'Rebuild & Support',
    ],
  },
  {
    id: 'nexov-digital',
    step: '04 · Growth',
    name: 'Nexov Digital',
    role: 'Marketing & Growth',
    featured: true,
    capabilities: [
      'SEO Services',
      'Digital Marketing',
      'Domain & Hosting',
      'Growth Strategy',
    ],
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    shortName: 'Research & Discovery',
    title: '01 Research & Discovery',
    description:
      'We dive deep into your business goals, target audience, and competitive landscape — gathering the insights needed to build something meaningful.',
  },
  {
    number: '02',
    shortName: 'Ideation & Planning',
    title: '02 Ideation & Planning',
    description:
      'We map out the full architecture — wireframes, user flows, and a clear product roadmap — so every decision is intentional before a single pixel is placed.',
  },
  {
    number: '03',
    shortName: 'Design & Development',
    title: '03 Design & Development',
    description:
      'We craft high-fidelity UI, build scalable code architecture, and iterate fast — turning strategy into a polished, performant product.',
  },
  {
    number: '04',
    shortName: 'Launch & Deliver',
    title: '04 Launch & Deliver',
    description:
      "We deploy with precision, hand off with full documentation, and stay close after go-live — because a great product doesn't end at launch.",
  },
];

export const hireContent = {
  eyebrow: "Let's Work Together · Available for projects",
  heading: 'Hire Nexov',
  text: "We partner with ambitious teams to build digital products that perform and endure. Tell us what you're working on — we'll make it extraordinary.",
  contactCards: [
    {
      label: 'Email',
      value: 'hello@nexov.in',
      href: 'mailto:hello@nexov.in',
      isConfirm: false,
    },
    {
      label: 'WhatsApp',
      value: '[CONFIRM: phone, currently +91 98765 43210]',
      href: null,
      isConfirm: true,
    },
    {
      label: 'Book a Call',
      value: 'calendly.com/nexov',
      href: 'https://calendly.com/nexov',
      isConfirm: false,
    },
  ],
  formTitle: 'Start a Project',
  formNote: "We'll get back to you within 24 hours.",
  servicesNeeded: [
    'UI/UX Design',
    'Web Design & Development',
    'Mobile App Development',
    'Branding & Identity',
    'Digital Marketing',
    'Full Stack Development',
    'Free Consultation',
  ],
  budgetRanges: ['Under $500', '$500 – $2k', '$2k – $5k', '$5k+'],
  submitLabel: 'Send Message',
};

export const contactPageContent = {
  eyebrow: 'Say hello',
  heading: 'Contact',
  text: 'Prefer email? Write to hello@nexov.in. Starting a project? Use the hire form.',
  submitLabel: 'Send Message',
};
