import React, { useMemo } from 'react';
import { Html } from '@react-three/drei';
import type {
  AccentTone,
  CertificationEntry,
  ExperienceEntry,
  PipelineStage,
  PipelineStageId,
  ProjectCaseStudy,
  RoomCameraSpec,
  RoomId,
  Vector3Tuple,
} from '@/types/portfolio';

export interface HotspotsProps {
  activeRoom: RoomId;
  rooms: Record<RoomId, RoomCameraSpec>;
  experiences: ExperienceEntry[];
  projects: ProjectCaseStudy[];
  certifications: CertificationEntry[];
  pipelineStages: PipelineStage[];
  selectedEntityId?: string | null;
  selectedPipelineStageId?: PipelineStageId | null;
  lowDetail?: boolean;
  isConstellationActive?: boolean;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education' | 'contact',
    id: string
  ) => void;
}

interface PinItem {
  id: string;
  badge: string;
  label: string;
  position: Vector3Tuple;
  accent: AccentTone;
  isActive?: boolean;
  compactOnly?: boolean;
  onClick: () => void;
}

const OVERVIEW_ROOM_PINS: Array<{
  roomId: RoomId;
  badge: string;
  label: string;
  position: Vector3Tuple;
  accent: AccentTone;
}> = [
  { roomId: 'foyer', badge: '01', label: 'Welcome Foyer', position: [0.0, 2.6, 2.2], accent: 'champagne' },
  { roomId: 'study', badge: '02', label: 'Personal Study', position: [-7.2, 2.6, 0.5], accent: 'champagne' },
  { roomId: 'experience', badge: '03', label: 'Experience', position: [7.2, 2.6, -0.2], accent: 'champagne' },
  { roomId: 'studio', badge: '04', label: 'Innovation Studio', position: [-5.6, 2.8, -6.8], accent: 'cyan' },
  { roomId: 'lab', badge: '05', label: 'Skills', position: [5.6, 2.8, -6.5], accent: 'cyan' },
  { roomId: 'terrace', badge: '06', label: 'Connect', position: [6.6, 1.6, 7.6], accent: 'champagne' },
  { roomId: 'constellation', badge: '✦', label: 'Constellation', position: [0.0, 7.2, -2.0], accent: 'lavender' },
];

const SAFE_STUDY_CERT_X = [-9.58, -8.52, -5.48, -4.42];

function accentBorderClass(accent: AccentTone, active?: boolean): string {
  if (active) {
    return 'border-cyanGlow/90 bg-obsidian-850/95 text-limestone-100 shadow-[0_0_16px_rgba(92,225,230,0.28)]';
  }
  switch (accent) {
    case 'cyan':
      return 'border-cyanGlow/45 bg-obsidian-900/85 text-limestone-100 hover:border-cyanGlow/85';
    case 'lavender':
      return 'border-lavenderGlow/45 bg-obsidian-900/85 text-limestone-100 hover:border-lavenderGlow/85';
    default:
      return 'border-champagne-400/45 bg-obsidian-900/85 text-limestone-100 hover:border-champagne-300/85';
  }
}

function accentBadgeTextClass(accent: AccentTone): string {
  switch (accent) {
    case 'cyan':
      return 'text-cyanGlow';
    case 'lavender':
      return 'text-lavenderGlow';
    default:
      return 'text-champagne-400';
  }
}

/**
 * Restrained, non-cluttered floating architectural pins rendered via `@react-three/drei` `<Html>`.
 * - Hides all interior pins in `constellation` mode so orbital graph labels own the canvas.
 * - Shows ONLY the 7 clean room badges in `overview`.
 * - Shows ONLY context-relevant room/entity micro-pins inside an active room, respecting `lowDetail`.
 */
export function Hotspots({
  activeRoom,
  experiences,
  projects,
  certifications,
  pipelineStages,
  selectedEntityId,
  selectedPipelineStageId,
  lowDetail = false,
  isConstellationActive = false,
  onSelectRoom,
  onSelectEntity,
}: HotspotsProps) {
  const pins = useMemo<PinItem[]>(() => {
    if (isConstellationActive || activeRoom === 'constellation') {
      return [];
    }

    if (activeRoom === 'overview') {
      return OVERVIEW_ROOM_PINS.map((item) => ({
        id: `overview-pin-${item.roomId}`,
        badge: item.badge,
        label: lowDetail ? item.label.split(' ')[0] : item.label,
        position: item.position,
        accent: item.accent,
        onClick: () => onSelectRoom(item.roomId),
      }));
    }

    if (activeRoom === 'foyer') {
      return [
        {
          id: 'foyer-study-door',
          badge: '02',
          label: 'Study',
          position: [-3.3, 1.85, 0.0],
          accent: 'champagne',
          onClick: () => onSelectRoom('study'),
        },
        {
          id: 'foyer-exp-door',
          badge: '03',
          label: 'Experience',
          position: [3.3, 1.85, 0.0],
          accent: 'champagne',
          onClick: () => onSelectRoom('experience'),
        },
        {
          id: 'foyer-studio-door',
          badge: '04',
          label: 'Studio',
          position: [-1.9, 1.95, -2.85],
          accent: 'cyan',
          onClick: () => onSelectRoom('studio'),
        },
        {
          id: 'foyer-lab-door',
          badge: '05',
          label: 'CI/CD Lab',
          position: [1.9, 1.95, -2.85],
          accent: 'cyan',
          onClick: () => onSelectRoom('lab'),
        },
      ];
    }

    if (activeRoom === 'study') {
      const items: PinItem[] = [
        {
          id: 'study-bmsce-lectern',
          badge: '9.65',
          label: 'BMSCE CSE',
          position: [-7.2, 1.78, 0.4],
          accent: 'champagne',
          isActive: selectedEntityId === 'bmsce' || selectedEntityId === 'bmsce-cse',
          onClick: () => onSelectEntity?.('education', 'bmsce'),
        },
      ];

      if (!lowDetail) {
        certifications.slice(0, 4).forEach((cert, idx) => {
          const sx = SAFE_STUDY_CERT_X[idx] ?? cert.wallPosition[0];
          // Stagger Y above/below frame slightly so adjacent pins never collide
          const sy = idx % 2 === 0 ? 2.52 : 1.54;
          items.push({
            id: `study-cert-${cert.id}`,
            badge: `C${idx + 1}`,
            label: cert.issuer,
            position: [sx, sy, -2.78],
            accent: cert.accent,
            isActive: selectedEntityId === cert.id,
            onClick: () => onSelectEntity?.('certification', cert.id),
          });
        });
      }
      return items;
    }

    if (activeRoom === 'experience') {
      const expShortLabel = (company: string) => {
        if (company.startsWith('Fidelity')) return 'Fidelity Investments';
        if (company.startsWith('Samsung')) return 'Samsung R&D';
        if (company.startsWith('Meshery')) return 'Meshery & AOSSIE';
        if (company.startsWith('Protocol')) return 'Protocol Club';
        return company.split('–')[0].trim();
      };
      return experiences.map((exp, idx) => ({
        id: `exp-pedestal-${exp.id}`,
        badge: `0${idx + 1}`,
        label: expShortLabel(exp.company),
        position: [
          exp.pedestalPosition[0],
          exp.pedestalPosition[1] + 1.75,
          exp.pedestalPosition[2],
        ],
        accent: exp.accent,
        isActive: selectedEntityId === exp.id,
        onClick: () => onSelectEntity?.('experience', exp.id),
      }));
    }

    if (activeRoom === 'studio') {
      return projects.map((proj, idx) => {
        const isSelected = selectedEntityId === proj.id;
        return {
          id: `studio-proj-${proj.id}`,
          badge: `0${idx + 1}`,
          label: proj.shortTitle || proj.title.split('–')[0].trim(),
          position: [
            proj.terminalPosition[0],
            proj.terminalPosition[1] + (idx === 1 ? 0.82 : 0.72),
            proj.terminalPosition[2],
          ],
          accent: 'cyan' as AccentTone,
          isActive: isSelected,
          compactOnly: lowDetail && !isSelected,
          onClick: () => onSelectEntity?.('project', proj.id),
        };
      });
    }

    if (activeRoom === 'lab') {
      return pipelineStages.map((stage) => {
        const isSelected = selectedPipelineStageId === stage.id;
        return {
          id: `lab-stage-${stage.id}`,
          badge: `0${stage.stepNumber}`,
          label: stage.shortLabel,
          position: [
            stage.tableNodePosition[0],
            stage.tableNodePosition[1] + 0.36,
            stage.tableNodePosition[2],
          ],
          accent: stage.stepNumber === 2 || stage.stepNumber === 7 ? 'cyan' : stage.stepNumber === 4 || stage.stepNumber === 5 ? 'lavender' : 'champagne',
          isActive: isSelected,
          compactOnly: lowDetail && !isSelected,
          onClick: () => onSelectEntity?.('pipeline', stage.id),
        };
      });
    }

    if (activeRoom === 'terrace') {
      return [
        {
          id: 'terrace-connect',
          badge: '06',
          label: 'Connect',
          position: [6.2, 2.32, 6.8],
          accent: 'champagne',
          isActive: true,
          onClick: () => onSelectEntity?.('contact', 'terrace'),
        },
        {
          id: 'terrace-foyer-return',
          badge: '01',
          label: 'Foyer',
          position: [3.65, 1.85, 2.6],
          accent: 'champagne',
          onClick: () => onSelectRoom('foyer'),
        },
      ];
    }

    return [];
  }, [
    activeRoom,
    certifications,
    experiences,
    isConstellationActive,
    lowDetail,
    onSelectEntity,
    onSelectRoom,
    pipelineStages,
    projects,
    selectedEntityId,
    selectedPipelineStageId,
  ]);

  if (pins.length === 0) return null;

  return (
    <group name="architectural-hotspots">
      {pins.map((pin) => (
        <Html
          key={pin.id}
          position={pin.position}
          center
          zIndexRange={[12, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              pin.onClick();
            }}
            aria-label={`${pin.badge} ${pin.label}`}
            style={{ pointerEvents: 'auto' }}
            className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] leading-none backdrop-blur-md transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300 ${accentBorderClass(
              pin.accent,
              pin.isActive
            )}`}
          >
            <span className={`font-mono text-[10px] font-semibold tracking-wider ${accentBadgeTextClass(pin.accent)}`}>
              {pin.badge}
            </span>
            {!pin.compactOnly && (
              <span className="whitespace-nowrap font-display font-medium tracking-tight text-limestone-100">
                {pin.label}
              </span>
            )}
          </button>
        </Html>
      ))}
    </group>
  );
}
