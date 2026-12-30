import React from 'react';
import type { ArchitecturalMaterialSet } from './materials/architecturalMaterials';

export interface HouseProps {
  materials: ArchitecturalMaterialSet;
}

const NOOP_RAYCAST = () => null;

/**
 * Helper to render an anodized-steel doorway frame reveal (`Y: [0.35, 3.05]`, height `2.70m`).
 */
function SteelDoorFrame({
  center,
  width,
  axis,
  materials,
}: {
  center: [number, number, number];
  width: number;
  axis: 'x' | 'z';
  materials: ArchitecturalMaterialSet;
}) {
  const jambH = 2.7;
  const jambY = 0.35 + jambH * 0.5; // 1.70
  const postThick = 0.07;
  const depth = 0.22;
  const half = width * 0.5;

  if (axis === 'x') {
    // Opening spans along X at constant Z = center[2]
    return (
      <group>
        <mesh
          position={[center[0] - half, jambY, center[2]]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[postThick, jambH, depth]} />
        </mesh>
        <mesh
          position={[center[0] + half, jambY, center[2]]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[postThick, jambH, depth]} />
        </mesh>
        <mesh
          position={[center[0], 3.06, center[2]]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[width + postThick, 0.07, depth]} />
        </mesh>
      </group>
    );
  }

  // Opening spans along Z at constant X = center[0]
  return (
    <group>
      <mesh
        position={[center[0], jambY, center[2] - half]}
        material={materials.anodizedSteel}
        castShadow
      >
        <boxGeometry args={[depth, jambH, postThick]} />
      </mesh>
      <mesh
        position={[center[0], jambY, center[2] + half]}
        material={materials.anodizedSteel}
        castShadow
      >
        <boxGeometry args={[depth, jambH, postThick]} />
      </mesh>
      <mesh
        position={[center[0], 3.06, center[2]]}
        material={materials.anodizedSteel}
        castShadow
      >
        <boxGeometry args={[depth, 0.07, width + postThick]} />
      </mesh>
    </group>
  );
}

/**
 * Multi-wing architectural glass, herringbone walnut, cream-limestone, and black anodized-steel studio house.
 * Implements exact coordinates, bounds, cutaway wall heights (y = 0.35..3.55), roof fascia (y = 4.15),
 * and all 10 open doorways from `ROOM_INFORMATION_ARCHITECTURE.md`.
 *
 * All transparent glass walls and roof panels set `raycast={NOOP_RAYCAST}` so overview/isometric clicks
 * pass cleanly through glass to hit interior interactive objects.
 */
export function House({ materials }: HouseProps) {
  const wallH = 3.2; // y = 0.35 .. 3.55
  const wallMidY = 0.35 + wallH * 0.5; // 1.95
  const lintelH = 0.5; // y = 3.05 .. 3.55
  const lintelMidY = 3.05 + lintelH * 0.5; // 3.30
  const wallThick = 0.18;

  const colH = 3.8; // y = 0.35 .. 4.15
  const colMidY = 0.35 + colH * 0.5; // 2.25

  // Structural anodized steel columns around perimeter & major wing intersections
  const columns: [number, number][] = [
    // North facade Z = -10.0
    [-10.5, -10.0],
    [-7.0, -10.0],
    [-3.5, -10.0],
    [0.0, -10.0],
    [3.5, -10.0],
    [7.0, -10.0],
    [10.5, -10.0],
    // Mid-North mullions Z = -6.5
    [-10.5, -6.5],
    [10.5, -6.5],
    // Central spine Z = -3.0
    [-10.5, -3.0],
    [-3.5, -3.0],
    [0.0, -3.0],
    [3.5, -3.0],
    [10.5, -3.0],
    // Mid-Central mullions Z = 0.5 / -0.25
    [-10.5, 0.5],
    [10.5, -0.25],
    // Experience South facade Z = +2.5
    [3.5, 2.5],
    [5.8, 2.5],
    [8.2, 2.5],
    [10.5, 2.5],
    // Study & Foyer South facade Z = +4.0
    [-10.5, 4.0],
    [-7.0, 4.0],
    [-3.5, 4.0],
    [-1.6, 4.0],
    [1.6, 4.0],
    [3.5, 4.0],
  ];

  // X-running roof beams at y = 4.15
  const roofBeamsX: { x: number; z: number; len: number }[] = [
    { x: 0.0, z: -10.0, len: 21.14 },
    { x: 0.0, z: -6.5, len: 21.14 },
    { x: 0.0, z: -3.0, len: 21.14 },
    { x: -3.5, z: 0.5, len: 14.14 },
    { x: 7.0, z: -0.25, len: 7.14 },
    { x: 7.0, z: 2.5, len: 7.14 },
    { x: -3.5, z: 4.0, len: 14.14 },
  ];

  // Z-running roof beams at y = 4.15
  const roofBeamsZ: { x: number; z: number; len: number }[] = [
    { x: -10.5, z: -3.0, len: 14.14 },
    { x: -7.0, z: -3.0, len: 14.14 },
    { x: -3.5, z: -3.0, len: 14.14 },
    { x: 0.0, z: -3.0, len: 14.14 },
    { x: 3.5, z: -3.0, len: 14.14 },
    { x: 7.0, z: -3.75, len: 12.64 },
    { x: 10.5, z: -3.75, len: 12.64 },
  ];

  return (
    <group name="architectural-studio-house">
      {/* =====================================================================
          1. RAISED CREAM-LIMESTONE ARCHITECTURAL PLINTH (y = 0.00 .. 0.35)
         ===================================================================== */}
      <mesh position={[0.0, 0.175, -6.5]} material={materials.limestonePlinth} receiveShadow castShadow>
        <boxGeometry args={[21.32, 0.35, 7.28]} />
      </mesh>
      <mesh position={[-3.5, 0.175, 0.55]} material={materials.limestonePlinth} receiveShadow castShadow>
        <boxGeometry args={[14.32, 0.35, 7.24]} />
      </mesh>
      <mesh position={[7.05, 0.175, -0.20]} material={materials.limestonePlinth} receiveShadow castShadow>
        <boxGeometry args={[7.22, 0.35, 5.74]} />
      </mesh>

      {/* =====================================================================
          2. UNIFIED HERRINGBONE WALNUT INTERIOR FLOOR (y = +0.35)
         ===================================================================== */}
      <mesh position={[0.0, 0.352, -6.5]} material={materials.herringboneWalnut} receiveShadow>
        <boxGeometry args={[21.0, 0.02, 7.0]} />
      </mesh>
      <mesh position={[-3.5, 0.352, 0.5]} material={materials.herringboneWalnut} receiveShadow>
        <boxGeometry args={[14.0, 0.02, 7.0]} />
      </mesh>
      <mesh position={[7.0, 0.352, -0.25]} material={materials.herringboneWalnut} receiveShadow>
        <boxGeometry args={[7.0, 0.02, 5.5]} />
      </mesh>

      {/* =====================================================================
          3. INTERIOR CREAM-LIMESTONE CUTAWAY PARTITIONS (y = 0.35 .. 3.55)
         ===================================================================== */}

      {/* --- Partition Z = -3.0 (North Wings <-> Central Wings, 4 open 1.8m doorways) --- */}
      {/* Span 1: X: [-10.5, -7.9] (len 2.6, center -9.2) */}
      <mesh position={[-9.2, wallMidY, -3.0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[2.6, wallH, wallThick]} />
      </mesh>
      {/* Lintel over door-study-studio X: [-7.9, -6.1] */}
      <mesh position={[-7.0, lintelMidY, -3.0]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[1.8, lintelH, wallThick]} />
      </mesh>
      <SteelDoorFrame center={[-7.0, 1.7, -3.0]} width={1.8} axis="x" materials={materials} />

      {/* Span 2: X: [-6.1, -2.8] (len 3.3, center -4.45) */}
      <mesh position={[-4.45, wallMidY, -3.0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[3.3, wallH, wallThick]} />
      </mesh>
      {/* Lintel over door-foyer-studio X: [-2.8, -1.0] */}
      <mesh position={[-1.9, lintelMidY, -3.0]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[1.8, lintelH, wallThick]} />
      </mesh>
      <SteelDoorFrame center={[-1.9, 1.7, -3.0]} width={1.8} axis="x" materials={materials} />

      {/* Span 3 (Central Foyer Feature Pier): X: [-1.0, +1.0] (len 2.0, center 0.0) */}
      <mesh position={[0.0, wallMidY, -3.0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[2.0, wallH, wallThick]} />
      </mesh>
      {/* Lintel over door-foyer-lab X: [+1.0, +2.8] */}
      <mesh position={[1.9, lintelMidY, -3.0]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[1.8, lintelH, wallThick]} />
      </mesh>
      <SteelDoorFrame center={[1.9, 1.7, -3.0]} width={1.8} axis="x" materials={materials} />

      {/* Span 4: X: [+2.8, +6.1] (len 3.3, center +4.45) */}
      <mesh position={[4.45, wallMidY, -3.0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[3.3, wallH, wallThick]} />
      </mesh>
      {/* Lintel over door-experience-lab X: [+6.1, +7.9] */}
      <mesh position={[7.0, lintelMidY, -3.0]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[1.8, lintelH, wallThick]} />
      </mesh>
      <SteelDoorFrame center={[7.0, 1.7, -3.0]} width={1.8} axis="x" materials={materials} />

      {/* Span 5: X: [+7.9, +10.5] (len 2.6, center +9.2) */}
      <mesh position={[9.2, wallMidY, -3.0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[2.6, wallH, wallThick]} />
      </mesh>

      {/* --- Central Spine Wall X = 0.0 (Studio <-> Lab, Z: [-10.0, -3.0], door Z: [-7.4, -5.6]) --- */}
      <mesh position={[0.0, wallMidY, -8.7]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[0.22, wallH, 2.6]} />
      </mesh>
      <mesh position={[0.0, lintelMidY, -6.5]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[0.22, lintelH, 1.8]} />
      </mesh>
      <SteelDoorFrame center={[0.0, 1.7, -6.5]} width={1.8} axis="z" materials={materials} />
      <mesh position={[0.0, wallMidY, -4.3]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[0.22, wallH, 2.6]} />
      </mesh>

      {/* --- West Interior Partition X = -3.5 (Foyer <-> Study, Z: [-3.0, +4.0], door Z: [-0.9, +0.9]) --- */}
      <mesh position={[-3.5, wallMidY, -1.95]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[wallThick, wallH, 2.1]} />
      </mesh>
      <mesh position={[-3.5, lintelMidY, 0.0]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[wallThick, lintelH, 1.8]} />
      </mesh>
      <SteelDoorFrame center={[-3.5, 1.7, 0.0]} width={1.8} axis="z" materials={materials} />
      <mesh position={[-3.5, wallMidY, 2.45]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[wallThick, wallH, 3.1]} />
      </mesh>

      {/* --- East Interior Partition X = +3.5 (Foyer <-> Experience & Terrace) --- */}
      {/* Z: [-3.0, -0.9] */}
      <mesh position={[3.5, wallMidY, -1.95]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[wallThick, wallH, 2.1]} />
      </mesh>
      {/* door-foyer-experience Z: [-0.9, +0.9] */}
      <mesh position={[3.5, lintelMidY, 0.0]} material={materials.creamLimestone} castShadow>
        <boxGeometry args={[wallThick, lintelH, 1.8]} />
      </mesh>
      <SteelDoorFrame center={[3.5, 1.7, 0.0]} width={1.8} axis="z" materials={materials} />
      {/* Pier Z: [+0.9, +1.8] */}
      <mesh position={[3.5, wallMidY, 1.35]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[wallThick, wallH, 0.9]} />
      </mesh>
      {/* door-foyer-terrace Z: [+1.8, +3.4] (Open Glass Sliding Portal onto Connect Terrace) */}
      <SteelDoorFrame center={[3.5, 1.7, 2.6]} width={1.6} axis="z" materials={materials} />
      {/* Corner Pier Z: [+3.4, +4.0] */}
      <mesh position={[3.5, wallMidY, 3.7]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[wallThick, wallH, 0.6]} />
      </mesh>

      {/* --- Exterior Architectural Backing Walls (Study West Library Wall & Studio North Blueprint Backing) --- */}
      {/* Study West Solid Backing Wall X = -10.5, Z: [-3.0, +4.0] */}
      <mesh position={[-10.5, wallMidY, 0.5]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[0.18, wallH, 7.0]} />
      </mesh>
      {/* Studio North Blueprint Wall Backing Z = -10.0, X: [-8.0, -3.2] */}
      <mesh position={[-5.6, wallMidY, -10.0]} material={materials.creamLimestone} castShadow receiveShadow>
        <boxGeometry args={[4.8, wallH, 0.18]} />
      </mesh>

      {/* =====================================================================
          4. ANODIZED-STEEL STRUCTURAL COLUMNS & PERIMETER MULLIONS
         ===================================================================== */}
      {columns.map(([cx, cz], idx) => (
        <mesh
          key={`col-${idx}`}
          position={[cx, colMidY, cz]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[0.12, colH, 0.12]} />
        </mesh>
      ))}

      {/* Mid-height horizontal exterior window transom mullions (y = 3.08) */}
      <mesh position={[0.0, 3.08, 4.0]} material={materials.anodizedSteel}>
        <boxGeometry args={[7.0, 0.06, 0.08]} />
      </mesh>
      <mesh position={[-7.0, 3.08, 4.0]} material={materials.anodizedSteel}>
        <boxGeometry args={[7.0, 0.06, 0.08]} />
      </mesh>
      <mesh position={[7.0, 3.08, 2.5]} material={materials.anodizedSteel}>
        <boxGeometry args={[7.0, 0.06, 0.08]} />
      </mesh>

      {/* Floating Cantilevered Entrance Canopy over Main South Portal (Z: 4.0 -> 5.05) */}
      <mesh position={[0.0, 3.12, 4.55]} material={materials.anodizedSteel} castShadow>
        <boxGeometry args={[3.6, 0.08, 1.15]} />
      </mesh>
      <mesh
        position={[0.0, 3.17, 4.55]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <boxGeometry args={[3.44, 0.03, 1.02]} />
      </mesh>

      {/* =====================================================================
          5. EXTERIOR TRANSPARENT ARCHITECTURAL GLASS CURTAIN WALLS
             (raycast={NOOP_RAYCAST} so clicks pass cleanly into rooms!)
         ===================================================================== */}
      {/* North Glass: Studio flanks & Full Lab North Curtain Wall */}
      <mesh
        position={[-9.25, colMidY, -10.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[2.5, colH]} />
      </mesh>
      <mesh
        position={[-1.6, colMidY, -10.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[3.2, colH]} />
      </mesh>
      <mesh
        position={[5.25, colMidY, -10.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[10.5, colH]} />
      </mesh>
      {/* Clerestory glass above Studio North Blueprint wall (y = 3.55..4.15) */}
      <mesh
        position={[-5.6, 3.85, -10.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[4.8, 0.6]} />
      </mesh>

      {/* West Glass: Studio West Curtain Wall (Z: -10.0 .. -3.0) + Study West Clerestory */}
      <mesh
        position={[-10.5, colMidY, -6.5]}
        rotation={[0, Math.PI / 2, 0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[7.0, colH]} />
      </mesh>
      <mesh
        position={[-10.5, 3.85, 0.5]}
        rotation={[0, Math.PI / 2, 0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[7.0, 0.6]} />
      </mesh>

      {/* East Glass: Lab + Experience East Curtain Wall (Z: -10.0 .. +2.5) */}
      <mesh
        position={[10.5, colMidY, -3.75]}
        rotation={[0, Math.PI / 2, 0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[12.5, colH]} />
      </mesh>

      {/* South Glass: Study South (X: -10.5 .. -3.5) */}
      <mesh
        position={[-7.0, colMidY, 4.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[7.0, colH]} />
      </mesh>

      {/* South Glass: Foyer Flanking Glass Panels leaving door-south-main X:[-1.6, +1.6] open */}
      <mesh
        position={[-2.55, colMidY, 4.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[1.9, colH]} />
      </mesh>
      <mesh
        position={[2.55, colMidY, 4.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[1.9, colH]} />
      </mesh>
      {/* Transom Glass above door-south-main (Y: 3.08 .. 4.15) */}
      <mesh
        position={[0.0, 3.615, 4.0]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[3.2, 1.07]} />
      </mesh>

      {/* South Glass: Experience Gallery South Facade leaving door-exp-terrace X:[5.8, 8.2] & Breezeway X:[3.5, 4.0] clear */}
      <mesh
        position={[4.9, colMidY, 2.5]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[1.8, colH]} />
      </mesh>
      <mesh
        position={[9.35, colMidY, 2.5]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[2.3, colH]} />
      </mesh>
      <mesh
        position={[7.0, 3.615, 2.5]}
        material={materials.archGlassWall}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[2.4, 1.07]} />
      </mesh>

      {/* =====================================================================
          6. GLASS ROOF & ANODIZED-STEEL FASCIA GRID (y = +4.15)
         ===================================================================== */}
      {roofBeamsX.map((b, idx) => (
        <mesh
          key={`rbeam-x-${idx}`}
          position={[b.x, 4.15, b.z]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[b.len, 0.12, 0.12]} />
        </mesh>
      ))}
      {roofBeamsZ.map((b, idx) => (
        <mesh
          key={`rbeam-z-${idx}`}
          position={[b.x, 4.15, b.z]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[0.12, 0.12, b.len]} />
        </mesh>
      ))}

      {/* Architectural Terrace Pergola Louvers extending over Connect Terrace entry (X:[3.6, 8.8], Z:[2.6, 4.8]) */}
      {[3.0, 3.55, 4.1, 4.65].map((pz, idx) => (
        <mesh
          key={`pergola-${idx}`}
          position={[6.2, 4.12, pz]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[5.2, 0.06, 0.08]} />
        </mesh>
      ))}
      <mesh position={[8.8, 4.12, 3.65]} material={materials.anodizedSteel} castShadow>
        <boxGeometry args={[0.10, 0.08, 2.3]} />
      </mesh>

      {/* Ultra-Clear Glass Roof Planes (y = 4.16, raycast disabled so interiors remain 100% clickable) */}
      <mesh
        position={[0.0, 4.16, -6.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.archGlassRoof}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[21.0, 7.0]} />
      </mesh>
      <mesh
        position={[-3.5, 4.16, 0.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.archGlassRoof}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[14.0, 7.0]} />
      </mesh>
      <mesh
        position={[7.0, 4.16, -0.25]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={materials.archGlassRoof}
        raycast={NOOP_RAYCAST}
      >
        <planeGeometry args={[7.0, 5.5]} />
      </mesh>
    </group>
  );
}
