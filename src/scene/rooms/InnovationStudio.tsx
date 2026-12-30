import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ProjectCaseStudy, RoomId } from '@/types/portfolio';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';
import { createBlueprintScreenTexture } from '../materials/textures';

export interface InnovationStudioProps {
  materials: ArchitecturalMaterialSet;
  projects: ProjectCaseStudy[];
  selectedEntityId?: string | null;
  activeRoom: RoomId;
  reducedMotion?: boolean;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education',
    id: string
  ) => void;
}

const FALLBACK_PROJECTS: Array<
  Pick<ProjectCaseStudy, 'id' | 'title' | 'shortTitle' | 'category' | 'metricBadge' | 'terminalPosition'>
> = [
  {
    id: 'protocol-daily-challenge',
    title: 'Protocol Daily Challenge – Real-Time Quiz & Leaderboard',
    shortTitle: 'Protocol Daily Challenge',
    category: 'Real-Time Systems',
    metricBadge: '800ms -> 100ms (-87.5%) · 500 Users',
    terminalPosition: [-8.2, 1.12, -8.6],
  },
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRID 7.0 – Traffic Demand Forecasting',
    shortTitle: 'Flipkart GRID 7.0',
    category: 'AI / Deep Learning',
    metricBadge: '93.8% R² · Rank 98 / 1,000',
    terminalPosition: [-5.6, 1.18, -8.6],
  },
  {
    id: 'cloud-air-quality',
    title: 'Cloud-Based Air Quality Intelligence Dashboard',
    shortTitle: 'Cloud AQI Dashboard',
    category: 'Cloud & DevOps',
    metricBadge: 'Docker + AWS EC2 · Multi-City AQI',
    terminalPosition: [-3.0, 1.12, -8.6],
  },
  {
    id: 'campusplacify',
    title: 'CampusPlacify – Placement Analytics Platform',
    shortTitle: 'CampusPlacify',
    category: 'Full-Stack Engineering',
    metricBadge: 'React + Node + PostgreSQL',
    terminalPosition: [-7.2, 1.02, -5.8],
  },
  {
    id: 'schrodingers-chat',
    title: "Schrödinger's Chat – 8 Quantum & AI Modules",
    shortTitle: "Schrödinger's Chat",
    category: 'Real-Time Systems',
    metricBadge: 'Next.js + WebSockets + 8 AI Modules',
    terminalPosition: [-4.4, 1.02, -5.8],
  },
  {
    id: 'payscale-ai',
    title: 'PayScale AI Compensation Engine',
    shortTitle: 'PayScale AI',
    category: 'AI / Deep Learning',
    metricBadge: 'TensorFlow · Predictive ML',
    terminalPosition: [-9.5, 1.08, -7.0],
  },
  {
    id: 'protocol-website',
    title: 'Protocol "Unofficial" Website',
    shortTitle: 'Protocol Website',
    category: 'Full-Stack Engineering',
    metricBadge: 'Interactive Club Portal',
    terminalPosition: [-9.5, 1.08, -4.7],
  },
  {
    id: 'portable-electronics',
    title: 'Portable Electronics Management System',
    shortTitle: 'Portable Electronics',
    category: 'Full-Stack Engineering',
    metricBadge: 'SQL + MongoDB Inventory',
    terminalPosition: [-1.6, 1.08, -5.8],
  },
];

function resolveTerminalRotationY(pos: [number, number, number]): number {
  const [x, , z] = pos;
  // North workbench terminals face South (+Z = 0 rad)
  if (z < -7.8) return 0;
  // West console terminals face East (+X = +pi/2)
  if (x < -8.8) return Math.PI / 2;
  // East spine console faces West (-X = -pi/2)
  if (x > -2.4) return -Math.PI / 2;
  // Central drafting island terminals angle slightly toward South-East camera
  return 0.18;
}

function ProjectTerminalBeacon({
  id,
  index,
  position,
  isDualFlagship,
  isSelected,
  materials,
  reducedMotion = false,
  onSelect,
}: {
  id: string;
  index: number;
  position: [number, number, number];
  isDualFlagship: boolean;
  isSelected: boolean;
  materials: ArchitecturalMaterialSet;
  reducedMotion?: boolean;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const beaconRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  useFrame(({ clock }) => {
    if (reducedMotion || !beaconRef.current) return;
    const t = clock.getElapsedTime();
    beaconRef.current.rotation.y = t * 0.7 + index * 0.6;
    beaconRef.current.position.y =
      (isDualFlagship ? 0.56 : 0.48) + Math.sin(t * 1.8 + index) * 0.018;
  });

  const active = hovered || isSelected;
  const rotY = resolveTerminalRotationY(position);

  return (
    <group
      name={`terminal-${id}`}
      position={position}
      rotation={[0, rotY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Illuminated Desk Base Ring */}
      <mesh position={[0, 0.008, 0.04]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.24, 0.29, 28]} />
        <meshBasicMaterial
          color={active ? '#5ce1e6' : '#e2c286'}
          transparent
          opacity={active ? 0.95 : 0.38}
        />
      </mesh>

      {/* Anodized-Steel Monitor Stand Foot & Neck */}
      <mesh position={[0, 0.012, 0]} material={materials.anodizedSteel}>
        <boxGeometry args={[0.24, 0.02, 0.18]} />
      </mesh>
      <mesh position={[0, 0.14, -0.04]} material={materials.anodizedSteel} castShadow>
        <boxGeometry args={[0.045, 0.26, 0.04]} />
      </mesh>

      {isDualFlagship ? (
        /* Dual-Monitor Curved Engineering Rig (Center North Workbench) */
        <group position={[0, 0.28, 0]}>
          <group position={[-0.33, 0, 0.03]} rotation={[-0.08, 0.16, 0]}>
            <mesh material={materials.obsidianSurface} castShadow>
              <boxGeometry args={[0.62, 0.36, 0.028]} />
            </mesh>
            <mesh position={[0, 0, 0.016]} material={active ? materials.cyanAccent : materials.champagneBrass}>
              <planeGeometry args={[0.57, 0.31]} />
            </mesh>
          </group>
          <group position={[0.33, 0, 0.03]} rotation={[-0.08, -0.16, 0]}>
            <mesh material={materials.obsidianSurface} castShadow>
              <boxGeometry args={[0.62, 0.36, 0.028]} />
            </mesh>
            <mesh position={[0, 0, 0.016]} material={materials.cyanAccent}>
              <planeGeometry args={[0.57, 0.31]} />
            </mesh>
          </group>
        </group>
      ) : (
        /* Precision Angled Engineering Workstation Display */
        <group position={[0, 0.24, 0.01]} rotation={[-0.14, 0, 0]}>
          <mesh material={materials.obsidianSurface} castShadow>
            <boxGeometry args={[0.54, 0.32, 0.026]} />
          </mesh>
          <mesh
            position={[0, 0, 0.015]}
            material={active ? materials.cyanAccent : index % 2 === 0 ? materials.cyanAccent : materials.champagneBrass}
          >
            <planeGeometry args={[0.49, 0.27]} />
          </mesh>
        </group>
      )}

      {/* Minimalist Low-Profile Mechanical Keyboard Deck */}
      <mesh position={[0, 0.015, 0.19]} material={materials.obsidianMatte}>
        <boxGeometry args={[0.34, 0.016, 0.12]} />
      </mesh>

      {/* Floating Architectural Beacon Prism */}
      <mesh
        ref={beaconRef}
        position={[0, isDualFlagship ? 0.56 : 0.48, 0]}
        material={active ? materials.cyanAccent : materials.champagneBrass}
      >
        <octahedronGeometry args={[active ? 0.068 : 0.048, 0]} />
      </mesh>
    </group>
  );
}

/**
 * Room 04 — Innovation Studio (`X: [-10.5, -0.2], Z: [-10.0, -3.0], Y: [0.35, 4.15]`).
 * Features the 4.8m+ North dual-monitor walnut engineering workbench, flanking hardware pegboards,
 * dynamic cyan holographic architectural blueprint display (`[-5.6, 2.35, -9.85]`),
 * central architectural drafting/model island, West & East studio consoles, and 8 clickable project terminals.
 */
export function InnovationStudio({
  materials,
  projects,
  selectedEntityId,
  activeRoom,
  reducedMotion = false,
  onSelectRoom,
  onSelectEntity,
}: InnovationStudioProps) {
  const projectList = projects.length > 0 ? projects : FALLBACK_PROJECTS;

  const activeProject = useMemo(() => {
    return (
      projectList.find((p) => p.id === selectedEntityId) ??
      projectList[0]
    );
  }, [projectList, selectedEntityId]);

  const blueprintTexture = useMemo(() => {
    return createBlueprintScreenTexture(
      activeProject?.shortTitle || activeProject?.title || 'PROTOCOL DAILY CHALLENGE',
      activeProject?.category || 'REAL-TIME SYSTEMS',
      activeProject?.metricBadge || '800ms -> 100ms (-87.5%) · 500 USERS'
    );
  }, [activeProject]);

  useEffect(() => {
    return () => {
      blueprintTexture.dispose();
    };
  }, [blueprintTexture]);

  return (
    <group name="room-04-innovation-studio">
      {/* ===================================================================
          1. NORTH DUAL-MONITOR WALNUT ENGINEERING WORKBENCH ([-5.6, 0.35, -8.6])
         =================================================================== */}
      <group position={[-5.6, 0.35, -8.6]}>
        {/* 6.2m wide continuous walnut top (y = 0.75 local -> 1.10 world) */}
        <mesh position={[0, 0.74, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.06, 0.96]} />
        </mesh>
        {/* Anodized-steel A-frame sled legs */}
        {[-2.95, -1.0, 1.0, 2.95].map((lx, idx) => (
          <mesh
            key={`wb-leg-${idx}`}
            position={[lx, 0.36, 0]}
            material={materials.anodizedSteel}
            castShadow
          >
            <boxGeometry args={[0.07, 0.72, 0.84]} />
          </mesh>
        ))}

        {/* Ergonomic Architectural Task Chair at Center Dual-Monitor Rig */}
        <group position={[0, 0, 0.78]}>
          <mesh position={[0, 0.03, 0]} material={materials.anodizedSteel}>
            <cylinderGeometry args={[0.26, 0.28, 0.04, 16]} />
          </mesh>
          <mesh position={[0, 0.24, 0]} material={materials.anodizedSteel}>
            <cylinderGeometry args={[0.035, 0.035, 0.42, 12]} />
          </mesh>
          <mesh position={[0, 0.46, 0]} material={materials.obsidianMatte} castShadow>
            <boxGeometry args={[0.48, 0.06, 0.46]} />
          </mesh>
          <mesh position={[0, 0.74, 0.21]} rotation={[-0.08, 0, 0]} material={materials.obsidianMatte} castShadow>
            <boxGeometry args={[0.44, 0.52, 0.05]} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================
          2. CYAN ARCHITECTURAL BLUEPRINT WALL DISPLAY ([-5.6, 2.35, -9.85])
         =================================================================== */}
      <group position={[-5.6, 2.35, -9.85]}>
        <mesh material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[3.56, 1.54, 0.06]} />
        </mesh>
        <mesh position={[0, 0, 0.034]}>
          <planeGeometry args={[3.42, 1.40]} />
          <meshStandardMaterial
            map={blueprintTexture}
            emissive="#5ce1e6"
            emissiveMap={blueprintTexture}
            emissiveIntensity={0.68}
            roughness={0.18}
            metalness={0.12}
          />
        </mesh>
      </group>

      {/* Flanking Pegboard Hardware & Precision Tooling Panels on North Backing Wall */}
      {[-7.66, -3.54].map((px, idx) => (
        <group key={`pegboard-${idx}`} position={[px, 2.35, -9.88]}>
          <mesh material={materials.obsidianMatte} castShadow>
            <boxGeometry args={[0.44, 1.42, 0.03]} />
          </mesh>
          <mesh position={[0, 0.28, 0.06]} material={materials.walnutJoinery}>
            <boxGeometry args={[0.38, 0.03, 0.12]} />
          </mesh>
          <mesh position={[0, -0.18, 0.06]} material={materials.walnutJoinery}>
            <boxGeometry args={[0.38, 0.03, 0.12]} />
          </mesh>
          <mesh position={[-0.08, 0.34, 0.06]} material={materials.champagneBrass}>
            <boxGeometry args={[0.10, 0.08, 0.08]} />
          </mesh>
          <mesh position={[0.09, -0.12, 0.06]} material={materials.brushedSteel}>
            <cylinderGeometry args={[0.04, 0.04, 0.09, 12]} />
          </mesh>
        </group>
      ))}

      {/* ===================================================================
          3. CENTRAL ARCHITECTURAL DRAFTING & MODEL ISLAND ([-5.8, 0.35, -5.8])
         =================================================================== */}
      <group position={[-5.8, 0.35, -5.8]}>
        {/* Lower walnut cabinetry core + cantilevered drafting slab (y = 0.67 local -> 1.02 world) */}
        <mesh position={[0, 0.31, 0]} material={materials.obsidianMatte} castShadow receiveShadow>
          <boxGeometry args={[3.2, 0.60, 0.96]} />
        </mesh>
        <mesh position={[0, 0.64, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[3.72, 0.06, 1.28]} />
        </mesh>

        {/* Sleek Architectural Scale Massing Model in Center of Drafting Island */}
        <group position={[0, 0.68, 0]}>
          <mesh position={[0, 0.015, 0]} material={materials.limestoneCoping}>
            <boxGeometry args={[0.72, 0.03, 0.54]} />
          </mesh>
          <mesh position={[-0.14, 0.09, -0.05]} material={materials.creamLimestone} castShadow>
            <boxGeometry args={[0.24, 0.12, 0.22]} />
          </mesh>
          <mesh position={[0.12, 0.12, 0.06]} material={materials.creamLimestone} castShadow>
            <boxGeometry args={[0.20, 0.18, 0.20]} />
          </mesh>
          <mesh position={[0.02, 0.06, -0.12]} material={materials.champagneBrass}>
            <boxGeometry args={[0.18, 0.06, 0.12]} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================
          4. WEST STUDIO CONSOLE ([-9.5, 0.35, -5.85]) & EAST SPINE CONSOLE ([-1.6, 0.35, -5.8])
         =================================================================== */}
      {/* West Console hosting Terminals 06 & 07 (y = 0.73 local -> 1.08 world) */}
      <group position={[-9.5, 0.35, -5.85]}>
        <mesh position={[0, 0.70, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[0.82, 0.06, 3.25]} />
        </mesh>
        <mesh position={[0, 0.34, -1.48]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.72, 0.68, 0.06]} />
        </mesh>
        <mesh position={[0, 0.34, 1.48]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.72, 0.68, 0.06]} />
        </mesh>
      </group>

      {/* East Spine Console hosting Terminal 08 (y = 0.73 local -> 1.08 world) */}
      <group position={[-1.6, 0.35, -5.8]}>
        <mesh position={[0, 0.70, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[0.84, 0.06, 1.46]} />
        </mesh>
        <mesh position={[0, 0.34, -0.62]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.74, 0.68, 0.06]} />
        </mesh>
        <mesh position={[0, 0.34, 0.62]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.74, 0.68, 0.06]} />
        </mesh>
      </group>

      {/* ===================================================================
          5. EIGHT INTERACTIVE PROJECT TERMINAL BEACONS
         =================================================================== */}
      {projectList.map((proj, idx) => (
        <ProjectTerminalBeacon
          key={proj.id}
          id={proj.id}
          index={idx}
          position={proj.terminalPosition}
          isDualFlagship={idx === 1}
          isSelected={selectedEntityId === proj.id}
          materials={materials}
          reducedMotion={reducedMotion}
          onSelect={() => {
            if (activeRoom === 'overview') {
              onSelectRoom('studio');
            }
            onSelectEntity?.('project', proj.id);
          }}
        />
      ))}
    </group>
  );
}
