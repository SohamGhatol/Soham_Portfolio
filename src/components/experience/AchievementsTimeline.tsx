'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  animate,
} from 'framer-motion';
import { Camera } from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';

export interface AchievementMilestone {
  number: string;
  category: 'DSA' | 'LEAD' | 'WORK';
  stat?: string;
  statCountTarget?: number;
  statSuffix?: string;
  title: string;
  organization?: string;
  duration?: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  isExternal?: boolean;
}

const ACHIEVEMENTS: AchievementMilestone[] = [
  {
    number: '01',
    category: 'DSA',
    statCountTarget: 100,
    statSuffix: '+',
    title: 'Problems Solved on LeetCode',
    description:
      'Consistent problem-solving practice with C++ and Data Structures & Algorithms.',
    ctaLabel: 'LEETCODE PROFILE ↗',
    ctaHref: personalInfo.socials.leetcode,
    isExternal: true,
  },
  {
    number: '02',
    category: 'LEAD',
    title: 'Technical Head',
    organization: 'NEURA Technical Club',
    description:
      'Leading technical initiatives, coordinating activities and contributing to the technical community.',
    ctaLabel: 'EXPLORE NEURA ↗',
    ctaHref: '#projects',
    isExternal: false,
  },
  {
    number: '03',
    category: 'WORK',
    stat: '03 Months',
    title: 'Software Developer Intern',
    organization: 'Vikrant Novatech Pvt. Ltd.',
    duration: 'April 2026 – June 2026',
    description:
      'Completed a three-month internship, contributing to ERP development and application workflows.',
    ctaLabel: 'EXPLORE EXPERIENCE ↗',
    ctaHref: '#experience',
    isExternal: false,
  },
];

function AnimatedStat({
  target,
  suffix = '',
  reducedMotion,
}: {
  target: number;
  suffix?: string;
  reducedMotion: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [displayValue, setDisplayValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayValue(target);
      return;
    }
    if (!isInView) return;

    const controls = animate(0, target, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, target, reducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}

export default function AchievementsTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 65%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const cameraTop = useTransform(smoothProgress, [0, 1], ['3%', '97%']);

  const handleInternalScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    const targetEl = document.querySelector(href);
    if (targetEl) {
      const heading = targetEl.querySelector('h2');
      const anchor = heading?.parentElement || targetEl;
      const top = Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - 72);
      window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div id="achievements" className="mt-20 sm:mt-24 pt-14 sm:pt-16 border-t border-border dark:border-[#383838] scroll-mt-20">
      {/* Section Header */}
      <div className="space-y-3 text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground dark:text-[#999999]">
          03 — PERSONAL MILESTONES
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-foreground dark:text-[#f5f5f5] tracking-tight">
          Achievements &amp; <span className="text-[#ff7900]">Recognition.</span>
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground dark:text-[#999999] leading-relaxed">
          A journey of continuous learning, leadership and engineering.
        </p>
      </div>

      {/* Full-Width Editorial Vertical Timeline */}
      <div ref={timelineRef} className="relative pl-8 sm:pl-10 md:pl-12">
        {/* Background static track */}
        <div
          className="absolute left-3 top-0 bottom-0 w-[1px] bg-border dark:bg-[#383838]"
          aria-hidden="true"
        />

        {/* Scroll-driven orange progress line */}
        <motion.div
          className="absolute left-3 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-[#ff7900] origin-top"
          style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
          aria-hidden="true"
        />

        {/* Mini scroll camera tracking down the timeline as the user scrolls */}
        <motion.div
          className="absolute left-3 -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none"
          style={{ top: prefersReducedMotion ? '3%' : cameraTop }}
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-background dark:bg-[#101112] border border-[#ff7900]/80 shadow-md">
            <Camera className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#ff7900]" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#ff7900] ring-2 ring-background dark:ring-[#101112]" />
          </div>
        </motion.div>

        <div className="divide-y divide-border dark:divide-[#383838] border-y border-border dark:border-[#383838]">
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.article
              key={item.number}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.12,
                ease: 'easeOut',
              }}
              className="py-10 sm:py-12 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
            >
              {/* Left Column: Oversized Orange Sequence Number & Category */}
              <div className="md:col-span-3 flex md:flex-col items-baseline md:items-start justify-between md:justify-start gap-3">
                <span className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl leading-none tracking-tighter text-[#ff7900]">
                  {item.number}
                </span>
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-muted-foreground dark:text-[#999999] md:mt-2">
                  {item.category}
                </span>
              </div>

              {/* Right Column: Editorial Milestone Content */}
              <div className="md:col-span-9 space-y-3 sm:space-y-4">
                {item.statCountTarget !== undefined && (
                  <div className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl leading-none tracking-tight text-[#ff7900]">
                    <AnimatedStat
                      target={item.statCountTarget}
                      suffix={item.statSuffix}
                      reducedMotion={prefersReducedMotion}
                    />
                  </div>
                )}

                {item.stat && (
                  <div className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl leading-none tracking-tight text-[#ff7900]">
                    {item.stat}
                  </div>
                )}

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-heading text-foreground dark:text-[#f5f5f5] tracking-tight">
                    {item.title}
                  </h3>

                  {(item.organization || item.duration) && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-mono text-muted-foreground dark:text-[#999999]">
                      {item.organization && (
                        <span className="text-foreground/90 dark:text-[#f5f5f5]/90 font-medium">
                          {item.organization}
                        </span>
                      )}
                      {item.organization && item.duration && <span aria-hidden="true">·</span>}
                      {item.duration && <span>{item.duration}</span>}
                    </div>
                  )}
                </div>

                <p className="text-sm sm:text-base text-muted-foreground dark:text-[#999999] leading-relaxed max-w-2xl">
                  {item.description}
                </p>

                <div className="pt-1">
                  {item.isExternal ? (
                    <a
                      href={item.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] text-xs font-mono uppercase tracking-[0.18em] text-foreground dark:text-[#f5f5f5] hover:text-[#ff7900] border-b border-transparent hover:border-[#ff7900] transition-colors duration-200"
                    >
                      {item.ctaLabel}
                    </a>
                  ) : (
                    <a
                      href={item.ctaHref}
                      onClick={(e) => handleInternalScroll(e, item.ctaHref)}
                      className="inline-flex items-center min-h-[44px] text-xs font-mono uppercase tracking-[0.18em] text-foreground dark:text-[#f5f5f5] hover:text-[#ff7900] border-b border-transparent hover:border-[#ff7900] transition-colors duration-200"
                    >
                      {item.ctaLabel}
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
