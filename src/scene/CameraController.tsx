import React, { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  ConstellationNode,
  RoomCameraSpec,
  RoomId,
} from '@/types/portfolio';

export interface CameraControllerProps {
  activeRoom: RoomId;
  rooms: Record<RoomId, RoomCameraSpec>;
  selectedConstellationNodeId?: string | null;
  constellationNodes: ConstellationNode[];
  reducedMotion?: boolean;
}

type OrbitControlsInstance = React.ElementRef<typeof OrbitControls>;

const FALLBACK_SPECS: Record<
  RoomId,
  Pick<
    RoomCameraSpec,
    'position' | 'lookAt' | 'fov' | 'minDistance' | 'maxDistance' | 'minPolarAngle' | 'maxPolarAngle'
  >
> = {
  overview: {
    position: [22.0, 18.5, 24.0],
    lookAt: [0.0, 1.2, -1.0],
    fov: 38,
    minDistance: 14.0,
    maxDistance: 46.0,
    minPolarAngle: 0.35,
    maxPolarAngle: 1.42,
  },
  foyer: {
    position: [1.6, 2.75, 3.4],
    lookAt: [0.0, 1.25, -0.4],
    fov: 45,
    minDistance: 2.8,
    maxDistance: 9.5,
    minPolarAngle: 0.45,
    maxPolarAngle: 1.48,
  },
  study: {
    position: [-4.1, 2.75, 3.2],
    lookAt: [-7.8, 1.45, -0.8],
    fov: 45,
    minDistance: 3.0,
    maxDistance: 9.5,
    minPolarAngle: 0.45,
    maxPolarAngle: 1.48,
  },
  experience: {
    position: [4.2, 2.85, 2.1],
    lookAt: [7.4, 1.25, -0.6],
    fov: 45,
    minDistance: 2.8,
    maxDistance: 9.5,
    minPolarAngle: 0.45,
    maxPolarAngle: 1.48,
  },
  studio: {
    position: [-1.4, 2.95, -3.6],
    lookAt: [-6.0, 1.45, -7.6],
    fov: 45,
    minDistance: 3.2,
    maxDistance: 11.0,
    minPolarAngle: 0.42,
    maxPolarAngle: 1.46,
  },
  lab: {
    position: [1.5, 3.05, -3.6],
    lookAt: [5.8, 1.2, -6.8],
    fov: 45,
    minDistance: 3.0,
    maxDistance: 11.0,
    minPolarAngle: 0.4,
    maxPolarAngle: 1.45,
  },
  terrace: {
    position: [11.8, 3.4, 12.6],
    lookAt: [6.2, 1.05, 6.6],
    fov: 42,
    minDistance: 4.0,
    maxDistance: 16.0,
    minPolarAngle: 0.42,
    maxPolarAngle: 1.48,
  },
  constellation: {
    position: [0.0, 22.0, 34.0],
    lookAt: [0.0, 2.4, -1.0],
    fov: 42,
    minDistance: 18.0,
    maxDistance: 56.0,
    minPolarAngle: 0.2,
    maxPolarAngle: 1.52,
  },
};

const CONSTELLATION_CENTER = new THREE.Vector3(0.0, 3.2, -1.5);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Smooth damped OrbitControls & collision-free architectural camera flight manager.
 * - Snaps immediately when `reducedMotion` is true.
 * - Cancels automated transition lerp immediately when the user grabs/orbits/zooms the canvas.
 */
export function CameraController({
  activeRoom,
  rooms,
  selectedConstellationNodeId,
  constellationNodes,
  reducedMotion = false,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsInstance | null>(null);
  const { camera } = useThree();

  const hasInitializedRef = useRef(false);
  const prevRoomRef = useRef<RoomId | null>(null);
  const prevConstellationNodeRef = useRef<string | null | undefined>(selectedConstellationNodeId);
  const isTransitioningRef = useRef(false);
  const progressRef = useRef(1);
  const durationRef = useRef(0.85);
  const arcLiftRef = useRef(0);

  const startPosRef = useRef(new THREE.Vector3(22, 18.5, 24));
  const endPosRef = useRef(new THREE.Vector3(22, 18.5, 24));
  const startTargetRef = useRef(new THREE.Vector3(0, 1.2, -1));
  const endTargetRef = useRef(new THREE.Vector3(0, 1.2, -1));
  const startFovRef = useRef(38);
  const endFovRef = useRef(38);

  const activeSpec = rooms?.[activeRoom] ?? FALLBACK_SPECS[activeRoom] ?? FALLBACK_SPECS.overview;

  // Cancel camera flight immediately whenever the user starts manual orbit/pan/zoom interaction
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const handleUserControlStart = () => {
      if (isTransitioningRef.current) {
        isTransitioningRef.current = false;
        const dist = camera.position.distanceTo(controls.target);
        controls.minDistance = Math.min(activeSpec.minDistance, Math.max(1.5, dist * 0.65));
        controls.maxDistance = Math.max(activeSpec.maxDistance, dist + 2.5);
        controls.minPolarAngle = activeSpec.minPolarAngle;
        controls.maxPolarAngle = activeSpec.maxPolarAngle;
      }
    };

    controls.addEventListener('start', handleUserControlStart);
    return () => {
      controls.removeEventListener('start', handleUserControlStart);
    };
  }, [activeSpec, camera]);

  // Trigger camera preset flight or instant snap whenever activeRoom or focused constellation node changes
  useEffect(() => {
    const spec = rooms?.[activeRoom] ?? FALLBACK_SPECS[activeRoom] ?? FALLBACK_SPECS.overview;

    const nextPos = new THREE.Vector3(...spec.position);
    const nextLook = new THREE.Vector3(...spec.lookAt);
    let nextFov = spec.fov;

    const enteringConstellationFresh =
      prevRoomRef.current !== 'constellation' &&
      activeRoom === 'constellation' &&
      prevConstellationNodeRef.current === selectedConstellationNodeId;

    prevRoomRef.current = activeRoom;
    prevConstellationNodeRef.current = selectedConstellationNodeId;

    // If inside Constellation mode and the user explicitly selected/changed a node, frame that orbital node gracefully
    if (activeRoom === 'constellation' && selectedConstellationNodeId && !enteringConstellationFresh) {
      const targetNode = constellationNodes.find((n) => n.id === selectedConstellationNodeId);
      if (targetNode) {
        const nodeVec = new THREE.Vector3(...targetNode.position);
        const radial = nodeVec.clone().sub(CONSTELLATION_CENTER);
        if (radial.lengthSq() < 0.001) {
          radial.set(0, 0.3, 1);
        }
        radial.normalize();

        nextPos.copy(nodeVec).addScaledVector(radial, 11.5);
        nextPos.y = Math.max(nodeVec.y + 3.2, 4.5);
        nextLook.copy(nodeVec).lerp(CONSTELLATION_CENTER, 0.16);
        nextFov = 42;
      }
    }

    const controls = controlsRef.current;
    const persp = camera instanceof THREE.PerspectiveCamera ? camera : null;

    if (!hasInitializedRef.current || reducedMotion) {
      hasInitializedRef.current = true;
      isTransitioningRef.current = false;
      progressRef.current = 1;

      camera.position.copy(nextPos);
      if (persp) {
        persp.fov = nextFov;
        persp.updateProjectionMatrix();
      }
      if (controls) {
        controls.target.copy(nextLook);
        controls.minDistance = spec.minDistance;
        controls.maxDistance = Math.max(spec.maxDistance, nextPos.distanceTo(nextLook) + 1.5);
        controls.minPolarAngle = spec.minPolarAngle;
        controls.maxPolarAngle = spec.maxPolarAngle;
        controls.minAzimuthAngle =
          'minAzimuthAngle' in spec && typeof spec.minAzimuthAngle === 'number'
            ? spec.minAzimuthAngle
            : -Infinity;
        controls.maxAzimuthAngle =
          'maxAzimuthAngle' in spec && typeof spec.maxAzimuthAngle === 'number'
            ? spec.maxAzimuthAngle
            : Infinity;
        controls.update();
      } else {
        camera.lookAt(nextLook);
      }
      return;
    }

    // Smooth collision-free arc flight
    startPosRef.current.copy(camera.position);
    endPosRef.current.copy(nextPos);
    startTargetRef.current.copy(controls ? controls.target : nextLook);
    endTargetRef.current.copy(nextLook);
    startFovRef.current = persp ? persp.fov : nextFov;
    endFovRef.current = nextFov;

    const travelDist = startPosRef.current.distanceTo(endPosRef.current);
    const bothLowInterior = startPosRef.current.y < 5.5 && endPosRef.current.y < 5.5;
    // Elevate midpoint +1.75m when flying across interior wings so camera glides cleanly above partitions
    arcLiftRef.current = bothLowInterior && travelDist > 6.0 ? 1.75 : 0.45;
    durationRef.current = THREE.MathUtils.clamp(0.58 + travelDist * 0.012, 0.6, 1.05);

    // Temporarily relax distance clamps during flight so OrbitControls never snaps camera mid-interpolation
    if (controls) {
      controls.minDistance = 0.8;
      controls.maxDistance = 95.0;
      controls.minPolarAngle = 0.08;
      controls.maxPolarAngle = 1.55;
      controls.minAzimuthAngle = -Infinity;
      controls.maxAzimuthAngle = Infinity;
    }

    progressRef.current = 0;
    isTransitioningRef.current = true;
  }, [activeRoom, camera, constellationNodes, reducedMotion, rooms, selectedConstellationNodeId]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (isTransitioningRef.current) {
      const step = Math.min(delta, 0.05) / Math.max(0.2, durationRef.current);
      progressRef.current = Math.min(1, progressRef.current + step);
      const t = easeInOutCubic(progressRef.current);

      camera.position.lerpVectors(startPosRef.current, endPosRef.current, t);
      camera.position.y += Math.sin(Math.PI * t) * arcLiftRef.current;

      controls.target.lerpVectors(startTargetRef.current, endTargetRef.current, t);

      if (camera instanceof THREE.PerspectiveCamera) {
        const fov = THREE.MathUtils.lerp(startFovRef.current, endFovRef.current, t);
        if (Math.abs(camera.fov - fov) > 0.01) {
          camera.fov = fov;
          camera.updateProjectionMatrix();
        }
      }

      if (progressRef.current >= 1) {
        isTransitioningRef.current = false;
        const spec = rooms?.[activeRoom] ?? FALLBACK_SPECS[activeRoom] ?? FALLBACK_SPECS.overview;
        const finalDist = camera.position.distanceTo(controls.target);
        controls.minDistance = Math.min(spec.minDistance, finalDist * 0.85);
        controls.maxDistance = Math.max(spec.maxDistance, finalDist + 1.5);
        controls.minPolarAngle = spec.minPolarAngle;
        controls.maxPolarAngle = spec.maxPolarAngle;
        controls.minAzimuthAngle =
          'minAzimuthAngle' in spec && typeof spec.minAzimuthAngle === 'number'
            ? spec.minAzimuthAngle
            : -Infinity;
        controls.maxAzimuthAngle =
          'maxAzimuthAngle' in spec && typeof spec.maxAzimuthAngle === 'number'
            ? spec.maxAzimuthAngle
            : Infinity;
      }
    }

    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping={!reducedMotion}
      dampingFactor={0.07}
      enablePan={false}
      rotateSpeed={0.68}
      zoomSpeed={0.82}
    />
  );
}
