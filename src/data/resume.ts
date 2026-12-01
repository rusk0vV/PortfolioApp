export type FontTheme = 'editorial-swiss' | 'kinetic-grotesk' | 'pure-bricolage';

export interface MorphStep {
  badge: string;
  before: string;
  highlight: string;
  after: string;
}

export interface StudioProject {
  index: string;
  name: string;
  pills: string[];
  year: string;
  tagline: string;
  accent: 'blue' | 'red';
  metaLabel: string;
  architecture: string;
  metricValue: string;
  metricLabel: string;
  href: string;
  schematic: 'ot' | 'ml' | 'dlw';
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface SkillColumn {
  category: string;
  items: string[];
}

export const HERO_CONTENT = {
  roleEyebrow: 'FULL-STACK ENGINEER',
  locationEyebrow: 'IIIT JABALPUR · CGPA 8.7',
  name: 'Ali Sayeed',
  headlineLine1: 'Software that works,',
  subDescription:
    'CS undergrad building real-time systems and data pipelines. 1,200+ competitive programming problems solved. CGPA 8.7. Open to SWE roles starting 2027.',
};

export const MORPH_STEPS: MorphStep[] = [
  {
    badge: 'STEP 01/04',
    before: 'Good code is ',
    highlight: 'obvious',
    after: ' in hindsight.',
  },
  {
    badge: 'STEP 02/04',
    before: 'I build systems that ',
    highlight: 'scale',
    after: ' quietly.',
  },
  {
    badge: 'STEP 03/04',
    before: 'Clean architecture ',
    highlight: 'beats',
    after: ' clever hacks.',
  },
  {
    badge: 'STEP 04/04',
    before: '1,200+ problems. ',
    highlight: 'Zero',
    after: ' shortcuts.',
  },
];

export const STUDIO_PROJECTS: StudioProject[] = [
  {
    index: '01',
    name: 'Collab-Editor',
    pills: ['React', 'TypeScript', 'Socket.IO', 'Redis', 'WebSockets'],
    year: '2026',
    tagline: 'Real-time OT engine',
    accent: 'blue',
    metaLabel: 'CONCURRENT DOCUMENT STATE',
    architecture:
      'Operational-transformation room server backed by Redis pub/sub channels, deterministic revision logs, and sub-20ms multi-cursor presence broadcasting.',
    metricValue: '< 20ms',
    metricLabel: 'Sync round-trip',
    href: 'https://github.com/rusk0vV',
    schematic: 'ot',
  },
  {
    index: '02',
    name: 'SocioApp',
    pills: ['Python', 'Flask', 'MongoDB', 'Scikit-learn', 'REST APIs'],
    year: '2025',
    tagline: 'ML view forecasting',
    accent: 'red',
    metaLabel: 'PREDICTIVE ENGAGEMENT PIPELINE',
    architecture:
      'End-to-end content feed pairing compound MongoDB aggregation indexes with a trained Scikit-learn regression pipeline that predicts reach velocity.',
    metricValue: 'Sub-100ms',
    metricLabel: 'Feed query p95',
    href: 'https://github.com/rusk0vV',
    schematic: 'ml',
  },
  {
    index: '03',
    name: 'DLW Dashboard',
    pills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'SheetJS'],
    year: '2026',
    tagline: '85% faster reporting',
    accent: 'blue',
    metaLabel: 'INTERNSHIP · PRODUCTION SYSTEM',
    architecture:
      'Automated workshop reporting suite built during the Diesel Locomotive Works internship — ingesting raw spreadsheets into structured MERN analytics views.',
    metricValue: '85%',
    metricLabel: 'Cycle reduction',
    href: 'https://github.com/rusk0vV',
    schematic: 'dlw',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Learn',
    description:
      'DSA, systems design, and 1,200+ problems across competitive platforms.',
  },
  {
    number: '02',
    title: 'Build',
    description:
      'Real-time systems, ML pipelines, full-stack products — shipped end to end.',
  },
  {
    number: '03',
    title: 'Ship',
    description:
      'Internship-tested at DLW. Open to full-time SWE roles starting 2027.',
  },
];

export const SKILL_COLUMNS: SkillColumn[] = [
  {
    category: 'Languages',
    items: ['C/C++', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'],
  },
  {
    category: 'Frameworks',
    items: ['React', 'Next.js', 'Node.js', 'Express.js', 'Flask', 'TailwindCSS'],
  },
  {
    category: 'Backend',
    items: ['REST APIs', 'WebSockets', 'Socket.IO', 'Microservices', 'JWT/OAuth'],
  },
  {
    category: 'Databases & DevOps',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Docker', 'Git', 'Vercel'],
  },
];

export const SKILL_TO_PROJECT: Record<string, string> = {
  React: 'Collab · DLW',
  TypeScript: 'Collab-Editor',
  'Socket.IO': 'Collab-Editor',
  WebSockets: 'Collab-Editor',
  Redis: 'Collab-Editor',
  Python: 'SocioApp',
  Flask: 'SocioApp',
  MongoDB: 'Socio · DLW',
  'Node.js': 'DLW Dashboard',
  'Express.js': 'DLW Dashboard',
  'REST APIs': 'Socio · DLW',
  'C/C++': '1,200+ DSA',
};

export const FOOTER_DATA = {
  email: 'alisayeed.0706@gmail.com',
  githubLabel: 'github.com/rusk0vV',
  githubUrl: 'https://github.com/rusk0vV',
  linkedinLabel: 'linkedin.com/in/ali-sayeed',
  linkedinUrl: 'https://linkedin.com/in/ali-sayeed',
  copyright: '© 2026 ALI SAYEED · IIIT JABALPUR',
};
