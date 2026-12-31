'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Code2,
  ChevronDown,
} from 'lucide-react';
import { personalInfo } from '@/data/portfolioData';
import Button from '../ui/Button';
import HeroProfileVisual from './HeroProfileVisual';

interface HeroSectionProps {
  onOpenAI: () => void;
}

const roles = [
  'AI & ML Applications',
  'FastAPI & REST Backends',
  'Full-Stack ERP Systems',
  'Python & React Solutions',
  'Data Science & CV Pipelines',
];

export default function HeroSection({ onOpenAI: _onOpenAI }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCurrentText(roles[0]);
      return;
    }

    const fullRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 35 : 70;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullRole.substring(0, currentText.length + 1));
        if (currentText.length + 1 === fullRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(fullRole.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, roleIndex, prefersReducedMotion]);

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100dvh-0.5rem)] flex items-center justify-center pt-20 pb-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline, Role & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: 'easeOut' }}
            className="sm:col-span-8 lg:col-span-7 space-y-5 text-left"
          >
            {/* Availability Line */}
            <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">
              <span className="w-2 h-2 rounded-full bg-accent-success shrink-0" />
              <span>Open to AI &amp; Full-Stack Internships</span>
            </div>

            {/* Main Name, Role Line & Mobile-Only Small Avatar */}
            <div className="flex items-center justify-between gap-4 sm:block text-left">
              <div className="space-y-2.5 min-w-0 flex-1">
                <h1 className="text-3xl sm:text-5xl lg:text-[62px] font-bold font-heading tracking-[-0.03em] leading-[1.04] text-foreground">
                  Soham{' '}
                  <span className="text-primary block sm:inline">
                    Ghatol
                  </span>
                </h1>

                {/* Editorial Role Line */}
                <div className="flex flex-wrap items-baseline gap-2 min-h-[1.75rem]">
                  <span className="text-sm sm:text-lg font-mono text-muted-foreground">
                    Engineering
                  </span>
                  <span className="text-sm sm:text-lg font-heading font-semibold text-foreground border-b border-primary/60 pb-0.5">
                    {currentText}
                    <span className="inline-block w-[2px] h-4 bg-primary ml-1 align-middle animate-pulse" />
                  </span>
                </div>
              </div>

              {/* Small Profile Pic on Right (Mobile View Only) */}
              <div className="sm:hidden shrink-0">
                <div className="relative w-[88px] h-[88px] rounded-full p-[2px] border border-primary/60">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-surface">
                    <Image
                      src="/profile.jpg"
                      alt="Soham Nilesh Ghatol"
                      fill
                      priority
                      sizes="88px"
                      className="object-cover object-top scale-110"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Concise Engineering Summary */}
            <p className="sm:hidden text-xs text-muted leading-relaxed">
              AI &amp; Data Science undergrad at MMCOE Pune &amp; Technical Head at NEURA. Building
              scalable ERP systems, FastAPI/Flask backends, and AI-powered applications.
            </p>
            <p className="hidden sm:block text-base sm:text-[17px] text-muted leading-relaxed max-w-xl">
              {personalInfo.tagline} AI &amp; Data Science engineering student at MMCOE Pune and
              Technical Head at NEURA.
            </p>

            {/* Primary Actions */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 pt-1">
              <Button
                size="lg"
                variant="primary"
                onClick={() => scrollTo('projects')}
                icon={<ArrowRight className="w-4 h-4" />}
                className="rounded-lg px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm justify-center"
              >
                Explore projects
              </Button>

              <Button
                size="lg"
                variant="secondary"
                onClick={() => scrollTo('resume')}
                icon={<Download className="w-4 h-4 text-primary" />}
                className="rounded-lg px-4 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm justify-center"
              >
                Download resume
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-1 text-muted-foreground">
              <span className="text-[11px] font-mono uppercase tracking-[0.16em]">
                Links
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary hover:text-foreground transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary hover:text-primary transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary hover:text-primary transition-colors"
                  aria-label="LeetCode Profile"
                >
                  <Code2 className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.email}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border bg-surface hover:border-primary hover:text-primary transition-colors"
                  aria-label="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Profile Visual with circular frame and orbiting tech badges (Tablet & Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: 0.1, ease: 'easeOut' }}
            className="hidden sm:flex sm:col-span-4 lg:col-span-5 justify-center items-center relative"
          >
            <HeroProfileVisual />
          </motion.div>
        </div>

        {/* Editorial Metric Strip */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.25 }}
          className="mt-10 pt-5 border-t border-border"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-border">
            {personalInfo.stats.map((stat) => (
              <div
                key={stat.label}
                className="py-2.5 md:py-1 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col items-start"
              >
                <div className="text-xl sm:text-2xl font-bold font-heading tabular-nums text-primary">
                  {stat.value}
                </div>
                <div className="text-[11px] font-mono text-muted-foreground mt-0.5 tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-5">
          <button
            onClick={() => scrollTo('about')}
            className="inline-flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors group min-h-[44px] px-3 justify-center"
            aria-label="Scroll to About section"
          >
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] group-hover:text-primary transition-colors">
              Scroll
            </span>
            <ChevronDown className="w-4 h-4 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
}
