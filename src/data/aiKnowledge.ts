import { personalInfo } from './portfolioData';

export interface AIResponse {
  answer: string;
  suggestedAction?: {
    label: string;
    actionType: 'scroll' | 'modal' | 'external' | 'copy';
    target: string;
  };
  relatedChips?: string[];
}

export const promptSuggestions = [
  'Why should we hire Soham?',
  'Tell me about his AI & ML projects',
  'What is his full tech stack?',
  "Summarize Soham's education & internships",
  'How do I contact or schedule an interview?',
  'Tell me about Medi_Flow and NEURA',
];

export function queryAIAssistant(query: string): AIResponse {
  const q = query.toLowerCase().trim();

  // Hiring / Recruiter Pitch
  if (
    q.includes('why hire') ||
    q.includes('hire him') ||
    q.includes('why should we hire') ||
    q.includes('value') ||
    q.includes('strengths') ||
    q.includes('candidate')
  ) {
    return {
      answer: `**Why Soham Nilesh Ghatol is a strong engineering hire:**\n\n1. **Industry ERP & Backend Experience:** At Vikrant Novatech Pvt. Ltd., Soham built production modules across V-Transport ERP (React, MySQL), Hotel & Bar Management ERP (PHP, JS, MySQL), and FitPro Gym ERP (Python, MySQL), plus Android UI optimization at Mountreach Solution.\n2. **Production-Minded Engineering:** Implements JWT authentication, RBAC, PostgreSQL row-level locking (FEFO allocation), queued background workers, and automated PyTest / GitHub Actions testing.\n3. **Applied AI & Computer Vision:** Practical experience with TensorFlow, PyTorch, OpenCV, Tesseract OCR, and Transformers.\n4. **Technical Leadership:** Serves as Technical Head at **NEURA** (AI & Data Science Technical Community, MMCOE) while maintaining an **8.61 CGPA**.`,
      suggestedAction: {
        label: 'View Featured Projects',
        actionType: 'scroll',
        target: '#projects',
      },
      relatedChips: ['Tell me about his AI & ML projects', 'How do I contact him?', 'Download his resume'],
    };
  }

  // AI & Machine Learning
  if (
    q.includes('ai') ||
    q.includes('machine learning') ||
    q.includes('ml') ||
    q.includes('llm') ||
    q.includes('neura') ||
    q.includes('foodshield') ||
    q.includes('ocr') ||
    q.includes('opencv') ||
    q.includes('langchain')
  ) {
    return {
      answer: `**Soham's AI, ML & Computer Vision Work:**\n\n- **NEURA – Prompt Engineering Platform:** Co-developed a "Fix the Prompt" hackathon arena with a queued background worker for asynchronous Groq API LLM scoring, rule-based behaviour checks, RBAC, and PyTest automation.\n- **Medi_Flow – Prescription OCR:** Built asynchronous prescription text extraction using **OpenCV** and **Tesseract OCR**, plus a fuzzy-matching medication chatbot.\n- **FoodShield (Beta):** Multi-service refund fraud detection using MobileNetV2, EfficientNetB0, perceptual hashing, and EXIF metadata analysis.\n- **Core AI/ML Stack:** Python, TensorFlow, PyTorch, Scikit-learn, OpenCV, Transformers, and LangChain.`,
      suggestedAction: {
        label: 'Inspect Projects',
        actionType: 'scroll',
        target: '#projects',
      },
      relatedChips: ['What is his full tech stack?', 'Tell me about Medi_Flow', 'View his skills matrix'],
    };
  }

  // Full Tech Stack / Skills
  if (
    q.includes('tech stack') ||
    q.includes('skills') ||
    q.includes('technologies') ||
    q.includes('languages') ||
    q.includes('frameworks') ||
    q.includes('tools')
  ) {
    return {
      answer: `**Soham's Core Technical Stack:**\n\n- **Programming & Core CS:** Python, C++, JavaScript, PHP, SQL, DSA, OOP, Problem Solving\n- **Web & Backend:** FastAPI, Flask, Django, React, REST APIs, SQLAlchemy\n- **Databases:** MySQL, PostgreSQL, SQLite, Redis, SQL/NoSQL\n- **AI / ML:** Machine Learning, TensorFlow, PyTorch, Scikit-learn, OpenCV, Transformers, LangChain\n- **Tools & Engineering:** Git, GitHub, Linux, Docker, PyTest, Software Testing, Debugging, JWT, RBAC, Cursor, GitHub Copilot, Claude Code`,
      suggestedAction: {
        label: 'Explore Interactive Skills Matrix',
        actionType: 'scroll',
        target: '#skills',
      },
      relatedChips: ['Tell me about his React experience', 'Why should we hire Soham?', 'Summarize education'],
    };
  }

  // Education / Background / Internships
  if (
    q.includes('education') ||
    q.includes('college') ||
    q.includes('university') ||
    q.includes('mmcoe') ||
    q.includes('degree') ||
    q.includes('diploma') ||
    q.includes('school') ||
    q.includes('internship') ||
    q.includes('experience') ||
    q.includes('background')
  ) {
    return {
      answer: `**Soham's Education & Industry Experience:**\n\n1. **Software Developer Intern @ Vikrant Novatech Pvt. Ltd. (Apr 2026 – Jun 2026):**\n   * Built V-Transport ERP (React, MySQL), Hotel & Bar ERP (PHP, JS, MySQL), and FitPro Gym ERP (Python, MySQL), plus AI/ML R&D.\n2. **Android Developer Intern @ Mountreach Solution Pvt. Ltd. (Jun 2024 – Jul 2024):**\n   * Android app development, UI implementation, debugging, and optimization.\n3. **B.Tech in AI & Data Science @ MMCOE, Pune (Aug 2025 – May 2028):** CGPA **8.61** | Technical Head at **NEURA**.\n4. **Diploma in Computer Engineering @ Government Polytechnic, Arvi (Jun 2022 – May 2025):** **91.03%**.\n5. **SSC @ Nirmal English School, Arvi:** **94.60%**.`,
      suggestedAction: {
        label: 'View Experience & Education',
        actionType: 'scroll',
        target: '#experience',
      },
      relatedChips: ['Download ATS Resume', 'View projects', 'Contact Soham'],
    };
  }

  // Contact / Hire / Phone / Email
  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('location') ||
    q.includes('reach') ||
    q.includes('connect') ||
    q.includes('interview') ||
    q.includes('message')
  ) {
    return {
      answer: `**Get in Touch with Soham:**\n\n- 📧 **Email:** [${personalInfo.email}](mailto:${personalInfo.email})\n- 📞 **Phone:** [${personalInfo.phone}](tel:${personalInfo.phone})\n- 📍 **Location:** Pune, Maharashtra, India\n- 🔗 **LinkedIn:** [soham-ghatol-8579b936a](${personalInfo.socials.linkedin})\n- 💻 **GitHub:** [SohamGhatol](${personalInfo.socials.github})\n- 🧩 **LeetCode:** [SohamGhatol](${personalInfo.socials.leetcode})\n\nHe responds promptly to internship, full-time, and technical collaboration inquiries!`,
      suggestedAction: {
        label: 'Go to Contact Section',
        actionType: 'scroll',
        target: '#contact',
      },
      relatedChips: ['Why should we hire Soham?', 'What is his full tech stack?', 'View ATS Resume'],
    };
  }

  // Projects / Portfolio Work
  if (
    q.includes('project') ||
    q.includes('work') ||
    q.includes('built') ||
    q.includes('portfolio') ||
    q.includes('medi') ||
    q.includes('showcase')
  ) {
    return {
      answer: `**Soham's Featured Projects:**\n\n1. **NEURA (2026):** Prompt Engineering Hackathon Platform & LLM Scoring Engine built with Python, FastAPI, PostgreSQL, Groq API, SQLAlchemy, and JWT/RBAC.\n2. **Medi_Flow (2025):** Dual-portal Pharmacy Management & Online Ordering System with React, Flask, PostgreSQL row-level FEFO locking, OpenCV + Tesseract OCR, and CI tests.\n3. **FoodShield (2026, Beta):** AI-Assisted Food Delivery Refund Fraud Detection using React, Spring Boot, Python, TensorFlow, PostgreSQL, and Docker.`,
      suggestedAction: {
        label: 'Browse All Projects',
        actionType: 'scroll',
        target: '#projects',
      },
      relatedChips: ['Tell me about his AI & ML projects', 'What is his full tech stack?', 'How do I contact him?'],
    };
  }

  // React / Frontend
  if (q.includes('next.js') || q.includes('react') || q.includes('frontend')) {
    return {
      answer: `**Soham's Frontend & Full-Stack Experience:**\n\n- Built **V-Transport ERP** vehicle, billing, and maintenance UIs in React + MySQL.\n- Built the dual-portal **Medi_Flow** frontend with React, Tailwind CSS, and Zustand.\n- Developed **Hotel & Bar Management ERP** interfaces with HTML, CSS, and JavaScript.\n- Paired React frontends with FastAPI, Flask, and Spring Boot REST APIs.`,
      suggestedAction: {
        label: 'View Projects',
        actionType: 'scroll',
        target: '#projects',
      },
      relatedChips: ['View all skills', 'Tell me about Medi_Flow', 'Contact Soham'],
    };
  }

  // Resume
  if (q.includes('resume') || q.includes('cv') || q.includes('pdf') || q.includes('download')) {
    return {
      answer: `**Soham's Resume:**\n\nYou can view, copy raw text, or print/save a formatted ATS PDF directly from the Resume section.\n\n- **Highlights:** B.Tech AI & DS @ MMCOE Pune (8.61 CGPA), Diploma @ GP Arvi (91.03%), 2 Industry Internships (Vikrant Novatech & Mountreach Solution), Technical Head @ NEURA, AWS Cloud Foundations & Udemy certifications.`,
      suggestedAction: {
        label: 'Open Resume Hub',
        actionType: 'scroll',
        target: '#resume',
      },
      relatedChips: ['Why should we hire Soham?', 'What is his full tech stack?', 'How do I contact him?'],
    };
  }

  // Default fallback
  return {
    answer: `Soham Nilesh Ghatol is an **AI & Data Science engineering student** at MMCOE, Pune (8.61 CGPA) and **Technical Head at NEURA**, with industry internship experience in Python, ERP development, and AI/ML integration.\n\nAsk me anything about his **projects (NEURA, Medi_Flow, FoodShield)**, **internships**, **tech stack**, **education**, or **contact details**!`,
    suggestedAction: {
      label: 'Explore Projects & Skills',
      actionType: 'scroll',
      target: '#projects',
    },
    relatedChips: [
      'Why should we hire Soham?',
      'Tell me about his AI & ML projects',
      'What is his full tech stack?',
      'How do I contact or schedule an interview?',
    ],
  };
}

export const defaultSuggestedPrompts = promptSuggestions;

export function findAiResponse(query: string) {
  const res = queryAIAssistant(query);
  return {
    answer: res.answer,
    relatedLinks: res.suggestedAction
      ? [{ label: res.suggestedAction.label, url: res.suggestedAction.target }]
      : undefined,
  };
}
