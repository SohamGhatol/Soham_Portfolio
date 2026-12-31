'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

const PILLARS = [
  {
    index: '01',
    title: 'Backend & Workflow Automation',
    stack: 'Python · FastAPI · Flask · Django · PostgreSQL · MySQL',
    summary:
      'Engineering scalable REST APIs, concurrency-safe relational schemas, and automated operational workflows with clean architecture and PyTest.',
  },
  {
    index: '02',
    title: 'Applied AI & Computer Vision',
    stack: 'PyTorch · TensorFlow · LangChain · OpenCV · Tesseract OCR',
    summary:
      'Building practical ML pipelines for document OCR, image fraud screening, and asynchronous LLM evaluation with structured rubrics and retry handling.',
  },
  {
    index: '03',
    title: 'Technical Leadership & Execution',
    stack: 'Technical Head @ NEURA · MMCOE Pune',
    summary:
      'Coordinating student-led AI & software engineering initiatives, mentoring peers, and shipping full-stack systems from requirements to deployment.',
  },
];

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [showTerminal, setShowTerminal] = useState(false);
  const [terminalHistory, setTerminalHistory] = useState<
    Array<{ command: string; output: string }>
  >([
    {
      command: 'whoami',
      output: `${personalInfo.name} — AI & Data Science Undergrad @ MMCOE Pune | Technical Head @ NEURA`,
    },
  ]);
  const [inputCommand, setInputCommand] = useState('');

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputCommand.trim().toLowerCase();
    if (!cmd) return;

    let output = '';
    switch (cmd) {
      case 'help':
        output = 'Commands: whoami, skills, experience, projects, contact, clear';
        break;
      case 'whoami':
        output = `${personalInfo.name} — B.Tech AI & DS (CGPA: 8.61) | Python, FastAPI, Django, Flask, React & Applied AI.`;
        break;
      case 'skills':
        output =
          'Python, C++, JavaScript, PHP, SQL | React, Tailwind | FastAPI, Flask, Django | PyTorch, TensorFlow, LangChain, OpenCV | PostgreSQL, MySQL, Redis';
        break;
      case 'experience':
        output =
          'Software Developer Intern @ Vikrant Novatech (Apr–Jun 2026) | Android Intern @ Mountreach Solution (Jun–Jul 2024) | Technical Head @ NEURA';
        break;
      case 'projects':
        output = 'Medi_Flow | FoodShield | NEURA | Hostel & Mess Management';
        break;
      case 'contact':
        output = `Email: ${personalInfo.email} | Location: ${personalInfo.location}`;
        break;
      case 'clear':
      case 'cls':
        setTerminalHistory([]);
        setInputCommand('');
        return;
      default:
        output = `Command not found: ${cmd}. Type "help" for available commands.`;
    }

    setTerminalHistory((prev) => [...prev, { command: cmd, output }]);
    setInputCommand('');
  };

  return (
    <section
      id="about"
      className="relative py-16 sm:py-24 z-10 scroll-mt-14 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Concise Engineering Narrative */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-5"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-foreground tracking-[-0.025em]">
              Engineering{' '}
              <span className="text-primary">Approach</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-muted leading-relaxed">
              <p>
                I&apos;m an Artificial Intelligence &amp; Data Science engineering student at{' '}
                <span className="text-foreground font-medium">MMCOE, Pune</span> (8.61 CGPA),
                building on a Computer Engineering diploma from Government Polytechnic, Arvi (91.03%).
              </p>
              <p>
                Across industry internships at{' '}
                <span className="text-foreground font-medium">Vikrant Novatech</span> and{' '}
                <span className="text-foreground font-medium">Mountreach Solution</span>, I&apos;ve
                built production ERP modules, automated operational workflows, and applied computer
                vision and LLM tooling to real-world problems.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowTerminal((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-xs font-mono text-foreground transition-colors"
                aria-expanded={showTerminal}
              >
                <Terminal className="w-4 h-4 text-primary" />
                <span>{showTerminal ? 'Hide Interactive CLI' : 'Open Interactive CLI'}</span>
              </button>
            </div>

            {showTerminal && (
              <div className="rounded-xl border border-border bg-surface p-4 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between text-muted-foreground border-b border-border pb-2">
                  <span>soham@portfolio:~</span>
                  <span>type &quot;help&quot;</span>
                </div>
                <div className="space-y-2 max-h-44 overflow-y-auto">
                  {terminalHistory.map((item, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <div className="text-primary">$ {item.command}</div>
                      <div className="text-muted whitespace-pre-wrap">{item.output}</div>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 pt-1 border-t border-border">
                  <span className="text-primary">$</span>
                  <input
                    type="text"
                    value={inputCommand}
                    onChange={(e) => setInputCommand(e.target.value)}
                    placeholder="help | skills | projects"
                    aria-label="Portfolio terminal command input"
                    className="w-full bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none py-1"
                  />
                </form>
              </div>
            )}
          </motion.div>

          {/* Right Column: Hairline-Divided Engineering Pillars */}
          <div className="lg:col-span-7 divide-y divide-border border-y border-border">
            {PILLARS.map((pillar) => (
              <div key={pillar.index} className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
                <div className="sm:col-span-2 font-mono text-sm font-semibold text-primary tabular-nums">
                  {pillar.index}
                </div>
                <div className="sm:col-span-10 space-y-1.5">
                  <h3 className="text-lg sm:text-xl font-bold font-heading text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-mono text-primary">
                    {pillar.stack}
                  </p>
                  <p className="text-sm text-muted leading-relaxed pt-1">
                    {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
