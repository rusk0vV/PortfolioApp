export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatItem {
  target: number;
  suffix: string;
  decimals: number;
  gradient: 'blue' | 'red';
  label: string;
}

export interface ExperienceItem {
  period: string;
  companyPrefix: string;
  companySuffix: string;
  role: string;
  subtitle: string;
  bullets: { index: string; text: string }[];
}

export interface ProjectItem {
  numberLabel: string;
  featured: boolean;
  titleLine1: string;
  titleLine2Italic: string;
  subtitle: string;
  pills: string[];
  bullets: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface AboutMetaItem {
  key: string;
  value: string;
  accent: boolean;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  eyebrow: 'ALI SAYEED · FULL-STACK ENGINEER',
  line1Blue: 'Full-stack',
  line2Italic: 'systems',
  line3Red: 'sharp',
  line3Plain: 'code.',
  description:
    'Computer Science undergraduate at IIIT engineering low-latency full-stack web systems and solving algorithmic challenges across 1,200+ competitive programming problems.',
};

export const MARQUEE_ITEMS: string[] = [
  'TypeScript',
  'React',
  'Node.js',
  'Express',
  'C++',
  'WebSockets',
  'MongoDB',
  'PostgreSQL',
  'Redis',
  'TailwindCSS',
  'Docker',
  'Git',
];

export const STATS_DATA: StatItem[] = [
  {
    target: 700,
    suffix: '+',
    decimals: 0,
    gradient: 'blue',
    label: 'LEETCODE SOLVED',
  },
  {
    target: 1200,
    suffix: '+',
    decimals: 0,
    gradient: 'blue',
    label: 'TOTAL PROBLEMS SOLVED',
  },
  {
    target: 1613,
    suffix: '',
    decimals: 0,
    gradient: 'red',
    label: 'CODECHEF RATING',
  },
  {
    target: 8.7,
    suffix: '',
    decimals: 1,
    gradient: 'red',
    label: 'CURRENT CGPA',
  },
];

export const GHOST_TEXT =
  'ENGINEER · BUILDER · SOLVER · ENGINEER · BUILDER · SOLVER ·';

export const EXPERIENCE_DATA: ExperienceItem = {
  period: 'MAY 2025 — JUL 2025',
  companyPrefix: 'DLW',
  companySuffix: ' Varanasi',
  role: 'SOFTWARE ENGINEERING INTERN',
  subtitle: 'Internal Web Systems & Operational Workflow Automation',
  bullets: [
    {
      index: '01',
      text: 'Engineered full-stack internal portal modules at Diesel Locomotive Works to digitize departmental reporting workflows, replacing manual spreadsheet tracking with structured relational storage and role-based access control.',
    },
    {
      index: '02',
      text: 'Designed and optimized RESTful API endpoints with server-side validation, indexed database queries, and paginated data views to ensure responsive performance across high-volume operational records.',
    },
    {
      index: '03',
      text: 'Collaborated with senior systems engineers to standardize frontend form architectures, audit trail logging, and automated data export pipelines used by workshop and administrative personnel.',
    },
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    numberLabel: 'PROJECT 01 · FEATURED',
    featured: true,
    titleLine1: 'Collab-Editor',
    titleLine2Italic: 'real-time workspace',
    subtitle: 'SYNCHRONIZED MULTI-USER CODE & DOCUMENT EDITOR',
    pills: ['TypeScript', 'React', 'Node.js', 'WebSockets', 'Redis', 'Monaco'],
    bullets: [
      'Architected a low-latency collaborative code workspace supporting concurrent multi-user editing, live cursor presence, and deterministic state convergence over persistent WebSocket channels.',
      'Implemented room-scoped session management, ephemeral pub/sub event broadcasting, and debounced snapshot persistence so collaborators reconnect seamlessly without losing in-flight edits.',
      'Built an IDE-grade client interface with syntax highlighting, multi-language buffer switching, active participant indicators, and granular room permission controls.',
    ],
    githubUrl: 'https://github.com/alisayeed',
  },
  {
    numberLabel: 'PROJECT 02',
    featured: false,
    titleLine1: 'SocioApp',
    titleLine2Italic: 'social graph platform',
    subtitle: 'FULL-STACK SOCIAL NETWORK & REAL-TIME FEED',
    pills: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'REST API'],
    bullets: [
      'Built an end-to-end social platform featuring stateless JWT authentication, media post pipelines, nested comment threads, and bidirectional follow graph relationships.',
      'Structured compound MongoDB indexes and cursor-paginated aggregation pipelines to serve personalized timeline feeds and user search queries with consistent sub-100ms response times.',
      'Crafted a responsive client architecture with optimistic UI mutations for likes, bookmarks, and profile updates to eliminate perceived network latency across interactions.',
    ],
    githubUrl: 'https://github.com/alisayeed',
  },
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: 'LANGUAGES',
    items: ['C++', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'Python', 'HTML5', 'CSS3'],
  },
  {
    category: 'FRONTEND & UI',
    items: ['React', 'Next.js', 'TailwindCSS', 'State Management', 'WebSockets Client', 'Responsive Systems'],
  },
  {
    category: 'BACKEND & DATABASES',
    items: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB', 'PostgreSQL', 'Redis', 'JWT Auth'],
  },
  {
    category: 'CORE CS & TOOLING',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Design',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Git',
      'Docker',
      'Linux',
    ],
  },
];

export const ABOUT_META: AboutMetaItem[] = [
  { key: 'INSTITUTE', value: 'IIIT', accent: false },
  { key: 'SEMESTER', value: 'B.Tech CSE · Sem VI', accent: false },
  { key: 'CGPA', value: '8.7 / 10.0', accent: true },
  { key: 'AVAILABILITY', value: 'Available · Intern & SWE', accent: true },
];

export const CONTACT_DATA = {
  name: 'Ali Sayeed',
  email: 'alisayeed.dev@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/alisayeed',
  linkedinLabel: 'linkedin.com/in/alisayeed',
  githubUrl: 'https://github.com/alisayeed',
  githubLabel: 'github.com/alisayeed',
  copyright: '© 2026 ALI SAYEED',
};
