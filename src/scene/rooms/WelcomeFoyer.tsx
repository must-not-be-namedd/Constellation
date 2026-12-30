import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import type { RoomId } from '@/types/portfolio';
import type { ArchitecturalMaterialSet } from '../materials/architecturalMaterials';
import { createStudioIdentityPlaqueTexture } from '../materials/textures';

export interface WelcomeFoyerProps {
  materials: ArchitecturalMaterialSet;
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
}

/**
 * Room 01 — Welcome Foyer (`X: [-3.5, +3.5], Z: [-3.0, +4.0], Y: [0.35, 4.15]`).
 * Features floating walnut-and-steel South entrance steps, vertical walnut slat feature wall,
 * and sculptural console framing the cosmic black-hole & astronaut artwork (`/images/foyer-artwork.jpg`).
 * (My portrait photo remains cleanly inside the Welcome Foyer card/drawer beside the room.)
 */
export function WelcomeFoyer({
  materials,
  activeRoom,
  onSelectRoom,
}: WelcomeFoyerProps) {
  const [hovered, setHovered] = useState(false);

  const fallbackTexture = useMemo(() => createStudioIdentityPlaqueTexture(), []);
  const [artworkTexture, setArtworkTexture] = useState<THREE.Texture>(fallbackTexture);

  useEffect(() => {
    let mounted = true;
    let loadedTex: THREE.Texture | null = null;

    const loader = new THREE.TextureLoader();
    loader.load(
      '/images/foyer-artwork.jpg',
      (tex) => {
        if (!mounted) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;

        // Fit 1956x1082 (1.808) cleanly inside the 1.52m x 0.84m (1.81) widescreen frame with zero crop/stretch
        const img = tex.image as { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number } | undefined;
        const iw = img?.naturalWidth ?? img?.width ?? 1956;
        const ih = img?.naturalHeight ?? img?.height ?? 1082;
        if (iw > 0 && ih > 0) {
          const imgAspect = iw / ih;
          const frameAspect = 1.52 / 0.84;
          if (imgAspect > frameAspect) {
            const rx = frameAspect / imgAspect;
            tex.repeat.set(rx, 1);
            tex.offset.set((1 - rx) * 0.5, 0);
          } else {
            const ry = imgAspect / frameAspect;
            tex.repeat.set(1, ry);
            tex.offset.set(0, (1 - ry) * 0.5);
          }
        }
        tex.needsUpdate = true;
        loadedTex = tex;
        setArtworkTexture(tex);
      },
      undefined,
      () => {
        // Fallback remains cleanly active if image fails to load
      }
    );

    return () => {
      mounted = false;
      if (loadedTex) loadedTex.dispose();
      fallbackTexture.dispose();
    };
  }, [fallbackTexture]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = 'pointer';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  // 4 floating walnut entrance treads rising from y = 0.0 (Z = +6.4) to y = +0.35 (Z = +4.0)
  const entranceSteps: [number, number, number][] = [
    [0.0, 0.075, 6.08],
    [0.0, 0.155, 5.52],
    [0.0, 0.235, 4.96],
    [0.0, 0.315, 4.40],
  ];

  // Vertical walnut slats on the North central feature wall (Z = -2.87, X: [-0.88, +0.88])
  const slatXs = useMemo(() => {
    const arr: number[] = [];
    for (let x = -0.84; x <= 0.841; x += 0.14) {
      arr.push(Number(x.toFixed(2)));
    }
    return arr;
  }, []);

  const isHighlighted = hovered || activeRoom === 'foyer';

  return (
    <group name="room-01-welcome-foyer">
      {/* ===================================================================
          1. FLOATING WALNUT & BLACK-STEEL SOUTH ENTRANCE STEPS (Z: 4.0..6.4)
         =================================================================== */}
      <group name="foyer-entrance-steps">
        {/* Twin angled black anodized-steel stringers */}
        <mesh
          position={[-1.25, 0.15, 5.22]}
          rotation={[0.14, 0, 0]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[0.09, 0.10, 2.45]} />
        </mesh>
        <mesh
          position={[1.25, 0.15, 5.22]}
          rotation={[0.14, 0, 0]}
          material={materials.anodizedSteel}
          castShadow
        >
          <boxGeometry args={[0.09, 0.10, 2.45]} />
        </mesh>

        {entranceSteps.map((pos, idx) => (
          <group key={`foyer-step-${idx}`} position={pos}>
            <mesh material={materials.walnutJoinery} castShadow receiveShadow>
              <boxGeometry args={[3.24, 0.055, 0.50]} />
            </mesh>
            {/* Subtle warm champagne step-nose LED strip */}
            <mesh position={[0, -0.032, 0.21]} material={materials.champagneGlow}>
              <boxGeometry args={[2.96, 0.012, 0.018]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================================================================
          2. WALNUT SLAT FEATURE WALL (North Central Pier Z = -2.87)
         =================================================================== */}
      <group position={[0.0, 0.35, -2.88]}>
        {/* Dark obsidian acoustic backing */}
        <mesh position={[0, 1.56, 0]} material={materials.obsidianMatte}>
          <boxGeometry args={[1.88, 3.12, 0.03]} />
        </mesh>
        {slatXs.map((sx, idx) => (
          <mesh
            key={`slat-${idx}`}
            position={[sx, 1.56, 0.03]}
            material={materials.walnutJoinery}
            castShadow
          >
            <boxGeometry args={[0.055, 3.10, 0.045]} />
          </mesh>
        ))}
        {/* Champagne-brass architectural datum bar */}
        <mesh position={[0, 2.15, 0.058]} material={materials.champagneBrass}>
          <boxGeometry args={[1.56, 0.025, 0.016]} />
        </mesh>
      </group>

      {/* ===================================================================
          3. SCULPTURAL PORTRAIT & IDENTITY CONSOLE ([0.0, 0.35, 0.15])
         =================================================================== */}
      <group
        position={[0.0, 0.35, 0.15]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectRoom('foyer');
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Subtle Architectural Area Rug */}
        <mesh position={[0, 0.008, 0.35]} material={materials.obsidianMatte} receiveShadow>
          <boxGeometry args={[3.1, 0.012, 2.3]} />
        </mesh>

        {/* Champagne Welcome Plinth Base Ring */}
        <mesh
          position={[0, 0.025, 0]}
          material={isHighlighted ? materials.champagneGlow : materials.champagneBrass}
        >
          <boxGeometry args={[2.16, 0.045, 0.88]} />
        </mesh>

        {/* Honed Cream-Limestone Lower Monolith */}
        <mesh position={[0, 0.38, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <boxGeometry args={[2.08, 0.68, 0.80]} />
        </mesh>

        {/* Warm Walnut Cantilevered Console Top */}
        <mesh position={[0, 0.75, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[2.24, 0.07, 0.92]} />
        </mesh>

        {/* Champagne-Brass Front Identity Plaque Strip */}
        <mesh position={[0, 0.56, 0.408]} material={materials.champagneBrass}>
          <boxGeometry args={[1.35, 0.08, 0.015]} />
        </mesh>

        {/* Framed Widescreen Artwork (`/images/foyer-artwork.jpg` — 1956x1082 => 1.81 ratio) */}
        <group position={[-0.22, 1.27, -0.04]}>
          {/* Anodized-steel outer architectural frame */}
          <mesh material={materials.anodizedSteel} castShadow>
            <boxGeometry args={[1.64, 0.96, 0.06]} />
          </mesh>
          {/* Champagne-brass inner bezel */}
          <mesh position={[0, 0, 0.022]} material={materials.champagneBrass}>
            <boxGeometry args={[1.57, 0.89, 0.025]} />
          </mesh>
          {/* Subtle bottom rim accent */}
          <mesh position={[0, -0.45, 0.032]} material={materials.cyanAccent}>
            <boxGeometry args={[1.18, 0.014, 0.014]} />
          </mesh>
          {/* Artwork plane (1.52m x 0.84m exact aspect match) */}
          <mesh position={[0, 0, 0.039]}>
            <planeGeometry args={[1.52, 0.84]} />
            <meshStandardMaterial
              map={artworkTexture}
              emissive="#1a1026"
              emissiveMap={artworkTexture}
              emissiveIntensity={0.28}
              roughness={0.3}
              metalness={0.05}
            />
          </mesh>
        </group>

        {/* Sculptural Welcome Totem on Console Right */}
        <group position={[0.84, 0.79, 0.08]}>
          <mesh position={[0, 0.04, 0]} material={materials.anodizedSteel} castShadow>
            <cylinderGeometry args={[0.20, 0.22, 0.08, 24]} />
          </mesh>
          <mesh
            position={[0, 0.34, 0]}
            rotation={[0, Math.PI / 4, 0]}
            material={materials.champagneBrass}
            castShadow
          >
            <octahedronGeometry args={[0.20, 0]} />
          </mesh>
          <mesh
            position={[0, 0.34, 0]}
            rotation={[Math.PI / 3, 0.4, 0]}
            material={materials.champagneGlow}
          >
            <torusGeometry args={[0.28, 0.012, 12, 36]} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================
          4. ARCHITECTURAL LOUNGE BENCH & WARM LAMP ([2.1, 0.35, 1.8])
         =================================================================== */}
      <group position={[2.1, 0.35, 1.8]}>
        {/* Walnut & Steel Minimalist Gallery Bench */}
        <mesh position={[0, 0.21, 0]} material={materials.anodizedSteel} castShadow>
          <boxGeometry args={[0.52, 0.38, 1.32]} />
        </mesh>
        <mesh position={[0, 0.42, 0]} material={materials.walnutJoinery} castShadow receiveShadow>
          <boxGeometry args={[0.58, 0.06, 1.42]} />
        </mesh>
        <mesh position={[0, 0.47, 0]} material={materials.creamLimestone} castShadow>
          <boxGeometry args={[0.50, 0.05, 1.26]} />
        </mesh>

        {/* Warm Architectural Floor Lamp */}
        <group position={[0.42, 0, -0.92]}>
          <mesh position={[0, 0.02, 0]} material={materials.anodizedSteel}>
            <cylinderGeometry args={[0.18, 0.18, 0.04, 20]} />
          </mesh>
          <mesh position={[0, 0.88, 0]} material={materials.anodizedSteel} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 1.72, 12]} />
          </mesh>
          <mesh position={[0, 1.72, 0]} material={materials.champagneGlow}>
            <cylinderGeometry args={[0.14, 0.18, 0.26, 20]} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================
          5. SCULPTED LIMESTONE PLANTER ([-2.3, 0.35, 2.2])
         =================================================================== */}
      <group position={[-2.3, 0.35, 2.2]}>
        <mesh position={[0, 0.28, 0]} material={materials.creamLimestone} castShadow receiveShadow>
          <cylinderGeometry args={[0.36, 0.30, 0.56, 16]} />
        </mesh>
        <mesh position={[0, 0.55, 0]} material={materials.walnutDark}>
          <cylinderGeometry args={[0.31, 0.31, 0.04, 16]} />
        </mesh>
        <mesh position={[0, 0.82, 0]} material={materials.walnutDark} castShadow>
          <cylinderGeometry args={[0.035, 0.05, 0.55, 7]} />
        </mesh>
        <mesh position={[0, 1.18, 0]} material={materials.oliveFoliage} castShadow>
          <dodecahedronGeometry args={[0.36, 0]} />
        </mesh>
        <mesh position={[0.18, 1.05, 0.12]} material={materials.oliveFoliage} castShadow>
          <dodecahedronGeometry args={[0.24, 0]} />
        </mesh>
      </group>
    </group>
  );
}
