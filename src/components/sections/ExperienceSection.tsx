'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { timelineData, certificationsData } from '@/data/portfolioData';
import AchievementsTimeline from '../experience/AchievementsTimeline';

export default function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;

  const experienceItems = timelineData.filter((item) => item.type !== 'education');
  const educationItems = timelineData.filter((item) => item.type === 'education');

  return (
    <section
      id="experience"
      className="relative py-16 sm:py-24 z-10 scroll-mt-14 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7 space-y-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-foreground tracking-[-0.025em]">
              Experience &amp;{' '}
              <span className="text-primary">Leadership</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed max-w-xl">
              Industry internships in production ERP engineering and student-led technical leadership at NEURA.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <span className="text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground">
              2 Internships · Technical Head @ NEURA
            </span>
          </div>
        </div>

        {/* Vertical Editorial Experience Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-border space-y-0 divide-y divide-border border-y border-border/0">
          {experienceItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.4,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: 'easeOut',
              }}
              className="relative py-8 sm:py-10 first:pt-2 last:pb-2 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              {/* Timeline Node Marker */}
              <span
                className="absolute -left-[29px] sm:-left-[37px] top-10 first:top-4 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background"
                aria-hidden="true"
              />

              {/* Left Meta Column: Year, Role Badge & Location */}
              <div className="md:col-span-4 space-y-2">
                <div className="font-mono text-xs sm:text-sm font-semibold text-primary tabular-nums">
                  {item.year}
                </div>
                <div className="inline-block text-[11px] font-mono uppercase tracking-[0.14em] px-2.5 py-0.5 rounded border border-border bg-surface text-muted">
                  {item.badge}
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground pt-1">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{item.location}</span>
                </div>
              </div>

              {/* Right Content Column: Role, Organization & Concise Impact */}
              <div className="md:col-span-8 space-y-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-foreground tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm font-medium text-muted mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {item.description.map((desc, dIdx) => (
                    <li
                      key={dIdx}
                      className="text-sm text-muted leading-relaxed flex items-start gap-2.5"
                    >
                      <span className="text-primary font-mono text-xs mt-1 shrink-0">—</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Editorial Achievements & Impact Timeline (with Mini Scroll Camera) */}
        <AchievementsTimeline />

        {/* Compact Education & Certifications Split */}
        <div
          id="education"
          className="mt-16 sm:mt-24 pt-14 sm:pt-16 border-t border-border grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Education Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-foreground tracking-tight">
                Education
              </h3>
              <p className="text-sm text-muted">
                Academic foundation in Artificial Intelligence, Data Science, and Computer Engineering.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {educationItems.map((edu) => (
                <div
                  key={edu.id}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-4 space-y-1">
                    <div className="text-xs font-mono tabular-nums text-primary font-semibold">
                      {edu.year}
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">
                      {edu.badge}
                    </div>
                  </div>
                  <div className="sm:col-span-8 space-y-1">
                    <h4 className="text-base font-bold font-heading text-foreground">
                      {edu.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted">
                      {edu.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-foreground tracking-tight">
                Certifications
              </h3>
              <p className="text-sm text-muted">
                Verified technical specializations.
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              {certificationsData.map((cert) => (
                <div key={cert.title} className="py-5 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-sm sm:text-base font-bold font-heading text-foreground">
                        {cert.title}
                      </h4>
                      <p className="text-xs font-mono text-muted-foreground mt-0.5">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="text-[11px] font-mono text-accent-success shrink-0">
                      Completed
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-mono px-2 py-0.5 rounded border border-border bg-surface text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
