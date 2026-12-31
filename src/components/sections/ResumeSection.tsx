'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Printer,
  Copy,
  Code2,
  Download,
  Phone,
  Mail,
  Linkedin,
  Github,
  Code,
} from 'lucide-react';
import { resumeData } from '@/data/portfolioData';
import { useToast } from '../ui/Toast';
import { copyToClipboard } from '@/lib/utils';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

export default function ResumeSection() {
  const [viewMode, setViewMode] = useState<'interactive' | 'ats'>('interactive');
  const { showToast } = useToast();

  const resumePdfUrl = '/Soham_Ghatol_resume%20(1).pdf';

  const handlePrint = () => {
    window.print();
  };

  const handleCopySummary = () => {
    const summaryText = `${resumeData.name} - ${resumeData.title}
Email: ${resumeData.contact.email} | Phone: ${resumeData.contact.phone} | Location: ${resumeData.contact.location}
GitHub: ${resumeData.contact.github} | LinkedIn: ${resumeData.contact.linkedin} | LeetCode: ${resumeData.contact.leetcode}

PROFESSIONAL SUMMARY:
${resumeData.summary}

TECHNICAL SKILLS:
${resumeData.skills.map((s) => `• ${s.category}: ${s.items.join(', ')}`).join('\n')}

PROFESSIONAL EXPERIENCE:
${resumeData.experience.map((exp) => `• ${exp.company} — ${exp.role} (${exp.duration})\n  ${exp.highlights.join('\n  ')}`).join('\n')}

EDUCATION:
${resumeData.education.map((e) => `• ${e.degree} - ${e.institution} (${e.duration}) | ${e.grade}`).join('\n')}

PROJECTS:
${resumeData.projects.map((p) => `• ${p.name} (${p.tech.join(', ')}): ${p.highlights.join('; ')}`).join('\n')}

LEADERSHIP EXPERIENCE:
${resumeData.leadership.map((l) => `• ${l.organization} — ${l.role}: ${l.description}`).join('\n')}

CERTIFICATIONS:
${resumeData.certifications.map((c) => `• ${c}`).join('\n')}
`;
    copyToClipboard(summaryText);
    showToast('ATS Plain-text resume copied to clipboard!');
  };

  return (
    <section id="resume" className="relative py-10 sm:py-12 z-10 scroll-mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (Hidden in Print) */}
        <div className="space-y-1.5 text-center max-w-2xl mx-auto mb-6 no-print">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
            <span className="w-4 h-[1.5px] bg-primary rounded-full" />
            <span>Resume</span>
            <span className="w-4 h-[1.5px] bg-primary rounded-full" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-foreground tracking-tight">
            My <span className="text-primary">Resume</span>
          </h2>
        </div>

        {/* Action Controls Toolbar (Hidden in Print) */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 sm:p-4 rounded-2xl border border-border bg-surface/75 backdrop-blur-xl mb-6 no-print shadow-sm">
          {/* Mode Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface border border-border">
            <button
              onClick={() => setViewMode('interactive')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${viewMode === 'interactive'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              Visual Interactive View
            </button>
            <button
              onClick={() => setViewMode('ats')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${viewMode === 'ats'
                  ? 'bg-primary text-white shadow-md'
                  : 'text-muted-foreground hover:text-foreground'
                }`}
            >
              ATS Printable Document
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopySummary}
              icon={<Copy className="w-3.5 h-3.5 text-primary" />}
            >
              Copy Raw Text
            </Button>
            <a
              href={resumePdfUrl}
              download="Soham_Ghatol_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-surface hover:bg-elevated text-xs font-semibold text-foreground transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-primary" />
              <span>Download PDF</span>
            </a>
            <Button
              variant="glow"
              size="sm"
              onClick={handlePrint}
              icon={<Printer className="w-3.5 h-3.5" />}
            >
              Print / Save PDF
            </Button>
          </div>
        </div>

        {/* View Mode Display */}
        <AnimatePresence mode="wait">
          {viewMode === 'interactive' ? (
            <motion.div
              key="interactive"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8 no-print"
            >
              {/* Executive Summary Card */}
              <Card className="p-6 sm:p-8 space-y-4 border-border">
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-bold font-heading text-foreground">
                      {resumeData.name}
                    </h3>
                    <p className="text-xs font-mono text-primary font-medium">{resumeData.title}</p>
                  </div>
                  <div className="hidden sm:flex flex-col text-right text-xs font-mono text-muted-foreground">
                    <span>{resumeData.contact.email}</span>
                    <span>{resumeData.contact.phone}</span>
                    <span>{resumeData.contact.location}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-primary font-bold">
                    Executive Profile
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {resumeData.summary}
                  </p>
                </div>
              </Card>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resumeData.skills.map((skillGroup) => (
                  <Card key={skillGroup.category} className="p-5 space-y-3 border-border">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-primary font-bold flex items-center gap-1.5">
                      <Code2 className="w-3.5 h-3.5" />
                      <span>{skillGroup.category}</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {skillGroup.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 text-xs font-mono rounded-md bg-elevated border border-border text-foreground/85"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Key Projects in Resume */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold font-heading text-foreground">
                  Notable Engineered Systems
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {resumeData.projects.map((proj) => (
                    <Card key={proj.name} className="p-6 space-y-3 border-border">
                      <div className="flex items-start justify-between">
                        <h4 className="text-base font-bold text-foreground">{proj.name}</h4>
                        <div className="flex gap-1">
                          {proj.tech.slice(0, 3).map((t) => (
                            <span
                              key={t}
                              className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ul className="space-y-1.5 text-xs text-muted-foreground">
                        {proj.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2">
                            <span className="text-primary font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Exact PDF-Formatted ATS Document View (Visible when ATS tab selected, and always in Print) */}
        <div
          className={`${viewMode === 'ats' ? 'block' : 'hidden'
            } print:block max-w-[850px] mx-auto bg-white text-[#111827] px-6 py-8 sm:px-12 sm:py-10 rounded-2xl border border-gray-200 print:border-none shadow-2xl print:shadow-none font-serif text-[13px] sm:text-[13.5px] leading-[1.45] space-y-4`}
        >
          {/* Header */}
          <div className="text-center space-y-1.5 pb-1">
            <h1 className="text-2xl sm:text-[28px] font-bold text-[#1D3EE8] tracking-tight font-serif">
              {resumeData.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[11.5px] sm:text-xs text-[#111827]">
              <a
                href={`tel:${resumeData.contact.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1 hover:text-[#1D3EE8]"
              >
                <Phone className="w-3 h-3" />
                <span>{resumeData.contact.phone}</span>
              </a>
              <span className="text-gray-400">|</span>
              <a
                href={`mailto:${resumeData.contact.email}`}
                className="inline-flex items-center gap-1 hover:text-[#1D3EE8] underline decoration-gray-300"
              >
                <Mail className="w-3 h-3" />
                <span>{resumeData.contact.email}</span>
              </a>
              <span className="text-gray-400">|</span>
              <a
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D3EE8]"
              >
                <Linkedin className="w-3 h-3" />
                <span>LinkedIn</span>
              </a>
              <span className="text-gray-400">|</span>
              <a
                href={resumeData.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D3EE8]"
              >
                <Github className="w-3 h-3" />
                <span>GitHub</span>
              </a>
              <span className="text-gray-400">|</span>
              <a
                href={resumeData.contact.leetcode}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#1D3EE8]"
              >
                <Code className="w-3 h-3" />
                <span>LeetCode</span>
              </a>
            </div>
            <p className="text-[11.5px] sm:text-xs text-[#374151]">
              {resumeData.contact.location}
            </p>
          </div>

          {/* Professional Summary */}
          <section className="space-y-1.5">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Professional Summary
            </h2>
            <p className="text-[12.5px] text-[#1F2937] leading-relaxed">
              AI &amp; Data Science engineering student with industry experience in{' '}
              <strong>Python, ERP development, and AI/ML integration</strong>. Skilled in{' '}
              <strong>C++, DSA, OOP, FastAPI, REST APIs, SQL, and Git</strong>, with project
              experience in backend development, software testing, and AI-powered applications.
              Technical Head at <strong>NEURA</strong>, experienced in collaborative technical
              initiatives and AI-assisted development.
            </p>
          </section>

          {/* Technical Skills */}
          <section className="space-y-1.5">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Technical Skills
            </h2>
            <div className="space-y-0.5 text-[12.5px] text-[#1F2937]">
              {resumeData.skills.map((s) => (
                <p key={s.category}>
                  <strong className="text-[#111827]">{s.category}:</strong>{' '}
                  {s.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          {/* Professional Experience */}
          <section className="space-y-2">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Professional Experience
            </h2>
            <div className="space-y-2.5">
              {resumeData.experience.map((exp) => (
                <div key={exp.company} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[13px] font-bold text-[#111827]">{exp.company}</h3>
                    <span className="text-[12px] italic text-[#374151]">{exp.duration}</span>
                  </div>
                  <p className="text-[12.5px] font-semibold text-[#111827]">{exp.role}</p>
                  <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] text-[#1F2937]">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="space-y-1.5">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Education
            </h2>
            <div className="space-y-1.5">
              {resumeData.education.map((edu) => (
                <div key={edu.degree} className="space-y-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[13px] font-bold text-[#111827]">
                      {edu.institution}
                    </h3>
                    <span className="text-[12px] italic text-[#374151]">{edu.duration}</span>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12.5px]">
                    <span className="text-[#1F2937]">{edu.degree}</span>
                    <span className="font-bold text-[#111827]">{edu.grade}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="space-y-2">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Projects
            </h2>
            <div className="space-y-2">
              {resumeData.projects.map((proj) => (
                <div key={proj.name} className="space-y-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[13px] font-bold text-[#111827]">{proj.name}</h3>
                    <a
                      href={resumeData.contact.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[11.5px] text-[#1D3EE8] hover:underline"
                    >
                      <Github className="w-3 h-3" />
                      <span>GitHub</span>
                    </a>
                  </div>
                  <p className="text-[12px] italic text-[#374151]">
                    {proj.tech.join(', ')}
                  </p>
                  <ul className="list-disc pl-5 space-y-0.5 text-[12.5px] text-[#1F2937]">
                    {proj.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership Experience */}
          <section className="space-y-1">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Leadership Experience
            </h2>
            {resumeData.leadership.map((lead) => (
              <div key={lead.organization} className="space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[13px] font-bold text-[#111827]">
                    {lead.organization}
                  </h3>
                  <span className="text-[12px] italic text-[#374151]">{lead.role}</span>
                </div>
                <p className="text-[12.5px] text-[#1F2937]">{lead.description}</p>
              </div>
            ))}
          </section>

          {/* Certifications */}
          <section className="space-y-1">
            <h2 className="text-[14px] font-bold text-[#111827] border-b border-gray-800 pb-0.5">
              Certifications
            </h2>
            <p className="text-[12.5px] text-[#1F2937]">
              {resumeData.certifications.join('  |  ')}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
