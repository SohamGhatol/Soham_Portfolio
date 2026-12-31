'use client';

import React, { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import BentoProjectCard from '../projects/BentoProjectCard';
import BentoProjectDetailModal from '../projects/BentoProjectDetailModal';
import {
  bentoProjectsData,
  BentoProject,
  BENTO_CATEGORIES,
} from '@/data/bentoProjectsData';

const PROJECT_PRIORITY_ORDER: Record<string, number> = {
  'medi-flow': 0,
  foodshield: 1,
  neura: 2,
  'hostel-mess-management': 3,
};

export default function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<BentoProject | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState<boolean>(false);

  const orderedProjects = useMemo(() => {
    return [...bentoProjectsData].sort(
      (a, b) =>
        (PROJECT_PRIORITY_ORDER[a.id] ?? 99) - (PROJECT_PRIORITY_ORDER[b.id] ?? 99)
    );
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return orderedProjects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [orderedProjects, selectedCategory, searchQuery]);

  const handleOpenDetail = (project: BentoProject) => {
    setSelectedProject(project);
    setDetailModalOpen(true);
  };

  return (
    <section id="projects" className="relative py-16 sm:py-24 z-10 scroll-mt-14 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-2">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-foreground tracking-[-0.025em]">
              Selected{' '}
              <span className="text-primary">Work</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed max-w-xl">
              Full-stack applications, backend APIs, and machine learning systems engineered and verified end-to-end.
            </p>
          </div>

          {/* Search Input */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by stack or project..."
                aria-label="Filter projects by technology or name"
                className="w-full pl-10 pr-9 py-2.5 min-h-[44px] text-xs sm:text-sm rounded-lg border border-border bg-surface text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                  aria-label="Clear project search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Hairline Category Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-border no-scrollbar">
          {BENTO_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 min-h-[40px] rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? 'bg-primary text-white border-primary font-semibold'
                    : 'bg-surface text-muted-foreground border-border hover:text-foreground hover:border-border-strong'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Project Spreads */}
        <div className="divide-y divide-border border-b border-border">
          <AnimatePresence mode="popLayout">
            {filteredProjects.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <p className="text-muted-foreground text-sm font-mono">
                  No projects match &quot;{searchQuery}&quot; in {selectedCategory}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-colors"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredProjects.map((project, idx) => (
                <BentoProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onOpenDetail={handleOpenDetail}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Full Case Study Modal */}
      <BentoProjectDetailModal
        project={selectedProject}
        isOpen={detailModalOpen}
        onClose={() => setDetailModalOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </section>
  );
}
