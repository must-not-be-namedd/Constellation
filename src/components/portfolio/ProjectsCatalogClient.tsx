'use client';

import { useState } from 'react';
import { PROJECTS } from '@/data/projects';
import { ProjectCaseStudyCard } from '@/components/portfolio/ProjectCaseStudyCard';
import type { ProjectCaseStudy } from '@/types/portfolio';

const CATEGORIES: Array<'All' | ProjectCaseStudy['category']> = [
  'All',
  'Real-Time Systems',
  'AI / Deep Learning',
  'Cloud & DevOps',
  'Full-Stack Engineering',
];

export function ProjectsCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ProjectCaseStudy['category']
  >('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter projects by engineering category"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 font-mono text-xs transition ${
                isActive
                  ? 'border-cyanGlow bg-cyanGlow/15 text-cyanGlow'
                  : 'border-limestone-100/15 bg-obsidian-900 text-limestone-200 hover:border-limestone-100/35'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <ProjectCaseStudyCard
            key={project.id}
            project={project}
            defaultExpanded={index < 2}
          />
        ))}
      </div>
    </div>
  );
}
