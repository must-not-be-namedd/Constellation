'use client';

import React, { Component, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  CertificationEntry,
  ConstellationCategoryMeta,
  ConstellationEdge,
  ConstellationNode,
  ExperienceEntry,
  PipelineStage,
  PipelineStageId,
  ProjectCaseStudy,
  RoomCameraSpec,
  RoomId,
  SkillDomain,
} from '@/types/portfolio';
import { useArchitecturalMaterials } from './materials/architecturalMaterials';
import { FloatingIsland } from './objects/FloatingIsland';
import { House } from './House';
import { WelcomeFoyer } from './rooms/WelcomeFoyer';
import { PersonalStudy } from './rooms/PersonalStudy';
import { ExperienceGallery } from './rooms/ExperienceGallery';
import { InnovationStudio } from './rooms/InnovationStudio';
import { SystemsLab } from './rooms/SystemsLab';
import { ConnectTerrace } from './rooms/ConnectTerrace';
import { CameraController } from './CameraController';
import { Hotspots } from './Hotspots';
import { KnowledgeConstellation } from './KnowledgeConstellation';

export interface IslandSceneProps {
  activeRoom: RoomId;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education' | 'contact',
    id: string
  ) => void;
  selectedEntityId?: string | null;
  selectedPipelineStageId?: PipelineStageId | null;
  selectedConstellationNodeId?: string | null;
  rooms: Record<RoomId, RoomCameraSpec>;
  experiences: ExperienceEntry[];
  projects: ProjectCaseStudy[];
  certifications: CertificationEntry[];
  pipelineStages: PipelineStage[];
  skillDomains: SkillDomain[];
  constellationCategories: ConstellationCategoryMeta[];
  constellationNodes: ConstellationNode[];
  constellationEdges: ConstellationEdge[];
  reducedMotion?: boolean;
  lowDetail?: boolean;
  isConstellationActive?: boolean;
  highlightedNodeIds?: string[];
  onWebGLContextLost?: () => void;
}

interface SceneErrorBoundaryProps {
  onErrorRef: React.MutableRefObject<(() => void) | undefined>;
  children: React.ReactNode;
}

interface SceneErrorBoundaryState {
  hasError: boolean;
}

/**
 * Protects the Next.js shell from any unexpected WebGL / Three.js runtime exception
 * and signals the parent 2D architectural fallback cleanly via ref.
 */
class SceneErrorBoundary extends Component<SceneErrorBoundaryProps, SceneErrorBoundaryState> {
  constructor(props: SceneErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): SceneErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(): void {
    this.props.onErrorRef.current?.();
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div
          className="flex h-full w-full items-center justify-center bg-obsidian-950 text-limestone-200"
          role="status"
        >
          <p className="font-mono text-xs tracking-wider text-limestone-300">
            Switching to 2D Architectural View…
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Attaches `webglcontextlost` listener strictly to `[gl]` while reading parent callback from a ref
 * so parent React state updates NEVER tear down or re-init the WebGL context (AGENTS.md Learned Rule #3).
 */
function WebGLContextGuard({
  onContextLostRef,
}: {
  onContextLostRef: React.MutableRefObject<(() => void) | undefined>;
}) {
  const gl = useThree((state) => state.gl);

  useEffect(() => {
    const canvas = gl.domElement;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLostRef.current?.();
    };

    canvas.addEventListener('webglcontextlost', handleContextLost, false);
    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost, false);
    };
  }, [gl, onContextLostRef]);

  return null;
}

/**
 * Restrained high-altitude cosmic dust & pinpoint starfield dome (zero neon overload).
 */
function CosmicStarfield({
  count,
  reducedMotion = false,
}: {
  count: number;
  reducedMotion?: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const starGeometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#f5f0e6'),
      new THREE.Color('#cfe2ff'),
      new THREE.Color('#e2c286'),
      new THREE.Color('#b8a4ff'),
    ];

    let seed = 918273;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    for (let i = 0; i < count; i++) {
      const u = nextRand();
      const v = nextRand();
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 74 + nextRand() * 44;

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      const brightness = 0.55 + nextRand() * 0.45;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => {
      starGeometry.dispose();
    };
  }, [starGeometry]);

  useFrame(({ clock }) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y = clock.getElapsedTime() * 0.006;
  });

  return (
    <points ref={pointsRef} geometry={starGeometry} raycast={() => null}>
      <pointsMaterial
        size={0.28}
        vertexColors
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Architectural lighting rig following `DESIGN_SYSTEM.md` Section 5:
 * - 1 primary shadow-casting DirectionalLight sun/moon key
 * - 1 HemisphereLight sky/walnut bounce fill
 * - 1 cool basalt rim DirectionalLight (no shadow map)
 * - 6 warm interior architectural PointLight pools (`castShadow={false}` to safeguard 60 FPS)
 */
function ArchitecturalLighting({ lowDetail = false }: { lowDetail?: boolean }) {
  const shadowMapSize = lowDetail ? 1024 : 2048;

  return (
    <group name="architectural-lighting-rig">
      {/* Sky & Walnut Bounce Fill */}
      <hemisphereLight args={['#b9d0ff', '#5c3f28', 0.68]} />

      {/* Primary Architectural Sun/Twilight Key (ONLY shadow-casting light) */}
      <directionalLight
        position={[18, 26, 16]}
        color="#fff5e6"
        intensity={1.35}
        castShadow
        shadow-mapSize-width={shadowMapSize}
        shadow-mapSize-height={shadowMapSize}
        shadow-camera-near={2}
        shadow-camera-far={60}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      {/* Cool Rim Counter-Light sculpting basalt underside & steel mullions */}
      <directionalLight
        position={[-16, 12, -18]}
        color="#6d8cff"
        intensity={0.38}
      />

      {/* Warm Interior Architectural Pools (strictly non-shadow-casting for GPU efficiency) */}
      {/* Room 01: Foyer Warm Pool */}
      <pointLight position={[0.0, 3.4, 0.4]} color="#ffd29d" intensity={1.1} distance={9.5} decay={2} />
      {/* Room 02: Personal Study Library & Lectern Pool */}
      <pointLight position={[-7.2, 3.3, 0.4]} color="#ffca8a" intensity={1.15} distance={9.5} decay={2} />
      {/* Room 03: Experience Gallery Pedestal Wash */}
      <pointLight position={[7.0, 3.4, -0.2]} color="#ffe0b5" intensity={1.1} distance={9.5} decay={2} />
      {/* Room 04: Innovation Studio Workbench & Restrained Cyan Blueprint Wash */}
      <pointLight position={[-5.6, 3.3, -6.6]} color="#ffd4a3" intensity={1.0} distance={9.5} decay={2} />
      {!lowDetail && (
        <pointLight position={[-5.6, 2.2, -9.2]} color="#5ce1e6" intensity={0.45} distance={5.2} decay={2} />
      )}
      {/* Room 05: Systems Lab CI/CD Projection Table Pool */}
      <pointLight position={[5.4, 2.8, -6.4]} color="#ffe1ad" intensity={1.2} distance={9.5} decay={2} />
      {/* Room 06: Connect Terrace Bollard Glow */}
      <pointLight position={[6.8, 1.1, 7.5]} color="#ffc987" intensity={0.78} distance={7.5} decay={2} />
    </group>
  );
}

function IslandWorldContent(
  props: Omit<IslandSceneProps, 'onWebGLContextLost' | 'onSelectRoom' | 'onSelectEntity'> & {
    onSelectRoomStable: (room: RoomId) => void;
    onSelectEntityStable: (
      kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education' | 'contact',
      id: string
    ) => void;
  }
) {
  const {
    activeRoom,
    selectedEntityId,
    selectedPipelineStageId,
    selectedConstellationNodeId,
    rooms,
    experiences,
    projects,
    certifications,
    pipelineStages,
    skillDomains,
    constellationCategories,
    constellationNodes,
    constellationEdges,
    reducedMotion = false,
    lowDetail = false,
    isConstellationActive = false,
    highlightedNodeIds,
    onSelectRoomStable,
    onSelectEntityStable,
  } = props;

  const materials = useArchitecturalMaterials();
  const islandContainerRef = useRef<THREE.Group>(null);

  // Subtle floating-island vertical breathing ONLY in exterior overview (paused inside rooms & under reducedMotion)
  useFrame(({ clock }) => {
    if (!islandContainerRef.current) return;
    if (reducedMotion || (activeRoom !== 'overview' && activeRoom !== 'constellation')) {
      islandContainerRef.current.position.y = THREE.MathUtils.lerp(
        islandContainerRef.current.position.y,
        0,
        0.12
      );
      return;
    }
    const targetY = Math.sin(clock.getElapsedTime() * 0.65) * 0.06;
    islandContainerRef.current.position.y = THREE.MathUtils.lerp(
      islandContainerRef.current.position.y,
      targetY,
      0.08
    );
  });

  return (
    <>
      <color attach="background" args={['#06080d']} />
      <fog attach="fog" args={['#06080d', 56, 138]} />

      <CameraController
        activeRoom={activeRoom}
        rooms={rooms}
        selectedConstellationNodeId={selectedConstellationNodeId}
        constellationNodes={constellationNodes}
        reducedMotion={reducedMotion}
      />

      <ArchitecturalLighting lowDetail={lowDetail} />
      <CosmicStarfield count={lowDetail ? 420 : 1050} reducedMotion={reducedMotion} />

      <group ref={islandContainerRef} name="floating-studio-world">
        <FloatingIsland
          materials={materials}
          reducedMotion={reducedMotion}
          lowDetail={lowDetail}
        />

        <House materials={materials} />

        <WelcomeFoyer
          materials={materials}
          activeRoom={activeRoom}
          onSelectRoom={onSelectRoomStable}
        />

        <PersonalStudy
          materials={materials}
          certifications={certifications}
          selectedEntityId={selectedEntityId}
          activeRoom={activeRoom}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />

        <ExperienceGallery
          materials={materials}
          experiences={experiences}
          selectedEntityId={selectedEntityId}
          activeRoom={activeRoom}
          reducedMotion={reducedMotion}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />

        <InnovationStudio
          materials={materials}
          projects={projects}
          selectedEntityId={selectedEntityId}
          activeRoom={activeRoom}
          reducedMotion={reducedMotion}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />

        <SystemsLab
          materials={materials}
          pipelineStages={pipelineStages}
          skillDomains={skillDomains}
          selectedPipelineStageId={selectedPipelineStageId}
          activeRoom={activeRoom}
          reducedMotion={reducedMotion}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />

        <ConnectTerrace
          materials={materials}
          activeRoom={activeRoom}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />

        <KnowledgeConstellation
          activeRoom={activeRoom}
          categories={constellationCategories}
          nodes={constellationNodes}
          edges={constellationEdges}
          selectedNodeId={selectedConstellationNodeId}
          highlightedNodeIds={highlightedNodeIds}
          isConstellationActive={isConstellationActive}
          reducedMotion={reducedMotion}
          lowDetail={lowDetail}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />

        <Hotspots
          activeRoom={activeRoom}
          rooms={rooms}
          experiences={experiences}
          projects={projects}
          certifications={certifications}
          pipelineStages={pipelineStages}
          selectedEntityId={selectedEntityId}
          selectedPipelineStageId={selectedPipelineStageId}
          lowDetail={lowDetail}
          isConstellationActive={isConstellationActive}
          onSelectRoom={onSelectRoomStable}
          onSelectEntity={onSelectEntityStable}
        />
      </group>
    </>
  );
}

/**
 * Root 3D WebGL Canvas for Khushi's Digital World ("A space built through ideas, engineering and innovation.").
 * Obeys AGENTS.md Learned Rule #3 (callback refs for stable WebGL lifecycle) and Learned Rule #4 (right-handed basis).
 */
export function IslandScene(props: IslandSceneProps) {
  const {
    onSelectRoom,
    onSelectEntity,
    onWebGLContextLost,
    lowDetail = false,
    ...sceneDataProps
  } = props;

  // Store parent callbacks in refs so inline parent handlers never destabilize WebGL hooks (Learned Rule #3)
  const onSelectRoomRef = useRef(onSelectRoom);
  onSelectRoomRef.current = onSelectRoom;

  const onSelectEntityRef = useRef(onSelectEntity);
  onSelectEntityRef.current = onSelectEntity;

  const onWebGLContextLostRef = useRef(onWebGLContextLost);
  onWebGLContextLostRef.current = onWebGLContextLost;

  const stableHandlers = useMemo(
    () => ({
      onSelectRoom: (room: RoomId) => {
        onSelectRoomRef.current(room);
      },
      onSelectEntity: (
        kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education' | 'contact',
        id: string
      ) => {
        onSelectEntityRef.current?.(kind, id);
      },
    }),
    []
  );

  // Clean up pointer cursor if unmounted while hovering a 3D interactive prop
  useEffect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.cursor = 'auto';
      }
    };
  }, []);

  return (
    <SceneErrorBoundary onErrorRef={onWebGLContextLostRef}>
      <div className="relative h-full w-full select-none bg-obsidian-950">
        <Canvas
          shadows
          dpr={lowDetail ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [22.0, 18.5, 24.0], fov: 38, near: 0.25, far: 220 }}
          gl={{
            antialias: !lowDetail,
            alpha: false,
            stencil: false,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.08;
            gl.outputColorSpace = THREE.SRGBColorSpace;
          }}
        >
          <WebGLContextGuard onContextLostRef={onWebGLContextLostRef} />
          <IslandWorldContent
            {...sceneDataProps}
            lowDetail={lowDetail}
            onSelectRoomStable={stableHandlers.onSelectRoom}
            onSelectEntityStable={stableHandlers.onSelectEntity}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}

export default IslandScene;
