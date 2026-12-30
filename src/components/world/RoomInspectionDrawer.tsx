'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Mail,
  Maximize2,
  Minimize2,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CONSTELLATION_CATEGORIES,
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  ROOMS,
} from '@/data';
import type {
  ConstellationCategory,
  PipelineStageId,
  RoomId,
} from '@/types/portfolio';
import { ProfilePortrait } from '@/components/portfolio/ProfilePortrait';
import { ProjectCaseStudyCard } from '@/components/portfolio/ProjectCaseStudyCard';
import { PipelineExplorer } from '@/components/portfolio/PipelineExplorer';

interface RoomInspectionDrawerProps {
  activeRoom: RoomId;
  isOpen: boolean;
  selectedEntityId: string | null;
  selectedPipelineStageId: PipelineStageId | null;
  selectedConstellationNodeId: string | null;
  searchQuery: string;
  activeCategoryFilter: ConstellationCategory | 'all';
  reducedMotion: boolean;
  onClose: () => void;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity: (id: string | null) => void;
  onSelectPipelineStage: (id: PipelineStageId) => void;
  onSelectConstellationNode: (id: string | null) => void;
  onSearchChange: (value: string) => void;
  onCategoryFilterChange: (cat: ConstellationCategory | 'all') => void;
  onOpenResume: () => void;
  onStartGuidedTour: () => void;
}

export function RoomInspectionDrawer({
  activeRoom,
  isOpen,
  selectedEntityId,
  selectedPipelineStageId,
  selectedConstellationNodeId,
  searchQuery,
  activeCategoryFilter,
  reducedMotion,
  onClose,
  onSelectRoom,
  onSelectEntity,
  onSelectPipelineStage,
  onSelectConstellationNode,
  onSearchChange,
  onCategoryFilterChange,
  onOpenResume,
  onStartGuidedTour,
}: RoomInspectionDrawerProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState(false);

  // Desktop doc-style resizable card dimensions (bigger standard default for clear readability)
  const [panelWidth, setPanelWidth] = useState<number>(620);
  const [panelHeight, setPanelHeight] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const dragStateRef = useRef<{
    mode: 'left' | 'top-left' | 'bottom-left';
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);
  const asideRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const syncViewport = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (desktop) {
        setPanelWidth((prev) => {
          const maxW = Math.min(1120, Math.floor(window.innerWidth * 0.84));
          const initialTarget = Math.min(620, Math.floor(window.innerWidth * 0.46));
          if (prev === 620 && initialTarget < 620) return initialTarget;
          return Math.min(Math.max(prev, 360), maxW);
        });
      }
    };
    syncViewport();
    window.addEventListener('resize', syncViewport);
    return () => window.removeEventListener('resize', syncViewport);
  }, []);

  useEffect(() => {
    if (!isResizing) return;

    const handlePointerMove = (e: PointerEvent) => {
      const st = dragStateRef.current;
      if (!st) return;

      const deltaX = st.startX - e.clientX; // dragging left makes drawer wider
      const maxW = Math.min(1120, Math.floor(window.innerWidth * 0.86));
      const nextW = Math.round(Math.min(Math.max(st.startW + deltaX, 340), maxW));
      setPanelWidth(nextW);

      if (st.mode === 'top-left' || st.mode === 'bottom-left') {
        const deltaY = st.mode === 'bottom-left' ? e.clientY - st.startY : st.startY - e.clientY;
        const maxH = Math.max(360, window.innerHeight - 175);
        const nextH = Math.round(Math.min(Math.max(st.startH + deltaY, 300), maxH));
        setPanelHeight(nextH);
      }
    };

    const handlePointerUp = () => {
      dragStateRef.current = null;
      setIsResizing(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    document.body.style.userSelect = 'none';
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      document.body.style.userSelect = '';
    };
  }, [isResizing]);

  const beginResize = (mode: 'left' | 'top-left' | 'bottom-left', e: React.PointerEvent) => {
    if (!isDesktop) return;
    e.preventDefault();
    e.stopPropagation();
    const rect = asideRef.current?.getBoundingClientRect();
    dragStateRef.current = {
      mode,
      startX: e.clientX,
      startY: e.clientY,
      startW: rect?.width ?? panelWidth,
      startH: rect?.height ?? Math.max(420, window.innerHeight - 186),
    };
    setIsResizing(true);
  };

  const applyWidthPreset = (preset: 'compact' | 'standard' | 'expand') => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
    if (preset === 'compact') {
      setPanelWidth(390);
      setPanelHeight(null);
    } else if (preset === 'standard') {
      setPanelWidth(Math.min(620, Math.floor(vw * 0.46)));
      setPanelHeight(null);
    } else {
      setPanelWidth(Math.min(1000, Math.floor(vw * 0.78)));
      setPanelHeight(null);
    }
  };

  if (!isOpen || activeRoom === 'overview') return null;

  const roomSpec = ROOMS[activeRoom];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  // Selected entity resolution
  const activeExperience =
    EXPERIENCES.find((e) => e.id === selectedEntityId) ?? EXPERIENCES[0];
  const activeProject =
    PROJECTS.find((p) => p.id === selectedEntityId) ?? PROJECTS[0];

  const filteredNodes = CONSTELLATION_NODES.filter((node) => {
    const matchesCategory =
      activeCategoryFilter === 'all' || node.category === activeCategoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      node.label.toLowerCase().includes(q) ||
      node.summary.toLowerCase().includes(q) ||
      node.tags.some((tag) => tag.toLowerCase().includes(q));
    return matchesCategory && matchesQuery;
  });

  const activeNode =
    CONSTELLATION_NODES.find((n) => n.id === selectedConstellationNodeId) ??
    filteredNodes[0] ??
    CONSTELLATION_NODES[0];

  const connectedEdges = activeNode
    ? CONSTELLATION_EDGES.filter(
        (edge) => edge.source === activeNode.id || edge.target === activeNode.id
      )
    : [];

  const isCompact = panelWidth <= 440;
  const isExpanded = panelWidth >= 780;

  return (
    <aside
      ref={asideRef}
      aria-label={`${roomSpec.label} details`}
      style={
        isDesktop
          ? {
              width: `${panelWidth}px`,
              ...(panelHeight ? { height: `${panelHeight}px`, bottom: 'auto' } : {}),
            }
          : undefined
      }
      className={`fixed z-30 flex flex-col overflow-hidden border border-limestone-100/15 bg-obsidian-900/95 text-limestone-100 shadow-2xl backdrop-blur-xl ${
        reducedMotion || isResizing ? '' : 'transition-all duration-200 ease-out'
      } inset-x-2 bottom-16 rounded-2xl lg:inset-x-auto lg:bottom-[68px] lg:right-5 lg:top-[116px] ${
        mobileExpanded ? 'max-h-[78vh]' : 'max-h-[52vh]'
      } lg:max-h-none`}
    >
      {/* Doc-Style Drag Resize Handles (Desktop) */}
      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="Drag to resize card width"
        title="Drag left or right to resize"
        onPointerDown={(e) => beginResize('left', e)}
        className="group absolute inset-y-4 left-0 z-40 hidden w-3 -translate-x-1 cursor-ew-resize items-center justify-center lg:flex"
      >
        <div className="h-14 w-1 rounded-full bg-champagne-400/25 transition group-hover:h-24 group-hover:bg-champagne-400/80" />
      </div>
      <div
        role="separator"
        aria-label="Drag corner to resize card"
        title="Drag corner to resize"
        onPointerDown={(e) => beginResize('bottom-left', e)}
        className="group absolute bottom-0 left-0 z-40 hidden h-5 w-5 cursor-nesw-resize items-end justify-start p-1 lg:flex"
      >
        <div className="h-2.5 w-2.5 rounded-bl border-b-2 border-l-2 border-champagne-400/40 transition group-hover:border-cyanGlow" />
      </div>
      <div
        role="separator"
        aria-label="Drag corner to resize card height and width"
        title="Drag corner to resize"
        onPointerDown={(e) => beginResize('top-left', e)}
        className="group absolute left-0 top-0 z-40 hidden h-5 w-5 cursor-nwse-resize items-start justify-start p-1 lg:flex"
      >
        <div className="h-2.5 w-2.5 rounded-tl border-l-2 border-t-2 border-champagne-400/40 transition group-hover:border-cyanGlow" />
      </div>

      {/* Drawer Header */}
      <div className="flex items-start justify-between gap-3 border-b border-limestone-100/10 bg-obsidian-950/60 px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-champagne-400">
            <span>{roomSpec.numberLabel ? `ROOM ${roomSpec.numberLabel}` : 'MODE'}</span>
            {roomSpec.route !== '/' && !roomSpec.route.startsWith('/?') && (
              <Link
                href={roomSpec.route}
                className="inline-flex items-center gap-1 rounded border border-limestone-100/15 px-1.5 py-0.5 text-[10px] text-cyanGlow hover:border-cyanGlow/50"
              >
                Full Page
                <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
              </Link>
            )}
          </div>
          <h2 className="mt-0.5 truncate font-display text-base font-semibold text-limestone-100 sm:text-lg">
            {roomSpec.label}
          </h2>
          <p className="mt-0.5 line-clamp-1 text-xs text-limestone-300">
            {roomSpec.tagline}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {/* Desktop Resize Presets: Compact / Standard / Expand */}
          <div className="hidden items-center gap-1 rounded-lg border border-limestone-100/10 bg-obsidian-900/80 p-0.5 lg:flex">
            <button
              type="button"
              onClick={() => applyWidthPreset(isCompact ? 'standard' : 'compact')}
              aria-label={isCompact ? 'Reset card to standard size' : 'Compact card'}
              title={isCompact ? 'Standard size' : 'Compact card'}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition ${
                isCompact
                  ? 'bg-champagne-400/20 text-champagne-300'
                  : 'text-limestone-300 hover:bg-obsidian-800 hover:text-limestone-100'
              }`}
            >
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => applyWidthPreset(isExpanded ? 'standard' : 'expand')}
              aria-label={isExpanded ? 'Reset card to standard size' : 'Expand card'}
              title={isExpanded ? 'Standard size' : 'Expand card'}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-md transition ${
                isExpanded
                  ? 'bg-cyanGlow/20 text-cyanGlow'
                  : 'text-limestone-300 hover:bg-obsidian-800 hover:text-limestone-100'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="rounded-lg border border-limestone-100/15 bg-obsidian-850 px-2 py-1 font-mono text-[10px] text-limestone-200 lg:hidden"
          >
            {mobileExpanded ? 'Collapse' : 'Expand'}
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close room panel"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-limestone-100/15 bg-obsidian-850 text-limestone-200 transition hover:border-champagne-400/50 hover:text-limestone-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-5">
        {/* ROOM 01: FOYER */}
        {activeRoom === 'foyer' && (
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <ProfilePortrait size="sm" />
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold text-limestone-100">
                  {PROFILE.name}
                </h3>
                <p className="text-xs font-medium text-champagne-300">
                  {PROFILE.brandTagline}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-limestone-200">
                  {PROFILE.shortBio}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PROFILE.heroMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="rounded-xl border border-limestone-100/10 bg-obsidian-850/80 p-3"
                >
                  <div className="font-mono text-xs font-semibold text-champagne-300">
                    {metric.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-limestone-100">
                    {metric.label}
                  </div>
                  <div className="mt-1 text-[10px] leading-snug text-limestone-300">
                    {metric.context}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onStartGuidedTour}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-champagne-400 px-3.5 py-2 text-xs font-semibold text-obsidian-950 transition hover:bg-champagne-300"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Next Room in Tour
              </button>
              <button
                type="button"
                onClick={() => onSelectRoom('studio')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-cyanGlow/40 bg-cyanGlow/10 px-3 py-2 text-xs font-medium text-cyanGlow transition hover:bg-cyanGlow/20"
              >
                Projects (8)
              </button>
              <button
                type="button"
                onClick={() => onSelectRoom('constellation')}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-lavenderGlow/40 bg-lavenderGlow/10 px-3 py-2 text-xs font-medium text-lavenderGlow transition hover:bg-lavenderGlow/20"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Constellation
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-limestone-100/20 bg-obsidian-850 px-3 py-2 text-xs font-medium text-limestone-100 hover:border-champagne-400/50"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Printable Dossier
              </button>
            </div>
          </div>
        )}

        {/* ROOM 02: PERSONAL STUDY */}
        {activeRoom === 'study' && (
          <div className="space-y-5">
            <section>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                Engineering Philosophy
              </h3>
              <div className="mt-2 space-y-2 text-xs leading-relaxed text-limestone-200">
                {PROFILE.extendedBio.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="rounded-xl border border-champagne-400/30 bg-obsidian-850/80 p-3.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-champagne-300">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                Education
              </div>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="mt-2">
                  <div className="font-display text-sm font-semibold text-limestone-100">
                    {edu.institution}
                  </div>
                  <div className="text-xs text-limestone-200">
                    {edu.degree} · {edu.period}
                  </div>
                  <div className="mt-1.5 inline-block rounded border border-champagne-400/40 bg-champagne-400/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-champagne-300">
                    CGPA {edu.cgpa}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded border border-limestone-100/10 bg-obsidian-900 px-1.5 py-0.5 font-mono text-[10px] text-limestone-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            {/* Licenses & Certifications */}
            <section>
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                  <Award className="h-3.5 w-3.5" aria-hidden="true" />
                  Licenses & Certifications (4)
                </h3>
              </div>
              <div className="mt-2 space-y-2">
                {CERTIFICATIONS.map((cert) => {
                  const isHighlighted = selectedEntityId === cert.id;
                  return (
                    <div
                      key={cert.id}
                      className={`rounded-xl border p-3 text-xs ${
                        isHighlighted
                          ? 'border-cyanGlow/60 bg-obsidian-800'
                          : 'border-limestone-100/10 bg-obsidian-850/75'
                      }`}
                    >
                      <div className="font-display font-semibold text-limestone-100">
                        {cert.title}
                      </div>
                      <div className="mt-0.5 text-limestone-300">
                        {cert.issuer} · {cert.validityLabel}
                      </div>
                      {cert.credentialUrl ? (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 font-mono text-[11px] text-cyanGlow hover:underline"
                        >
                          Verify Credential
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <div className="mt-1 font-mono text-[10px] text-limestone-300/80">
                          Credential URL placeholder — ready to configure
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                Honours & Achievements
              </h3>
              <div className="mt-2 space-y-2">
                {ACHIEVEMENTS.map((ach) => (
                  <div
                    key={ach.id}
                    className="rounded-xl border border-limestone-100/10 bg-obsidian-850/70 p-3 text-xs"
                  >
                    <div className="font-mono text-[10px] text-cyanGlow">
                      {ach.metricBadge}
                    </div>
                    <div className="mt-0.5 font-semibold text-limestone-100">
                      {ach.title}
                    </div>
                    <p className="mt-1 text-limestone-300">{ach.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Off-Duty Interests */}
            <section>
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                Off-Duty Curations (6)
              </h3>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {PROFILE.interests.map((interest) => (
                  <div
                    key={interest.name}
                    className="rounded-lg border border-limestone-100/10 bg-obsidian-850/60 p-2.5 text-xs"
                  >
                    <div className="font-semibold text-limestone-100">
                      {interest.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-limestone-300">
                      {interest.note}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* ROOM 03: EXPERIENCE GALLERY */}
        {activeRoom === 'experience' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {EXPERIENCES.map((exp) => {
                const isSelected = exp.id === activeExperience.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => onSelectEntity(exp.id)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? 'border-champagne-400 bg-champagne-400/15 text-champagne-300'
                        : 'border-limestone-100/15 bg-obsidian-850 text-limestone-200 hover:border-limestone-100/30'
                    }`}
                  >
                    {exp.company.split(',')[0]}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-champagne-400/25 bg-obsidian-850/85 p-4">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-champagne-300">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                {activeExperience.badge}
              </div>
              <h3 className="mt-1 font-display text-base font-semibold text-limestone-100">
                {activeExperience.company}
              </h3>
              <div className="text-xs text-limestone-200">{activeExperience.role}</div>
              <div className="mt-0.5 font-mono text-[11px] text-cyanGlow">
                {activeExperience.period} · {activeExperience.location}
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-limestone-200">
                {activeExperience.summary}
              </p>

              <ul className="mt-3 space-y-1.5 text-xs text-limestone-200">
                {activeExperience.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-champagne-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {activeExperience.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-limestone-100/15 bg-obsidian-900 px-2 py-0.5 font-mono text-[10px] text-limestone-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ROOM 04: INNOVATION STUDIO */}
        {activeRoom === 'studio' && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {PROJECTS.map((proj, idx) => {
                const isSelected = proj.id === activeProject.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectEntity(proj.id)}
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition ${
                      isSelected
                        ? 'border-cyanGlow bg-cyanGlow/15 text-cyanGlow'
                        : 'border-limestone-100/15 bg-obsidian-850 text-limestone-200 hover:border-limestone-100/30'
                    }`}
                  >
                    0{idx + 1} · {proj.shortTitle}
                  </button>
                );
              })}
            </div>

            <ProjectCaseStudyCard
              key={activeProject.id}
              project={activeProject}
              defaultExpanded={true}
              compact={true}
            />
          </div>
        )}

        {/* ROOM 05: SKILLS */}
        {activeRoom === 'lab' && (
          <div className="space-y-4">
            <div>
              <h3 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyanGlow">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                My 7-Stage Skills Timeline
              </h3>
              <div className="mt-2.5">
                <PipelineExplorer
                  selectedStageId={selectedPipelineStageId}
                  onSelectStage={onSelectPipelineStage}
                  compact={panelWidth < 680}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Link
                href="/skills"
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyanGlow/40 bg-cyanGlow/10 px-3 py-1.5 font-mono text-[11px] text-cyanGlow transition hover:bg-cyanGlow/20"
              >
                View Full Skills Timeline
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        {/* ROOM 06: CONNECT TERRACE */}
        {activeRoom === 'terrace' && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-limestone-200">
              Reach out to me directly via verified email, phone, GitHub, or LinkedIn.
            </p>

            <div className="space-y-2.5">
              {/* Primary Email */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-limestone-100/15 bg-obsidian-850/85 p-3">
                <a
                  href={`mailto:${PROFILE.primaryEmail}`}
                  className="flex min-w-0 items-center gap-2.5 text-xs text-limestone-100 hover:text-champagne-300"
                >
                  <Mail className="h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase text-limestone-300">
                      Primary Email
                    </div>
                    <div className="truncate font-medium">{PROFILE.primaryEmail}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('primaryEmail', PROFILE.primaryEmail)}
                  aria-label="Copy primary email"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-2.5 py-1.5 font-mono text-[10px] text-limestone-200 hover:border-champagne-400/45"
                >
                  {copiedKey === 'primaryEmail' ? (
                    <Check className="h-3 w-3 text-cyanGlow" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedKey === 'primaryEmail' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Academic Email */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-limestone-100/15 bg-obsidian-850/85 p-3">
                <a
                  href={`mailto:${PROFILE.academicEmail}`}
                  className="flex min-w-0 items-center gap-2.5 text-xs text-limestone-100 hover:text-cyanGlow"
                >
                  <Mail className="h-4 w-4 shrink-0 text-cyanGlow" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase text-limestone-300">
                      Academic Email (BMSCE)
                    </div>
                    <div className="truncate font-medium">{PROFILE.academicEmail}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('academicEmail', PROFILE.academicEmail)}
                  aria-label="Copy academic email"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-2.5 py-1.5 font-mono text-[10px] text-limestone-200 hover:border-champagne-400/45"
                >
                  {copiedKey === 'academicEmail' ? (
                    <Check className="h-3 w-3 text-cyanGlow" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedKey === 'academicEmail' ? 'Copied' : 'Copy'}
                </button>
              </div>

              {/* Phone */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-limestone-100/15 bg-obsidian-850/85 p-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                  className="flex min-w-0 items-center gap-2.5 text-xs text-limestone-100 hover:text-champagne-300"
                >
                  <Phone className="h-4 w-4 shrink-0 text-champagne-400" aria-hidden="true" />
                  <div>
                    <div className="font-mono text-[10px] uppercase text-limestone-300">
                      Phone
                    </div>
                    <div className="font-medium">{PROFILE.phone}</div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-2.5 py-1.5 font-mono text-[10px] text-limestone-200 hover:border-champagne-400/45"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-3 w-3 text-cyanGlow" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-limestone-100/15 bg-obsidian-850 px-3 py-2.5 text-limestone-100 hover:border-champagne-400/45"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-champagne-300" />
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-limestone-100/15 bg-obsidian-850 px-3 py-2.5 text-limestone-100 hover:border-cyanGlow/45"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 text-cyanGlow" />
              </a>
              <a
                href={PROFILE.legacyPortfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 flex items-center justify-between rounded-xl border border-limestone-100/15 bg-obsidian-850 px-3 py-2.5 text-limestone-100 hover:border-limestone-100/35"
              >
                <span>Original Portfolio Archive</span>
                <ExternalLink className="h-3.5 w-3.5 text-limestone-300" />
              </a>
            </div>

            <div className="rounded-xl border border-champagne-400/25 bg-obsidian-850/75 p-3.5 text-xs">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 rounded-lg bg-champagne-400 px-3.5 py-2 text-xs font-semibold text-obsidian-950 hover:bg-champagne-300"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Open Printable Dossier
              </button>
            </div>
          </div>
        )}

        {/* CONSTELLATION MODE */}
        {activeRoom === 'constellation' && (
          <div className="space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-limestone-300"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Filter nodes (e.g. LADDER, Kubernetes, PostgreSQL)..."
                aria-label="Search Knowledge Constellation nodes"
                className="w-full rounded-xl border border-limestone-100/15 bg-obsidian-950 py-2 pl-9 pr-3 text-xs text-limestone-100 placeholder:text-limestone-300/60 focus:border-lavenderGlow focus:outline-none"
              />
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => onCategoryFilterChange('all')}
                className={`rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                  activeCategoryFilter === 'all'
                    ? 'border-champagne-400 bg-champagne-400/20 text-champagne-300'
                    : 'border-limestone-100/15 bg-obsidian-850 text-limestone-300'
                }`}
              >
                All ({CONSTELLATION_NODES.length})
              </button>
              {CONSTELLATION_CATEGORIES.map((cat) => {
                const isSelected = activeCategoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onCategoryFilterChange(cat.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] transition ${
                      isSelected
                        ? 'border-limestone-100/60 bg-obsidian-800 text-limestone-100'
                        : 'border-limestone-100/15 bg-obsidian-850 text-limestone-300'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: cat.accentHex }}
                    />
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Active Node Inspector */}
            {activeNode && (
              <div className="rounded-2xl border border-lavenderGlow/35 bg-obsidian-850/90 p-3.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] uppercase tracking-wider"
                    style={{ color: activeNode.accentHex }}
                  >
                    {activeNode.category} node
                  </span>
                  <span className="font-mono text-[10px] text-limestone-300">
                    {connectedEdges.length} connections
                  </span>
                </div>
                <h3 className="mt-1 font-display text-sm font-semibold text-limestone-100">
                  {activeNode.label}
                </h3>
                <p className="mt-1.5 leading-relaxed text-limestone-200">
                  {activeNode.summary}
                </p>

                <div className="mt-2.5 flex flex-wrap gap-1">
                  {activeNode.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-limestone-100/10 bg-obsidian-900 px-1.5 py-0.5 font-mono text-[10px] text-limestone-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {connectedEdges.length > 0 && (
                  <div className="mt-3 border-t border-limestone-100/10 pt-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-limestone-300">
                      Connected Knowledge Threads
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {connectedEdges.map((edge) => {
                        const peerId =
                          edge.source === activeNode.id ? edge.target : edge.source;
                        const peer = CONSTELLATION_NODES.find((n) => n.id === peerId);
                        if (!peer) return null;
                        return (
                          <li key={edge.id}>
                            <button
                              type="button"
                              onClick={() => onSelectConstellationNode(peer.id)}
                              className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-left text-[11px] text-limestone-200 hover:bg-obsidian-800"
                            >
                              <span className="font-medium text-cyanGlow">
                                {peer.shortLabel ?? peer.label}
                              </span>
                              <span className="truncate pl-2 text-[10px] text-limestone-300">
                                {edge.relationship}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectRoom(activeNode.linkedRoomId);
                      if (activeNode.linkedEntityId) {
                        onSelectEntity(activeNode.linkedEntityId);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-champagne-400 px-3 py-1.5 text-xs font-semibold text-obsidian-950 hover:bg-champagne-300"
                  >
                    Enter {ROOMS[activeNode.linkedRoomId].shortLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {activeNode.externalUrl && (
                    <a
                      href={activeNode.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-limestone-100/20 px-2.5 py-1.5 text-xs text-limestone-100 hover:border-cyanGlow/50"
                    >
                      Source / Live
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Filtered Node Directory */}
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-limestone-300">
                Matching Nodes ({filteredNodes.length})
              </div>
              <div className="mt-2 grid gap-1.5">
                {filteredNodes.map((node) => {
                  const isActive = activeNode?.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => onSelectConstellationNode(node.id)}
                      className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs transition ${
                        isActive
                          ? 'border-lavenderGlow/60 bg-obsidian-800 text-limestone-100'
                          : 'border-limestone-100/10 bg-obsidian-850/60 text-limestone-200 hover:border-limestone-100/25'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="h-2 w-2 shrink-0 rounded-full"
                          style={{ backgroundColor: node.accentHex }}
                        />
                        <span className="truncate font-medium">{node.label}</span>
                      </span>
                      <span className="ml-2 shrink-0 font-mono text-[10px] uppercase text-limestone-300">
                        {node.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
