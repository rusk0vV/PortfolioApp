export interface NavItem {
  label: string;
  href: string;
  id: string;
  hideOnSmallMobile?: boolean;
}

export interface MorphStep {
  badge: string;
  before: string;
  highlight: string;
  after: string;
  size: number;
  weight: number;
  tracking: string;
}

export interface ProjectRowItem {
  name: string;
  pills: string[];
  year: string;
  tagline: string;
  accent: 'blue' | 'red';
  metaLabel: string;
  href: string;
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

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Process', href: '#process', id: 'process', hideOnSmallMobile: true },
  { label: 'Stack', href: '#stack', id: 'stack', hideOnSmallMobile: true },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_CONTENT = {
  roleEyebrow: 'FULL-STACK ENGINEER',
  locationEyebrow: 'IIIT JABALPUR, INDIA',
  name: 'Ali Sayeed',
  headlineLine1: 'Software that works,',
  headlineLine2Blue: 'built by hand.',
  subDescription:
    'CS undergrad building real-time systems and data pipelines. 1,200+ competitive programming problems solved. CGPA 8.7. Open to SWE roles starting 2027.',
};

export const MORPH_STEPS: MorphStep[] = [
  {
    badge: 'STEP 01/04',
    before: 'Good code is ',
    highlight: 'obvious',
    after: ' in hindsight.',
    size: 20,
    weight: 700,
    tracking: '-0.02em',
  },
  {
    badge: 'STEP 02/04',
    before: 'I build systems that ',
    highlight: 'scale',
    after: ' quietly.',
    size: 30,
    weight: 700,
    tracking: '-0.03em',
  },
  {
    badge: 'STEP 03/04',
    before: 'Clean architecture ',
    highlight: 'beats',
    after: ' clever hacks.',
    size: 38,
    weight: 800,
    tracking: '-0.04em',
  },
  {
    badge: 'STEP 04/04',
    before: '1,200+ problems. ',
    highlight: 'Zero',
    after: ' shortcuts.',
    size: 44,
    weight: 800,
    tracking: '-0.045em',
  },
];

export const PROJECTS_LIST: ProjectRowItem[] = [
  {
    name: 'Collab-Editor',
    pills: ['React', 'Socket.IO', 'Redis'],
    year: '2026',
    tagline: 'Real-time OT engine',
    accent: 'blue',
    metaLabel: 'MULTI-USER SYNC · WEBSOCKETS',
    href: 'https://github.com/rusk0vV',
  },
  {
    name: 'SocioApp',
    pills: ['Flask', 'MongoDB', 'Scikit-learn'],
    year: '2025',
    tagline: 'ML view forecasting',
    accent: 'red',
    metaLabel: 'ANALYTICS PIPELINE · PYTHON',
    href: 'https://github.com/rusk0vV',
  },
  {
    name: 'DLW Dashboard',
    pills: ['MERN', 'SheetJS', 'Recharts'],
    year: '2026',
    tagline: '85% faster reporting',
    accent: 'blue',
    metaLabel: 'INTERNSHIP · PRODUCTION TOOLING',
    href: 'https://github.com/rusk0vV',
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

export const FOOTER_DATA = {
  eyebrow: 'GET IN TOUCH',
  email: 'alisayeed.0706@gmail.com',
  githubLabel: 'github.com/rusk0vV',
  githubUrl: 'https://github.com/rusk0vV',
  linkedinLabel: 'linkedin.com/in/ali-sayeed',
  linkedinUrl: 'https://linkedin.com/in/ali-sayeed',
  copyright: '© 2026 ALI SAYEED · IIIT JABALPUR',
};
