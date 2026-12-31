export type BentoCardSize = 'featured-xl' | 'wide' | 'square' | 'compact';

export type BentoCategory =
  | 'AI'
  | 'Full Stack'
  | 'Machine Learning';

export type BentoProjectStatus = 'Production' | 'Live' | 'Featured' | 'Open Source' | 'Beta';

export interface BentoArchitectureNode {
  step: string;
  tech: string;
  desc: string;
  color?: string;
}

export interface BentoChallenge {
  problem: string;
  solution: string;
  result: string;
}

export interface BentoTimelineItem {
  phase: string;
  desc: string;
  date: string;
}

export interface BentoProjectMetric {
  label: string;
  value: string;
  change?: string;
}

export interface BentoProject {
  id: string;
  title: string;
  subtitle: string;
  category: BentoCategory;
  featured: boolean;
  size: BentoCardSize;
  status: BentoProjectStatus;
  year: string;
  description: string;
  heroImage: string;
  mockupType: 'browser' | 'laptop' | 'phone';
  gallery: { url: string; title: string; desc: string }[];
  technologies: string[];
  github: string;
  liveDemo: string;
  caseStudy: string;
  overview: string;
  problemStatement: string;
  solution: string;
  features: string[];
  architecture: BentoArchitectureNode[];
  metrics: BentoProjectMetric[];
  timeline: BentoTimelineItem[];
  challenges: BentoChallenge[];
  lessonsLearned: string[];
  relatedProjectIds: string[];
}

export const BENTO_CATEGORIES: ('All' | BentoCategory)[] = [
  'All',
  'AI',
  'Full Stack',
  'Machine Learning',
];

export const bentoProjectsData: BentoProject[] = [
  {
    id: 'neura',
    title: 'NEURA',
    subtitle: 'Prompt Engineering Hackathon Platform & LLM Scoring Engine',
    category: 'AI',
    featured: true,
    size: 'wide',
    status: 'Featured',
    year: '2026',
    description:
      'A tournament platform where teams fix flawed prompts, scored by automated behaviour tests, an LLM judge panel and human review.',
    overview:
      'Co-developed a "Fix the Prompt" hackathon arena with team management, judging workflows, and live leaderboards. Built around a queued background worker for asynchronous LLM scoring that combines rule-based checks with rubric evaluation.',
    problemStatement:
      'Prompt engineering competitions are easy to game with keyword stuffing and suffer from slow, inconsistent manual grading when multiple teams submit simultaneously.',
    solution:
      'Engineered an asynchronous queued background worker for Groq API LLM evaluation paired with deterministic rule-based behaviour tests, rubric scoring, JWT + RBAC access control, and submission integrity checks.',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    mockupType: 'browser',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
        title: 'Prompt Evaluation Arena',
        desc: 'Team submission workspace with automated behaviour tests and rubric scoring.',
      },
      {
        url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
        title: 'Live Tournament Leaderboards',
        desc: 'Real-time rankings combining automated test suites, LLM judge panels, and human review.',
      },
    ],
    technologies: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Groq API',
      'SQLAlchemy',
      'JavaScript',
      'JWT',
      'HTML5 Canvas',
    ],
    github: '',
    liveDemo: '',
    caseStudy: '',
    architecture: [
      {
        step: '1. Arena Frontend',
        tech: 'JavaScript + HTML5 Canvas',
        desc: 'Interactive prompt editing, team management, and live leaderboard views.',
        color: 'border-cyan-500/40 text-cyan-400',
      },
      {
        step: '2. REST API & Auth',
        tech: 'FastAPI + JWT + RBAC',
        desc: 'Role-based access control for participants, judges, and admins with submission integrity checks.',
        color: 'border-emerald-500/40 text-emerald-400',
      },
      {
        step: '3. Async Scoring Worker',
        tech: 'Background Queue + Groq API',
        desc: 'Asynchronous LLM judge panel combined with deterministic rule-based behaviour tests.',
        color: 'border-orange-500/40 text-orange-400',
      },
      {
        step: '4. Relational Store',
        tech: 'SQLAlchemy + PostgreSQL',
        desc: 'Persistent storage for teams, prompts, evaluation rubrics, and leaderboard scores.',
        color: 'border-indigo-500/40 text-indigo-400',
      },
    ],
    metrics: [
      { label: 'Scoring Pipeline', value: 'Async Queue' },
      { label: 'Evaluation', value: 'Rules + LLM + Human' },
      { label: 'Access Control', value: 'JWT + RBAC' },
      { label: 'API Testing', value: 'PyTest' },
    ],
    timeline: [
      {
        phase: 'Arena & Auth',
        desc: 'Built team management, JWT authentication, and RBAC endpoints in FastAPI.',
        date: '2026',
      },
      {
        phase: 'Scoring Engine',
        desc: 'Implemented queued background worker with Groq API rubric scoring and rule-based checks.',
        date: '2026',
      },
    ],
    challenges: [
      {
        problem: 'Keyword stuffing in prompt submissions could inflate naive automated scores.',
        solution: 'Combined deterministic behaviour tests with rubric-based LLM judge evaluation and human review.',
        result: 'Fairer tournament scoring with submission integrity checks.',
      },
      {
        problem: 'Synchronous LLM scoring blocks API requests during concurrent hackathon submissions.',
        solution: 'Moved evaluation into a queued background worker with timeout and retry handling.',
        result: 'Responsive API endpoints under concurrent team submissions.',
      },
    ],
    features: [
      'Co-developed "Fix the Prompt" arena with team management, judging, and leaderboards',
      'Queued background worker for asynchronous LLM scoring via Groq API',
      'Hybrid rule-based behaviour checks + rubric scoring to resist keyword stuffing',
      'JWT authentication, role-based access control (RBAC), and submission integrity checks',
      'Automated API test coverage using PyTest',
    ],
    lessonsLearned: [
      'Combining deterministic rule checks with LLM rubrics prevents easy score gaming.',
      'Asynchronous worker queues are essential for reliable multi-user LLM evaluation.',
    ],
    relatedProjectIds: ['medi-flow', 'foodshield'],
  },
  {
    id: 'medi-flow',
    title: 'Medi_Flow',
    subtitle: 'Pharmacy Management & Online Medicine Ordering System',
    category: 'Full Stack',
    featured: true,
    size: 'wide',
    status: 'Featured',
    year: '2025',
    description:
      'A dual-portal system with staff inventory and billing, plus a customer store with prescription upload, OCR and a medication chatbot.',
    overview:
      'Full-stack pharmacy platform featuring separate staff and customer portals, POS billing, concurrency-safe FEFO stock allocation, asynchronous prescription OCR, and inventory analytics.',
    problemStatement:
      'Pharmacies face race conditions during concurrent medicine billing and manual bottlenecks when processing uploaded paper prescriptions.',
    solution:
      'Built a React + Flask + PostgreSQL architecture with row-level locking for First-Expiry-First-Out (FEFO) allocation, asynchronous Tesseract/OpenCV OCR, and automated CI tests.',
    heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    mockupType: 'laptop',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
        title: 'Staff Inventory & POS Billing Portal',
        desc: 'FEFO batch allocation, expiry tracking, dead stock monitoring, and replenishment.',
      },
      {
        url: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1200&auto=format&fit=crop',
        title: 'Customer Store & Prescription OCR',
        desc: 'Online ordering with prescription upload, OpenCV/Tesseract text extraction, and chatbot.',
      },
    ],
    technologies: [
      'React',
      'Flask',
      'PostgreSQL',
      'Tesseract OCR',
      'OpenCV',
      'Tailwind CSS',
      'Zustand',
      'GitHub Actions',
    ],
    github: 'https://github.com/SohamGhatol',
    liveDemo: '',
    caseStudy: '',
    architecture: [
      {
        step: '1. Dual Portals',
        tech: 'React + Tailwind CSS + Zustand',
        desc: 'Separate staff POS/inventory dashboard and customer medicine ordering store.',
        color: 'border-cyan-500/40 text-cyan-400',
      },
      {
        step: '2. Backend & Auth',
        tech: 'Python + Flask + JWT',
        desc: 'Role-based endpoints for billing, prescriptions, expiry, demand, and replenishment.',
        color: 'border-emerald-500/40 text-emerald-400',
      },
      {
        step: '3. Async OCR & Chatbot',
        tech: 'OpenCV + Tesseract OCR',
        desc: 'Prescription text extraction plus a rule-based medication chatbot with fuzzy matching.',
        color: 'border-orange-500/40 text-orange-400',
      },
      {
        step: '4. Concurrency-Safe DB',
        tech: 'PostgreSQL Row-Level Locking',
        desc: 'First-Expiry-First-Out (FEFO) batch allocation protected against race conditions.',
        color: 'border-indigo-500/40 text-indigo-400',
      },
    ],
    metrics: [
      { label: 'Allocation', value: 'FEFO Row-Locked' },
      { label: 'Portals', value: 'Staff + Customer' },
      { label: 'OCR', value: 'OpenCV + Tesseract' },
      { label: 'CI/CD', value: 'GitHub Actions' },
    ],
    timeline: [
      {
        phase: 'Core Portals & DB',
        desc: 'Implemented JWT auth, staff/customer portals, and PostgreSQL FEFO row locking.',
        date: '2025',
      },
      {
        phase: 'OCR & CI',
        desc: 'Added async prescription OCR, fuzzy-matching chatbot, and GitHub Actions test suite.',
        date: '2025',
      },
    ],
    challenges: [
      {
        problem: 'Concurrent POS checkouts could oversell the same soon-to-expire medicine batch.',
        solution: 'Used PostgreSQL row-level locking during First-Expiry-First-Out (FEFO) stock allocation.',
        result: 'Concurrency-safe inventory deduction across simultaneous orders.',
      },
    ],
    features: [
      'Separate staff and customer portals with JWT authentication and role-based access',
      'First-Expiry-First-Out (FEFO) stock allocation with PostgreSQL row-level locking',
      'Asynchronous prescription text extraction using OpenCV and Tesseract OCR',
      'Rule-based medication chatbot with fuzzy matching',
      'Expiry, dead stock, demand, and replenishment tracking with automated CI tests',
    ],
    lessonsLearned: [
      'Database row-level locking is critical for transactional inventory accuracy.',
      'Running OCR asynchronously keeps customer checkout and prescription uploads responsive.',
    ],
    relatedProjectIds: ['neura', 'foodshield'],
  },
  {
    id: 'foodshield',
    title: 'FoodShield',
    subtitle: 'AI-Assisted Food Delivery Refund Fraud Detection',
    category: 'Machine Learning',
    featured: false,
    size: 'wide',
    status: 'Beta',
    year: '2026',
    description:
      'Screens refund claims using image classification, duplicate-image hashing and metadata checks, then routes suspicious ones for review.',
    overview:
      'Multi-service fraud screening platform combining a React frontend, Spring Boot core service, and Python ML microservice orchestrated with Docker Compose.',
    problemStatement:
      'Food delivery platforms face fraudulent refund claims using recycled photos, manipulated metadata, or synthetic images.',
    solution:
      'Designed a 3-service Dockerized architecture integrating perceptual hashing, EXIF metadata inspection, MobileNetV2/EfficientNetB0 classifiers, trust levels, and audit logs.',
    heroImage: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1200&auto=format&fit=crop',
    mockupType: 'browser',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1200&auto=format&fit=crop',
        title: 'Multi-Service Fraud Architecture',
        desc: 'React UI, Spring Boot backend, and TensorFlow/Flask ML service via Docker Compose.',
      },
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'TensorFlow',
      'Flask',
      'PostgreSQL',
      'Docker',
    ],
    github: 'https://github.com/SohamGhatol',
    liveDemo: '',
    caseStudy: '',
    architecture: [
      {
        step: '1. Client Dashboard',
        tech: 'React',
        desc: 'Claim submission and suspicious-claim review queue interface.',
        color: 'border-cyan-500/40 text-cyan-400',
      },
      {
        step: '2. Core Fraud Service',
        tech: 'Java + Spring Boot + JWT',
        desc: 'Role access control, trust levels, blacklisting, and audit logging.',
        color: 'border-emerald-500/40 text-emerald-400',
      },
      {
        step: '3. ML & Forensics Service',
        tech: 'Python + Flask + TensorFlow',
        desc: 'MobileNetV2 food verification, EfficientNetB0 AI-image classification, perceptual hashing, and EXIF checks.',
        color: 'border-orange-500/40 text-orange-400',
      },
      {
        step: '4. Infrastructure',
        tech: 'PostgreSQL + Docker Compose',
        desc: 'Containerized multi-service orchestration and relational audit storage.',
        color: 'border-indigo-500/40 text-indigo-400',
      },
    ],
    metrics: [
      { label: 'Architecture', value: '3 Services' },
      { label: 'Models', value: 'MobileNetV2 + EfficientNetB0' },
      { label: 'Forensics', value: 'pHash + EXIF' },
      { label: 'Stage', value: 'Beta' },
    ],
    timeline: [
      {
        phase: 'Service Architecture',
        desc: 'Containerized React, Spring Boot, Flask ML service, and PostgreSQL with Docker Compose.',
        date: '2026',
      },
      {
        phase: 'Forensics & Review',
        desc: 'Integrated perceptual hashing, EXIF checks, trust levels, and audit logs.',
        date: '2026',
      },
    ],
    challenges: [
      {
        problem: 'Coordinating Java business logic with Python TensorFlow inference cleanly.',
        solution: 'Decoupled ML inference into a Flask microservice orchestrated alongside Spring Boot via Docker Compose.',
        result: 'Modular service boundaries for independent model iteration and retraining.',
      },
    ],
    features: [
      'React, Spring Boot, and Python ML microservice architecture with Docker Compose',
      'MobileNetV2 for food verification and EfficientNetB0 for AI-image classification',
      'Perceptual hashing for duplicate-image detection and EXIF metadata analysis',
      'Blacklisting, user trust levels, JWT role access control, and audit logs',
    ],
    lessonsLearned: [
      'Combining deterministic image forensics (perceptual hashing, EXIF) with ML signals creates a stronger screening pipeline.',
      'Model evaluation requires balanced datasets and strict validation before production claims.',
    ],
    relatedProjectIds: ['medi-flow', 'neura'],
  },
  {
    id: 'hostel-mess-management',
    title: 'Hostel & Mess Management',
    subtitle: 'Dual-Portal Student & Admin Hostel Management System',
    category: 'Full Stack',
    featured: false,
    size: 'wide',
    status: 'Open Source',
    year: '2026',
    description:
      'A web-based hostel and mess management platform with separate student and admin portals for room allocation, billing, leave requests, and announcements.',
    overview:
      'Co-developed a full-stack PHP and MySQL application that digitizes manual hostel operations—bringing student registration, room availability, billing, leave approvals, and announcements into one unified system.',
    problemStatement:
      'Managing hostel student records, room capacity, mess/hostel billing, and leave applications manually is slow and error-prone.',
    solution:
      'Built separate student and administrator interfaces backed by a normalized MySQL relational schema (admin, students, rooms, bills, leaves, news) with Bootstrap responsive UI.',
    heroImage: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200&auto=format&fit=crop',
    mockupType: 'browser',
    gallery: [
      {
        url: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1200&auto=format&fit=crop',
        title: 'Student & Admin Hostel Portals',
        desc: 'Dedicated dashboards for room applications, billing records, and leave requests.',
      },
    ],
    technologies: [
      'PHP',
      'MySQL',
      'JavaScript',
      'Bootstrap',
      'HTML',
      'CSS',
      'SCSS',
    ],
    github: 'https://github.com/Revati-12/Hostel-and-Mess-Management-System',
    liveDemo: '',
    caseStudy: '',
    architecture: [
      {
        step: '1. Responsive UI',
        tech: 'HTML + CSS + Bootstrap + JavaScript',
        desc: 'Separate student and admin navigation headers, room views, and form interfaces.',
        color: 'border-cyan-500/40 text-cyan-400',
      },
      {
        step: '2. Server-Side Logic',
        tech: 'PHP 8',
        desc: 'Handles authentication, password recovery, room allocation, billing, and leave workflows.',
        color: 'border-emerald-500/40 text-emerald-400',
      },
      {
        step: '3. Relational Database',
        tech: 'MySQL / MariaDB',
        desc: 'Structured tables for admin, students, rooms, bills, leaves, and hostel news.',
        color: 'border-indigo-500/40 text-indigo-400',
      },
    ],
    metrics: [
      { label: 'Portals', value: 'Student + Admin' },
      { label: 'DB Tables', value: '6+ Core Tables' },
      { label: 'Backend', value: 'PHP 8 + MySQL' },
      { label: 'License', value: 'Open Source' },
    ],
    timeline: [
      {
        phase: 'Schema & Portals',
        desc: 'Designed MySQL schema and built student registration, room booking, and admin modules.',
        date: '2026',
      },
    ],
    challenges: [
      {
        problem: 'Keeping room capacity, billing, and leave status synchronized across student and admin views.',
        solution: 'Centralized relational tables (rooms, bills, leaves) queried directly by both portals.',
        result: 'Unified, real-time visibility for both students and hostel administrators.',
      },
    ],
    features: [
      'Student registration, login, profile updates, and password recovery',
      'Hostel accommodation application and live room availability details',
      'Admin management for student records, rooms, and billing records',
      'Leave request submission and approval workflow plus hostel announcements',
    ],
    lessonsLearned: [
      'Separating student and admin roles cleanly simplifies permissions and UI workflows.',
      'Shipping a clean schema dump (database_schema.sql) and example config makes local setup reproducible.',
    ],
    relatedProjectIds: ['medi-flow', 'neura'],
  },
];
