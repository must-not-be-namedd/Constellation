import React, { useEffect, useState } from 'react';
import type { RoomId } from '@/types/portfolio';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';

export interface ConnectTerraceProps {
  materials: ArchitecturalMaterialSet;
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education' | 'contact',
    id: string
  ) => void;
}

const NOOP_RAYCAST = () => null;

/**
 * Room 06 — Connect Terrace (`X: [+3.5, +11.5], Z: [+2.5, +11.8], Y: [0.00, 3.60]`).
 * Stepped outdoor cedar plank deck (`y = +0.20`) overlooking the stone reflection pool,
 * sculptural brushed-steel & glass Connect Stela (`[6.2, 0.20, 6.8]`),
 * architectural cedar & limestone lounge bench, and 4 calm warm bollard lights.
 */
export function ConnectTerrace({
  materials,
  activeRoom,
  onSelectRoom,
  onSelectEntity,
}: ConnectTerraceProps) {
  const [stelaHovered, setStelaHovered] = useState(false);

  useEffect(() => {
    if (!stelaHovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [stelaHovered]);

  const bollards: [number, number, number][] = [
    [4.15, 0.20, 4.35],
    [4.15, 0.20, 8.25],
    [9.85, 0.20, 4.35],
    [9.85, 0.20, 8.25],
  ];

  const isHighlighted = stelaHovered || activeRoom === 'terrace';

  return (
    <group name="room-06-connect-terrace">
      {/* ===================================================================
          1. OUTDOOR CEDAR PLANK DECK (y = +0.20, X:[3.55, 10.45], Z:[2.55, 8.80])
         =================================================================== */}
      <mesh
        position={[7.0, 0.10, 5.68]}
        material={materials.cedarDeck}
        receiveShadow
        castShadow
      >
        <boxGeometry args={[6.9, 0.20, 6.26]} />
      </mesh>

      {/* Anodized-Steel Deck Fascia Rim */}
      <mesh position={[7.0, 0.19, 8.82]} material={materials.anodizedSteel}>
        <boxGeometry args={[6.94, 0.04, 0.05]} />
      </mesh>
      <mesh position={[10.46, 0.19, 5.68]} material={materials.anodizedSteel}>
        <boxGeometry args={[0.05, 0.04, 6.28]} />
      </mesh>

      {/* Stepped Cedar Transition Tread toward Stone Reflection Pool (Z = 8.95) */}
      <mesh
        position={[5.8, 0.055, 8.90]}
        material={materials.limestoneCoping}
        receiveShadow
      >
        <boxGeometry args={[3.8, 0.11, 0.22]} />
      </mesh>

      {/* ===================================================================
          2. SCULPTURAL BRUSHED-STEEL & GLASS CONNECT PORTAL ([6.2, 0.20, 6.8])
         =================================================================== */}
      <group
        position={[6.2, 0.20, 6.8]}
        onClick={(e) => {
          e.stopPropagation();
          if (onSelectEntity) {
            onSelectEntity('contact', 'terrace');
          } else {
            onSelectRoom('terrace');
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setStelaHovered(true);
        }}
        onPointerOut={() => setStelaHovered(false)}
      >
        {/* Champagne Halo Ring on Cedar Deck */}
        <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.64, 0.72, 36]} />
          <meshBasicMaterial
            color="#e2c286"
            transparent
            opacity={isHighlighted ? 0.92 : 0.34}
          />
        </mesh>

        {/* Honed Cream-Limestone Plinth Base */}
        <mesh position={[0, 0.07, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <boxGeometry args={[1.04, 0.14, 0.56]} />
        </mesh>

        {/* Brushed Anodized-Steel Twin Stela Pillars */}
        <mesh position={[-0.34, 1.02, 0]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.16, 1.76, 0.22]} />
        </mesh>
        <mesh position={[0.34, 1.02, 0]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.16, 1.76, 0.22]} />
        </mesh>
        <mesh position={[0, 1.86, 0]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.84, 0.10, 0.24]} />
        </mesh>

        {/* Translucent Low-Iron Glass Core */}
        <mesh
          position={[0, 1.02, 0]}
          material={materials.vitrineGlass}
          raycast={NOOP_RAYCAST}
        >
          <boxGeometry args={[0.52, 1.62, 0.08]} />
        </mesh>

        {/* Illuminated Champagne-Gold Meridian Ring & Signal Emblem */}
        <mesh
          position={[0, 1.12, 0]}
          material={isHighlighted ? materials.champagneGlow : materials.champagneBrass}
        >
          <torusGeometry args={[0.21, 0.018, 14, 36]} />
        </mesh>
        <mesh
          position={[0, 1.12, 0]}
          rotation={[0, Math.PI / 4, Math.PI / 4]}
          material={materials.champagneGlow}
        >
          <octahedronGeometry args={[0.085, 0]} />
        </mesh>
      </group>

      {/* ===================================================================
          3. ARCHITECTURAL CEDAR LOUNGE BENCH & SIDE TABLE ([8.3, 0.20, 5.4])
         =================================================================== */}
      <group position={[8.35, 0.20, 5.4]}>
        {/* L-Shaped Cedar & Limestone Outdoor Lounge Bench */}
        <mesh position={[0, 0.18, 0]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.64, 0.34, 2.24]} />
        </mesh>
        <mesh position={[0, 0.37, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.06, 2.36]} />
        </mesh>
        <mesh position={[0.02, 0.43, 0]} material={materials.creamLimestone} castShadow>
          <boxGeometry args={[0.62, 0.07, 2.20]} />
        </mesh>
        {/* Backrest */}
        <mesh position={[0.29, 0.64, 0]} material={materials.walnutJoinery} castShadow>
          <boxGeometry args={[0.10, 0.38, 2.24]} />
        </mesh>

        {/* Low Cream-Limestone Terrace Plinth Table */}
        <mesh position={[-1.05, 0.19, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.38, 1.12]} />
        </mesh>
        <mesh position={[-1.05, 0.39, 0]} material={materials.champagneBrass}>
          <boxGeometry args={[0.22, 0.02, 0.36]} />
        </mesh>
      </group>

      {/* Architectural Terrace Olive Planter ([9.6, 0.20, 3.35]) */}
      <group position={[9.55, 0.20, 3.35]}>
        <mesh position={[0, 0.26, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.52, 0.66]} />
        </mesh>
        <mesh position={[0, 0.72, 0]} material={materials.walnutDark}>
          <cylinderGeometry args={[0.04, 0.05, 0.48, 7]} />
        </mesh>
        <mesh position={[0, 1.06, 0]} material={materials.oliveFoliage} castShadow>
          <dodecahedronGeometry args={[0.38, 0]} />
        </mesh>
      </group>

      {/* ===================================================================
          4. FOUR WARM ARCHITECTURAL BOLLARD LANTERNS
         =================================================================== */}
      {bollards.map((bPos, idx) => (
        <group key={`bollard-${idx}`} position={bPos}>
          <mesh position={[0, 0.36, 0]} material={materials.anodizedSteel} castShadow>
            <cylinderGeometry args={[0.065, 0.075, 0.72, 14]} />
          </mesh>
          <mesh position={[0, 0.60, 0]} material={materials.champagneGlow}>
            <cylinderGeometry args={[0.058, 0.058, 0.14, 14]} />
          </mesh>
          <mesh position={[0, 0.70, 0]} material={materials.anodizedSteel}>
            <cylinderGeometry args={[0.08, 0.08, 0.04, 14]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
