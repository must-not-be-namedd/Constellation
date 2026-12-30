import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';

export interface FloatingIslandProps {
  materials: ArchitecturalMaterialSet;
  reducedMotion?: boolean;
  lowDetail?: boolean;
}

interface WaterfallParticlesProps {
  origin: [number, number, number];
  dropHeight: number;
  width: number;
  count: number;
  reducedMotion?: boolean;
}

/**
 * Subtle aerated mist & falling water droplets for the twin island cascades.
 * Pauses cleanly at a deterministic static distribution when `reducedMotion` is active.
 */
function WaterfallParticles({
  origin,
  dropHeight,
  width,
  count,
  reducedMotion = false,
}: WaterfallParticlesProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const frac = i / Math.max(1, count);
      const lane = ((i * 7) % 11) / 10 - 0.5;
      const speed = 0.32 + ((i * 13) % 9) * 0.03;
      const scale = 0.06 + ((i * 5) % 7) * 0.018;
      return { phase: frac, lane, speed, scale };
    });
  }, [count]);

  const updateParticles = useMemo(() => {
    return (elapsed: number) => {
      const mesh = meshRef.current;
      if (!mesh) return;
      for (let i = 0; i < seeds.length; i++) {
        const s = seeds[i];
        const t = (s.phase + elapsed * s.speed) % 1;
        const x = origin[0] + s.lane * width;
        // Parabolic gravity fall + slight forward drift
        const y = origin[1] - t * t * dropHeight;
        const z = origin[2] + t * 0.24 + Math.sin(t * Math.PI * 2 + i) * 0.04;
        const stretchY = s.scale * (1.4 + t * 2.2);
        const radiusXZ = s.scale * (0.85 + (t > 0.85 ? (t - 0.85) * 4.5 : 0));

        dummy.position.set(x, y, z);
        dummy.scale.set(radiusXZ, stretchY, radiusXZ);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
  }, [dropHeight, dummy, origin, seeds, width]);

  useEffect(() => {
    updateParticles(0.35);
  }, [updateParticles]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    updateParticles(clock.getElapsedTime());
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial
        color="#9ee8f2"
        transparent
        opacity={0.46}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/**
 * Architectural low-poly dwarf pine & Mediterranean olive tree cluster (zero whimsical/cartoon props).
 */
function ArchitecturalTree({
  position,
  scale = 1,
  variant = 'pine',
  materials,
}: {
  position: [number, number, number];
  scale?: number;
  variant?: 'pine' | 'olive';
  materials: ArchitecturalMaterialSet;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.45, 0]} material={materials.walnutDark} castShadow>
        <cylinderGeometry args={[0.08, 0.13, 0.9, 6]} />
      </mesh>
      {variant === 'pine' ? (
        <>
          <mesh position={[0, 1.15, 0]} material={materials.pineFoliage} castShadow receiveShadow>
            <coneGeometry args={[0.72, 1.15, 7]} />
          </mesh>
          <mesh position={[0, 1.78, 0]} material={materials.pineFoliage} castShadow receiveShadow>
            <coneGeometry args={[0.54, 0.98, 7]} />
          </mesh>
          <mesh position={[0, 2.30, 0]} material={materials.pineFoliage} castShadow>
            <coneGeometry args={[0.34, 0.72, 7]} />
          </mesh>
        </>
      ) : (
        <>
          <mesh position={[0, 1.28, 0]} material={materials.oliveFoliage} castShadow receiveShadow>
            <dodecahedronGeometry args={[0.68, 0]} />
          </mesh>
          <mesh
            position={[0.34, 1.12, 0.18]}
            material={materials.oliveFoliage}
            castShadow
          >
            <dodecahedronGeometry args={[0.44, 0]} />
          </mesh>
          <mesh
            position={[-0.30, 1.42, -0.15]}
            material={materials.oliveFoliage}
            castShadow
          >
            <dodecahedronGeometry args={[0.40, 0]} />
          </mesh>
        </>
      )}
    </group>
  );
}

/**
 * Sculpted floating basalt-and-moss architectural island (`X:[-16,16], Z:[-15,16.5], Y:[0,-13.5]`),
 * limestone stepping-stone promenade, tranquil stone reflection pool (`[5.8, 0.04, 10.2]`),
 * and twin waterfalls cascading off the South-East & South-West rims.
 */
export function FloatingIsland({
  materials,
  reducedMotion = false,
  lowDetail = false,
}: FloatingIslandProps) {
  const waterSurfaceRef = useRef<THREE.Mesh>(null);
  const rippleRingRef = useRef<THREE.Mesh>(null);

  // Build custom faceted basalt underside & matching manicured moss top plateau
  const { rockGeometry, plateauGeometry } = useMemo(() => {
    const segments = 24;

    // Outer perimeter radius profile matching X:[-16, +16], Z:[-15, +16.5]
    const ringPoint = (
      segIdx: number,
      rx: number,
      rzNorth: number,
      rzSouth: number,
      y: number,
      centerX: number,
      centerZ: number,
      jitterAmp: number,
      tierSeed: number
    ): [number, number, number] => {
      const theta = (segIdx / segments) * Math.PI * 2;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const rz = sinT >= 0 ? rzSouth : rzNorth;

      // Deterministic faceted crag variation
      const facetWave =
        Math.sin(theta * 5 + tierSeed * 1.7) * 0.55 +
        Math.cos(theta * 3 - tierSeed * 1.1) * 0.45;
      const radialFactor = 1 + facetWave * jitterAmp;

      return [
        centerX + cosT * rx * radialFactor,
        y,
        centerZ + sinT * rz * radialFactor,
      ];
    };

    const tiers = [
      { y: 0.0, scale: 1.0, cx: 0.0, cz: 0.25, jitter: 0.035, seed: 1 },
      { y: -0.45, scale: 0.99, cx: 0.0, cz: 0.25, jitter: 0.045, seed: 2 },
      { y: -1.9, scale: 0.89, cx: 0.05, cz: 0.30, jitter: 0.075, seed: 3 },
      { y: -4.4, scale: 0.70, cx: 0.12, cz: 0.35, jitter: 0.095, seed: 4 },
      { y: -7.5, scale: 0.46, cx: 0.08, cz: 0.42, jitter: 0.11, seed: 5 },
      { y: -10.8, scale: 0.21, cx: 0.03, cz: 0.47, jitter: 0.10, seed: 6 },
    ];

    const rings: [number, number, number][][] = tiers.map((t) =>
      Array.from({ length: segments }, (_, i) =>
        ringPoint(i, 15.8 * t.scale, 14.8 * t.scale, 16.2 * t.scale, t.y, t.cx, t.cz, t.jitter, t.seed)
      )
    );

    const apex: [number, number, number] = [0.0, -13.5, 0.5];

    // 1. Rock underside triangle soup (flat-shaded faceted basalt strata)
    const rockPositions: number[] = [];
    const pushTri = (
      a: [number, number, number],
      b: [number, number, number],
      c: [number, number, number]
    ) => {
      rockPositions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    };

    // Outward normal check: theta goes 0 (+X) -> pi/2 (+Z) -> pi (-X) -> 3pi/2 (-Z)
    // Looking from outside (+Z), i increases toward -X (left), while next tier is -Y (down).
    // Vector (next_i - curr_i) = (0, -dy, 0); Vector (curr_i1 - curr_i) = (-dx, 0, 0).
    // Cross(curr_i1 - curr_i, next_i - curr_i) = (-dx,0,0) x (0,-dy,0) = (0, 0, +dx*dy) -> OUTWARD (+Z)!
    for (let t = 0; t < rings.length - 1; t++) {
      const upper = rings[t];
      const lower = rings[t + 1];
      for (let i = 0; i < segments; i++) {
        const nextI = (i + 1) % segments;
        pushTri(upper[i], upper[nextI], lower[i]);
        pushTri(upper[nextI], lower[nextI], lower[i]);
      }
    }

    // Bottom cone to apex [0, -13.5, 0.5]
    const lastRing = rings[rings.length - 1];
    for (let i = 0; i < segments; i++) {
      const nextI = (i + 1) % segments;
      pushTri(lastRing[i], lastRing[nextI], apex);
    }

    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rockPositions, 3));
    rGeo.computeVertexNormals();

    // 2. Top Moss Plateau fan at y = 0.0 (normal pointing +Y)
    // theta: 0 (+X, 0) -> nextI (+X*cos, +Z*sin).
    // (p_next - center) x (p_curr - center) -> (+X,0,+dZ) x (+X,0,0)? Wait:
    // At i=0: v0 = (R, 0, 0), v1 = (R*cos, 0, R*sin).
    // Cross(v1, v0) = (0, R*sin * R - 0, 0) = (0, +R^2*sin, 0) -> +Y!
    // So triangle winding (center, topRing[nextI], topRing[i]) has +Y upward normal!
    const topRing = rings[0];
    const centerTop: [number, number, number] = [0.0, 0.0, 0.25];
    const plateauPositions: number[] = [];
    const plateauUvs: number[] = [];

    for (let i = 0; i < segments; i++) {
      const nextI = (i + 1) % segments;
      const a = centerTop;
      const b = topRing[nextI];
      const c = topRing[i];

      plateauPositions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      plateauUvs.push(
        (a[0] + 16) / 32,
        (a[2] + 16) / 32,
        (b[0] + 16) / 32,
        (b[2] + 16) / 32,
        (c[0] + 16) / 32,
        (c[2] + 16) / 32
      );
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(plateauPositions, 3));
    pGeo.setAttribute('uv', new THREE.Float32BufferAttribute(plateauUvs, 2));
    pGeo.computeVertexNormals();

    return { rockGeometry: rGeo, plateauGeometry: pGeo };
  }, []);

  useEffect(() => {
    return () => {
      rockGeometry.dispose();
      plateauGeometry.dispose();
    };
  }, [plateauGeometry, rockGeometry]);

  // Subtle reflection pool water shimmer (paused when reducedMotion is active)
  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (waterSurfaceRef.current) {
      waterSurfaceRef.current.position.y = 0.045 + Math.sin(t * 1.3) * 0.004;
    }
    if (rippleRingRef.current) {
      const pulse = 0.92 + Math.sin(t * 1.6) * 0.08;
      rippleRingRef.current.scale.set(pulse, pulse, 1);
    }
  });

  // Sculpted limestone stepping stones leading to Foyer steps & Reflection Pool
  const steppingStones: { pos: [number, number, number]; size: [number, number, number]; rotY?: number }[] = [
    { pos: [0.0, 0.02, 7.1], size: [2.4, 0.04, 0.72] },
    { pos: [0.0, 0.02, 8.2], size: [2.1, 0.04, 0.68] },
    { pos: [-0.15, 0.02, 9.3], size: [1.85, 0.04, 0.64], rotY: -0.04 },
    { pos: [-0.25, 0.02, 10.4], size: [1.65, 0.04, 0.62], rotY: -0.08 },
    { pos: [1.65, 0.02, 8.5], size: [1.15, 0.04, 0.56], rotY: 0.25 },
    { pos: [3.05, 0.02, 9.1], size: [1.15, 0.04, 0.56], rotY: 0.18 },
  ];

  const perimeterTrees: {
    pos: [number, number, number];
    scale: number;
    variant: 'pine' | 'olive';
  }[] = [
    { pos: [-13.2, 0, -10.6], scale: 1.25, variant: 'pine' },
    { pos: [-14.0, 0, -4.2], scale: 1.05, variant: 'olive' },
    { pos: [-13.4, 0, 5.4], scale: 1.15, variant: 'pine' },
    { pos: [-10.8, 0, 10.2], scale: 0.95, variant: 'olive' },
    { pos: [-8.8, 0, 11.8], scale: 0.78, variant: 'pine' },
    { pos: [13.0, 0, -10.4], scale: 1.22, variant: 'pine' },
    { pos: [13.8, 0, -2.4], scale: 1.0, variant: 'olive' },
    { pos: [12.8, 0, 4.8], scale: 1.12, variant: 'pine' },
    { pos: [9.8, 0, 10.6], scale: 0.88, variant: 'olive' },
    { pos: [-0.4, 0, -12.6], scale: 1.15, variant: 'pine' },
    { pos: [4.2, 0, -12.4], scale: 0.92, variant: 'olive' },
  ];

  return (
    <group name="floating-island">
      {/* Manicured Moss & Meadow Top Plateau (y = 0.0) */}
      <mesh
        geometry={plateauGeometry}
        material={materials.mossTurf}
        receiveShadow
      />

      {/* Tapered Faceted Basalt Underside Cone down to [0, -13.5, 0.5] */}
      <mesh
        geometry={rockGeometry}
        material={materials.basaltUnderside}
        castShadow
        receiveShadow
      />

      {/* Secondary Sculpted Basalt Strata Outcrops on Underside Flanks */}
      <mesh
        position={[-9.2, -3.6, -5.8]}
        rotation={[0.22, 0.4, -0.28]}
        material={materials.basaltStrata}
      >
        <dodecahedronGeometry args={[2.8, 0]} />
      </mesh>
      <mesh
        position={[9.6, -4.1, -4.2]}
        rotation={[-0.18, -0.5, 0.24]}
        material={materials.basaltStrata}
      >
        <dodecahedronGeometry args={[2.5, 0]} />
      </mesh>
      <mesh
        position={[-4.8, -5.5, 8.8]}
        rotation={[0.3, 0.2, 0.18]}
        material={materials.basaltStrata}
      >
        <dodecahedronGeometry args={[2.2, 0]} />
      </mesh>

      {/* Limestone Stepping-Stone Promenade */}
      {steppingStones.map((stone, idx) => (
        <mesh
          key={`paver-${idx}`}
          position={stone.pos}
          rotation={[0, stone.rotY ?? 0, 0]}
          material={materials.limestoneCoping}
          receiveShadow
        >
          <boxGeometry args={stone.size} />
        </mesh>
      ))}

      {/* Tranquil Stone Reflection Pool ([5.8, 0.04, 10.2], 3.4m x 2.4m, X:[4.1,7.5], Z:[9.0,11.4]) */}
      <group position={[5.8, 0, 10.2]}>
        {/* Outer Cream-Limestone Coping Frame */}
        <mesh position={[0, 0.05, -1.26]} material={materials.limestoneCoping} receiveShadow castShadow>
          <boxGeometry args={[3.68, 0.12, 0.16]} />
        </mesh>
        <mesh position={[0, 0.05, 1.26]} material={materials.limestoneCoping} receiveShadow castShadow>
          <boxGeometry args={[3.68, 0.12, 0.16]} />
        </mesh>
        <mesh position={[-1.76, 0.05, 0]} material={materials.limestoneCoping} receiveShadow castShadow>
          <boxGeometry args={[0.16, 0.12, 2.36]} />
        </mesh>
        <mesh position={[1.76, 0.05, 0]} material={materials.limestoneCoping} receiveShadow castShadow>
          <boxGeometry args={[0.16, 0.12, 2.36]} />
        </mesh>

        {/* Dark Slate Pool Basin */}
        <mesh position={[0, 0.012, 0]} material={materials.obsidianSurface} receiveShadow>
          <boxGeometry args={[3.4, 0.02, 2.4]} />
        </mesh>

        {/* Translucent Water Surface (y = +0.045) */}
        <mesh
          ref={waterSurfaceRef}
          position={[0, 0.045, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={materials.reflectionWater}
          receiveShadow
        >
          <planeGeometry args={[3.38, 2.38]} />
        </mesh>

        {/* Subtle Water Shimmer Ring */}
        <mesh
          ref={rippleRingRef}
          position={[0.2, 0.052, -0.1]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.58, 0.63, 32]} />
          <meshBasicMaterial color="#9ee8f2" transparent opacity={0.22} depthWrite={false} />
        </mesh>
      </group>

      {/* Cascade A — Primary South-East Spillway ([6.4, 0.0, 11.4] -> [6.8, -0.15, 14.4] -> [6.8, -8.5, 14.6]) */}
      <group name="waterfall-cascade-se">
        {/* Carved Stone Spillway Channel */}
        <mesh
          position={[6.6, 0.01, 12.9]}
          rotation={[0.04, 0.13, 0]}
          material={materials.limestoneCoping}
          receiveShadow
        >
          <boxGeometry args={[1.28, 0.06, 3.1]} />
        </mesh>
        <mesh
          position={[6.6, 0.042, 12.9]}
          rotation={[-Math.PI / 2 + 0.04, 0, -0.13]}
          material={materials.waterfallRibbon}
        >
          <planeGeometry args={[0.98, 3.05]} />
        </mesh>

        {/* Vertical Waterfall Ribbon */}
        <mesh
          position={[6.8, -4.3, 14.48]}
          rotation={[0.03, 0, 0]}
          material={materials.waterfallRibbon}
        >
          <planeGeometry args={[1.02, 8.35]} />
        </mesh>

        <WaterfallParticles
          origin={[6.8, -0.12, 14.42]}
          dropHeight={8.35}
          width={0.92}
          count={lowDetail ? 16 : 34}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Cascade B — Secondary South-West Balancing Stream ([-7.2, -0.15, 13.8] -> [-7.2, -7.2, 14.0]) */}
      <group name="waterfall-cascade-sw">
        <mesh
          position={[-7.2, 0.01, 12.7]}
          rotation={[0.05, 0, 0]}
          material={materials.limestoneCoping}
          receiveShadow
        >
          <boxGeometry args={[0.88, 0.05, 2.2]} />
        </mesh>
        <mesh
          position={[-7.2, 0.038, 12.7]}
          rotation={[-Math.PI / 2 + 0.05, 0, 0]}
          material={materials.waterfallRibbon}
        >
          <planeGeometry args={[0.64, 2.15]} />
        </mesh>
        <mesh
          position={[-7.2, -3.68, 13.9]}
          rotation={[0.03, 0, 0]}
          material={materials.waterfallRibbon}
        >
          <planeGeometry args={[0.68, 7.05]} />
        </mesh>

        <WaterfallParticles
          origin={[-7.2, -0.15, 13.82]}
          dropHeight={7.05}
          width={0.60}
          count={lowDetail ? 12 : 24}
          reducedMotion={reducedMotion}
        />
      </group>

      {/* Manicured Architectural Landscape boulders & perimeter dwarf pines / olive trees */}
      {perimeterTrees
        .filter((_, idx) => (!lowDetail ? true : idx % 2 === 0))
        .map((tree, idx) => (
          <ArchitecturalTree
            key={`tree-${idx}`}
            position={tree.pos}
            scale={tree.scale}
            variant={tree.variant}
            materials={materials}
          />
        ))}

      {/* Low Sculpted Limestone Garden Boulders & Dwarf Shrubs around Reflection Pool & Entrance */}
      <mesh position={[3.65, 0.16, 11.2]} material={materials.limestoneCoping} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.28, 0]} />
      </mesh>
      <mesh position={[7.85, 0.20, 10.9]} material={materials.limestoneCoping} castShadow receiveShadow>
        <dodecahedronGeometry args={[0.34, 0]} />
      </mesh>
      <mesh position={[8.15, 0.18, 10.4]} material={materials.pineFoliage} castShadow>
        <dodecahedronGeometry args={[0.26, 0]} />
      </mesh>
      <mesh position={[-2.6, 0.18, 5.8]} material={materials.oliveFoliage} castShadow>
        <dodecahedronGeometry args={[0.30, 0]} />
      </mesh>
      <mesh position={[2.5, 0.16, 5.6]} material={materials.pineFoliage} castShadow>
        <dodecahedronGeometry args={[0.26, 0]} />
      </mesh>
    </group>
  );
}
