import React, { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ExperienceEntry, RoomId } from '@/types/portfolio';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';

export interface ExperienceGalleryProps {
  materials: ArchitecturalMaterialSet;
  experiences: ExperienceEntry[];
  selectedEntityId?: string | null;
  activeRoom: RoomId;
  reducedMotion?: boolean;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education',
    id: string
  ) => void;
}

const NOOP_RAYCAST = () => null;

const FALLBACK_EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'fidelity-investments',
    company: 'Fidelity Investments',
    role: 'Software Engineering Intern – Full Stack',
    period: 'May 2026 – Jul 2026',
    location: 'Bengaluru, India',
    type: 'enterprise-internship',
    badge: 'TOP SELECTION / 1,200+ APPLICANTS',
    summary: 'Enterprise Angular & TypeScript applications, REST APIs, Jenkins CI/CD, Docker, Kubernetes, and AWS.',
    highlights: [],
    technologies: ['Angular', 'TypeScript', 'Jenkins CI/CD', 'Docker', 'Kubernetes', 'AWS'],
    metrics: [{ label: 'Selection', value: '1,200+ Applicants' }],
    pedestalPosition: [5.2, 0.35, -1.6],
    accent: 'champagne',
    relatedProjectIds: ['cloud-air-quality'],
  },
  {
    id: 'samsung-rnd-india',
    company: 'Samsung R&D Institute India',
    role: 'R&D Intern – AI/ML, Speaker Diarization',
    period: '2025',
    location: 'Bengaluru, India',
    type: 'research-internship',
    badge: 'RANKED 4TH GLOBALLY — DISPLACE 2026',
    summary: 'Co-built 6-stage LADDER speaker diarization pipeline (4th globally in DISPLACE 2026).',
    highlights: [],
    technologies: ['Python', 'LADDER', 'DiariZen', 'LLMs', 'RAG', 'Agentic AI'],
    metrics: [{ label: 'Global Rank', value: '4th DISPLACE 2026' }],
    pedestalPosition: [8.6, 0.35, -1.6],
    accent: 'lavender',
    relatedProjectIds: ['flipkart-grid'],
  },
  {
    id: 'meshery-aossie',
    company: 'Meshery & AOSSIE (PictoPy)',
    role: 'Open Source Contributor',
    period: '2025 – Present',
    location: 'Remote',
    type: 'open-source',
    badge: 'CLOUD-NATIVE & AI/ML (PICTOPY)',
    summary: 'Cloud-native developer tooling at Meshery and AI/ML media workflows in AOSSIE PictoPy.',
    highlights: [],
    technologies: ['Meshery', 'AOSSIE', 'PictoPy', 'TypeScript', 'Python'],
    metrics: [{ label: 'Ecosystems', value: 'CNCF & AOSSIE' }],
    pedestalPosition: [5.2, 0.35, 1.0],
    accent: 'cyan',
    relatedProjectIds: ['campusplacify'],
  },
  {
    id: 'protocol-club-bmsce',
    company: 'Protocol Club, BMSCE',
    role: 'Technical Head & Junior Core',
    period: '2024 – 2026',
    location: 'Bengaluru, India',
    type: 'technical-leadership',
    badge: '117 EVENTS · 500+ USERS · 375 MENTEES',
    summary: 'Directed 117 technical events serving 500+ users and mentored 375 students in Full-Stack & DSA.',
    highlights: [],
    technologies: ['Technical Leadership', 'DSA', 'Full-Stack', 'Mentorship'],
    metrics: [{ label: 'Events', value: '117' }],
    pedestalPosition: [8.6, 0.35, 1.0],
    accent: 'champagne',
    relatedProjectIds: ['protocol-daily-challenge'],
  },
];

function PedestalArtifact({
  index,
  materials,
  reducedMotion = false,
}: {
  index: number;
  materials: ArchitecturalMaterialSet;
  reducedMotion?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = clock.getElapsedTime() * 0.28 + index * 0.9;
  });

  // 4 distinct sculptural architectural emblems (enterprise cloud lattice, 6-stage acoustic harmonic, cloud-native mesh, leadership nexus)
  if (index === 0) {
    // Fidelity Investments — Enterprise Modular Cloud Lattice
    return (
      <group ref={groupRef} position={[0, 1.30, 0]}>
        <mesh material={materials.champagneBrass} castShadow>
          <boxGeometry args={[0.17, 0.17, 0.17]} />
        </mesh>
        <mesh rotation={[Math.PI / 4, 0, Math.PI / 4]} material={materials.anodizedSteel}>
          <torusGeometry args={[0.20, 0.014, 12, 32]} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0]} material={materials.champagneGlow}>
          <torusGeometry args={[0.23, 0.01, 12, 32]} />
        </mesh>
      </group>
    );
  }

  if (index === 1) {
    // Samsung R&D LADDER — 6-Stage Acoustic Diarization Harmonic Array
    const barHeights = [0.14, 0.26, 0.34, 0.30, 0.22, 0.16];
    return (
      <group ref={groupRef} position={[0, 1.28, 0]}>
        {barHeights.map((bh, bi) => (
          <mesh
            key={`ladder-bar-${bi}`}
            position={[(bi - 2.5) * 0.062, 0, 0]}
            material={bi === 2 || bi === 3 ? materials.lavenderAccent : materials.champagneBrass}
            castShadow
          >
            <boxGeometry args={[0.036, bh, 0.036]} />
          </mesh>
        ))}
      </group>
    );
  }

  if (index === 2) {
    // Meshery & AOSSIE — Cloud-Native Geodesic Service-Mesh Polyhedron
    return (
      <group ref={groupRef} position={[0, 1.30, 0]}>
        <mesh material={materials.cyanAccent}>
          <icosahedronGeometry args={[0.16, 0]} />
        </mesh>
        <mesh material={materials.brushedSteel}>
          <icosahedronGeometry args={[0.22, 0]} />
        </mesh>
      </group>
    );
  }

  // Protocol Club BMSCE — Architectural Stepped Spire & 4 Mentorship Satellites
  return (
    <group ref={groupRef} position={[0, 1.28, 0]}>
      <mesh position={[0, 0.02, 0]} material={materials.champagneBrass} castShadow>
        <coneGeometry args={[0.13, 0.32, 4]} />
      </mesh>
      {[0, 1, 2, 3].map(( angleIdx ) => {
        const a = (angleIdx * Math.PI) / 2;
        return (
          <mesh
            key={`sat-${angleIdx}`}
            position={[Math.cos(a) * 0.19, -0.02, Math.sin(a) * 0.19]}
            material={materials.champagneGlow}
          >
            <octahedronGeometry args={[0.04, 0]} />
          </mesh>
        );
      })}
    </group>
  );
}

function ExhibitionPedestal({
  experience,
  index,
  materials,
  isSelected,
  reducedMotion,
  onSelect,
}: {
  experience: ExperienceEntry;
  index: number;
  materials: ArchitecturalMaterialSet;
  isSelected: boolean;
  reducedMotion?: boolean;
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
  const ringColor =
    experience.accent === 'cyan'
      ? '#5ce1e6'
      : experience.accent === 'lavender'
        ? '#b8a4ff'
        : '#e2c286';

  return (
    <group
      position={experience.pedestalPosition}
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
      {/* Floor Selection Halo Ring */}
      <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.52, 0.60, 36]} />
        <meshBasicMaterial
          color={ringColor}
          transparent
          opacity={active ? 0.92 : 0.30}
        />
      </mesh>

      {/* Recessed Champagne-Gold Base Reveal */}
      <mesh
        position={[0, 0.03, 0]}
        material={active ? materials.champagneGlow : materials.champagneBrass}
      >
        <boxGeometry args={[0.66, 0.05, 0.66]} />
      </mesh>

      {/* Honed Cream-Limestone Pedestal Column (Y: 0.05 .. 1.02) */}
      <mesh position={[0, 0.535, 0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[0.72, 0.97, 0.72]} />
      </mesh>

      {/* Dark Obsidian Museum Display Deck & Brass Collar */}
      <mesh position={[0, 1.04, 0]} material={materials.obsidianSurface} castShadow>
        <boxGeometry args={[0.74, 0.04, 0.74]} />
      </mesh>
      <mesh
        position={[0, 1.068, 0]}
        material={active ? materials.champagneGlow : materials.champagneBrass}
      >
        <boxGeometry args={[0.62, 0.018, 0.62]} />
      </mesh>

      {/* Front Brass Title Plaque */}
      <mesh position={[0, 0.76, 0.366]} material={materials.anodizedSteel}>
        <boxGeometry args={[0.48, 0.14, 0.015]} />
      </mesh>
      <mesh position={[0, 0.76, 0.375]} material={materials.champagneBrass}>
        <boxGeometry args={[0.42, 0.02, 0.008]} />
      </mesh>

      {/* Sculptural Artifact Emblem */}
      <PedestalArtifact index={index} materials={materials} reducedMotion={reducedMotion} />

      {/* Museum Glass Vitrine Hood (raycast disabled so pedestal hitbox receives all clicks cleanly) */}
      <mesh
        position={[0, 1.33, 0]}
        material={materials.vitrineGlass}
        raycast={NOOP_RAYCAST}
      >
        <boxGeometry args={[0.60, 0.52, 0.60]} />
      </mesh>
    </group>
  );
}

/**
 * Room 03 — Experience Gallery (`X: [+3.5, +10.5], Z: [-3.0, +2.5], Y: [0.35, 4.15]`).
 * Houses 4 illuminated museum-grade limestone-and-brass exhibition pedestals for
 * Fidelity Investments, Samsung R&D Institute India (LADDER), Meshery & AOSSIE, and Protocol Club BMSCE.
 */
export function ExperienceGallery({
  materials,
  experiences,
  selectedEntityId,
  activeRoom,
  reducedMotion = false,
  onSelectRoom,
  onSelectEntity,
}: ExperienceGalleryProps) {
  const items = experiences.length > 0 ? experiences : FALLBACK_EXPERIENCES;

  return (
    <group name="room-03-experience-gallery">
      {/* Suspended Anodized-Steel Museum Track-Light Rails (Y = 3.75) */}
      <mesh position={[6.9, 3.75, -1.6]} material={materials.anodizedSteel}>
        <boxGeometry args={[4.4, 0.04, 0.06]} />
      </mesh>
      <mesh position={[6.9, 3.75, 1.0]} material={materials.anodizedSteel}>
        <boxGeometry args={[4.4, 0.04, 0.06]} />
      </mesh>

      {/* Subtle North Gallery Limestone Architectural Relief Panels flanking door-experience-lab */}
      <group position={[4.65, 2.0, -2.89]}>
        <mesh material={materials.anodizedSteel}>
          <boxGeometry args={[1.45, 1.65, 0.03]} />
        </mesh>
        <mesh position={[0, 0, 0.02]} material={materials.obsidianMatte}>
          <boxGeometry args={[1.35, 1.55, 0.02]} />
        </mesh>
        <mesh position={[0, 0, 0.035]} material={materials.champagneBrass}>
          <boxGeometry args={[0.92, 0.02, 0.01]} />
        </mesh>
      </group>

      <group position={[9.2, 2.0, -2.89]}>
        <mesh material={materials.anodizedSteel}>
          <boxGeometry args={[1.45, 1.65, 0.03]} />
        </mesh>
        <mesh position={[0, 0, 0.02]} material={materials.obsidianMatte}>
          <boxGeometry args={[1.35, 1.55, 0.02]} />
        </mesh>
        <mesh position={[0, 0, 0.035]} material={materials.champagneBrass}>
          <boxGeometry args={[0.92, 0.02, 0.01]} />
        </mesh>
      </group>

      {/* 4 Interactive Exhibition Pedestals */}
      {items.map((exp, idx) => (
        <ExhibitionPedestal
          key={exp.id}
          experience={exp}
          index={idx}
          materials={materials}
          isSelected={selectedEntityId === exp.id}
          reducedMotion={reducedMotion}
          onSelect={() => {
            if (activeRoom === 'overview') {
              onSelectRoom('experience');
            }
            onSelectEntity?.('experience', exp.id);
          }}
        />
      ))}
    </group>
  );
}
