import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import {
  createCedarDeckTexture,
  createHerringboneWalnutTextures,
  createLimestonePlasterTexture,
  createMossTurfTexture,
  createPipelineTableTexture,
} from './textures';

export interface ArchitecturalMaterialSet {
  anodizedSteel: THREE.MeshStandardMaterial;
  brushedSteel: THREE.MeshStandardMaterial;
  obsidianSurface: THREE.MeshStandardMaterial;
  obsidianMatte: THREE.MeshStandardMaterial;
  herringboneWalnut: THREE.MeshStandardMaterial;
  walnutJoinery: THREE.MeshStandardMaterial;
  walnutDark: THREE.MeshStandardMaterial;
  cedarDeck: THREE.MeshStandardMaterial;
  creamLimestone: THREE.MeshStandardMaterial;
  limestonePlinth: THREE.MeshStandardMaterial;
  limestoneCoping: THREE.MeshStandardMaterial;
  champagneBrass: THREE.MeshStandardMaterial;
  champagneGlow: THREE.MeshStandardMaterial;
  cyanAccent: THREE.MeshStandardMaterial;
  lavenderAccent: THREE.MeshStandardMaterial;
  archGlassWall: THREE.MeshPhysicalMaterial;
  archGlassRoof: THREE.MeshPhysicalMaterial;
  vitrineGlass: THREE.MeshPhysicalMaterial;
  reflectionWater: THREE.MeshPhysicalMaterial;
  waterfallRibbon: THREE.MeshPhysicalMaterial;
  basaltUnderside: THREE.MeshStandardMaterial;
  basaltStrata: THREE.MeshStandardMaterial;
  mossTurf: THREE.MeshStandardMaterial;
  pineFoliage: THREE.MeshStandardMaterial;
  oliveFoliage: THREE.MeshStandardMaterial;
  pipelineSurface: THREE.MeshStandardMaterial;
}

/**
 * Shared memoized PBR architectural materials aligned 1:1 with DESIGN_SYSTEM.md.
 * Disposes every generated procedural texture and material cleanly on unmount.
 */
export function useArchitecturalMaterials(): ArchitecturalMaterialSet {
  const bundle = useMemo(() => {
    const herringbone = createHerringboneWalnutTextures();
    const limestoneTex = createLimestonePlasterTexture();
    const cedarTex = createCedarDeckTexture();
    const mossTex = createMossTurfTexture();
    const pipelineTex = createPipelineTableTexture();

    const materials: ArchitecturalMaterialSet = {
      anodizedSteel: new THREE.MeshStandardMaterial({
        color: '#161a24',
        metalness: 0.82,
        roughness: 0.28,
      }),
      brushedSteel: new THREE.MeshStandardMaterial({
        color: '#262d3d',
        metalness: 0.76,
        roughness: 0.34,
      }),
      obsidianSurface: new THREE.MeshStandardMaterial({
        color: '#0b0e17',
        metalness: 0.36,
        roughness: 0.42,
      }),
      obsidianMatte: new THREE.MeshStandardMaterial({
        color: '#111624',
        metalness: 0.18,
        roughness: 0.68,
      }),
      herringboneWalnut: new THREE.MeshStandardMaterial({
        map: herringbone.map,
        bumpMap: herringbone.bumpMap,
        bumpScale: 0.012,
        roughnessMap: herringbone.roughnessMap,
        roughness: 0.42,
        metalness: 0.05,
      }),
      walnutJoinery: new THREE.MeshStandardMaterial({
        color: '#75492b',
        roughness: 0.38,
        metalness: 0.06,
      }),
      walnutDark: new THREE.MeshStandardMaterial({
        color: '#52321c',
        roughness: 0.46,
        metalness: 0.05,
      }),
      cedarDeck: new THREE.MeshStandardMaterial({
        map: cedarTex,
        roughness: 0.56,
        metalness: 0.04,
      }),
      creamLimestone: new THREE.MeshStandardMaterial({
        map: limestoneTex,
        color: '#f3ede3',
        roughness: 0.78,
        metalness: 0.02,
      }),
      limestonePlinth: new THREE.MeshStandardMaterial({
        color: '#e5dccd',
        roughness: 0.82,
        metalness: 0.03,
      }),
      limestoneCoping: new THREE.MeshStandardMaterial({
        color: '#cfc3b0',
        roughness: 0.72,
        metalness: 0.04,
      }),
      champagneBrass: new THREE.MeshStandardMaterial({
        color: '#e2c286',
        metalness: 0.76,
        roughness: 0.24,
        emissive: '#e2c286',
        emissiveIntensity: 0.12,
      }),
      champagneGlow: new THREE.MeshStandardMaterial({
        color: '#f3dfb9',
        emissive: '#e2c286',
        emissiveIntensity: 0.88,
        roughness: 0.22,
        metalness: 0.25,
      }),
      cyanAccent: new THREE.MeshStandardMaterial({
        color: '#5ce1e6',
        emissive: '#5ce1e6',
        emissiveIntensity: 0.85,
        roughness: 0.2,
        metalness: 0.2,
      }),
      lavenderAccent: new THREE.MeshStandardMaterial({
        color: '#b8a4ff',
        emissive: '#b8a4ff',
        emissiveIntensity: 0.78,
        roughness: 0.24,
        metalness: 0.2,
      }),
      archGlassWall: new THREE.MeshPhysicalMaterial({
        color: '#dceeff',
        transparent: true,
        opacity: 0.18,
        roughness: 0.08,
        metalness: 0.1,
        ior: 1.48,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      archGlassRoof: new THREE.MeshPhysicalMaterial({
        color: '#cfe6ff',
        transparent: true,
        opacity: 0.09,
        roughness: 0.06,
        metalness: 0.08,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      vitrineGlass: new THREE.MeshPhysicalMaterial({
        color: '#e8f4ff',
        transparent: true,
        opacity: 0.16,
        roughness: 0.06,
        metalness: 0.08,
        depthWrite: false,
      }),
      reflectionWater: new THREE.MeshPhysicalMaterial({
        color: '#2b6375',
        roughness: 0.11,
        metalness: 0.16,
        transparent: true,
        opacity: 0.86,
      }),
      waterfallRibbon: new THREE.MeshPhysicalMaterial({
        color: '#6ec4d4',
        emissive: '#2b6375',
        emissiveIntensity: 0.28,
        roughness: 0.18,
        metalness: 0.08,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
      basaltUnderside: new THREE.MeshStandardMaterial({
        color: '#1e222d',
        roughness: 0.92,
        metalness: 0.08,
        flatShading: true,
      }),
      basaltStrata: new THREE.MeshStandardMaterial({
        color: '#282321',
        roughness: 0.9,
        metalness: 0.06,
        flatShading: true,
      }),
      mossTurf: new THREE.MeshStandardMaterial({
        map: mossTex,
        color: '#c9d8cd',
        roughness: 0.88,
        metalness: 0.02,
      }),
      pineFoliage: new THREE.MeshStandardMaterial({
        color: '#1e3326',
        roughness: 0.85,
        metalness: 0.02,
        flatShading: true,
      }),
      oliveFoliage: new THREE.MeshStandardMaterial({
        color: '#2f4536',
        roughness: 0.82,
        metalness: 0.03,
        flatShading: true,
      }),
      pipelineSurface: new THREE.MeshStandardMaterial({
        map: pipelineTex,
        emissive: '#1a2234',
        emissiveMap: pipelineTex,
        emissiveIntensity: 0.55,
        roughness: 0.22,
        metalness: 0.35,
      }),
    };

    return {
      materials,
      dispose: () => {
        herringbone.dispose();
        limestoneTex.dispose();
        cedarTex.dispose();
        mossTex.dispose();
        pipelineTex.dispose();
        Object.values(materials).forEach((mat) => mat.dispose());
      },
    };
  }, []);

  useEffect(() => {
    return () => {
      bundle.dispose();
    };
  }, [bundle]);

  return bundle.materials;
}
