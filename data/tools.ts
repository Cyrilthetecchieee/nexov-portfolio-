export type StackCategory =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Mobile'
  | 'Database'
  | 'Cloud & DevOps'
  | 'Design';

export interface StackToolItem {
  id: string;
  name: string;
  category: Exclude<StackCategory, 'All'>;
  summary: string;
  brandColor: string;
}

export const stackCategories: StackCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Mobile',
  'Database',
  'Cloud & DevOps',
  'Design',
];

export const stackTools: StackToolItem[] = [
  // Frontend
  { id: 'react', name: 'React', category: 'Frontend', summary: 'Component architecture & concurrent UI', brandColor: '#61DAFB' },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', summary: 'App Router, SSR & edge rendering', brandColor: '#FFFFFF' },
  { id: 'vue', name: 'Vue', category: 'Frontend', summary: 'Reactive progressive interfaces', brandColor: '#42B883' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend', summary: 'Strict type safety at scale', brandColor: '#3178C6' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend', summary: 'Modern ES2024 browser runtimes', brandColor: '#F7DF1E' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', summary: 'Tokenized design-system utilities', brandColor: '#38BDF8' },
  { id: 'html5css3', name: 'HTML5 / CSS3', category: 'Frontend', summary: 'Semantic markup & modern CSS grid', brandColor: '#E34F26' },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'Backend', summary: 'High-concurrency API runtimes', brandColor: '#5FA04E' },
  { id: 'express', name: 'Express', category: 'Backend', summary: 'Modular REST API middleware', brandColor: '#FFFFFF' },
  { id: 'python', name: 'Python', category: 'Backend', summary: 'Data workflows & backend services', brandColor: '#FFD43B' },
  { id: 'django', name: 'Django', category: 'Backend', summary: 'Batteries-included secure platforms', brandColor: '#44B78B' },
  { id: 'laravel', name: 'Laravel', category: 'Backend', summary: 'Expressive enterprise web backends', brandColor: '#FF2D20' },

  // Database
  { id: 'postgresql', name: 'PostgreSQL', category: 'Database', summary: 'Relational integrity & analytics', brandColor: '#4169E1' },
  { id: 'mongodb', name: 'MongoDB', category: 'Database', summary: 'Flexible document storage', brandColor: '#47A248' },
  { id: 'mysql', name: 'MySQL', category: 'Database', summary: 'Reliable transactional schemas', brandColor: '#4479A1' },
  { id: 'firebase', name: 'Firebase', category: 'Database', summary: 'Realtime sync & auth infrastructure', brandColor: '#FFCA28' },

  // Mobile
  { id: 'flutter', name: 'Flutter', category: 'Mobile', summary: '60fps multi-platform native UI', brandColor: '#54C5F8' },
  { id: 'react-native', name: 'React Native', category: 'Mobile', summary: 'Native iOS & Android in TypeScript', brandColor: '#61DAFB' },
  { id: 'swift', name: 'Swift', category: 'Mobile', summary: 'First-party Apple ecosystem apps', brandColor: '#F05138' },
  { id: 'kotlin', name: 'Kotlin', category: 'Mobile', summary: 'Modern type-safe Android builds', brandColor: '#7F52FF' },

  // Cloud & DevOps
  { id: 'aws', name: 'AWS', category: 'Cloud & DevOps', summary: 'Elastic compute, S3 & edge CDN', brandColor: '#FF9900' },
  { id: 'docker', name: 'Docker', category: 'Cloud & DevOps', summary: 'Reproducible containerized deploys', brandColor: '#2496ED' },
  { id: 'git', name: 'Git', category: 'Cloud & DevOps', summary: 'CI/CD pipelines & version control', brandColor: '#F05032' },

  // Design
  { id: 'figma', name: 'Figma', category: 'Design', summary: 'Design systems & interactive specs', brandColor: '#F24E1E' },
  { id: 'adobe-xd', name: 'Adobe XD', category: 'Design', summary: 'Wireframes & brand artboards', brandColor: '#FF61F6' },
];
