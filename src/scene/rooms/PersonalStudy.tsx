import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { CertificationEntry, RoomId } from '@/types/portfolio';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';
import { createCertificatePlaqueTexture } from '../materials/textures';

export interface PersonalStudyProps {
  materials: ArchitecturalMaterialSet;
  certifications: CertificationEntry[];
  selectedEntityId?: string | null;
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education',
    id: string
  ) => void;
}

const FALLBACK_CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'cert-nvidia-ai',
    title: 'Nvidia Certified AI Practitioner',
    issuer: 'NVIDIA',
    validityLabel: 'Verified Credential · Link Pending',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote: 'Public credential verification URL pending configuration.',
    domain: 'ai-ml',
    accent: 'champagne',
    wallPosition: [-9.58, 2.05, -2.88],
  },
  {
    id: 'cert-meshery-contributor',
    title: 'Certified Meshery Contributor',
    issuer: 'Layer5',
    issuedDate: 'Sep 2026',
    expiryDate: 'Sep 2028',
    validityLabel: 'Issued Sep 2026 · Expires Sep 2028',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote: 'Public credential verification URL pending configuration.',
    domain: 'cloud-native',
    accent: 'cyan',
    wallPosition: [-8.52, 2.05, -2.88],
  },
  {
    id: 'cert-kodekloud-aws',
    title: 'AWS Course Completion Certificate',
    issuer: 'KodeKloud',
    validityLabel: 'Cloud & DevOps Track · Link Pending',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote: 'Public credential verification URL pending configuration.',
    domain: 'cloud-devops',
    accent: 'champagne',
    wallPosition: [-5.48, 2.05, -2.88],
  },
  {
    id: 'cert-gcp-kubernetes',
    title: 'Kubernetes in Google Cloud',
    issuer: 'Google',
    issuedDate: 'Aug 2026',
    expiryDate: 'Sep 2027',
    validityLabel: 'Issued Aug 2026 · Expires Sep 2027',
    credentialUrl: null,
    isCredentialPlaceholder: true,
    placeholderNote: 'Public credential verification URL pending configuration.',
    domain: 'kubernetes',
    accent: 'lavender',
    wallPosition: [-4.42, 2.05, -2.88],
  },
];

// North wall limestone bays flank door-study-studio (X: [-7.9, -6.1]).
// These 4 gallery X-slots keep all 4 frames centered cleanly on solid limestone wall bays!
const SAFE_GALLERY_SLOTS_X = [-9.58, -8.52, -5.48, -4.42];

function resolveCertificatePosition(cert: CertificationEntry, index: number): [number, number, number] {
  const [wx, wy, wz] = cert.wallPosition;
  // If data coordinate falls inside or overlaps the open doorway X:[-8.35, -5.65], snap cleanly to architectural wall bay slot
  if (wx > -8.35 && wx < -5.65 && index < SAFE_GALLERY_SLOTS_X.length) {
    return [SAFE_GALLERY_SLOTS_X[index], wy || 2.05, wz || -2.88];
  }
  if (index < SAFE_GALLERY_SLOTS_X.length && (wx === -9.3 || wx === -4.5)) {
    return [SAFE_GALLERY_SLOTS_X[index], wy || 2.05, wz || -2.88];
  }
  return [wx, wy, wz];
}

function FramedCertification({
  cert,
  position,
  materials,
  isSelected,
  onSelect,
}: {
  cert: CertificationEntry;
  position: [number, number, number];
  materials: ArchitecturalMaterialSet;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  const plaqueTexture = useMemo(
    () => createCertificatePlaqueTexture(cert.title, cert.issuer, cert.validityLabel),
    [cert.issuer, cert.title, cert.validityLabel]
  );

  useEffect(() => {
    return () => {
      plaqueTexture.dispose();
    };
  }, [plaqueTexture]);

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
      {/* Overhead Brass Museum Picture-Light Sconce */}
      <mesh position={[0, 0.39, 0.06]} material={materials.champagneBrass}>
        <boxGeometry args={[0.42, 0.025, 0.08]} />
      </mesh>
      <mesh position={[0, 0.375, 0.085]} material={materials.champagneGlow}>
        <boxGeometry args={[0.36, 0.012, 0.02]} />
      </mesh>

      {/* Anodized-Steel Outer Gallery Frame (0.86m x 0.64m) */}
      <mesh material={materials.anodizedSteel} castShadow>
        <boxGeometry args={[0.86, 0.64, 0.045]} />
      </mesh>

      {/* Active/Hover Champagne Bezel Highlight */}
      <mesh
        position={[0, 0, 0.016]}
        material={active ? materials.champagneGlow : materials.champagneBrass}
      >
        <boxGeometry args={[0.80, 0.58, 0.024]} />
      </mesh>

      {/* Certificate Plaque Surface */}
      <mesh position={[0, 0, 0.032]}>
        <planeGeometry args={[0.74, 0.52]} />
        <meshStandardMaterial
          map={plaqueTexture}
          roughness={0.35}
          metalness={0.05}
          emissive={active ? '#e2c286' : '#000000'}
          emissiveIntensity={active ? 0.14 : 0}
        />
      </mesh>
    </group>
  );
}

/**
 * Room 02 — Personal Study (`X: [-10.5, -3.5], Z: [-3.0, +4.0], Y: [0.35, 4.15]`).
 * Features floor-to-ceiling walnut bookshelf with instanced volumes (`X = -10.22`),
 * framed architectural wall timeline, glowing BMSCE `9.65/10` academic lectern (`[-7.2, 0.35, 0.4]`),
 * 4 interactive framed Licenses & Certifications along the North wall (`Z = -2.88`),
 * and Honours & Distinctions display credenza (`[-5.4, 0.35, 2.7]`).
 */
export function PersonalStudy({
  materials,
  certifications,
  selectedEntityId,
  activeRoom,
  onSelectRoom,
  onSelectEntity,
}: PersonalStudyProps) {
  const booksMeshRef = useRef<THREE.InstancedMesh>(null);
  const [lecternHovered, setLecternHovered] = useState(false);

  const certsToRender = certifications.length > 0 ? certifications : FALLBACK_CERTIFICATIONS;

  // Generate ~96 instanced architectural hardcover volumes across 5 shelf tiers & 5 bays
  const bookSpec = useMemo(() => {
    const items: {
      pos: [number, number, number];
      scale: [number, number, number];
      color: string;
    }[] = [];
    const spineColors = [
      '#cfc3b0',
      '#8b5a36',
      '#262d3d',
      '#c9a259',
      '#3a4458',
      '#e8dfd1',
      '#52321c',
      '#1e2636',
    ];

    const shelfYs = [0.87, 1.37, 1.87, 2.37, 2.87];
    const bayCentersZ = [-1.85, -0.75, 0.35, 1.45, 2.55];

    let seed = 17;
    for (let s = 0; s < shelfYs.length; s++) {
      const sy = shelfYs[s];
      for (let b = 0; b < bayCentersZ.length; b++) {
        const bz = bayCentersZ[b];
        // Leave occasional breathing room for sculptural objects
        if ((s + b) % 4 === 2) continue;

        let cursorZ = bz - 0.38;
        while (cursorZ < bz + 0.34) {
          seed = (seed * 1103515245 + 12345) & 0x7fffffff;
          const rand1 = (seed % 1000) / 1000;
          const rand2 = ((seed >> 8) % 1000) / 1000;

          const thick = 0.032 + rand1 * 0.028;
          const height = 0.24 + rand2 * 0.11;
          const depth = 0.20 + (rand1 * 0.04);

          items.push({
            pos: [-10.22, sy + height * 0.5, cursorZ + thick * 0.5],
            scale: [depth, height, thick * 0.92],
            color: spineColors[seed % spineColors.length],
          });

          cursorZ += thick + 0.008;
        }
      }
    }
    return items;
  }, []);

  useEffect(() => {
    const mesh = booksMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    bookSpec.forEach((b, idx) => {
      dummy.position.set(b.pos[0], b.pos[1], b.pos[2]);
      dummy.scale.set(b.scale[0], b.scale[1], b.scale[2]);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
      color.set(b.color);
      mesh.setColorAt(idx, color);
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [bookSpec]);

  useEffect(() => {
    if (!lecternHovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [lecternHovered]);

  const isLecternSelected =
    lecternHovered ||
    selectedEntityId === 'bmsce' ||
    selectedEntityId === 'bmsce-cse' ||
    selectedEntityId === 'education-bmsce';

  const bayDividersZ = [-2.4, -1.3, -0.2, 0.9, 2.0, 3.1];
  const shelfLevelsY = [0.85, 1.35, 1.85, 2.35, 2.85, 3.35];

  return (
    <group name="room-02-personal-study">
      {/* ===================================================================
          1. FLOOR-TO-CEILING WALNUT LIBRARY BOOKSHELF (X = -10.24)
         =================================================================== */}
      <group name="study-walnut-library">
        {/* Dark walnut back panel */}
        <mesh position={[-10.38, 1.92, 0.35]} material={materials.walnutDark}>
          <boxGeometry args={[0.04, 3.14, 5.65]} />
        </mesh>

        {/* Vertical walnut uprights */}
        {bayDividersZ.map((dz, idx) => (
          <mesh
            key={`lib-upright-${idx}`}
            position={[-10.22, 1.92, dz]}
            material={materials.walnutJoinery}
            castShadow
          >
            <boxGeometry args={[0.32, 3.14, 0.045]} />
          </mesh>
        ))}

        {/* Horizontal walnut shelves + subtle recessed warm LED strips */}
        {shelfLevelsY.map((sy, idx) => (
          <group key={`lib-shelf-${idx}`}>
            <mesh
              position={[-10.22, sy, 0.35]}
              material={materials.walnutJoinery}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[0.32, 0.04, 5.55]} />
            </mesh>
            {idx % 2 === 1 && (
              <mesh position={[-10.10, sy - 0.025, 0.35]} material={materials.champagneGlow}>
                <boxGeometry args={[0.015, 0.01, 5.38]} />
              </mesh>
            )}
          </group>
        ))}

        {/* Base cabinet kickplate */}
        <mesh position={[-10.22, 0.60, 0.35]} material={materials.walnutDark} castShadow>
          <boxGeometry args={[0.34, 0.48, 5.55]} />
        </mesh>

        {/* Instanced Hardcover Books */}
        <instancedMesh
          ref={booksMeshRef}
          args={[undefined, undefined, bookSpec.length]}
          castShadow
        >
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial roughness={0.62} metalness={0.04} />
        </instancedMesh>
      </group>

      {/* ===================================================================
          2. FRAMED ARCHITECTURAL WALL TIMELINE (East Study Wall X = -3.62)
         =================================================================== */}
      <group position={[-3.61, 1.98, 2.40]}>
        <mesh material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.04, 0.82, 1.92]} />
        </mesh>
        <mesh position={[-0.016, 0, 0]} material={materials.obsidianSurface}>
          <boxGeometry args={[0.02, 0.74, 1.84]} />
        </mesh>
        {/* Champagne timeline datum axis */}
        <mesh position={[-0.03, 0, 0]} material={materials.champagneBrass}>
          <boxGeometry args={[0.012, 0.018, 1.54]} />
        </mesh>
        {/* 4 Academic/Engineering Year Milestone Nodes (2023 -> 2027) */}
        {[-0.58, -0.19, 0.19, 0.58].map((mz, idx) => (
          <group key={`timeline-node-${idx}`} position={[-0.032, 0, mz]}>
            <mesh material={materials.champagneGlow}>
              <boxGeometry args={[0.016, 0.08, 0.08]} />
            </mesh>
            <mesh position={[0, idx % 2 === 0 ? 0.16 : -0.16, 0]} material={materials.creamLimestone}>
              <boxGeometry args={[0.01, 0.14, 0.28]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================================================================
          3. ILLUMINATED BMSCE 9.65/10 ACADEMIC LECTERN ([-7.2, 0.35, 0.4])
         =================================================================== */}
      <group
        position={[-7.2, 0.35, 0.4]}
        onClick={(e) => {
          e.stopPropagation();
          if (activeRoom === 'overview') {
            onSelectRoom('study');
          }
          onSelectEntity?.('education', 'bmsce');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setLecternHovered(true);
        }}
        onPointerOut={() => setLecternHovered(false)}
      >
        {/* Interactive Champagne Halo Ring on Walnut Floor */}
        <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.56, 0.63, 36]} />
          <meshBasicMaterial
            color="#e2c286"
            transparent
            opacity={isLecternSelected ? 0.9 : 0.35}
          />
        </mesh>

        {/* Cream-Limestone Plinth Base */}
        <mesh position={[0, 0.05, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <boxGeometry args={[0.78, 0.10, 0.66]} />
        </mesh>

        {/* Sculpted Walnut & Steel Pedestal Column */}
        <mesh position={[0, 0.56, -0.04]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.92, 0.36]} />
        </mesh>
        <mesh position={[0, 0.56, 0.15]} material={materials.champagneBrass}>
          <boxGeometry args={[0.06, 0.88, 0.02]} />
        </mesh>

        {/* Angled Illuminated BMSCE 9.65 CGPA Dossier Reading Desk */}
        <group position={[0, 1.06, 0.02]} rotation={[0.38, 0, 0]}>
          <mesh material={materials.anodizedSteel} castShadow>
            <boxGeometry args={[0.84, 0.045, 0.58]} />
          </mesh>
          <mesh
            position={[0, 0.028, 0]}
            material={isLecternSelected ? materials.champagneGlow : materials.champagneBrass}
          >
            <boxGeometry args={[0.76, 0.016, 0.50]} />
          </mesh>
          {/* Open illuminated architectural folio pages */}
          <mesh position={[-0.17, 0.04, 0]} material={materials.creamLimestone}>
            <boxGeometry args={[0.32, 0.015, 0.42]} />
          </mesh>
          <mesh position={[0.17, 0.04, 0]} material={materials.creamLimestone}>
            <boxGeometry args={[0.32, 0.015, 0.42]} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================
          4. FOUR INTERACTIVE FRAMED LICENSES & CERTIFICATIONS (Z = -2.88)
         =================================================================== */}
      {certsToRender.slice(0, 4).map((cert, idx) => (
        <FramedCertification
          key={cert.id}
          cert={cert}
          position={resolveCertificatePosition(cert, idx)}
          materials={materials}
          isSelected={selectedEntityId === cert.id}
          onSelect={() => {
            if (activeRoom === 'overview') {
              onSelectRoom('study');
            }
            onSelectEntity?.('certification', cert.id);
          }}
        />
      ))}

      {/* ===================================================================
          5. HONOURS & DISTINCTIONS DISPLAY CREDENZA ([-5.4, 0.35, 2.7])
         =================================================================== */}
      <group
        position={[-5.4, 0.35, 2.7]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectRoom('study');
        }}
      >
        <mesh position={[0, 0.32, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[1.95, 0.56, 0.52]} />
        </mesh>
        <mesh position={[0, 0.62, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <boxGeometry args={[2.02, 0.045, 0.56]} />
        </mesh>
        {/* 4 Sculptural Brass & Obsidian Distinction Totems (DISPLACE P4, GRID 7.0, SIH, Protocol) */}
        {[-0.66, -0.22, 0.22, 0.66].map((tx, idx) => (
          <group key={`honour-totem-${idx}`} position={[tx, 0.65, 0]}>
            <mesh position={[0, 0.025, 0]} material={materials.anodizedSteel}>
              <cylinderGeometry args={[0.09, 0.10, 0.05, 16]} />
            </mesh>
            <mesh
              position={[0, 0.16 + (idx === 0 ? 0.05 : 0), 0]}
              material={idx === 0 ? materials.champagneGlow : materials.champagneBrass}
              castShadow
            >
              <octahedronGeometry args={[idx === 0 ? 0.11 : 0.085, 0]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
