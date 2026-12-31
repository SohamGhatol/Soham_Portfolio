'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, ArrowUpRight, Network, LayoutList } from 'lucide-react';
import SkillConstellationCanvas from '../skills/SkillConstellationCanvas';
import SkillDetailsDrawer from '../skills/SkillDetailsDrawer';
import {
  skillsConstellationData,
  SKILL_CATEGORIES,
  SkillCategory,
} from '@/data/skillsConstellation';

const CATEGORY_DISPLAY_NAMES: Record<SkillCategory, string> = {
  'Programming Languages': 'Programming Languages',
  Frontend: 'Frontend Development',
  'Backend & APIs': 'Backend Development',
  'AI / Machine Learning': 'AI / Machine Learning',
  Database: 'Databases',
  'Dev Tools': 'Developer Tools',
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'constellation' | 'grouped'>('constellation');

  // Default to Grouped Index on narrow mobile phones for easier touch browsing
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setViewMode('grouped');
    }
  }, []);

  const selectedSkill = useMemo(() => {
    if (!selectedSkillId) return null;
    return skillsConstellationData.find((s) => s.id === selectedSkillId) || null;
  }, [selectedSkillId]);

  const groupedSkills = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SKILL_CATEGORIES.filter(
      (cat) => activeCategory === 'All' || cat === activeCategory
    )
      .map((category, index) => {
        const items = skillsConstellationData.filter((skill) => {
          if (skill.category !== category) return false;
          if (!query) return true;
          return (
            skill.name.toLowerCase().includes(query) ||
            skill.description.toLowerCase().includes(query)
          );
        });
        return {
          index: String(index + 1).padStart(2, '0'),
          category,
          displayName: CATEGORY_DISPLAY_NAMES[category],
          items,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="skills"
      className="relative min-h-dvh flex flex-col justify-center py-16 sm:py-20 z-10 scroll-mt-0 border-t border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 items-end mb-4 sm:mb-5">
          <div className="lg:col-span-7 space-y-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-heading text-foreground tracking-[-0.025em]">
              Technical{' '}
              <span className="text-primary">Stack</span>
            </h2>
            <p className="text-muted text-xs sm:text-sm leading-snug max-w-xl">
              Languages, frameworks, databases, and ML tools. Select any technology to inspect project usage.
            </p>
          </div>

          {/* Search & View Switcher */}
          <div className="lg:col-span-5 flex flex-row items-center lg:justify-end gap-2">
            <div className="relative flex-1 sm:w-60 sm:flex-initial">
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tech..."
                aria-label="Filter technologies"
                className="w-full pl-9 pr-8 py-2 min-h-[40px] text-xs rounded-lg border border-border bg-surface text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                  aria-label="Clear technology filter"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="inline-flex rounded-lg border border-border bg-surface p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => setViewMode('constellation')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium transition-colors ${
                  viewMode === 'constellation'
                    ? 'bg-primary text-white font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>Web</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grouped')}
                className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 min-h-[34px] rounded-md text-xs font-medium transition-colors ${
                  viewMode === 'grouped'
                    ? 'bg-primary text-white font-semibold'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2.5 mb-4 border-b border-border no-scrollbar">
          <button
            type="button"
            onClick={() => setActiveCategory('All')}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors border ${
              activeCategory === 'All'
                ? 'bg-primary text-white border-primary font-semibold'
                : 'bg-surface text-muted-foreground border-border hover:text-foreground'
            }`}
          >
            All ({skillsConstellationData.length})
          </button>
          {SKILL_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const count = skillsConstellationData.filter((s) => s.category === category).length;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-3 py-1.5 min-h-[36px] rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? 'bg-primary text-white border-primary font-semibold'
                    : 'bg-surface text-muted-foreground border-border hover:text-foreground'
                }`}
              >
                {CATEGORY_DISPLAY_NAMES[category]} ({count})
              </button>
            );
          })}
        </div>

        {/* View 1: Interactive Constellation Web */}
        {viewMode === 'constellation' ? (
          <SkillConstellationCanvas
            selectedSkillId={selectedSkillId}
            onSelectSkill={(id) => setSelectedSkillId(id)}
            activeCategory={activeCategory}
            searchQuery={searchQuery}
          />
        ) : groupedSkills.length === 0 ? (
          <div className="py-10 text-center border-y border-border space-y-3">
            <p className="text-sm font-mono text-muted-foreground">
              No technologies match &quot;{searchQuery}&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-primary text-white text-xs font-semibold"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          /* View 2: Full-Viewport Grouped Editorial Index */
          <div
            className={`grid gap-3 sm:gap-4 ${
              groupedSkills.length === 1
                ? 'grid-cols-1'
                : groupedSkills.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {groupedSkills.map((group) => (
              <div
                key={group.category}
                className={`p-4 sm:p-5 rounded-xl border border-border bg-surface flex flex-col justify-between gap-3 ${
                  groupedSkills.length === 1 ? 'min-h-[240px]' : 'min-h-[150px] sm:min-h-[180px]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-border pb-2">
                  <h3 className="text-sm sm:text-base font-bold font-heading text-foreground tracking-tight">
                    {group.displayName}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {group.index}
                  </span>
                </div>

                <div
                  className={
                    groupedSkills.length === 1
                      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1'
                      : 'flex flex-wrap items-center gap-x-4 gap-y-1.5'
                  }
                >
                  {group.items.map((skill) =>
                    groupedSkills.length === 1 ? (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        className="group p-3 rounded-lg border border-border bg-background hover:border-primary text-left transition-colors space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            {skill.name}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-primary opacity-70 group-hover:opacity-100 transition-opacity shrink-0" />
                        </div>
                        <p className="text-xs text-muted line-clamp-2">
                          {skill.description}
                        </p>
                      </button>
                    ) : (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setSelectedSkillId(skill.id)}
                        className="group inline-flex items-center gap-1 py-1 text-xs sm:text-sm font-medium text-muted hover:text-primary transition-colors text-left"
                      >
                        <span>{skill.name}</span>
                        <ArrowUpRight className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skill Details Drawer */}
      <SkillDetailsDrawer
        skill={selectedSkill}
        onClose={() => setSelectedSkillId(null)}
        onSelectSkill={(skillId) => setSelectedSkillId(skillId)}
      />
    </section>
  );
}
