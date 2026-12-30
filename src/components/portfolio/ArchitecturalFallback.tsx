'use client';

import Link from 'next/link';
import { ArrowRight, Compass, Sparkles } from 'lucide-react';
import { ROOMS } from '@/data/rooms';
import type { RoomId } from '@/types/portfolio';

interface ArchitecturalFallbackProps {
  activeRoom: RoomId;
  onSelectRoom?: (room: RoomId) => void;
  reason?: 'no-webgl' | 'context-lost' | 'user-toggle';
  onSwitchTo3D?: () => void;
  webglAvailable?: boolean;
}

const FLOORPLAN_ROOMS: {
  id: RoomId;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle: string;
  accent: string;
}[] = [
  {
    id: 'studio',
    x: 24,
    y: 24,
    w: 226,
    h: 146,
    title: '04 · Innovation Studio',
    subtitle: '8 Projects & Blueprints',
    accent: '#5ce1e6',
  },
  {
    id: 'lab',
    x: 262,
    y: 24,
    w: 226,
    h: 146,
    title: '05 · Skills',
    subtitle: '7-Stage Skills Timeline',
    accent: '#5ce1e6',
  },
  {
    id: 'study',
    x: 24,
    y: 182,
    w: 146,
    h: 146,
    title: '02 · Personal Study',
    subtitle: 'BMSCE 9.65 · 4 Certs',
    accent: '#e2c286',
  },
  {
    id: 'foyer',
    x: 182,
    y: 182,
    w: 148,
    h: 146,
    title: '01 · Welcome Foyer',
    subtitle: 'Identity & Snapshot',
    accent: '#e2c286',
  },
  {
    id: 'experience',
    x: 342,
    y: 182,
    w: 146,
    h: 120,
    title: '03 · Experience',
    subtitle: 'Fidelity · Samsung · OSS',
    accent: '#e2c286',
  },
  {
    id: 'terrace',
    x: 342,
    y: 314,
    w: 146,
    h: 112,
    title: '06 · Connect Terrace',
    subtitle: 'Pool · Emails · Dossier',
    accent: '#cfc3b0',
  },
];

export function ArchitecturalFallback({
  activeRoom,
  onSelectRoom,
  reason = 'user-toggle',
  onSwitchTo3D,
  webglAvailable = false,
}: ArchitecturalFallbackProps) {
  const statusBanner =
    reason === 'no-webgl'
      ? 'WebGL is unavailable in this browser — showing the interactive 2D Architectural Studio Floorplan.'
      : reason === 'context-lost'
        ? 'The 3D WebGL graphics context was interrupted — switched smoothly to the 2D Architectural Floorplan.'
        : '2D Architectural Editorial Mode — click any studio wing below or jump directly to dedicated pages.';

  return (
    <section
      aria-label="2D Architectural Floorplan"
      className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-10"
    >
      <div className="rounded-3xl border border-limestone-100/15 bg-obsidian-900/90 p-5 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-limestone-100/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Compass className="h-4 w-4 text-champagne-400" aria-hidden="true" />
            <p className="text-xs text-limestone-200 sm:text-sm">{statusBanner}</p>
          </div>
          {webglAvailable && onSwitchTo3D && (
            <button
              type="button"
              onClick={onSwitchTo3D}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-champagne-400 px-3.5 py-1.5 text-xs font-semibold text-obsidian-950 transition hover:bg-champagne-300"
            >
              Return to 3D World
            </button>
          )}
        </div>

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Interactive Architectural Floorplan SVG */}
          <div className="overflow-hidden rounded-2xl border border-limestone-100/15 bg-obsidian-950 p-3 sm:p-4">
            <svg
              viewBox="0 0 512 450"
              className="h-auto w-full"
              role="group"
              aria-label="Interactive architectural cutaway floorplan of Khushi's Digital World"
            >
              {/* Island Ground */}
              <rect
                x="8"
                y="8"
                width="496"
                height="434"
                rx="24"
                fill="#0b1018"
                stroke="#262d3d"
                strokeWidth="1.5"
              />
              {/* Reflection Pool Silhouette */}
              <ellipse
                cx="395"
                cy="392"
                rx="46"
                ry="18"
                fill="#1b4352"
                stroke="#5ce1e6"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x="395"
                y="395"
                textAnchor="middle"
                fill="#8ce0ea"
                fontSize="8.5"
                fontFamily="monospace"
              >
                REFLECTION POOL
              </text>

              {FLOORPLAN_ROOMS.map((room) => {
                const isActive = activeRoom === room.id;
                return (
                  <g
                    key={room.id}
                    onClick={() => onSelectRoom?.(room.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${room.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectRoom?.(room.id);
                      }
                    }}
                  >
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.w}
                      height={room.h}
                      rx="10"
                      fill={isActive ? '#172236' : '#111624'}
                      stroke={isActive ? room.accent : '#2a3347'}
                      strokeWidth={isActive ? '2.2' : '1.2'}
                    />
                    <text
                      x={room.x + 12}
                      y={room.y + 28}
                      fill={room.accent}
                      fontSize="11.5"
                      fontWeight="600"
                      fontFamily="sans-serif"
                    >
                      {room.title}
                    </text>
                    <text
                      x={room.x + 12}
                      y={room.y + 48}
                      fill="#cfc3b0"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {room.subtitle}
                    </text>
                  </g>
                );
              })}

              {/* Open Doorways */}
              <line x1="250" y1="68" x2="262" y2="68" stroke="#e2c286" strokeWidth="3" />
              <line x1="170" y1="250" x2="182" y2="250" stroke="#e2c286" strokeWidth="3" />
              <line x1="330" y1="250" x2="342" y2="250" stroke="#e2c286" strokeWidth="3" />
              <line x1="215" y1="170" x2="215" y2="182" stroke="#e2c286" strokeWidth="3" />
              <line x1="295" y1="170" x2="295" y2="182" stroke="#e2c286" strokeWidth="3" />
            </svg>
          </div>

          {/* Room Directory + Constellation Launch */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-champagne-300">
              Architectural Wing Directory
            </div>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {FLOORPLAN_ROOMS.map((room) => {
                const spec = ROOMS[room.id];
                const isSelected = activeRoom === room.id;
                return (
                  <div
                    key={room.id}
                    className={`flex items-center justify-between gap-3 rounded-xl border p-3 transition ${
                      isSelected
                        ? 'border-champagne-400/60 bg-obsidian-800'
                        : 'border-limestone-100/10 bg-obsidian-850/75 hover:border-limestone-100/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectRoom?.(room.id)}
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
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-limestone-100/15 bg-obsidian-900 px-2.5 py-1.5 font-mono text-[11px] text-champagne-300 hover:border-champagne-400/45"
                      >
                        Page
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onSelectRoom?.('constellation')}
              className="flex w-full items-center justify-between rounded-xl border border-lavenderGlow/40 bg-lavenderGlow/10 px-4 py-3 text-left transition hover:bg-lavenderGlow/20"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-lavenderGlow" aria-hidden="true" />
                <div>
                  <div className="font-display text-sm font-semibold text-limestone-100">
                    Knowledge Constellation Directory
                  </div>
                  <div className="text-xs text-limestone-300">
                    Search & filter connected AI, Cloud, System Design & Project nodes
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-lavenderGlow" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
