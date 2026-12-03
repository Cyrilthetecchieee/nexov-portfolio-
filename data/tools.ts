export interface ToolItem {
  id: string;
  tool: string;
  use: string;
  type: string;
  badge: string;
  bg: string;
  fg: string;
}

export interface HardwareItem {
  id: string;
  name: string;
  specs: string;
}

export const toolsStack: ToolItem[] = [
  {
    id: 'nextjs',
    tool: 'Next.js 15',
    use: 'React framework, App Router',
    type: 'Frontend',
    badge: 'N',
    bg: '#FFFFFF',
    fg: '#024F47',
  },
  {
    id: 'figma',
    tool: 'Figma',
    use: 'UI/UX design & prototyping',
    type: 'Design',
    badge: 'UI',
    bg: '#F781A2',
    fg: '#FFFFFF',
  },
  {
    id: 'typescript',
    tool: 'TypeScript',
    use: 'Typed JavaScript at scale',
    type: 'Language',
    badge: 'TS',
    bg: '#1A1B1B',
    fg: '#FBFBDC',
  },
  {
    id: 'postgres-prisma',
    tool: 'PostgreSQL + Prisma',
    use: 'Relational database & type-safe ORM',
    type: 'Database',
    badge: 'DB',
    bg: '#024F47',
    fg: '#FBFBDC',
  },
  {
    id: 'vercel',
    tool: 'Vercel',
    use: 'Deploy, CI/CD, edge network',
    type: 'Deploy',
    badge: '▲',
    bg: '#FFFFFF',
    fg: '#024F47',
  },
  {
    id: 'react-native',
    tool: 'React Native',
    use: 'Cross-platform mobile apps',
    type: 'Mobile',
    badge: 'RN',
    bg: '#034E46',
    fg: '#FBFBDC',
  },
];

export const hardwareSetup: HardwareItem[] = [
  {
    id: 'laptop',
    name: 'ASUS ROG Zephyrus',
    specs: 'Ryzen 7 6800HS · RX 6700S · 16GB DDR5',
  },
  {
    id: 'monitor',
    name: '27" External Monitor',
    specs: '2K IPS · 165Hz · Wide color',
  },
  {
    id: 'os',
    name: 'Lubuntu 24.04 LTS',
    specs: 'VS Code · Docker',
  },
];
