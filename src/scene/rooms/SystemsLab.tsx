import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  PipelineStage,
  PipelineStageId,
  RoomId,
  SkillDomain,
} from '@/types/portfolio';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';

export interface SystemsLabProps {
  materials: ArchitecturalMaterialSet;
  pipelineStages: PipelineStage[];
  skillDomains: SkillDomain[];
  selectedPipelineStageId?: PipelineStageId | null;
  activeRoom: RoomId;
  reducedMotion?: boolean;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education',
    id: string
  ) => void;
}

const FALLBACK_PIPELINE_STAGES: Array<
  Pick<PipelineStage, 'id' | 'stepNumber' | 'shortLabel' | 'tableNodePosition' | 'accentHex'>
> = [
  { id: 'languages-cs-core', stepNumber: 1, shortLabel: 'Languages & CS', tableNodePosition: [3.45, 1.08, -6.95], accentHex: '#e2c286' },
  { id: 'fullstack-dev', stepNumber: 2, shortLabel: 'Full-Stack', tableNodePosition: [4.75, 1.08, -6.95], accentHex: '#5ce1e6' },
  { id: 'databases-data', stepNumber: 3, shortLabel: 'Databases & Data', tableNodePosition: [6.05, 1.08, -6.95], accentHex: '#e2c286' },
  { id: 'ai-genai', stepNumber: 4, shortLabel: 'AI & GenAI', tableNodePosition: [7.35, 1.08, -6.95], accentHex: '#b8a4ff' },
  { id: 'ai-assisted', stepNumber: 5, shortLabel: 'AI Tools', tableNodePosition: [6.7, 1.08, -5.85], accentHex: '#b8a4ff' },
  { id: 'system-design', stepNumber: 6, shortLabel: 'System Design', tableNodePosition: [5.4, 1.08, -5.85], accentHex: '#e2c286' },
  { id: 'cloud-devops', stepNumber: 7, shortLabel: 'Cloud & DevOps', tableNodePosition: [4.1, 1.08, -5.85], accentHex: '#5ce1e6' },
];

const FALLBACK_SKILL_BAYS: Array<
  Pick<SkillDomain, 'id' | 'shortTitle' | 'bayPosition' | 'accent'>
> = [
  { id: 'cloud-devops', shortTitle: 'Cloud & DevOps', bayPosition: [2.2, 1.65, -9.75], accent: 'cyan' },
  { id: 'system-design', shortTitle: 'System Design', bayPosition: [5.4, 1.65, -9.75], accent: 'champagne' },
  { id: 'ai-ml-genai', shortTitle: 'AI & GenAI', bayPosition: [8.6, 1.65, -9.75], accent: 'lavender' },
  { id: 'fullstack-apps', shortTitle: 'Full-Stack Apps', bayPosition: [10.2, 1.65, -8.10], accent: 'champagne' },
  { id: 'data-persistence', shortTitle: 'Databases & Data', bayPosition: [10.2, 1.65, -6.00], accent: 'cyan' },
  { id: 'cs-core-ai-native', shortTitle: 'Languages & CS Core', bayPosition: [10.2, 1.65, -3.90], accent: 'limestone' },
];

function PipelineStageSculpture({
  stepNumber,
  active,
  materials,
}: {
  stepNumber: number;
  active: boolean;
  materials: ArchitecturalMaterialSet;
}) {
  const accentMat = active
    ? materials.cyanAccent
    : stepNumber === 4 || stepNumber === 5
      ? materials.lavenderAccent
      : stepNumber === 2 || stepNumber === 7
        ? materials.cyanAccent
        : materials.champagneBrass;

  switch (stepNumber) {
    case 1: // Languages & CS Core — Twin Monolith Brackets
      return (
        <group position={[0, 0.11, 0]}>
          <mesh position={[-0.06, 0, 0]} material={accentMat}>
            <boxGeometry args={[0.04, 0.16, 0.08]} />
          </mesh>
          <mesh position={[0.06, 0, 0]} material={accentMat}>
            <boxGeometry args={[0.04, 0.16, 0.08]} />
          </mesh>
        </group>
      );
    case 2: // Full-Stack — Layered Stack Plates
      return (
        <group position={[0, 0.10, 0]}>
          <mesh position={[0, -0.04, 0]} material={accentMat}>
            <boxGeometry args={[0.16, 0.025, 0.12]} />
          </mesh>
          <mesh position={[0, 0.01, 0]} material={materials.champagneBrass}>
            <boxGeometry args={[0.14, 0.025, 0.11]} />
          </mesh>
          <mesh position={[0, 0.06, 0]} material={accentMat}>
            <boxGeometry args={[0.12, 0.025, 0.09]} />
          </mesh>
        </group>
      );
    case 3: // Databases & Data — Stacked Storage Cylinder
      return (
        <mesh position={[0, 0.11, 0]} material={accentMat} castShadow>
          <cylinderGeometry args={[0.09, 0.09, 0.14, 16]} />
        </mesh>
      );
    case 4: // AI & GenAI — Crystalline Neural Octahedron
      return (
        <mesh position={[0, 0.12, 0]} material={accentMat}>
          <octahedronGeometry args={[0.095, 0]} />
        </mesh>
      );
    case 5: // AI-Assisted Dev — Orbital Spark Sphere
      return (
        <group position={[0, 0.12, 0]}>
          <mesh material={accentMat}>
            <sphereGeometry args={[0.055, 14, 14]} />
          </mesh>
          <mesh rotation={[Math.PI / 3, 0.4, 0]} material={materials.champagneGlow}>
            <torusGeometry args={[0.095, 0.012, 10, 24]} />
          </mesh>
        </group>
      );
    case 6: // System Design — Interlocking Torus Hub
      return (
        <mesh position={[0, 0.12, 0]} rotation={[Math.PI / 2, 0, 0]} material={accentMat}>
          <torusGeometry args={[0.088, 0.022, 10, 20]} />
        </mesh>
      );
    default: // 7: Cloud & DevOps — Multi-AZ Cluster Spires
      return (
        <group position={[0, 0.10, 0]}>
          <mesh position={[-0.055, -0.01, 0.02]} material={accentMat}>
            <cylinderGeometry args={[0.035, 0.035, 0.12, 12]} />
          </mesh>
          <mesh position={[0.0, 0.02, -0.03]} material={materials.cyanAccent}>
            <cylinderGeometry args={[0.042, 0.042, 0.18, 12]} />
          </mesh>
          <mesh position={[0.055, -0.02, 0.02]} material={accentMat}>
            <cylinderGeometry args={[0.035, 0.035, 0.10, 12]} />
          </mesh>
        </group>
      );
  }
}

function PipelineStageNode({
  id,
  stepNumber,
  position,
  isSelected,
  materials,
  onSelect,
}: {
  id: PipelineStageId;
  stepNumber: number;
  position: [number, number, number];
  isSelected: boolean;
  materials: ArchitecturalMaterialSet;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  const active = hovered || isSelected;

  return (
    <group
      name={`pipeline-node-${id}`}
      position={position}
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
      {/* Glowing Outer Status Ring */}
      <mesh position={[0, -0.035, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.19, 0.24, 32]} />
        <meshBasicMaterial
          color={active ? '#5ce1e6' : '#e2c286'}
          transparent
          opacity={active ? 0.96 : 0.48}
        />
      </mesh>

      {/* Machined Anodized-Steel Stage Puck */}
      <mesh position={[0, -0.01, 0]} material={materials.anodizedSteel} castShadow>
        <cylinderGeometry args={[0.17, 0.19, 0.05, 24]} />
      </mesh>
      <mesh
        position={[0, 0.02, 0]}
        material={active ? materials.cyanAccent : materials.champagneBrass}
      >
        <cylinderGeometry args={[0.14, 0.14, 0.014, 24]} />
      </mesh>

      <PipelineStageSculpture
        stepNumber={stepNumber}
        active={active}
        materials={materials}
      />
    </group>
  );
}

/**
 * Room 05 — Skills (`X: [+0.2, +10.5], Z: [-10.0, -3.0], Y: [0.35, 4.15]`).
 * Centerpiece: Illuminated 7-Stage Skills Timeline Projection Table (`[5.4, 1.02, -6.4]`)
 * with animated flow pulses tracing my 7 resume skill sets.
 */
export function SystemsLab({
  materials,
  pipelineStages,
  skillDomains,
  selectedPipelineStageId,
  activeRoom,
  reducedMotion = false,
  onSelectRoom,
  onSelectEntity,
}: SystemsLabProps) {
  const pulseMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const stages = pipelineStages.length > 0 ? pipelineStages : FALLBACK_PIPELINE_STAGES;
  const bays = skillDomains.length > 0 ? skillDomains : FALLBACK_SKILL_BAYS;

  // Closed serpentine waypoints across the 8 table nodes
  const waypoints = useMemo(() => {
    return stages.map(
      (s) => new THREE.Vector3(s.tableNodePosition[0], 1.06, s.tableNodePosition[2])
    );
  }, [stages]);

  const packetCount = 14;

  const updatePulses = useMemo(() => {
    return (elapsed: number) => {
      const mesh = pulseMeshRef.current;
      if (!mesh || waypoints.length < 2) return;

      const segCount = waypoints.length; // Closed loop including feedback 08 -> 01
      for (let i = 0; i < packetCount; i++) {
        const progress = ((i / packetCount) + elapsed * 0.11) % 1;
        const scaled = progress * segCount;
        const segIdx = Math.floor(scaled) % segCount;
        const segT = scaled - Math.floor(scaled);

        const a = waypoints[segIdx];
        const b = waypoints[(segIdx + 1) % segCount];

        dummy.position.lerpVectors(a, b, segT);
        // Feedback segment (7 -> 0) uses slightly smaller telemetry pulse
        const s = segIdx === segCount - 1 ? 0.022 : 0.032;
        dummy.scale.set(s, s * 0.65, s);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }, [dummy, waypoints]);

  useEffect(() => {
    updatePulses(0.2);
  }, [updatePulses]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    updatePulses(clock.getElapsedTime());
  });

  return (
    <group name="room-05-systems-engineering-lab">
      {/* ===================================================================
          1. HERO 7-STAGE SKILLS TIMELINE PROJECTION TABLE
             Footprint centered at [5.4, 0.35, -6.4], surface y = 1.02 (4.8m x 2.0m)
         =================================================================== */}
      <group name="cicd-projection-table">
        {/* Sculpted Anodized-Steel Pedestal Legs & Under-Chassis */}
        <mesh
          position={[5.4, 0.66, -6.4]}
          material={materials.obsidianSurface}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[3.4, 0.58, 1.16]} />
        </mesh>
        {[
          [3.25, -7.2],
          [7.55, -7.2],
          [3.25, -5.6],
          [7.55, -5.6],
        ].map(([lx, lz], idx) => (
          <mesh
            key={`pt-leg-${idx}`}
            position={[lx, 0.67, lz]}
            material={materials.anodizedSteel}
            castShadow
          >
            <boxGeometry args={[0.10, 0.64, 0.10]} />
          </mesh>
        ))}

        {/* Warm Walnut & Champagne-Brass Table Perimeter Frame (y = 0.99 .. 1.03) */}
        <mesh
          position={[5.4, 0.99, -6.4]}
          material={materials.walnutJoinery}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[4.92, 0.06, 2.12]} />
        </mesh>
        <mesh position={[5.4, 1.022, -6.4]} material={materials.champagneBrass}>
          <boxGeometry args={[4.84, 0.012, 2.04]} />
        </mesh>

        {/* Illuminated Schematic Projection Glass Surface (4.8m x 2.0m at y = 1.03) */}
        <mesh
          position={[5.4, 1.03, -6.4]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={materials.pipelineSurface}
        >
          <planeGeometry args={[4.8, 2.0]} />
        </mesh>

        {/* Raised Physical Champagne Bus Rails matching the 7-stage Skills Timeline */}
        <mesh position={[5.4, 1.042, -6.95]} material={materials.champagneBrass}>
          <boxGeometry args={[3.9, 0.012, 0.025]} />
        </mesh>
        <mesh position={[5.4, 1.042, -5.85]} material={materials.champagneBrass}>
          <boxGeometry args={[2.6, 0.012, 0.025]} />
        </mesh>

        {/* Animated Flowing Telemetry Pulse Beads */}
        <instancedMesh ref={pulseMeshRef} args={[undefined, undefined, packetCount]}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color="#5ce1e6" />
        </instancedMesh>

        {/* 8 Interactive CI/CD Pipeline Stage Nodes */}
        {stages.map((stage) => (
          <PipelineStageNode
            key={stage.id}
            id={stage.id}
            stepNumber={stage.stepNumber}
            position={stage.tableNodePosition}
            isSelected={selectedPipelineStageId === stage.id}
            materials={materials}
            onSelect={() => {
              if (activeRoom === 'overview') {
                onSelectRoom('lab');
              }
              onSelectEntity?.('pipeline', stage.id);
            }}
          />
        ))}
      </group>

      {/* ===================================================================
          2. SIX SURROUNDING ENGINEERING CAPABILITY WALL BAYS
             (3 North bays facing +Z, 3 East bays facing -X)
         =================================================================== */}
      {bays.map((bay, idx) => {
        const [bx, by, bz] = bay.bayPosition;
        const isEastWall = bx > 9.5;
        const rotY = isEastWall ? -Math.PI / 2 : 0;
        const stripMat =
          bay.accent === 'cyan'
            ? materials.cyanAccent
            : bay.accent === 'lavender'
              ? materials.lavenderAccent
              : materials.champagneGlow;

        return (
          <group
            key={bay.id}
            position={[bx, by, bz]}
            rotation={[0, rotY, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectRoom('lab');
            }}
          >
            {/* Anodized-Steel Structural Rack Frame (1.44m wide x 2.36m tall x 0.24m deep) */}
            <mesh material={materials.anodizedSteel} castShadow receiveShadow>
              <boxGeometry args={[1.44, 2.36, 0.22]} />
            </mesh>

            {/* Recessed Obsidian Telemetry Backplane */}
            <mesh position={[0, 0, 0.04]} material={materials.obsidianSurface}>
              <boxGeometry args={[1.32, 2.20, 0.16]} />
            </mesh>

            {/* 5 Modular Brushed-Steel Compute / Architecture Blades */}
            {[-0.72, -0.36, 0.0, 0.36, 0.72].map((my, bIdx) => (
              <group key={`blade-${idx}-${bIdx}`} position={[0, my, 0.13]}>
                <mesh material={materials.brushedSteel}>
                  <boxGeometry args={[1.20, 0.22, 0.03]} />
                </mesh>
                {/* Calibrated Telemetry Status Bar */}
                <mesh
                  position={[-0.36 + (bIdx % 2) * 0.12, 0, 0.02]}
                  material={bIdx === 2 ? stripMat : materials.champagneBrass}
                >
                  <boxGeometry args={[0.34, 0.018, 0.01]} />
                </mesh>
              </group>
            ))}

            {/* Vertical Edge Accent Light Strip */}
            <mesh position={[-0.64, 0, 0.125]} material={stripMat}>
              <boxGeometry args={[0.02, 2.08, 0.015]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
