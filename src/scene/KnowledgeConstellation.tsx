import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type {
  ConstellationCategoryMeta,
  ConstellationEdge,
  ConstellationNode,
  RoomId,
} from '@/types/portfolio';

export interface KnowledgeConstellationProps {
  activeRoom: RoomId;
  categories: ConstellationCategoryMeta[];
  nodes: ConstellationNode[];
  edges: ConstellationEdge[];
  selectedNodeId?: string | null;
  highlightedNodeIds?: string[];
  isConstellationActive?: boolean;
  reducedMotion?: boolean;
  lowDetail?: boolean;
  onSelectRoom: (room: RoomId) => void;
  onSelectEntity?: (
    kind: 'project' | 'experience' | 'certification' | 'pipeline' | 'constellation' | 'education',
    id: string
  ) => void;
}

const CONSTELLATION_CENTER = new THREE.Vector3(0.0, 3.2, -1.5);

/**
 * Computes a guaranteed right-handed orthonormal basis (`det = +1`, `X x Y = +Z`)
 * before calling `Quaternion.setFromRotationMatrix`, obeying AGENTS.md Learned Rule #4.
 */
function makeRightHandedOrbitalQuaternion(nodePosition: [number, number, number]): THREE.Quaternion {
  const pos = new THREE.Vector3(...nodePosition);
  const zAxis = pos.sub(CONSTELLATION_CENTER);
  if (zAxis.lengthSq() < 1e-6) {
    zAxis.set(0, 1, 0);
  } else {
    zAxis.normalize();
  }

  const refUp =
    Math.abs(zAxis.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const xAxis = new THREE.Vector3().crossVectors(refUp, zAxis).normalize();
  const yAxis = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();

  // Explicit right-handedness check: det = (X x Y) . Z must equal +1
  const crossXY = new THREE.Vector3().crossVectors(xAxis, yAxis);
  if (crossXY.dot(zAxis) < 0) {
    xAxis.negate();
  }

  const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
  return new THREE.Quaternion().setFromRotationMatrix(basis);
}

function OrbitalConstellationNode({
  node,
  presence,
  isConstellationMode,
  isSelected,
  isMatch,
  isNeighbor,
  hasActiveFilter,
  lowDetail,
  onHoverChange,
  onSelect,
}: {
  node: ConstellationNode;
  presence: number;
  isConstellationMode: boolean;
  isSelected: boolean;
  isMatch: boolean;
  isNeighbor: boolean;
  hasActiveFilter: boolean;
  lowDetail?: boolean;
  onHoverChange: (id: string | null) => void;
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

  const ringQuaternion = useMemo(
    () => makeRightHandedOrbitalQuaternion(node.position),
    [node.position]
  );

  const radius = 0.16 + node.weight * 0.065;
  const showRing = Boolean(node.hasOrbitalRing || node.weight >= 4);

  let dimFactor = 1.0;
  if (hasActiveFilter) {
    if (isMatch || isSelected || hovered) {
      dimFactor = 1.0;
    } else if (isNeighbor) {
      dimFactor = 0.55;
    } else {
      dimFactor = 0.15;
    }
  }

  const effectiveOpacity = THREE.MathUtils.clamp(presence * dimFactor, 0.06, 1.0);
  const emphasized = isSelected || hovered || (hasActiveFilter && isMatch);

  // Show crisp floating label in constellation mode on hub nodes (weight >= 4), hovered, selected, or search-matched nodes
  const showLabel =
    isConstellationMode &&
    (hovered ||
      isSelected ||
      (hasActiveFilter && isMatch) ||
      (!hasActiveFilter && (lowDetail ? node.weight >= 5 : node.weight >= 4)));

  return (
    <group position={node.position}>
      {/* Core Illuminated Orbital Sphere */}
      <mesh
        scale={emphasized ? 1.22 : 1.0}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHoverChange(node.id);
        }}
        onPointerOut={() => {
          setHovered(false);
          onHoverChange(null);
        }}
      >
        <sphereGeometry args={[radius, lowDetail ? 12 : 18, lowDetail ? 12 : 18]} />
        <meshStandardMaterial
          color={node.accentHex}
          emissive={node.accentHex}
          emissiveIntensity={emphasized ? 1.15 : 0.65 * dimFactor}
          roughness={0.22}
          metalness={0.18}
          transparent
          opacity={effectiveOpacity}
        />
      </mesh>

      {/* Soft Outer Atmospheric Halo */}
      {(emphasized || node.weight >= 4) && (
        <mesh scale={emphasized ? 1.95 : 1.55} raycast={() => null}>
          <sphereGeometry args={[radius, 12, 12]} />
          <meshBasicMaterial
            color={node.accentHex}
            transparent
            opacity={effectiveOpacity * (emphasized ? 0.24 : 0.12)}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Right-Handed Orbital Hub Ring */}
      {showRing && (
        <mesh quaternion={ringQuaternion} raycast={() => null}>
          <ringGeometry args={[radius * 1.55, radius * 1.72, 36]} />
          <meshBasicMaterial
            color={node.accentHex}
            transparent
            opacity={effectiveOpacity * (emphasized ? 0.88 : 0.52)}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Crisp Non-Cluttered Orbital Pill Label */}
      {showLabel && (
        <Html
          position={[0, radius + 0.42, 0]}
          center
          zIndexRange={[11, 0]}
          style={{ pointerEvents: 'none' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            style={{
              pointerEvents: 'auto',
              borderColor: emphasized ? node.accentHex : 'rgba(245, 240, 230, 0.18)',
            }}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-full border bg-obsidian-950/90 px-2.5 py-1 text-[11px] text-limestone-100 backdrop-blur-md transition-transform duration-150 hover:scale-105"
          >
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: node.accentHex }}
            />
            <span className="font-display font-medium tracking-tight">
              {node.shortLabel || node.label}
            </span>
          </button>
        </Html>
      )}
    </group>
  );
}

/**
 * Signature 3D Knowledge Constellation (`R: 14.5m..26.0m`).
 * Connects AI Research, Cloud & DevOps, System Design, Projects, Experience, Certifications,
 * and Education back to the glass studio house roof fascia (`y = 4.15`) via curved spline filaments.
 * Recedes gently when exploring interior rooms; illuminates dramatically in `constellation` mode.
 */
export function KnowledgeConstellation({
  activeRoom,
  categories,
  nodes,
  edges,
  selectedNodeId,
  highlightedNodeIds,
  isConstellationActive = false,
  reducedMotion = false,
  lowDetail = false,
  onSelectRoom,
  onSelectEntity,
}: KnowledgeConstellationProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const isConstellationMode = isConstellationActive || activeRoom === 'constellation';
  const targetPresence = isConstellationMode
    ? 1.0
    : activeRoom === 'overview'
      ? 0.44
      : 0.14;

  // Determine whether a search/category highlight subset is active
  const { hasActiveFilter, matchSet, neighborSet } = useMemo(() => {
    const activeFilter =
      Array.isArray(highlightedNodeIds) &&
      highlightedNodeIds.length > 0 &&
      highlightedNodeIds.length < nodes.length;

    const mSet = new Set<string>(activeFilter ? highlightedNodeIds : []);
    if (selectedNodeId) mSet.add(selectedNodeId);
    if (hoveredNodeId) mSet.add(hoveredNodeId);

    const nSet = new Set<string>();
    if (mSet.size > 0) {
      for (const edge of edges) {
        if (mSet.has(edge.source)) nSet.add(edge.target);
        if (mSet.has(edge.target)) nSet.add(edge.source);
      }
    }

    return {
      hasActiveFilter: activeFilter,
      matchSet: mSet,
      neighborSet: nSet,
    };
  }, [edges, highlightedNodeIds, hoveredNodeId, nodes.length, selectedNodeId]);

  // 1. Batched Roof-to-Hub Anchor Splines (y = 4.15 steel roof fascia -> orbital cluster hubs)
  const roofFilamentGeometry = useMemo(() => {
    const positions: number[] = [];
    const colors: number[] = [];
    const tmpColor = new THREE.Color();

    const nodeByCategory = new Map<string, THREE.Vector3>();
    for (const n of nodes) {
      if (!nodeByCategory.has(n.category) || n.weight >= 5) {
        nodeByCategory.set(n.category, new THREE.Vector3(...n.position));
      }
    }

    for (const cat of categories) {
      const start = new THREE.Vector3(...cat.roofAnchorPosition);
      const end = nodeByCategory.get(cat.id) ?? new THREE.Vector3(...cat.hubPosition);
      const mid = start.clone().lerp(end, 0.48);
      mid.y += 2.6;

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const pts = curve.getPoints(lowDetail ? 12 : 20);
      tmpColor.set(cat.accentHex);

      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        colors.push(tmpColor.r, tmpColor.g, tmpColor.b, tmpColor.r, tmpColor.g, tmpColor.b);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    return geo;
  }, [categories, lowDetail, nodes]);

  // 2. Batched Curved Inter-Node Filaments (base graph + emphasized active filaments)
  const { baseEdgeGeometry, activeEdgeGeometry } = useMemo(() => {
    const nodeMap = new Map<string, ConstellationNode>();
    for (const n of nodes) {
      nodeMap.set(n.id, n);
    }

    const basePos: number[] = [];
    const baseCol: number[] = [];
    const actPos: number[] = [];
    const actCol: number[] = [];

    const colA = new THREE.Color();
    const colB = new THREE.Color();
    const segs = lowDetail ? 8 : 14;

    for (const edge of edges) {
      const src = nodeMap.get(edge.source);
      const tgt = nodeMap.get(edge.target);
      if (!src || !tgt) continue;

      const p0 = new THREE.Vector3(...src.position);
      const p2 = new THREE.Vector3(...tgt.position);
      const mid = p0.clone().add(p2).multiplyScalar(0.5);

      // Bow curve radially outward from constellation center so filaments never intersect the house
      const outward = mid.clone().sub(CONSTELLATION_CENTER);
      if (outward.lengthSq() > 0.01) {
        outward.normalize();
        mid.addScaledVector(outward, 1.8);
      }
      mid.y += 0.6;

      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
      const pts = curve.getPoints(segs);

      colA.set(src.accentHex);
      colB.set(tgt.accentHex);

      const isEmphasized =
        (selectedNodeId && (edge.source === selectedNodeId || edge.target === selectedNodeId)) ||
        (hoveredNodeId && (edge.source === hoveredNodeId || edge.target === hoveredNodeId)) ||
        (hasActiveFilter && matchSet.has(edge.source) && matchSet.has(edge.target));

      const targetPos = isEmphasized ? actPos : basePos;
      const targetCol = isEmphasized ? actCol : baseCol;

      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const t0 = i / segs;
        const t1 = (i + 1) / segs;

        targetPos.push(a.x, a.y, a.z, b.x, b.y, b.z);
        targetCol.push(
          THREE.MathUtils.lerp(colA.r, colB.r, t0),
          THREE.MathUtils.lerp(colA.g, colB.g, t0),
          THREE.MathUtils.lerp(colA.b, colB.b, t0),
          THREE.MathUtils.lerp(colA.r, colB.r, t1),
          THREE.MathUtils.lerp(colA.g, colB.g, t1),
          THREE.MathUtils.lerp(colA.b, colB.b, t1)
        );
      }
    }

    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.Float32BufferAttribute(basePos, 3));
    bGeo.setAttribute('color', new THREE.Float32BufferAttribute(baseCol, 3));

    const aGeo = new THREE.BufferGeometry();
    aGeo.setAttribute('position', new THREE.Float32BufferAttribute(actPos, 3));
    aGeo.setAttribute('color', new THREE.Float32BufferAttribute(actCol, 3));

    return { baseEdgeGeometry: bGeo, activeEdgeGeometry: aGeo };
  }, [edges, hasActiveFilter, hoveredNodeId, lowDetail, matchSet, nodes, selectedNodeId]);

  useEffect(() => {
    return () => {
      roofFilamentGeometry.dispose();
      baseEdgeGeometry.dispose();
      activeEdgeGeometry.dispose();
    };
  }, [activeEdgeGeometry, baseEdgeGeometry, roofFilamentGeometry]);

  // Glacial ambient breathing when motion is enabled (strictly zero rotation drift on roof-anchored nodes when inside rooms)
  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    if (reducedMotion || !isConstellationMode) {
      groupRef.current.position.y = 0;
      return;
    }
    groupRef.current.position.y = Math.sin(clock.getElapsedTime() * 0.45) * 0.08;
  });

  if (nodes.length === 0) return null;

  const baseFilamentOpacity =
    targetPresence * (hasActiveFilter ? 0.12 : isConstellationMode ? 0.34 : 0.24);

  return (
    <group ref={groupRef} name="knowledge-constellation">
      {/* Subtle Spline Threads Anchored to Studio Steel Roof Fascia (y = 4.15) */}
      <lineSegments geometry={roofFilamentGeometry} raycast={() => null}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={targetPresence * (isConstellationMode ? 0.32 : 0.18)}
          depthWrite={false}
        />
      </lineSegments>

      {/* Base Orbital Constellation Edge Filaments */}
      <lineSegments geometry={baseEdgeGeometry} raycast={() => null}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={baseFilamentOpacity}
          depthWrite={false}
        />
      </lineSegments>

      {/* Highlighted / Selected / Hovered Active Edge Filaments */}
      <lineSegments geometry={activeEdgeGeometry} raycast={() => null}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={Math.min(1, targetPresence * 0.92)}
          depthWrite={false}
        />
      </lineSegments>

      {/* Interactive Orbital Nodes */}
      {nodes.map((node) => (
        <OrbitalConstellationNode
          key={node.id}
          node={node}
          presence={targetPresence}
          isConstellationMode={isConstellationMode}
          isSelected={selectedNodeId === node.id}
          isMatch={matchSet.has(node.id)}
          isNeighbor={neighborSet.has(node.id)}
          hasActiveFilter={hasActiveFilter}
          lowDetail={lowDetail}
          onHoverChange={setHoveredNodeId}
          onSelect={() => {
            if (!isConstellationMode) {
              onSelectRoom('constellation');
            }
            onSelectEntity?.('constellation', node.id);
          }}
        />
      ))}
    </group>
  );
}
