'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Lock } from 'lucide-react';
import { BentoProject } from '@/data/bentoProjectsData';

interface BentoProjectCardProps {
  project: BentoProject;
  index?: number;
  onOpenDetail: (project: BentoProject) => void;
}

export default function BentoProjectCard({
  project,
  index = 0,
  onOpenDetail,
}: BentoProjectCardProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [imageLoaded, setImageLoaded] = useState(false);

  const sequence = String(index + 1).padStart(2, '0');
  const visibleTech = project.technologies.slice(0, 6);
  const extraTechCount = Math.max(0, project.technologies.length - visibleTech.length);
  const primaryArch = project.architecture.slice(0, 3);
  const primaryChallenge = project.challenges[0];

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeOut' }}
      className="py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
    >
      {/* Visual Preview Column */}
      <div className="lg:col-span-5 min-w-0 space-y-3">
        <button
          type="button"
          onClick={() => onOpenDetail(project)}
          className="group relative block w-full aspect-[16/10] rounded-xl overflow-hidden border border-border bg-surface text-left focus-visible:outline-none"
          aria-label={`Open ${project.title} case study`}
        >
          <Image
            src={project.heroImage}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 42vw"
            className={`object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          {!imageLoaded && <div className="absolute inset-0 bg-elevated animate-pulse" />}
        </button>

        {/* Architecture Flow Strip */}
        {primaryArch.length > 0 && (
          <div className="grid grid-cols-3 gap-2 pt-1">
            {primaryArch.map((node) => (
              <div
                key={node.step}
                className="px-2.5 py-2 rounded-lg border border-border bg-surface min-w-0"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-primary truncate">
                  {node.step}
                </div>
                <div className="text-xs font-medium text-foreground truncate mt-0.5">
                  {node.tech}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Editorial Case Study Column */}
      <div className="lg:col-span-7 min-w-0 space-y-5">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-primary tabular-nums">
              {sequence}
            </span>
            <span className="h-3 w-[1px] bg-border" aria-hidden="true" />
            <span className="text-xs font-mono text-muted-foreground">
              {project.category}
            </span>
            <span className="h-3 w-[1px] bg-border" aria-hidden="true" />
            <span className="text-xs font-mono tabular-nums text-muted-foreground">
              {project.year}
            </span>
          </div>

          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded border border-border bg-surface text-muted">
            {project.status}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-1.5">
          <h3 className="text-2xl sm:text-3xl font-bold font-heading text-foreground tracking-[-0.02em]">
            <button
              type="button"
              onClick={() => onOpenDetail(project)}
              className="text-left hover:text-primary transition-colors"
            >
              {project.title}
            </button>
          </h3>
          <p className="text-sm sm:text-base font-medium text-primary">
            {project.subtitle}
          </p>
        </div>

        {/* Problem & Implementation Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 border-t border-border">
          <div className="pt-3 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
              Problem &amp; Scope
            </div>
            <p className="text-sm text-muted leading-relaxed">
              {project.problemStatement || project.description}
            </p>
          </div>

          <div className="pt-3 space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-muted-foreground">
              {primaryChallenge ? 'Engineering Challenge' : 'Key Implementation'}
            </div>
            <p className="text-sm text-muted leading-relaxed">
              {primaryChallenge
                ? primaryChallenge.solution
                : project.features[0] || project.solution}
            </p>
          </div>
        </div>

        {/* Restrained Technologies List */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2.5 py-1 rounded border border-border bg-surface text-foreground/90"
            >
              {tech}
            </span>
          ))}
          {extraTechCount > 0 && (
            <span className="text-xs font-mono text-muted-foreground pl-1">
              +{extraTechCount} more
            </span>
          )}
        </div>

        {/* Action Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenDetail(project)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors"
          >
            <span>Read Case Study</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-foreground text-xs font-medium transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Repository</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-muted-foreground">
              <Lock className="w-3.5 h-3.5" />
              <span>Private Club Repo</span>
            </span>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg border border-border bg-surface hover:border-primary text-foreground text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4 text-primary" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
