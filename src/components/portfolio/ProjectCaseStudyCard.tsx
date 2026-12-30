'use client';

import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Code2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Target,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import type { ProjectCaseStudy } from '@/types/portfolio';

interface ProjectCaseStudyCardProps {
  project: ProjectCaseStudy;
  defaultExpanded?: boolean;
  compact?: boolean;
}

function ArchitecturalBlueprintGraphic({ project }: { project: ProjectCaseStudy }) {
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-cyanGlow/25 bg-obsidian-950 p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(92,225,230,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(92,225,230,0.22) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded border border-cyanGlow/40 bg-cyanGlow/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyanGlow">
          Architectural Schematic · {project.category}
        </span>
        <span className="font-mono text-[11px] text-champagne-300">{project.period}</span>
      </div>
      <div className="relative z-10 my-auto py-2">
        <div className="font-display text-base font-semibold text-limestone-100 sm:text-lg">
          {project.shortTitle}
        </div>
        <div className="mt-1 font-mono text-xs text-cyanGlow">{project.metricBadge}</div>
      </div>
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {project.technologies.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded border border-limestone-100/15 bg-obsidian-900/90 px-2 py-0.5 font-mono text-[10px] text-limestone-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectCaseStudyCard({
  project,
  defaultExpanded = false,
  compact = false,
}: ProjectCaseStudyCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      id={project.id}
      className="flex flex-col rounded-2xl border border-limestone-100/15 bg-obsidian-900/85 p-4 shadow-lg transition hover:border-champagne-400/35 sm:p-6"
    >
      {/* Visual Plate or Blueprint */}
      <div className={`${compact ? 'mb-3' : 'mb-4'} overflow-hidden rounded-xl border border-limestone-100/10 bg-obsidian-950`}>
        {project.imageUrl && !imgFailed ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian-950">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.imageUrl}
              alt={`${project.title} preview`}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain object-center"
            />
          </div>
        ) : (
          <ArchitecturalBlueprintGraphic project={project} />
        )}
      </div>

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-cyanGlow/30 bg-cyanGlow/10 px-2.5 py-0.5 font-mono text-[11px] text-cyanGlow">
          {project.category}
        </span>
        <span className="font-mono text-xs text-champagne-300">{project.period}</span>
      </div>

      <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-limestone-100 sm:text-xl">
        {project.title}
      </h3>

      <div className="mt-1.5 font-mono text-xs font-medium text-champagne-400">
        {project.metricBadge}
      </div>

      <p className="mt-2.5 text-sm leading-relaxed text-limestone-200">{project.summary}</p>

      {/* Core Tech Pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-limestone-100/15 bg-obsidian-850 px-2 py-0.5 font-mono text-[11px] text-limestone-200"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links + Expand Toggle */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-limestone-100/10 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                link.kind === 'live' || link.kind === 'demo-post'
                  ? 'bg-champagne-400 text-obsidian-950 hover:bg-champagne-300'
                  : 'border border-limestone-100/20 bg-obsidian-850 text-limestone-100 hover:border-champagne-400/50'
              }`}
            >
              {link.kind === 'github' ? (
                <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-cyanGlow/35 bg-cyanGlow/10 px-3 py-1.5 font-mono text-[11px] font-medium text-cyanGlow transition hover:bg-cyanGlow/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400"
        >
          {expanded ? 'Hide 8-Part Case Study' : 'Read 8-Part Case Study'}
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* 8-Part Case Study Sections */}
      {expanded && (
        <div className="mt-4 grid gap-3 border-t border-limestone-100/10 pt-4 text-xs sm:grid-cols-2">
          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-champagne-300">
              <Target className="h-3.5 w-3.5" aria-hidden="true" />
              1. Problem
            </div>
            <p className="mt-1.5 leading-relaxed text-limestone-200">{project.problem}</p>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-champagne-300">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              2. Solution
            </div>
            <p className="mt-1.5 leading-relaxed text-limestone-200">{project.solution}</p>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyanGlow">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              3. Architecture
            </div>
            <p className="mt-1.5 leading-relaxed text-limestone-200">{project.architecture}</p>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyanGlow">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              4. Technologies
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-limestone-100/15 bg-obsidian-900 px-2 py-0.5 font-mono text-[11px] text-limestone-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-lavenderGlow">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              5. Contribution
            </div>
            <p className="mt-1.5 leading-relaxed text-limestone-200">{project.contribution}</p>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-lavenderGlow">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              6. Implementation
            </div>
            <ul className="mt-1.5 space-y-1 text-limestone-200">
              {project.implementation.map((step) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyanGlow" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-champagne-400">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              7. Outcomes
            </div>
            <ul className="mt-1.5 space-y-1 text-limestone-200">
              {project.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-champagne-400" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-limestone-100/10 bg-obsidian-850/75 p-3">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-champagne-400">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              8. Verified Links
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-cyanGlow underline-offset-2 hover:underline"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
