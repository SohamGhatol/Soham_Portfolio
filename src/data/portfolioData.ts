export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: 'AI / ML' | 'Full Stack' | 'Web Apps' | 'Tools & Systems';
  featured: boolean;
  image: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  stats: { label: string; value: string }[];
  caseStudy: {
    overview: string;
    architecture: string[];
    challenges: string[];
    solutions: string[];
    features: string[];
    futureRoadmap: string[];
  };
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category:
    | 'Programming Languages'
    | 'Frontend'
    | 'Backend & APIs'
    | 'AI & Machine Learning'
    | 'Databases & Cloud'
    | 'DevOps & Tools'
    | 'Core Engineering';
  experienceYears: string;
  iconName: string;
  featuredProject?: string;
  description?: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  organization: string;
  location: string;
  description: string[];
  badge: string;
  type: 'education' | 'experience' | 'milestone';
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Recruiter' | 'Technical' | 'General';
}

export const personalInfo = {
  name: 'Soham Nilesh Ghatol',
  shortName: 'Soham Ghatol',
  role: 'AI & Data Science Engineer | Full-Stack Developer',
  tagline: 'Building Scalable ERP Systems, FastAPI Backends, and AI-Powered Applications with Python, React, and Machine Learning.',
  location: 'Pune, Maharashtra, India',
  timezone: 'IST (UTC+05:30)',
  email: 'sohamns206@gmail.com',
  phone: '+91 8530064873',
  status: '🟢 Open to Internships & AI / Software Roles',
  bioSummary:
    'AI & Data Science engineering student at Marathwada Mitra Mandal’s College of Engineering (MMCOE), Pune (CGPA: 8.61) with industry experience in Python, ERP development, and AI/ML integration. Skilled in C++, DSA, OOP, FastAPI, Flask, Django, LangChain, React, REST APIs, SQLAlchemy, PostgreSQL, MySQL, and Git, with project experience in backend development, software testing, and AI-powered applications. Technical Head at NEURA, experienced in collaborative technical initiatives and AI-assisted development.',
  aboutDetailed: [
    'I am an Artificial Intelligence & Data Science engineering student at Marathwada Mitra Mandal’s College of Engineering (MMCOE), Pune, building on a strong Computer Engineering foundation from Government Polytechnic, Arvi (91.03%).',
    'Through industry internships at Vikrant Novatech Pvt. Ltd. and Mountreach Solution Pvt. Ltd., I have developed production ERP modules (V-Transport, Hotel & Bar Management, FitPro Gym) using React, Python, PHP, and MySQL, alongside Android UI optimization and AI/ML exploration with PyTorch, Transformers, Diffusers, and OpenCV.',
    'As Technical Head at NEURA (AI & Data Science Technical Community, MMCOE), I lead student-driven technical coordination and knowledge-sharing while engineering full-stack, security-focused, and AI-powered applications.',
  ],
  socials: {
    github: 'https://github.com/SohamGhatol',
    linkedin: 'https://www.linkedin.com/in/soham-ghatol-8579b936a',
    leetcode: 'https://leetcode.com/u/SohamGhatol/',
    email: 'mailto:sohamns206@gmail.com',
    phone: 'tel:+918530064873',
  },
  stats: [
    { label: 'B.Tech CGPA', value: '8.61' },
    { label: 'Industry Internships', value: '2' },
    { label: 'Technologies & Tools', value: '25+' },
    { label: 'Diploma Aggregate', value: '91.03%' },
  ],
  quickHighlights: [
    'Industry experience building ERP modules (React, Python, PHP, MySQL) & Android UIs',
    'Backend & API engineering with FastAPI, Flask, Django, SQLAlchemy, PostgreSQL, JWT & RBAC',
    'Applied AI/ML, Computer Vision & LLM orchestration with TensorFlow, PyTorch, LangChain, OpenCV & Transformers',
    'Technical Head at NEURA (AI & Data Science Community, MMCOE Pune)',
  ],
};

export const skillsData: Skill[] = [
  // Programming Languages
  {
    name: 'Java',
    level: 94,
    category: 'Programming Languages',
    experienceYears: '3+ yrs',
    iconName: 'Coffee',
    featuredProject: 'DevNexus Cloud',
    description: 'Object-oriented programming, Collections framework, multithreading, and streams API.',
  },
  {
    name: 'TypeScript',
    level: 90,
    category: 'Programming Languages',
    experienceYears: '2+ yrs',
    iconName: 'Code2',
    featuredProject: 'Portfolio',
    description: 'Strict type safety, generics, utility types, and modern ESNext features.',
  },
  {
    name: 'JavaScript (ES6+)',
    level: 93,
    category: 'Programming Languages',
    experienceYears: '3+ yrs',
    iconName: 'FileCode2',
    featuredProject: 'NeuroFlow AI',
    description: 'Async/Await, Closures, Event Loop, DOM manipulation, and V8 optimization.',
  },
  {
    name: 'Python',
    level: 90,
    category: 'Programming Languages',
    experienceYears: '3+ yrs',
    iconName: 'Terminal',
    featuredProject: 'VisionPulse ML',
    description: 'Data Science, PyTorch, automation scripts, and AI agent frameworks.',
  },
  {
    name: 'C++',
    level: 88,
    category: 'Programming Languages',
    experienceYears: '3+ yrs',
    iconName: 'Cpu',
    featuredProject: 'Algoverse 3D',
    description: 'OOP, STL, memory management, algorithmic problem solving & DSA.',
  },
  {
    name: 'SQL',
    level: 92,
    category: 'Programming Languages',
    experienceYears: '3+ yrs',
    iconName: 'Database',
    featuredProject: 'EchoMarket',
    description: 'Complex joins, indexing, query optimization, and schema normalization.',
  },

  // Frontend
  {
    name: 'React.js',
    level: 94,
    category: 'Frontend',
    experienceYears: '3+ yrs',
    iconName: 'Atom',
    featuredProject: 'NeuroFlow AI',
    description: 'Custom hooks, Context API, state management, Suspense, Concurrent Mode.',
  },
  {
    name: 'Next.js (App Router)',
    level: 92,
    category: 'Frontend',
    experienceYears: '2+ yrs',
    iconName: 'Layers',
    featuredProject: 'DevNexus Cloud',
    description: 'Server Components (RSC), SSR, SSG, Server Actions, Route Handlers, SEO.',
  },
  {
    name: 'Tailwind CSS',
    level: 95,
    category: 'Frontend',
    experienceYears: '3+ yrs',
    iconName: 'Palette',
    description: 'Responsive design, custom design tokens, animations, dark mode palettes.',
  },
  {
    name: 'HTML5 & Modern CSS3',
    level: 96,
    category: 'Frontend',
    experienceYears: '4+ yrs',
    iconName: 'Layout',
    description: 'Semantic markup, accessibility (a11y), CSS Grid, Flexbox, Keyframes.',
  },
  {
    name: 'Framer Motion',
    level: 88,
    category: 'Frontend',
    experienceYears: '2+ yrs',
    iconName: 'Sparkles',
    description: 'Layout animations, gesture recognition, scroll parallax, spring physics.',
  },

  // Backend & APIs
  {
    name: 'Spring Boot',
    level: 92,
    category: 'Backend & APIs',
    experienceYears: '2+ yrs',
    iconName: 'Server',
    featuredProject: 'DevNexus Cloud',
    description: 'Dependency injection, Spring MVC, Security, Spring Data JPA, microservices.',
  },
  {
    name: 'Hibernate',
    level: 89,
    category: 'Backend & APIs',
    experienceYears: '2+ yrs',
    iconName: 'Network',
    description: 'Object-Relational Mapping (ORM), session management, caching, HQL.',
  },
  {
    name: 'JDBC / Servlets / JSP',
    level: 88,
    category: 'Backend & APIs',
    experienceYears: '3+ yrs',
    iconName: 'Zap',
    description: 'Dynamic web page generation, request handling, direct database connectivity.',
  },
  {
    name: 'RESTful API Design',
    level: 93,
    category: 'Backend & APIs',
    experienceYears: '3+ yrs',
    iconName: 'Share2',
    description: 'Stateless architecture, OpenAPI / Swagger specs, CORS, HTTP caching.',
  },

  // AI & Machine Learning
  {
    name: 'OpenAI API & LLMs',
    level: 92,
    category: 'AI & Machine Learning',
    experienceYears: '2+ yrs',
    iconName: 'Bot',
    featuredProject: 'NeuroFlow AI',
    description: 'Prompt engineering, Function calling, Structured outputs, Embeddings.',
  },
  {
    name: 'LangChain',
    level: 88,
    category: 'AI & Machine Learning',
    experienceYears: '2+ yrs',
    iconName: 'Cpu',
    featuredProject: 'NeuroFlow AI',
    description: 'Multi-agent orchestration, vector memory retrieval, document splitters.',
  },
  {
    name: 'Scikit-Learn',
    level: 85,
    category: 'AI & Machine Learning',
    experienceYears: '2+ yrs',
    iconName: 'BarChart3',
    description: 'Regression, classification, random forests, feature scaling, PCA.',
  },
  {
    name: 'spaCy / NLP',
    level: 83,
    category: 'AI & Machine Learning',
    experienceYears: '2+ yrs',
    iconName: 'FileText',
    description: 'Named Entity Recognition (NER), tokenization, semantic similarity.',
  },

  // Databases & Cloud
  {
    name: 'MySQL',
    level: 93,
    category: 'Databases & Cloud',
    experienceYears: '3+ yrs',
    iconName: 'Database',
    featuredProject: 'EchoMarket',
    description: 'Relational data modeling, schema optimization, transaction isolation, profiling.',
  },
  {
    name: 'Docker',
    level: 82,
    category: 'Databases & Cloud',
    experienceYears: '2+ yrs',
    iconName: 'Container',
    description: 'Containerization, Dockerfile multi-stage builds, Docker Compose.',
  },

  // DevOps & Tools
  {
    name: 'Git & GitHub',
    level: 94,
    category: 'DevOps & Tools',
    experienceYears: '3+ yrs',
    iconName: 'GitBranch',
    description: 'Branching workflows, PR reviews, merge conflict resolution, Actions CI/CD.',
  },
  {
    name: 'IntelliJ IDEA',
    level: 92,
    category: 'DevOps & Tools',
    experienceYears: '3+ yrs',
    iconName: 'TerminalSquare',
    description: 'Advanced debugging, profiler tools, project management for Spring architectures.',
  },
  {
    name: 'Postman',
    level: 91,
    category: 'DevOps & Tools',
    experienceYears: '3+ yrs',
    iconName: 'Share2',
    description: 'API testing, collection runner, environment variables, mock servers.',
  },

  // Core Engineering
  {
    name: 'Data Structures & Algorithms',
    level: 90,
    category: 'Core Engineering',
    experienceYears: '3+ yrs',
    iconName: 'Binary',
    description: 'Arrays, Trees, Graphs, Dynamic Programming, Greedy algorithms, Heaps.',
  },
  {
    name: 'System Design (Fundamentals)',
    level: 84,
    category: 'Core Engineering',
    experienceYears: '2+ yrs',
    iconName: 'Boxes',
    description: 'Scalability, Load Balancing, Caching, CAP Theorem, Microservices vs Monolith.',
  },
];

export const projectsData: Project[] = [
  {
    id: 'neuroflow-ai',
    title: 'NeuroFlow AI',
    tagline: 'Autonomous AI Multi-Agent Workflow Engine & LLM Orchestrator',
    description:
      'A powerful enterprise platform for creating, visualizing, and executing collaborative multi-agent AI pipelines. Integrates RAG with vector search, tool calling, and live streaming trace analytics.',
    category: 'AI / ML',
    featured: true,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Next.js 14', 'TypeScript', 'LangChain', 'Python FastAPI', 'OpenAI API', 'Tailwind CSS', 'MySQL'],
    githubUrl: 'https://github.com/aanandwayare/neuroflow-ai',
    liveUrl: 'https://neuroflow-ai-demo.vercel.app',
    stats: [
      { label: 'Latency Reduction', value: '45%' },
      { label: 'Agent Tasks Handled', value: '10K+' },
      { label: 'Token Efficiency', value: '3.2x' },
    ],
    caseStudy: {
      overview:
        'Engineered an end-to-end framework allowing developers to build autonomous agent swarms that collaborate on complex tasks such as code generation, deep research, and automated data synthesis.',
      architecture: [
        'Next.js 14 App Router client for reactive graph-based agent workflow builder.',
        'FastAPI asynchronous microservice handling LLM chains and LangChain tool dispatching.',
        'Vector memory subsystem with MySQL for dynamic semantic retrieval (RAG).',
        'Server-Sent Events (SSE) for token-by-token streaming and real-time execution graphs.',
      ],
      challenges: [
        'Preventing agent looping and infinite token consumption during complex reasoning steps.',
        'Maintaining low latency while coordinating multiple interdependent agent tool executions.',
      ],
      solutions: [
        'Implemented recursive circuit breakers, structured JSON output validation, and stateful step timers.',
        'Utilized parallel task execution pools with async Python workers to handle non-blocking IO.',
      ],
      features: [
        'Drag-and-drop agent workflow visualizer with node connection rules',
        'Custom memory retention modules (Conversational Buffer, Vector Store, Summary Memory)',
        'Built-in prompt debugger with token cost calculator and temperature slider',
        'Real-time streaming agent thought process and tool invocation inspection',
      ],
      futureRoadmap: [
        'Support for local open-source LLMs via Ollama & vLLM',
        'Multi-tenant team collaboration workspaces',
      ],
    },
  },
  {
    id: 'devnexus-cloud',
    title: 'DevNexus Cloud',
    tagline: 'Collaborative Real-Time Developer Workspace & Java Backend Canvas',
    description:
      'A full-stack modern developer platform enabling multi-user real-time code collaboration, live compiler sandboxes, instant video/chat huddles, and automated GitHub repository synchronization.',
    category: 'Full Stack',
    featured: true,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Next.js', 'React', 'TypeScript', 'Java', 'Spring Boot', 'Hibernate', 'WebSockets', 'MySQL'],
    githubUrl: 'https://github.com/aanandwayare/devnexus-cloud',
    liveUrl: 'https://devnexus-cloud.vercel.app',
    stats: [
      { label: 'Sync Latency', value: '<25ms' },
      { label: 'Supported Languages', value: '12+' },
      { label: 'Concurrent Users', value: '500+' },
    ],
    caseStudy: {
      overview:
        'DevNexus was designed to solve friction in remote pair programming and technical interviews by combining low-latency shared editors with sandboxed code execution and interactive debugging.',
      architecture: [
        'Next.js 14 App Router frontend with Monaco Editor integration.',
        'Spring Boot WebSocket gateway with Operational Transformation (OT) / CRDT for conflict-free multi-cursor syncing.',
        'Docker container pool for isolated, secure code execution across 12 programming languages.',
        'MySQL with Hibernate for resilient workspace persistence.',
      ],
      challenges: [
        'Handling race conditions and cursor position drift across rapid simultaneous keystrokes.',
        'Preventing malicious code execution or resource exhaustion in compiler sandboxes.',
      ],
      solutions: [
        'Engineered an optimistic CRDT sync layer with server-side reconciliation.',
        'Isolated code execution inside ephemeral Docker containers with strict CPU/memory limits and network disabled.',
      ],
      features: [
        'Multi-cursor live code editing with user color badges and presence indicators',
        'Instant one-click execution sandbox with stdin/stdout streaming',
        'Integrated WebRTC voice & video huddles with screen share',
        'Git branch management & direct commit push to GitHub repositories',
      ],
      futureRoadmap: [
        'AI pair programmer assistant directly embedded into the editor',
        'Custom template marketplace for Spring Boot and Python microservices',
      ],
    },
  },
  {
    id: 'visionpulse-ml',
    title: 'VisionPulse ML',
    tagline: 'Real-Time Computer Vision & Medical Imaging Diagnostic Suite',
    description:
      'A machine learning application utilizing Convolutional Neural Networks and OpenCV for real-time anomaly detection, medical scan classification, and interactive heat-map Grad-CAM visualizations.',
    category: 'AI / ML',
    featured: true,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Python', 'OpenCV', 'Scikit-Learn', 'Flask', 'React', 'Tailwind CSS'],
    githubUrl: 'https://github.com/aanandwayare/visionpulse-ml',
    liveUrl: 'https://visionpulse-ml.vercel.app',
    stats: [
      { label: 'Classification Accuracy', value: '96.8%' },
      { label: 'Inference Speed', value: '42ms' },
      { label: 'Dataset Scans Tested', value: '25,000+' },
    ],
    caseStudy: {
      overview:
        'VisionPulse provides an intuitive, high-accuracy diagnostic aid for healthcare professionals to inspect radiological scans, identify micro-anomalies, and review visual explainability heatmaps.',
      architecture: [
        'Fine-tuned ResNet-50 & DenseNet-121 architectures optimized for medical image features.',
        'Grad-CAM (Gradient-weighted Class Activation Mapping) engine generating visual explainability overlays.',
        'Flask REST API providing streaming inference endpoints with batch image preprocessing.',
        'Tailwind CSS & React interface featuring interactive DICOM viewer tools and zoom/contrast filters.',
      ],
      challenges: [
        'High class imbalance in rare condition radiology datasets.',
        'Explaining AI decisions to medical practitioners to foster trust and validation.',
      ],
      solutions: [
        'Employed focal loss functions and extensive data augmentation (elastic transforms, affine rotations).',
        'Integrated Grad-CAM heatmaps showing exact activation regions influencing the model classification.',
      ],
      features: [
        'Drag-and-drop scan upload with automatic format normalization',
        'Side-by-side comparative inspection with toggleable Grad-CAM heatmap overlay',
        'Automated PDF diagnostic report generator with confidence scores',
        'Historical scan tracker with longitudinal progression graphs',
      ],
      futureRoadmap: [
        '3D volumetric CT/MRI scan reconstruction',
        'Federated learning integration for private hospital deployments',
      ],
    },
  },
  {
    id: 'algoverse-3d',
    title: 'Algoverse 3D',
    tagline: 'Interactive 3D Data Structures & Algorithm Visualization Sandbox',
    description:
      'An educational 3D visualizer that transforms abstract data structures (Trees, Graphs, Sorting, Pathfinding) into interactive, step-by-step spatial animations with time-complexity analysis.',
    category: 'Tools & Systems',
    featured: false,
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=1200&auto=format&fit=crop',
    technologies: ['React', 'Three.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    githubUrl: 'https://github.com/aanandwayare/algoverse-3d',
    liveUrl: 'https://algoverse-3d.vercel.app',
    stats: [
      { label: 'Algorithms Covered', value: '25+' },
      { label: 'Student Users', value: '1.2K+' },
      { label: 'Frame Rate', value: '60 FPS' },
    ],
    caseStudy: {
      overview:
        'Built to demystify complex algorithms for engineering students through intuitive 3D spatial representations, step-by-step playback, and code line highlighting.',
      architecture: [
        'Three.js scene graph rendering dynamic node graphs, 3D bar arrays, and maze grids.',
        'Custom animation state engine controlling rewind, pause, step-forward, and variable speed execution.',
        'Synchronized pseudocode highlighter showing the exact algorithm line corresponding to the current 3D state.',
      ],
      challenges: ['Maintaining 60 FPS animation performance when rendering large graph traversals (Dijkstra, A*).'],
      solutions: ['Utilized instanced mesh rendering in Three.js and decoupled algorithm execution steps from render loops.'],
      features: [
        'Visualizations for Sorting, Binary Search Trees, AVL Trees, Graphs (BFS/DFS, Dijkstra, A*)',
        'Custom dataset input with randomize and worst-case scenario presets',
        'Live Big-O notation complexity counters (Time & Space)',
      ],
      futureRoadmap: ['Dynamic Programming grid 3D elevation maps', 'Multiplayer algorithm race mode'],
    },
  },
  {
    id: 'echomarket',
    title: 'EchoMarket Intelligent Commerce',
    tagline: 'High-Performance E-Commerce Platform with Java Spring Boot Backend',
    description:
      'A full-stack, scalable shopping platform featuring personalized AI product recommendations, real-time inventory management, Stripe payment processing, and an administrative analytics dashboard.',
    category: 'Full Stack',
    featured: false,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
    technologies: ['Next.js', 'React', 'Java', 'Spring Boot', 'Hibernate', 'MySQL', 'Stripe API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/aanandwayare/echomarket',
    liveUrl: 'https://echomarket-demo.vercel.app',
    stats: [
      { label: 'Checkout Conversion', value: '+32%' },
      { label: 'Page Load Speed', value: '0.6s' },
      { label: 'Test Transactions', value: '$50K+' },
    ],
    caseStudy: {
      overview:
        'Created a modern headless e-commerce store optimized for sub-second page transitions, dynamic AI personalization, and frictionless checkout experiences.',
      architecture: [
        'Next.js Incremental Static Regeneration (ISR) for instant product page delivery.',
        'Collaborative filtering recommendation engine built in Spring Boot and cached with Redis.',
        'Stripe webhooks handling secure payment confirmation and order lifecycle management.',
        'MySQL backend with optimized indexes for instant faceted search.',
      ],
      challenges: ['Preventing overselling during flash sale spikes and ensuring sub-second search response times.'],
      solutions: ['Implemented distributed locks on inventory items and leveraged SQL indexes.'],
      features: [
        'Faceted product filtering with live URL state sync',
        'AI "Customers Also Loved" recommendation carousel based on cart contents',
        'Stripe checkout with multiple currency support',
        'Admin dashboard with sales charts and real-time inventory alerts',
      ],
      futureRoadmap: ['AR 3D product preview mode', 'Voice search integration'],
    },
  },
];

export const timelineData: TimelineItem[] = [
  {
    id: 'timeline-vikrant-intern',
    year: 'Apr 2026 – Jun 2026',
    title: 'Software Developer Intern',
    subtitle: 'Vikrant Novatech Pvt. Ltd.',
    organization: 'Vikrant Novatech Pvt. Ltd.',
    location: 'Pune, India',
    description: [
      'Developed V-Transport ERP modules using React and MySQL for vehicle management, billing, and maintenance workflows.',
      'Built Hotel & Bar Management ERP features using PHP, JavaScript, HTML, CSS, and MySQL for billing and operational workflows.',
      'Implemented FitPro Gym ERP modules using Python and MySQL for membership, payment, attendance, workout, and diet management.',
      'Contributed to application architecture, database workflows, requirement analysis, and process automation; explored PyTorch, Transformers, Diffusers, and OpenCV for AI/ML development tasks.',
    ],
    badge: 'Industry Internship',
    type: 'experience',
    icon: 'Briefcase',
  },
  {
    id: 'timeline-neura-lead',
    year: 'Sep 2026 – Present',
    title: 'Technical Head',
    subtitle: 'NEURA – AI & Data Science Technical Community, MMCOE',
    organization: 'MMCOE, Pune',
    location: 'Pune, Maharashtra, India',
    description: [
      'Supported technical coordination, student-led development, and knowledge-sharing in AI and software engineering.',
      'Co-developed the NEURA Prompt Engineering Hackathon Platform with FastAPI, PostgreSQL, and asynchronous LLM scoring.',
    ],
    badge: 'Leadership',
    type: 'milestone',
    icon: 'Sparkles',
  },
  {
    id: 'timeline-btech',
    year: 'Aug 2025 – May 2028',
    title: 'B.Tech in Artificial Intelligence & Data Science',
    subtitle: "Marathwada Mitra Mandal's College of Engineering, Pune",
    organization: 'MMCOE, Pune',
    location: 'Pune, Maharashtra, India',
    description: [
      'Current CGPA: 8.61.',
      'Focusing on Artificial Intelligence, Machine Learning, Data Structures & Algorithms, OOP, and Database Management Systems.',
    ],
    badge: 'CGPA: 8.61',
    type: 'education',
    icon: 'GraduationCap',
  },
  {
    id: 'timeline-mountreach-intern',
    year: 'Jun 2024 – Jul 2024',
    title: 'Android Developer Intern',
    subtitle: 'Mountreach Solution Pvt. Ltd.',
    organization: 'Mountreach Solution Pvt. Ltd.',
    location: 'Maharashtra, India',
    description: [
      'Contributed to Android application development, UI implementation, debugging, and optimization.',
    ],
    badge: 'Internship',
    type: 'experience',
    icon: 'Smartphone',
  },
  {
    id: 'timeline-diploma',
    year: 'Jun 2022 – May 2025',
    title: 'Diploma in Computer Engineering',
    subtitle: 'Government Polytechnic, Arvi',
    organization: 'Government Polytechnic, Arvi',
    location: 'Arvi, Maharashtra, India',
    description: [
      'Graduated with 91.03% aggregate.',
      'Built core foundations in C++, OOP, relational databases (MySQL), and software development.',
    ],
    badge: '91.03%',
    type: 'education',
    icon: 'Award',
  },
  {
    id: 'timeline-ssc',
    year: 'Jun 2021 – Apr 2022',
    title: 'Secondary School Certificate (SSC)',
    subtitle: 'Nirmal English School, Arvi',
    organization: 'Nirmal English School, Arvi',
    location: 'Arvi, Maharashtra, India',
    description: [
      'Completed SSC with 94.60% aggregate.',
    ],
    badge: '94.60%',
    type: 'education',
    icon: 'Award',
  },
];

export const certificationsData = [
  {
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'AWS Academy',
    year: '',
    credentialId: '',
    skills: ['Cloud Foundations', 'AWS Core Services', 'Cloud Architecture'],
  },
  {
    title: 'SQL Masterclass',
    issuer: 'Udemy',
    year: '',
    credentialId: '',
    skills: ['SQL', 'Relational Databases', 'Querying'],
  },
  {
    title: 'Data Structures and Algorithms',
    issuer: 'Udemy',
    year: '',
    credentialId: '',
    skills: ['DSA', 'Problem Solving', 'Algorithms'],
  },
];

export const faqData: FAQItem[] = [
  {
    category: 'Recruiter',
    question: 'Is Soham available for internships or software / AI roles?',
    answer:
      'Yes! Soham is actively open to software engineering internships, backend/full-stack roles, and AI/ML opportunities where he can apply his Python, FastAPI, Flask, Django, LangChain, React, PostgreSQL/MySQL, and ML/CV experience.',
  },
  {
    category: 'Recruiter',
    question: 'What industry experience does Soham have?',
    answer:
      'He completed a Software Developer Internship at Vikrant Novatech Pvt. Ltd. (building V-Transport ERP, Hotel & Bar Management ERP, and FitPro Gym ERP modules alongside AI/ML R&D) and an Android Developer Internship at Mountreach Solution Pvt. Ltd.',
  },
  {
    category: 'Technical',
    question: 'What is Soham’s primary tech stack?',
    answer:
      'Languages: Python, C++, JavaScript, PHP, SQL. Backend & Web: FastAPI, Flask, Django, React, REST APIs, SQLAlchemy. Databases: PostgreSQL, MySQL, SQLite, Redis. AI/ML: TensorFlow, PyTorch, Scikit-learn, OpenCV, Transformers, LangChain. Tools: Git, GitHub, Linux, Docker, PyTest, JWT, RBAC.',
  },
  {
    category: 'Technical',
    question: 'How does Soham ensure backend reliability and code quality?',
    answer:
      'He implements JWT authentication, role-based access control (RBAC), database row-level locking for concurrency-safe transactions (FEFO allocation in Medi_Flow), timeout/retry handling, and automated API testing with PyTest and GitHub Actions.',
  },
  {
    category: 'General',
    question: 'Where is Soham located and what is his leadership background?',
    answer:
      'Soham is based in Pune, Maharashtra, India, pursuing his B.Tech in AI & Data Science at MMCOE (CGPA: 8.61). He serves as Technical Head at NEURA – AI & Data Science Technical Community, MMCOE.',
  },
];

export const recruiterFaqs = faqData;

export const resumeData = {
  name: personalInfo.name,
  title: personalInfo.role,
  summary: personalInfo.bioSummary,
  contact: {
    email: personalInfo.email,
    phone: personalInfo.phone,
    location: personalInfo.location,
    github: personalInfo.socials.github,
    linkedin: personalInfo.socials.linkedin,
    leetcode: personalInfo.socials.leetcode,
  },
  experience: [
    {
      company: 'Vikrant Novatech Pvt. Ltd.',
      role: 'Software Developer Intern',
      duration: 'Apr 2026 – Jun 2026',
      highlights: [
        'Developed V-Transport ERP modules using React and MySQL for vehicle management, billing, and maintenance workflows.',
        'Built Hotel & Bar Management ERP features using PHP, JavaScript, HTML, CSS, and MySQL for billing and operational workflows.',
        'Implemented FitPro Gym ERP modules using Python and MySQL for membership, payment, attendance, workout, and diet management.',
        'Contributed to application architecture, database workflows, requirement analysis, and process automation; explored PyTorch, Transformers, Diffusers, and OpenCV for AI/ML development tasks.',
      ],
    },
    {
      company: 'Mountreach Solution Pvt. Ltd.',
      role: 'Android Developer Intern',
      duration: 'Jun 2024 – Jul 2024',
      highlights: [
        'Contributed to Android application development, UI implementation, debugging, and optimization.',
      ],
    },
  ],
  leadership: [
    {
      organization: 'NEURA – AI & Data Science Technical Community, MMCOE',
      role: 'Technical Head',
      description:
        'Supported technical coordination, student-led development, and knowledge-sharing in AI and software engineering.',
    },
  ],
  certifications: [
    'AWS Academy Graduate – Cloud Foundations',
    'SQL Masterclass – Udemy',
    'Data Structures and Algorithms – Udemy',
  ],
  education: [
    {
      degree: 'B.Tech in Artificial Intelligence & Data Science',
      institution: "Marathwada Mitra Mandal's College of Engineering, Pune",
      duration: 'Aug 2025 – May 2028',
      grade: 'CGPA: 8.61',
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'Government Polytechnic, Arvi',
      duration: 'Jun 2022 – May 2025',
      grade: '91.03%',
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Nirmal English School, Arvi',
      duration: 'Jun 2021 – Apr 2022',
      grade: '94.60%',
    },
  ],
  skills: [
    {
      category: 'Programming & Core CS',
      items: ['Python', 'C++', 'JavaScript', 'PHP', 'SQL', 'DSA', 'OOP', 'Problem Solving'],
    },
    {
      category: 'Web & Backend',
      items: ['FastAPI', 'Flask', 'Django', 'React', 'REST APIs', 'SQLAlchemy'],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'PostgreSQL', 'SQLite', 'Redis', 'SQL/NoSQL'],
    },
    {
      category: 'AI / ML',
      items: ['Machine Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'OpenCV', 'Transformers', 'LangChain'],
    },
    {
      category: 'Tools & Engineering',
      items: ['Git', 'GitHub', 'Linux', 'Docker', 'PyTest', 'Software Testing', 'JWT', 'RBAC', 'Cursor', 'GitHub Copilot', 'Claude Code'],
    },
  ],
  projects: [
    {
      name: 'Medi_Flow – Pharmacy Management System',
      tech: ['Python', 'Flask', 'React', 'PostgreSQL', 'OpenCV', 'Tesseract OCR'],
      highlights: [
        'Developed a dual-portal pharmacy platform with JWT authentication, RBAC, POS billing, and customer ordering.',
        'Implemented asynchronous OCR using OpenCV & Tesseract and concurrency-safe FEFO allocation with PostgreSQL row-level locking.',
      ],
    },
    {
      name: 'NEURA – Prompt Engineering Platform',
      tech: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Groq API', 'PyTest'],
      highlights: [
        'Co-developed a prompt evaluation tournament arena with queued background LLM scoring, rubric checks, and leaderboards.',
        'Implemented JWT authentication, RBAC, timeout/retry handling, safety checks, and automated API testing using PyTest.',
      ],
    },
    {
      name: 'FoodShield – AI-Powered Food Fraud Detection',
      tech: ['React', 'Spring Boot', 'Python', 'TensorFlow', 'PostgreSQL', 'Docker'],
      highlights: [
        'Designed a 3-service Dockerized architecture with MobileNetV2 and EfficientNetB0 image verification.',
        'Implemented perceptual-hash duplicate detection, EXIF analysis, blacklisting, trust levels, and JWT role access control.',
      ],
    },
  ],
};
