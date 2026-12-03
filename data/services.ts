export interface ServiceCategory {
  id: string;
  name: string;
  subBrand: string;
  count: number;
  serviceListPlaceholder?: string;
}

export interface DevelopmentService {
  number: string;
  title: string;
  description: string;
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'development',
    name: 'Development',
    subBrand: 'Nexov',
    count: 11,
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    subBrand: 'Nexov Labs',
    count: 5,
    serviceListPlaceholder: '[CONFIRM: service list]',
  },
  {
    id: 'rebuild-support',
    name: 'Rebuild & Support',
    subBrand: 'Nexov Studio',
    count: 3,
    serviceListPlaceholder: '[CONFIRM: service list]',
  },
  {
    id: 'business-websites',
    name: 'Business Websites',
    subBrand: 'Nexov',
    count: 4,
    serviceListPlaceholder: '[CONFIRM: service list]',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    subBrand: 'Nexov Digital',
    count: 6,
    serviceListPlaceholder: '[CONFIRM: service list]',
  },
  {
    id: 'free-consultation',
    name: 'Free Consultation',
    subBrand: 'Nexov',
    count: 1,
    serviceListPlaceholder: '[CONFIRM: service list]',
  },
];

export const developmentServices: DevelopmentService[] = [
  {
    number: '01',
    title: 'UI/UX Design',
    description:
      'We transform your ideas into intuitive, user-friendly interfaces. From wireframes to final design in Figma — every screen crafted with your users in mind.',
  },
  {
    number: '02',
    title: 'Web Design & Dev',
    description:
      'We design and develop modern, fast, and visually stunning websites. From concept to launch — design, code, and deployment all handled by Nexov.',
  },
  {
    number: '03',
    title: 'Web App Dev',
    description:
      'We build powerful web applications with login systems, dashboards, and data management tailored to your business needs.',
  },
  {
    number: '04',
    title: 'Mobile App Dev',
    description:
      'We build high-performance iOS and Android apps using Flutter, React Native, and Swift. Cross-platform or native — we deliver both.',
  },
  {
    number: '05',
    title: 'Full Stack Dev',
    description:
      'Frontend, backend, database, and deployment — we handle the complete tech stack so you get a fully functional product without managing multiple vendors.',
  },
  {
    number: '06',
    title: 'Backend & API',
    description:
      'We build secure, scalable REST APIs using Node.js and Express.js. Third-party integrations, authentication, and server logic — all covered.',
  },
  {
    number: '07',
    title: 'Custom Software',
    description:
      'We build custom CRMs, booking systems, ERPs, and tools tailored specifically to how your business operates.',
  },
  {
    number: '08',
    title: 'Responsive Dev',
    description:
      'Your website looks and works perfectly on every device — mobile, tablet, and desktop. No compromises on any screen size.',
  },
  {
    number: '09',
    title: 'SEO Services',
    description:
      'We optimize your website to rank higher on Google. On-page SEO, technical SEO, keyword research, and performance improvements — all included.',
  },
  {
    number: '10',
    title: 'Domain & Hosting',
    description:
      'We handle domain registration, hosting configuration, SSL certificates, and server setup so your website is live, secure, and fast.',
  },
  {
    number: '11',
    title: 'PWA Development',
    description:
      'We build Progressive Web Apps that work like native apps — installable, offline-ready, and lightning fast — without needing an app store.',
  },
];
