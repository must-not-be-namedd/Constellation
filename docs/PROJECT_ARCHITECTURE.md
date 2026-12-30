# Project Architecture — Khushi's Digital World

## High-Level Design Principles

1. **Decoupled Content & 3D Renderer:** All portfolio data lives in typed modules under `src/data/` and conforms to `src/types/portfolio.ts`. The 3D scene (`src/scene/`) receives data via props and emits navigation/entity events — it never owns or hides canonical textual content.
2. **Client-Only Dynamic WebGL:** `IslandScene` is dynamically loaded via `next/dynamic(..., { ssr: false })` inside `src/components/world/DigitalWorldShell.tsx`. Server rendering delivers immediate semantic HTML, SEO metadata, and zero hydration mismatch.
3. **Graceful Degradation:** Devices without WebGL, users encountering a `webglcontextlost` event, or visitors opting into 2D mode automatically receive `ArchitecturalFallback` — an interactive SVG/HTML floorplan linking directly to all 6 rooms, the Knowledge Constellation, and dedicated App Router routes.
4. **Procedural Lightweight 3D (`<= 5 MB` Target):** Geometry and PBR materials (herringbone walnut, cream limestone, basalt rock strata, moss, cyan blueprint screen) are synthesized procedurally in Three.js with explicit disposal, avoiding heavy remote `.glb` downloads or disappearing third-party CDNs.

## Layer Breakdown

```text
┌────────────────────────────────────────────────────────────────────┐
│ Next.js App Router (src/app/)                                      │
│  / (DigitalWorldShell) · /about · /experience · /projects          │
│  /engineering · /contact · /sitemap.xml · /robots.txt              │
└───────────────┬───────────────────────────────────┬────────────────┘
                │                                   │
┌───────────────▼────────────────┐   ┌──────────────▼────────────────┐
│ UI Shell & Portfolio Modules   │   │ Dynamic R3F Scene (src/scene) │
│  SiteHeader / SiteFooter       │   │  IslandScene (ErrorBoundary)  │
│  RoomInspectionDrawer          │   │  FloatingIsland + Waterfalls  │
│  ResumeDossierModal            │◄──┤  House + 6 Interior Rooms     │
│  PipelineExplorer              │   │  CameraController (Orbit)     │
│  ArchitecturalFallback (2D)    │   │  Hotspots + Constellation     │
│  ProjectCaseStudyCard          │   │  Procedural PBR Materials     │
└───────────────┬────────────────┘   └──────────────┬────────────────┘
                │                                   │
                └──────────────┬────────────────────┘
                               ▼
┌────────────────────────────────────────────────────────────────────┐
│ Typed Data & Shared Types (src/data/ & src/types/portfolio.ts)     │
│  profile · rooms · education · experience · projects · skills      │
│  constellation (nodes, edges, categories) · pipelineStages         │
└────────────────────────────────────────────────────────────────────┘
```

## Key Technical Decisions

### 1. Spatial Coordinate & Room Authority
`docs/ROOM_INFORMATION_ARCHITECTURE.md` defines the single datum (`Y`-up meters, island plateau `y = 0.0`, unified walnut floor `y = 0.35`, walls `y = 0.35..3.55`, roof fascia `y = 4.15`). Both `src/data/rooms.ts` and `src/scene/**` consume those exact coordinates so camera targets, doorways, pedestals, terminals, pipeline nodes, and wall frames align accurately.

### 2. Three.js Stability Guardrails
- Callback props passed to `IslandScene` (`onSelectRoom`, `onSelectEntity`, `onWebGLContextLost`) are stored in React refs inside WebGL setup effects so state updates never tear down and rebuild the WebGL context.
- Single shadow-casting directional key light paired with hemisphere/ambient fill preserves high visual contrast at responsive frame rates.
- Adaptive DPR (`[1, 1.25]` in low-detail/mobile mode, `[1, 1.75]` on desktop) and proper cleanup/disposal of procedural textures and geometries.
- All quaternion basis constructions preserve right-handedness (`det = +1`).

### 3. Dependency Compatibility Note (`next@14.2.25`)
Dependencies are pinned to mutually compatible versions:
- `next@14.2.25` + `react@18.3.1` + `react-dom@18.3.1`
- `three@0.169.0` + `@react-three/fiber@8.17.10` + `@react-three/drei@9.117.3`

Next.js 14 is retained intentionally because React Three Fiber v8 targets React 18. A future upgrade to Next.js 15/16 + React 19 should be paired simultaneously with `@react-three/fiber` v9 and `@react-three/drei` v10 and re-verified across all 6 rooms and the Knowledge Constellation.

### 4. Technology Stack Alignment & Exclusions
Per project requirements, **Java Spring Boot is completely excluded** from the portfolio. Highlighted application engineering technologies are `Python`, `FastAPI`, `Angular`, `TypeScript`, `Java`, `PostgreSQL`, `MongoDB`, and `Redis`. The Systems & Engineering Lab's 8-stage CI/CD pipeline explicitly discloses that it is an architectural engineering flow rather than asserting every tool ran in a single identical production deployment.

### 5. Backup & Preservation Boundary
The original portfolios (`planet_3d_portfolio/`, `magazine_editorial_edition/`, and workspace root edition) remain untouched and backed up in `portfolio-backups/khushi-original-portfolio-2026-12-27.zip` plus `portfolio-backups/original-git-history.bundle`.
