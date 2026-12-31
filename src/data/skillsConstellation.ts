export type SkillCategory =
  | 'Programming Languages'
  | 'Frontend'
  | 'Backend & APIs'
  | 'AI / Machine Learning'
  | 'Database'
  | 'Dev Tools';

export type NodeSize = 'large' | 'medium' | 'small';

export interface ConstellationSkill {
  id: string;
  name: string;
  category: SkillCategory;
  size: NodeSize;
  x: number; // 0 to 1000 virtual coordinate
  y: number; // 0 to 650 virtual coordinate
  iconName: string;
  color: string; // brand/accent color
  glowColor: string;
  description: string;
  proficiency: number;
  experienceYears: string;
  projects: { name: string; link?: string; role: string }[];
  relatedSkills: string[]; // skill IDs
}

export interface SkillConnection {
  source: string;
  target: string;
  strength?: number;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'Programming Languages',
  'Frontend',
  'Backend & APIs',
  'AI / Machine Learning',
  'Database',
  'Dev Tools',
];

export const CATEGORY_COLORS: Record<SkillCategory, { text: string; bg: string; border: string; glow: string }> = {
  'Programming Languages': {
    text: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    glow: 'rgba(245, 158, 11, 0.4)',
  },
  'Frontend': {
    text: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/30',
    glow: 'rgba(6, 182, 212, 0.4)',
  },
  'Backend & APIs': {
    text: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    glow: 'rgba(16, 185, 129, 0.4)',
  },
  'AI / Machine Learning': {
    text: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    glow: 'rgba(255, 107, 0, 0.45)',
  },
  'Database': {
    text: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/30',
    glow: 'rgba(99, 102, 241, 0.4)',
  },
  'Dev Tools': {
    text: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    glow: 'rgba(244, 63, 94, 0.4)',
  },
};

export const skillsConstellationData: ConstellationSkill[] = [
  // ==========================================
  // PROGRAMMING LANGUAGES
  // ==========================================
  {
    id: 'python',
    name: 'Python',
    category: 'Programming Languages',
    size: 'large',
    x: 490,
    y: 170,
    iconName: 'python',
    color: '#387EB8',
    glowColor: 'rgba(56, 126, 184, 0.5)',
    description:
      'Primary language for backend APIs (FastAPI, Flask), ERP automation (FitPro Gym), data structures, and AI/ML pipelines.',
    proficiency: 94,
    experienceYears: '3+ Yrs',
    projects: [
      { name: 'Medi-Flow – Pharmacy Management System', role: 'Flask Backend & OCR Pipeline' },
      { name: 'NEURA – Prompt Engineering Platform', role: 'FastAPI REST Services & PyTest' },
      { name: 'FitPro Gym ERP', role: 'Python & MySQL Modules' },
    ],
    relatedSkills: ['fastapi', 'flask', 'django', 'pytorch', 'tensorflow', 'opencv', 'langchain', 'pytest'],
  },
  {
    id: 'cpp',
    name: 'C++ (DSA & OOP)',
    category: 'Programming Languages',
    size: 'medium',
    x: 270,
    y: 130,
    iconName: 'cpp',
    color: '#00599C',
    glowColor: 'rgba(0, 89, 156, 0.45)',
    description:
      'Data Structures & Algorithms, Object-Oriented Programming, STL, and algorithmic problem solving.',
    proficiency: 90,
    experienceYears: '3+ Yrs',
    projects: [
      { name: 'LeetCode & Core CS Practice', role: 'DSA & Problem Solving' },
    ],
    relatedSkills: ['python', 'sql'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming Languages',
    size: 'medium',
    x: 220,
    y: 240,
    iconName: 'javascript',
    color: '#F7DF1E',
    glowColor: 'rgba(247, 223, 30, 0.45)',
    description:
      'Interactive frontend development, DOM workflows, async API consumption, and React/ERP UI logic.',
    proficiency: 88,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'Hotel & Bar Management ERP', role: 'Frontend Billing & Operations' },
      { name: 'V-Transport ERP', role: 'React UI Workflows' },
    ],
    relatedSkills: ['react', 'html5', 'php'],
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Programming Languages',
    size: 'small',
    x: 130,
    y: 350,
    iconName: 'php',
    color: '#777BB4',
    glowColor: 'rgba(119, 123, 180, 0.45)',
    description:
      'Server-side ERP feature development for billing and operational workflows backed by MySQL.',
    proficiency: 82,
    experienceYears: '1+ Yrs',
    projects: [
      { name: 'Hotel & Bar Management ERP', role: 'Backend Billing & Operations' },
    ],
    relatedSkills: ['javascript', 'mysql', 'html5'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming Languages',
    size: 'medium',
    x: 380,
    y: 470,
    iconName: 'sql',
    color: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.45)',
    description:
      'Relational schema design, complex joins, row-level locking for concurrency safety, and query optimization.',
    proficiency: 90,
    experienceYears: '3+ Yrs',
    projects: [
      { name: 'Medi-Flow – Pharmacy Management System', role: 'PostgreSQL Row-Level Locking (FEFO)' },
      { name: 'V-Transport & FitPro ERPs', role: 'MySQL Database Workflows' },
    ],
    relatedSkills: ['postgresql', 'mysql', 'sqlalchemy', 'cpp'],
  },

  // ==========================================
  // FRONTEND
  // ==========================================
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    size: 'large',
    x: 140,
    y: 165,
    iconName: 'react',
    color: '#00D8FF',
    glowColor: 'rgba(0, 216, 255, 0.45)',
    description:
      'Component-driven UI engineering for ERP dashboards, pharmacy POS interfaces, and AI verification apps.',
    proficiency: 88,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'V-Transport ERP', role: 'Vehicle, Billing & Maintenance UI' },
      { name: 'Medi-Flow – Pharmacy Management System', role: 'POS & Inventory Frontend' },
      { name: 'FoodShield', role: 'Verification Dashboard' },
    ],
    relatedSkills: ['javascript', 'html5', 'flask', 'fastapi'],
  },
  {
    id: 'html5',
    name: 'HTML5 & CSS3',
    category: 'Frontend',
    size: 'small',
    x: 110,
    y: 265,
    iconName: 'html5',
    color: '#E34F26',
    glowColor: 'rgba(227, 79, 38, 0.45)',
    description:
      'Semantic markup, responsive layouts, and clean styling for web and ERP interfaces.',
    proficiency: 90,
    experienceYears: '3+ Yrs',
    projects: [
      { name: 'Hotel & Bar Management ERP', role: 'Responsive Web UI' },
    ],
    relatedSkills: ['react', 'javascript', 'php'],
  },

  // ==========================================
  // BACKEND & APIS
  // ==========================================
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend & APIs',
    size: 'large',
    x: 470,
    y: 300,
    iconName: 'fastapi',
    color: '#009688',
    glowColor: 'rgba(0, 150, 136, 0.45)',
    description:
      'High-performance REST APIs with Pydantic validation, JWT authentication, RBAC, timeout/retry handling, and OpenAPI docs.',
    proficiency: 92,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'NEURA – Prompt Engineering Platform', role: 'Core REST APIs, Auth & Evaluation' },
    ],
    relatedSkills: ['python', 'sqlalchemy', 'rest-api', 'postgresql', 'pytest'],
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Backend & APIs',
    size: 'medium',
    x: 340,
    y: 280,
    iconName: 'flask',
    color: '#94A3B8',
    glowColor: 'rgba(148, 163, 184, 0.4)',
    description:
      'Full-stack Python web services for POS billing, inventory management, JWT auth, and async OCR integration.',
    proficiency: 89,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'Medi-Flow – Pharmacy Management System', role: 'Full-Stack API & FEFO Engine' },
    ],
    relatedSkills: ['python', 'react', 'postgresql', 'opencv'],
  },
  {
    id: 'rest-api',
    name: 'REST APIs, JWT & RBAC',
    category: 'Backend & APIs',
    size: 'medium',
    x: 580,
    y: 345,
    iconName: 'rest-api',
    color: '#10B981',
    glowColor: 'rgba(16, 185, 129, 0.45)',
    description:
      'Secure API design with JWT authentication, Role-Based Access Control (RBAC), validation, and fault-tolerant retry logic.',
    proficiency: 91,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'NEURA – Prompt Engineering Platform', role: 'JWT & RBAC Middleware' },
      { name: 'FoodShield', role: 'JWT Role Access Control' },
    ],
    relatedSkills: ['fastapi', 'flask', 'springboot', 'pytest'],
  },
  {
    id: 'sqlalchemy',
    name: 'SQLAlchemy',
    category: 'Backend & APIs',
    size: 'small',
    x: 470,
    y: 410,
    iconName: 'sqlalchemy',
    color: '#D71F00',
    glowColor: 'rgba(215, 31, 0, 0.4)',
    description:
      'Python ORM & SQL toolkit for relational models, transactions, and PostgreSQL integration.',
    proficiency: 87,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'NEURA – Prompt Engineering Platform', role: 'Database Models & Queries' },
    ],
    relatedSkills: ['fastapi', 'postgresql', 'sql'],
  },
  {
    id: 'django',
    name: 'Django',
    category: 'Backend & APIs',
    size: 'medium',
    x: 365,
    y: 375,
    iconName: 'django',
    color: '#44B78B',
    glowColor: 'rgba(68, 183, 139, 0.45)',
    description:
      'Batteries-included Python web framework with ORM, authentication, admin workflows, and REST API backends.',
    proficiency: 86,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'Python Full-Stack & Web Backends', role: 'ORM, Auth & REST APIs' },
    ],
    relatedSkills: ['python', 'fastapi', 'flask', 'postgresql', 'rest-api'],
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    category: 'Backend & APIs',
    size: 'small',
    x: 270,
    y: 380,
    iconName: 'springboot',
    color: '#6DB33F',
    glowColor: 'rgba(109, 179, 63, 0.4)',
    description:
      'Java backend service integration with JWT-based role access control and containerized microservices.',
    proficiency: 80,
    experienceYears: '1+ Yrs',
    projects: [
      { name: 'FoodShield', role: 'Backend API & Role Security' },
    ],
    relatedSkills: ['rest-api', 'react', 'docker'],
  },

  // ==========================================
  // AI / MACHINE LEARNING
  // ==========================================
  {
    id: 'pytorch',
    name: 'PyTorch',
    category: 'AI / Machine Learning',
    size: 'large',
    x: 730,
    y: 175,
    iconName: 'pytorch',
    color: '#EE4C2C',
    glowColor: 'rgba(238, 76, 44, 0.45)',
    description:
      'Deep learning model exploration, training workflows, and AI/ML integration tasks.',
    proficiency: 86,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'Vikrant Novatech Pvt. Ltd.', role: 'AI/ML Development Exploration' },
    ],
    relatedSkills: ['python', 'tensorflow', 'transformers', 'opencv'],
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'AI / Machine Learning',
    size: 'medium',
    x: 840,
    y: 255,
    iconName: 'tensorflow',
    color: '#FF6F00',
    glowColor: 'rgba(255, 111, 0, 0.45)',
    description:
      'Deep-learning image classification and AI-generated image detection for fraud verification.',
    proficiency: 87,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'FoodShield', role: 'Deep-Learning Classification & Risk Scoring' },
    ],
    relatedSkills: ['python', 'pytorch', 'opencv', 'docker'],
  },
  {
    id: 'opencv',
    name: 'OpenCV & Tesseract OCR',
    category: 'AI / Machine Learning',
    size: 'medium',
    x: 660,
    y: 255,
    iconName: 'opencv',
    color: '#5C3EE8',
    glowColor: 'rgba(92, 62, 232, 0.45)',
    description:
      'Computer vision preprocessing, perceptual-hash duplicate detection, and asynchronous OCR extraction.',
    proficiency: 88,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'Medi-Flow – Pharmacy Management System', role: 'Async Prescription OCR' },
      { name: 'FoodShield', role: 'Perceptual-Hash Duplicate Detection' },
    ],
    relatedSkills: ['python', 'flask', 'tensorflow', 'pytorch'],
  },
  {
    id: 'transformers',
    name: 'Transformers & LLMs',
    category: 'AI / Machine Learning',
    size: 'medium',
    x: 815,
    y: 115,
    iconName: 'transformers',
    color: '#FBBF24',
    glowColor: 'rgba(251, 191, 36, 0.45)',
    description:
      'Prompt validation, LLM execution, evaluation, safety checks, and Hugging Face Transformers & Diffusers.',
    proficiency: 88,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'NEURA – Prompt Engineering Platform', role: 'LLM Execution & Evaluation' },
      { name: 'Vikrant Novatech Pvt. Ltd.', role: 'Transformers & Diffusers R&D' },
    ],
    relatedSkills: ['python', 'pytorch', 'fastapi'],
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'AI / Machine Learning',
    size: 'medium',
    x: 755,
    y: 300,
    iconName: 'langchain',
    color: '#C27A45',
    glowColor: 'rgba(194, 122, 69, 0.45)',
    description:
      'LLM orchestration framework for prompt chains, structured outputs, tool calling, and RAG workflows.',
    proficiency: 86,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'LLM Pipelines & Prompt Workflows', role: 'Chains, Prompts & Evaluation' },
    ],
    relatedSkills: ['python', 'transformers', 'pytorch', 'fastapi'],
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn & ML',
    category: 'AI / Machine Learning',
    size: 'small',
    x: 625,
    y: 115,
    iconName: 'scikit-learn',
    color: '#F7931E',
    glowColor: 'rgba(247, 147, 30, 0.4)',
    description:
      'Classical machine learning, feature engineering, model evaluation, and risk-scoring pipelines.',
    proficiency: 86,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'FoodShield', role: 'Weighted Risk Scoring' },
    ],
    relatedSkills: ['python', 'pytorch', 'tensorflow'],
  },

  // ==========================================
  // DATABASE
  // ==========================================
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    size: 'large',
    x: 530,
    y: 525,
    iconName: 'postgresql',
    color: '#336791',
    glowColor: 'rgba(51, 103, 145, 0.45)',
    description:
      'ACID-compliant relational storage with row-level locking for concurrency-safe FEFO allocation and API persistence.',
    proficiency: 90,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'Medi-Flow – Pharmacy Management System', role: 'FEFO Row-Level Locking' },
      { name: 'NEURA – Prompt Engineering Platform', role: 'Primary Relational Store' },
    ],
    relatedSkills: ['sql', 'sqlalchemy', 'fastapi', 'flask', 'redis'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    size: 'medium',
    x: 290,
    y: 520,
    iconName: 'mysql',
    color: '#00758F',
    glowColor: 'rgba(0, 117, 143, 0.45)',
    description:
      'Production ERP database design for vehicle, hotel, bar, and gym management workflows.',
    proficiency: 91,
    experienceYears: '3+ Yrs',
    projects: [
      { name: 'V-Transport ERP', role: 'Vehicle & Billing Schema' },
      { name: 'Hotel & Bar Management ERP', role: 'Operational MySQL Workflows' },
      { name: 'FitPro Gym ERP', role: 'Membership & Diet Database' },
    ],
    relatedSkills: ['sql', 'php', 'python', 'postgresql'],
  },
  {
    id: 'redis',
    name: 'Redis & SQLite',
    category: 'Database',
    size: 'small',
    x: 660,
    y: 510,
    iconName: 'redis',
    color: '#DC382D',
    glowColor: 'rgba(220, 56, 45, 0.4)',
    description:
      'In-memory caching with Redis and lightweight embedded SQLite storage for rapid prototyping and testing.',
    proficiency: 82,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'Backend API Caching & Testing', role: 'Caching & Lightweight Storage' },
    ],
    relatedSkills: ['postgresql', 'fastapi', 'docker'],
  },

  // ==========================================
  // DEV TOOLS
  // ==========================================
  {
    id: 'docker',
    name: 'Docker',
    category: 'Dev Tools',
    size: 'medium',
    x: 760,
    y: 410,
    iconName: 'docker',
    color: '#2496ED',
    glowColor: 'rgba(36, 150, 237, 0.45)',
    description:
      'Containerizing full-stack, Spring Boot, and TensorFlow inference services for reproducible deployment.',
    proficiency: 84,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'FoodShield', role: 'Containerized Multi-Service Setup' },
    ],
    relatedSkills: ['linux', 'git', 'springboot', 'tensorflow'],
  },
  {
    id: 'git',
    name: 'Git & GitHub',
    category: 'Dev Tools',
    size: 'medium',
    x: 860,
    y: 360,
    iconName: 'git',
    color: '#F05032',
    glowColor: 'rgba(240, 80, 50, 0.45)',
    description:
      'Version control, branching workflows, pull requests, and collaborative team development.',
    proficiency: 92,
    experienceYears: '3+ Yrs',
    projects: [
      { name: 'All Internships & Projects', role: 'Version Control & Collaboration' },
    ],
    relatedSkills: ['docker', 'linux', 'pytest'],
  },
  {
    id: 'pytest',
    name: 'PyTest & Testing',
    category: 'Dev Tools',
    size: 'small',
    x: 660,
    y: 380,
    iconName: 'pytest',
    color: '#0A9EDC',
    glowColor: 'rgba(10, 158, 220, 0.4)',
    description:
      'Automated API testing, endpoint validation, debugging, and regression suites.',
    proficiency: 88,
    experienceYears: '1.5+ Yrs',
    projects: [
      { name: 'NEURA – Prompt Engineering Platform', role: 'Automated API Test Suite' },
    ],
    relatedSkills: ['python', 'fastapi', 'rest-api', 'git'],
  },
  {
    id: 'linux',
    name: 'Linux & AI Dev Tools',
    category: 'Dev Tools',
    size: 'small',
    x: 840,
    y: 500,
    iconName: 'linux',
    color: '#FCC624',
    glowColor: 'rgba(252, 198, 36, 0.4)',
    description:
      'Linux CLI workflows alongside AI-assisted development using Cursor, GitHub Copilot, and Claude Code.',
    proficiency: 87,
    experienceYears: '2+ Yrs',
    projects: [
      { name: 'AI-Assisted Engineering Workflows', role: 'CLI & Modern Dev Tooling' },
    ],
    relatedSkills: ['docker', 'git', 'redis'],
  },
];

export const skillConnections: SkillConnection[] = [
  { source: 'python', target: 'fastapi', strength: 0.95 },
  { source: 'python', target: 'flask', strength: 0.9 },
  { source: 'python', target: 'django', strength: 0.85 },
  { source: 'python', target: 'langchain', strength: 0.85 },
  { source: 'django', target: 'postgresql', strength: 0.85 },
  { source: 'langchain', target: 'transformers', strength: 0.9 },
  { source: 'langchain', target: 'fastapi', strength: 0.85 },
  { source: 'python', target: 'pytorch', strength: 0.9 },
  { source: 'python', target: 'opencv', strength: 0.85 },
  { source: 'python', target: 'scikit-learn', strength: 0.8 },
  { source: 'cpp', target: 'python', strength: 0.7 },
  { source: 'cpp', target: 'sql', strength: 0.6 },
  { source: 'react', target: 'javascript', strength: 0.95 },
  { source: 'react', target: 'html5', strength: 0.9 },
  { source: 'javascript', target: 'php', strength: 0.8 },
  { source: 'php', target: 'mysql', strength: 0.85 },
  { source: 'flask', target: 'react', strength: 0.85 },
  { source: 'fastapi', target: 'rest-api', strength: 0.95 },
  { source: 'fastapi', target: 'sqlalchemy', strength: 0.9 },
  { source: 'fastapi', target: 'pytest', strength: 0.9 },
  { source: 'sqlalchemy', target: 'postgresql', strength: 0.95 },
  { source: 'sql', target: 'postgresql', strength: 0.9 },
  { source: 'sql', target: 'mysql', strength: 0.9 },
  { source: 'postgresql', target: 'redis', strength: 0.75 },
  { source: 'springboot', target: 'rest-api', strength: 0.8 },
  { source: 'pytorch', target: 'transformers', strength: 0.9 },
  { source: 'pytorch', target: 'tensorflow', strength: 0.8 },
  { source: 'tensorflow', target: 'opencv', strength: 0.85 },
  { source: 'tensorflow', target: 'docker', strength: 0.75 },
  { source: 'docker', target: 'git', strength: 0.85 },
  { source: 'docker', target: 'linux', strength: 0.85 },
  { source: 'pytest', target: 'rest-api', strength: 0.85 },
];
