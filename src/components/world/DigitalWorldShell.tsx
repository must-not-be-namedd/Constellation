'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Eye,
  FileText,
  Home,
  Mail,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CONSTELLATION_CATEGORIES,
  CONSTELLATION_EDGES,
  CONSTELLATION_NODES,
  EXPERIENCES,
  GUIDED_TOUR_ROOMS,
  PIPELINE_STAGES,
  PROFILE,
  PROJECTS,
  ROOM_ORDER,
  ROOMS,
  SKILL_DOMAINS,
} from '@/data';
import type {
  ConstellationCategory,
  PipelineStageId,
  RoomId,
} from '@/types/portfolio';
import { useMediaPreferences } from '@/hooks/useMediaPreferences';
import { useKeyboardNav } from '@/hooks/useKeyboardNav';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ArchitecturalFallback } from '@/components/portfolio/ArchitecturalFallback';
import { ResumeDossierModal } from '@/components/portfolio/ResumeDossierModal';
import { RoomInspectionDrawer } from '@/components/world/RoomInspectionDrawer';

function SceneLoadingFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-obsidian-950 px-6 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-champagne-400/25 border-t-champagne-400" />
      <p className="mt-4 font-mono text-xs uppercase tracking-widest text-champagne-300">
        Assembling Architectural Studio Island…
      </p>
      <p className="mt-1.5 text-xs text-limestone-300">
        Herringbone walnut, cream limestone &amp; 3D Knowledge Constellation
      </p>
    </div>
  );
}

const IslandScene = dynamic(() => import('@/scene/IslandScene'), {
  ssr: false,
  loading: () => <SceneLoadingFallback />,
});

const VALID_ROOMS: Set<string> = new Set(ROOM_ORDER);

export function DigitalWorldShell() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefs = useMediaPreferences();
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const initialRoom = useMemo<RoomId>(() => {
    const mode = searchParams.get('mode');
    if (mode === 'constellation') return 'constellation';
    const room = searchParams.get('room');
    if (room && VALID_ROOMS.has(room)) return room as RoomId;
    return 'overview';
  }, [searchParams]);

  const [activeRoom, setActiveRoom] = useState<RoomId>(initialRoom);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(initialRoom !== 'overview');
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [selectedPipelineStageId, setSelectedPipelineStageId] =
    useState<PipelineStageId | null>('languages-cs-core');
  const [selectedConstellationNodeId, setSelectedConstellationNodeId] =
    useState<string | null>('node-proj-daily');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<
    ConstellationCategory | 'all'
  >('all');
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [viewModeOverride, setViewModeOverride] = useState<'3d' | '2d'>('3d');
  const [motionOverride, setMotionOverride] = useState<'auto' | 'reduced' | 'full'>(
    'auto'
  );
  const [webglLost, setWebglLost] = useState(false);

  // Sync URL query params if user navigates via /?mode=constellation or /?room=foyer
  useEffect(() => {
    setActiveRoom(initialRoom);
    setIsDrawerOpen(initialRoom !== 'overview');
  }, [initialRoom]);

  const reducedMotion =
    motionOverride === 'reduced'
      ? true
      : motionOverride === 'full'
        ? false
        : prefs.prefersReducedMotion;

  const canRender3D =
    prefs.isHydrated &&
    prefs.webglSupported &&
    !webglLost &&
    viewModeOverride === '3d';

  const highlightedNodeIds = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && activeCategoryFilter === 'all') {
      return [];
    }
    return CONSTELLATION_NODES.filter((node) => {
      const catOk =
        activeCategoryFilter === 'all' || node.category === activeCategoryFilter;
      const qOk =
        !q ||
        node.label.toLowerCase().includes(q) ||
        node.summary.toLowerCase().includes(q) ||
        node.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    }).map((n) => n.id);
  }, [searchQuery, activeCategoryFilter]);

  const handleSelectRoom = useCallback((room: RoomId) => {
    setActiveRoom(room);
    setIsDrawerOpen(room !== 'overview');
  }, []);

  const handleSelectEntity = useCallback(
    (
      kind:
        | 'project'
        | 'experience'
        | 'certification'
        | 'pipeline'
        | 'constellation'
        | 'education'
        | 'contact',
      id: string
    ) => {
      if (kind === 'contact') {
        router.push('/contact');
      } else if (kind === 'project') {
        setActiveRoom('studio');
        setSelectedEntityId(id);
        setIsDrawerOpen(true);
      } else if (kind === 'experience') {
        setActiveRoom('experience');
        setSelectedEntityId(id);
        setIsDrawerOpen(true);
      } else if (kind === 'certification' || kind === 'education') {
        setActiveRoom('study');
        setSelectedEntityId(id);
        setIsDrawerOpen(true);
      } else if (kind === 'pipeline') {
        setActiveRoom('lab');
        setSelectedPipelineStageId(id as PipelineStageId);
        setIsDrawerOpen(true);
      } else if (kind === 'constellation') {
        setActiveRoom('constellation');
        setSelectedConstellationNodeId(id);
        setIsDrawerOpen(true);
      }
    },
    [router]
  );

  const handleStartGuidedTour = useCallback(() => {
    const idx = GUIDED_TOUR_ROOMS.indexOf(activeRoom);
    const nextRoom =
      idx === -1
        ? GUIDED_TOUR_ROOMS[0]
        : GUIDED_TOUR_ROOMS[(idx + 1) % GUIDED_TOUR_ROOMS.length];
    handleSelectRoom(nextRoom);
  }, [activeRoom, handleSelectRoom]);

  const handleFocusSearch = useCallback(() => {
    setActiveRoom('constellation');
    setIsDrawerOpen(true);
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 50);
  }, []);

  const handleWebGLContextLost = useCallback(() => {
    setWebglLost(true);
  }, []);

  useKeyboardNav({
    activeRoom,
    isDrawerOpen,
    isModalOpen: isResumeOpen,
    onSelectRoom: handleSelectRoom,
    onCloseDrawer: () => setIsDrawerOpen(false),
    onFocusSearch: handleFocusSearch,
  });

  const activeRoomSpec = ROOMS[activeRoom];

  return (
    <div className="flex min-h-screen w-full max-w-[100vw] flex-col overflow-x-hidden bg-obsidian-950 text-limestone-100">
      <SiteHeader
        onOpenResume={() => setIsResumeOpen(true)}
        onActivateConstellation={() => handleSelectRoom('constellation')}
      />

      <main id="main-content" className="relative flex flex-1 flex-col">
        {/* Interactive 3D Canvas or 2D Architectural Fallback */}
        <section
          aria-label="Interactive 3D Digital World"
          className={`relative w-full ${
            canRender3D
              ? 'h-[52vh] min-h-[360px] md:h-[calc(100vh-3.5rem)]'
              : 'min-h-[calc(100vh-3.5rem)]'
          }`}
        >
          {canRender3D ? (
            <IslandScene
              activeRoom={activeRoom}
              onSelectRoom={handleSelectRoom}
              onSelectEntity={handleSelectEntity}
              selectedEntityId={selectedEntityId}
              selectedPipelineStageId={selectedPipelineStageId}
              selectedConstellationNodeId={selectedConstellationNodeId}
              rooms={ROOMS}
              experiences={EXPERIENCES}
              projects={PROJECTS}
              certifications={CERTIFICATIONS}
              pipelineStages={PIPELINE_STAGES}
              skillDomains={SKILL_DOMAINS}
              constellationCategories={CONSTELLATION_CATEGORIES}
              constellationNodes={CONSTELLATION_NODES}
              constellationEdges={CONSTELLATION_EDGES}
              reducedMotion={reducedMotion}
              lowDetail={prefs.isMobile}
              isConstellationActive={activeRoom === 'constellation'}
              highlightedNodeIds={highlightedNodeIds}
              onWebGLContextLost={handleWebGLContextLost}
            />
          ) : (
            <ArchitecturalFallback
              activeRoom={activeRoom}
              onSelectRoom={handleSelectRoom}
              reason={
                !prefs.webglSupported
                  ? 'no-webgl'
                  : webglLost
                    ? 'context-lost'
                    : 'user-toggle'
              }
              webglAvailable={prefs.webglSupported && !webglLost}
              onSwitchTo3D={() => setViewModeOverride('3d')}
            />
          )}

          {/* Top Floating HUD Bar (over 3D canvas) */}
          {canRender3D && (
            <div className="pointer-events-none absolute inset-x-0 top-3 z-20 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5">
              {/* Left: Overview Home + Breadcrumb */}
              <div className="pointer-events-auto flex max-w-full items-center gap-1.5 rounded-xl border border-limestone-100/15 bg-obsidian-900/85 px-2.5 py-1.5 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => handleSelectRoom('overview')}
                  aria-label="Return to Island Overview"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium transition ${
                    activeRoom === 'overview'
                      ? 'bg-champagne-400 text-obsidian-950'
                      : 'text-limestone-200 hover:bg-obsidian-800'
                  }`}
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Overview</span>
                </button>
                <span className="text-limestone-300/40">/</span>
                <button
                  type="button"
                  onClick={() =>
                    activeRoom === 'overview'
                      ? handleSelectRoom('foyer')
                      : setIsDrawerOpen((prev) => !prev)
                  }
                  className="truncate px-1.5 py-0.5 font-mono text-[11px] text-champagne-300 hover:text-limestone-100"
                >
                  {activeRoomSpec.label}
                </button>
              </div>

              {/* Center: Constellation Live Search (Desktop) */}
              <div className="pointer-events-auto hidden md:flex">
                <div className="relative w-72 lg:w-80">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-limestone-300"
                    aria-hidden="true"
                  />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onFocus={() => {
                      if (activeRoom !== 'constellation') {
                        setActiveRoom('constellation');
                        setIsDrawerOpen(true);
                      }
                    }}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (activeRoom !== 'constellation') {
                        setActiveRoom('constellation');
                        setIsDrawerOpen(true);
                      }
                    }}
                    placeholder="Search any node by keyword…"
                    aria-label="Search Knowledge Constellation by keyword"
                    className="w-full rounded-xl border border-limestone-100/15 bg-obsidian-900/85 py-1.5 pl-8 pr-3 text-xs text-limestone-100 backdrop-blur-md placeholder:text-limestone-300/70 focus:border-lavenderGlow focus:outline-none"
                  />
                </div>
              </div>

              {/* Right: Mode Controls */}
              <div className="pointer-events-auto flex items-center gap-1.5 rounded-xl border border-limestone-100/15 bg-obsidian-900/85 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setViewModeOverride('2d')}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[11px] text-limestone-200 transition hover:bg-obsidian-800 hover:text-limestone-100"
                >
                  <Eye className="h-3.5 w-3.5 text-cyanGlow" aria-hidden="true" />
                  <span>2D Floorplan</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMotionOverride((prev) =>
                      prev === 'reduced' ? 'full' : 'reduced'
                    )
                  }
                  className="hidden rounded-lg px-2.5 py-1 font-mono text-[11px] text-limestone-300 transition hover:bg-obsidian-800 hover:text-limestone-100 sm:inline-flex"
                  title="Toggle 3D camera & particle motion"
                >
                  Motion: {reducedMotion ? 'Reduced' : 'Full'}
                </button>
              </div>
            </div>
          )}

          {/* Subtle Corner Overview Title Card (Desktop Overview State) */}
          {canRender3D && activeRoom === 'overview' && (
            <div className="pointer-events-auto absolute bottom-20 left-5 z-20 hidden max-w-sm rounded-2xl border border-limestone-100/15 bg-obsidian-900/85 p-5 shadow-2xl backdrop-blur-xl md:block">
              <div className="font-mono text-[10px] uppercase tracking-widest text-champagne-400">
                Architectural Digital World
              </div>
              <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-limestone-100">
                Khushi&apos;s Digital World
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-limestone-200">
                {PROFILE.brandTagline}
              </p>
              <p className="mt-2 text-[11px] leading-relaxed text-limestone-300">
                Click any wing on the floating island, orbit freely, or open the{' '}
                <strong className="text-lavenderGlow">Knowledge Constellation</strong>.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectRoom('foyer')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-champagne-400 px-3.5 py-2 text-xs font-semibold text-obsidian-950 transition hover:bg-champagne-300"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Explore My World
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectRoom('terrace')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-limestone-100/20 bg-obsidian-850 px-3 py-2 text-xs font-medium text-limestone-100 transition hover:border-champagne-400/50"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Contact
                </button>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyanGlow/35 bg-cyanGlow/10 px-3 py-2 text-xs font-medium text-cyanGlow transition hover:bg-cyanGlow/20"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Dossier
                </button>
              </div>
            </div>
          )}

          {/* Floating Bottom Room Pill Dock (Desktop & Tablet) */}
          <div className="pointer-events-none fixed inset-x-0 bottom-3 z-20 hidden justify-center px-3 md:flex print:hidden">
            <nav
              aria-label="3D Room Dock"
              className="pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-limestone-100/15 bg-obsidian-900/90 p-1.5 shadow-2xl backdrop-blur-xl"
            >
              {ROOM_ORDER.map((roomId) => {
                const spec = ROOMS[roomId];
                const isActive = activeRoom === roomId;
                return (
                  <button
                    key={roomId}
                    type="button"
                    onClick={() => handleSelectRoom(roomId)}
                    className={`shrink-0 rounded-xl px-3 py-1.5 font-mono text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-400 ${
                      isActive
                        ? roomId === 'constellation'
                          ? 'bg-lavenderGlow text-obsidian-950 font-semibold'
                          : 'bg-champagne-400 text-obsidian-950 font-semibold'
                        : 'text-limestone-200 hover:bg-obsidian-800 hover:text-limestone-100'
                    }`}
                  >
                    {spec.numberLabel && roomId !== 'overview' && roomId !== 'constellation'
                      ? `${spec.numberLabel} · ${spec.shortLabel}`
                      : spec.shortLabel}
                  </button>
                );
              })}
            </nav>
          </div>
        </section>

        {/* Mobile / Touch Below-Fold Direct Room & Summary Cards */}
        <section
          aria-label="Mobile room navigation and summary"
          className="border-t border-limestone-100/10 bg-obsidian-950 px-4 py-6 md:hidden"
        >
          <div className="space-y-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-champagne-400">
                Architectural Portfolio
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-limestone-100">
                Khushi&apos;s Digital World
              </h2>
              <p className="mt-1 text-sm text-limestone-200">{PROFILE.brandTagline}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleSelectRoom('foyer')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-champagne-400 px-3.5 py-2 text-xs font-semibold text-obsidian-950"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Inspect Foyer
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectRoom('constellation')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-lavenderGlow/40 bg-lavenderGlow/10 px-3.5 py-2 text-xs font-medium text-lavenderGlow"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Constellation
                </button>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-limestone-100/20 bg-obsidian-850 px-3.5 py-2 text-xs font-medium text-limestone-100"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Dossier
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PROFILE.heroMetrics.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-limestone-100/10 bg-obsidian-900 p-3"
                >
                  <div className="font-mono text-xs font-semibold text-champagne-300">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-limestone-100">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <div className="font-mono text-[11px] uppercase tracking-wider text-champagne-400">
                Explore All 6 Studio Wings
              </div>
              {GUIDED_TOUR_ROOMS.filter((r) => r !== 'constellation').map((roomId) => {
                const spec = ROOMS[roomId];
                return (
                  <div
                    key={roomId}
                    className="flex items-center justify-between gap-3 rounded-xl border border-limestone-100/10 bg-obsidian-900 p-3"
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectRoom(roomId)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="font-display text-sm font-semibold text-limestone-100">
                        {spec.label}
                      </div>
                      <div className="truncate text-xs text-limestone-300">
                        {spec.tagline}
                      </div>
                    </button>
                    {spec.route !== '/' && !spec.route.startsWith('/?') && (
                      <Link
                        href={spec.route}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-limestone-100/15 bg-obsidian-850 px-2.5 py-1.5 font-mono text-[11px] text-champagne-300"
                      >
                        Open
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Room & Entity Inspection Drawer */}
        <RoomInspectionDrawer
          activeRoom={activeRoom}
          isOpen={isDrawerOpen}
          selectedEntityId={selectedEntityId}
          selectedPipelineStageId={selectedPipelineStageId}
          selectedConstellationNodeId={selectedConstellationNodeId}
          searchQuery={searchQuery}
          activeCategoryFilter={activeCategoryFilter}
          reducedMotion={reducedMotion}
          onClose={() => setIsDrawerOpen(false)}
          onSelectRoom={handleSelectRoom}
          onSelectEntity={(id) => setSelectedEntityId(id)}
          onSelectPipelineStage={(id) => setSelectedPipelineStageId(id)}
          onSelectConstellationNode={(id) => setSelectedConstellationNodeId(id)}
          onSearchChange={setSearchQuery}
          onCategoryFilterChange={setActiveCategoryFilter}
          onOpenResume={() => setIsResumeOpen(true)}
          onStartGuidedTour={handleStartGuidedTour}
        />

        {/* Semantic Search Engine / No-JS Summary */}
        <section className="sr-only" aria-label="Portfolio Text Index">
          <h2>{PROFILE.name} — Portfolio Summary</h2>
          <p>{PROFILE.shortBio}</p>
          <ul>
            {EXPERIENCES.map((exp) => (
              <li key={exp.id}>
                {exp.company} — {exp.role} ({exp.period})
              </li>
            ))}
          </ul>
          <ul>
            {PROJECTS.map((proj) => (
              <li key={proj.id}>
                {proj.title}: {proj.summary}
              </li>
            ))}
          </ul>
        </section>
      </main>

      <ResumeDossierModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
