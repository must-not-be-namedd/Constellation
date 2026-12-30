# Design System — Khushi's Digital World

> **Brand Positioning:** *"A space built through ideas, engineering and innovation."*
> **Visual Direction:** Architectural-realism creative technology studio on a sculpted floating island suspended in deep obsidian space, encircled by an interactive 3D Knowledge Constellation.

---

## 1. Visual Reference Synthesis & Guardrails

This design system synthesizes four architectural and interactive visual directions into a single cohesive 3D web experience:

1. **Floating Studio & Orbital Second-Brain HUD (Reference 1):**
   - Black anodized steel structural mullions and transparent architectural glass walls/roof enclosing a warm, softly lit interior suspended in deep obsidian space (`#06080d`).
   - Minimalist top glassmorphic HUD bar featuring a live keyword search input (`"Search any node by keyword..."`), room/mode switcher pills (`Overview`, `Rooms`, `Constellation`, `Connect`), and a bottom semantic legend bar.
   - Ringed hub nodes and crisp constellation threads radiating outward in 3D space.
2. **Herringbone Walnut Interior & Engineering Craft (Reference 2):**
   - Rich herringbone walnut hardwood flooring (`#8b5a36` / `#6e4528`), floor-to-ceiling walnut shelving with subtle botanical accents, an articulated architectural drafting/model island, dual-monitor dark engineering workstation, and warm `2900K` task lighting pools.
3. **Sculpted Floating Island, Reflection Pool & Twin Water Cascades (Reference 3):**
   - Tapered faceted basalt-and-earth underside (`y < 0`), manicured moss-and-pine landscape plateau (`y = 0`), floating timber entrance steps, a tranquil stone-rimmed reflection pool feeding subtle twin water cascades over the island rim, and delicate spline filaments linking the studio roof frame to orbital knowledge clusters.
4. **Multi-Wing Cutaway Floorplan & Specialized Architectural Rooms (Reference 4):**
   - Cohesive multi-wing architectural pavilion built around a **Central Welcome Foyer** with **open floor-to-ceiling doorways** (`1.8m × 2.7m`, zero closed doors blocking sightlines) and cream-limestone interior partitions (`#f5f0e6` / `#e8dfd1`).
   - Specialized room focal points: a **restrained cyan (`#5ce1e6`) wall-mounted architectural blueprint display** above the curved workstation (`studio`), an **illuminated champagne-amber (`#e2c286`) horizontal projection table** (`lab` 8-stage CI/CD pipeline), **illuminated museum exhibition pedestals** (`experience`), and a **floor-to-ceiling walnut library with brass-lit lectern** (`study`).

### Non-Negotiable Aesthetic & Content Exclusions
- **ZERO cartoon avatars or character dolls** walking around the rooms.
- **ZERO giant fantasy mushrooms**, whimsical fairytale props, or toy robot figurines (all landscape accents are manicured dwarf pines, architectural planters, limestone boulders, cedar decking, and tranquil water).
- **ZERO toy furniture** — every desk, pedestal, bookshelf, projection table, and console uses realistic architectural proportions (`0.75m` desk height, `1.02m` standing projection table, `2.70m` doorway clearance, `0.08m` anodized steel mullions).
- **ZERO neon overload** — lighting is grounded in natural high-altitude daylight/twilight sky fill plus warm `2700K–3000K` architectural interior pools; `#5ce1e6` cyan and `#b8a4ff` lavender appear strictly as calibrated display/telemetry accents.
- **ZERO Java Spring Boot** anywhere in text, badges, pipeline stages, or constellation nodes. Highlighted application stack: **`Python, FastAPI, Angular, TypeScript, Java, PostgreSQL, MongoDB, Redis`**.

---

## 2. Color Tokens

All tokens map directly to `tailwind.config.ts` and Three.js linear/sRGB material colors.

### 2.1 Core Architectural & Cosmic Palette

| Token Group | Token / Tailwind Key | Hex | RGB | Primary Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Obsidian Cosmos** | `obsidian-950` | `#06080d` | `6, 8, 13` | Deep space WebGL background, sky dome zenith, primary page canvas |
| | `obsidian-900` | `#0b0e17` | `11, 14, 23` | HUD glass panel base (`rgba(11, 14, 23, 0.82)`), distant fog horizon |
| | `obsidian-850` | `#111624` | `17, 22, 36` | Drawer cards, modal surfaces, inactive HUD pills, monitor bezels |
| | `obsidian-800` | `#171d2e` | `23, 29, 46` | Elevated interactive card hover states, code/architecture blocks |
| **Anodized Steel** | `steel-900` *(custom)* | `#161a24` | `22, 26, 36` | Structural house columns, roof mullions, window frames, table legs |
| | `steel-700` *(custom)* | `#262d3d` | `38, 45, 61` | Brushed steel chamfers, server/capability bay trims, hardware rails |
| **Warm Walnut** | `walnut-500` | `#8b5a36` | `139, 90, 54` | Herringbone hardwood planks (light grain), desk tops, entrance steps |
| | `walnut-600` | `#6e4528` | `110, 69, 40` | Herringbone hardwood planks (alternating grain), floor-to-ceiling bookshelves |
| | `walnut-700` | `#52321c` | `82, 50, 28` | Walnut shadow reveals, skirting boards, recessed cabinetry |
| **Cream Limestone** | `limestone-100` | `#f5f0e6` | `245, 240, 230` | Primary HUD typography, illuminated interior partition wall faces |
| | `limestone-200` | `#e8dfd1` | `232, 223, 209` | Architectural plinths, interior cutaway wall caps, museum pedestals |
| | `limestone-300` | `#cfc3b0` | `207, 195, 176` | Secondary UI prose, reflection pool coping stones, subtle wall reveals |
| **Champagne Gold** | `champagne-300` | `#f3dfb9` | `243, 223, 185` | Active primary CTA text/highlights, warm lectern & pedestal light strips |
| | `champagne-400` | `#e2c286` | `226, 194, 134` | Primary accent, active room indicator, CI/CD projection table bus, brass inlays |
| | `champagne-500` | `#c9a259` | `201, 162, 89` | Pressed gold borders, certification seals, achievement badges |
| **Restrained Cyan** | `cyanGlow` | `#5ce1e6` | `92, 225, 230` | Studio architectural blueprint wall, active CI/CD packet flow, selection rings |
| **Muted Lavender** | `lavenderGlow` | `#b8a4ff` | `184, 164, 255` | AI/ML research nodes, Constellation cluster threads, secondary metric badges |

### 2.2 Landscape & Semantic Constellation Palette

| Element | Hex | Usage |
| :--- | :--- | :--- |
| **Terrace Moss & Pine Turf** | `#23382a` / `#19291e` | Manicured island top meadow & sculpted pine needles (muted architectural greens, never saturated cartoon green) |
| **Faceted Basalt Underside** | `#1c202b` → `#292320` | Tapered faceted rock cone beneath the island (`y = 0.0` to `-13.5`) |
| **Outdoor Cedar Decking** | `#7a4e31` | Connect Terrace plank decking (`Room 6`) beside the reflection pool |
| **Reflection Pool & Cascades** | `#2b6375` / `#8ce0ea` | Translucent slate-teal water surface & subtle aerated waterfall mist |
| **Constellation — Projects** | `#5ce1e6` | Restrained Cyan cluster nodes |
| **Constellation — Experience** | `#e2c286` | Champagne Gold cluster nodes |
| **Constellation — AI & Research** | `#b8a4ff` | Muted Lavender cluster nodes |
| **Constellation — Cloud & Systems** | `#63b3ed` | Crisp Steel-Azure cluster nodes |
| **Constellation — Certifications** | `#f3dfb9` | Warm Ivory-Gold cluster nodes |
| **Constellation — Education & Honours** | `#6ee7b7` | Soft Sage-Emerald cluster nodes |

### 2.3 UI Surface & Border CSS Variables

```css
:root {
  --surface-glass: rgba(11, 14, 23, 0.80);
  --surface-glass-elevated: rgba(17, 22, 36, 0.88);
  --border-subtle: rgba(245, 240, 230, 0.12);
  --border-champagne: rgba(226, 194, 134, 0.38);
  --border-cyan: rgba(92, 225, 230, 0.42);
  --text-primary: #f5f0e6;
  --text-secondary: #cfc3b0;
  --text-muted: #8e96aa;
}
```

- All HUD text over `--surface-glass` maintains **WCAG AA contrast (`>= 4.5:1` body, `>= 7:1` headings)** using `backdrop-filter: blur(16px)` with solid opaque fallback (`#0b0e17`) when `prefers-reduced-transparency` is active.

---

## 3. Typography System

Loaded via `next/font/google` with `display: 'swap'` and bound to CSS variables `--font-display`, `--font-sans`, and `--font-mono`.

| Role | Family | Weights | Tracking / Line-Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display** (`font-display`) | `Space Grotesk` | `500`, `600`, `700` | `-0.025em` / `1.12` | Studio wordmark, room headers, project titles, hero benchmarks |
| **Prose & UI** (`font-sans`) | `Inter` | `400`, `500`, `600` | `-0.01em` / `1.60` | Bio narratives, 8-part project case studies, button labels, drawers |
| **Technical** (`font-mono`) | `JetBrains Mono` | `400`, `500`, `600` | `+0.04em` / `1.45` | Room numbers (`ROOM 01`), CI/CD stage indices, coordinates, latency/R² metrics, stack pills |

### Responsive Type Scale & Viewport Safety
- **Hero / Room Title:** `clamp(1.5rem, 2.4vw, 2.25rem)` (`Space Grotesk 600`)
- **Section / Drawer Heading:** `clamp(1.125rem, 1.6vw, 1.45rem)` (`Space Grotesk 600`)
- **Body Copy:** `0.9375rem` (`15px`, `Inter 400`, max measure `64ch`)
- **Technical Micro-Label / Pill:** `0.75rem` (`12px`, `JetBrains Mono 500`, uppercase `letter-spacing: 0.08em`)
- **Horizontal Overflow Rule:** Every top-bar HUD group, drawer header, and bottom legend bar MUST wrap or collapse gracefully at `1440px`, `1280px`, `768px`, and `390px` with `max-width: 100vw` and zero horizontal scrollbars.

---

## 4. PBR Material Library (Three.js / React Three Fiber)

All materials must be procedural or canvas-generated in memory (zero heavy external 4K PBR texture downloads) and shared across meshes via memoized material instances to keep draw calls and VRAM minimal.

| Material ID | Three.js Type | Parameters | Architectural Application |
| :--- | :--- | :--- | :--- |
| `matAnodizedSteel` | `MeshStandardMaterial` | `color: '#161a24', metalness: 0.82, roughness: 0.28` | Structural columns (`0.12m × 0.12m`), roof mullions, window frames |
| `matHerringboneWalnut` | `MeshStandardMaterial` | Procedural `512×512` `CanvasTexture` herringbone plank pattern (`#8b5a36`, `#7a4d2d`, `#6e4528`), `roughness: 0.42, metalness: 0.05, bumpScale: 0.008` | Unified interior flooring (`y = 0.35`) across all 5 interior rooms |
| `matWalnutJoinery` | `MeshStandardMaterial` | `color: '#75492b', roughness: 0.38, metalness: 0.06` | Study library shelves, Foyer console, Studio desk & drafting table |
| `matCreamLimestone` | `MeshStandardMaterial` | `color: '#efe8dc', roughness: 0.78, metalness: 0.02` | Interior partition walls (`y = 0.35..3.55`), house plinth, exhibition pedestals |
| `matArchGlassWall` | `MeshPhysicalMaterial` | `color: '#dceeff', transparent: true, opacity: 0.18, roughness: 0.08, metalness: 0.1, ior: 1.48, depthWrite: false` | Exterior perimeter glass walls & sliding terrace portals |
| `matArchGlassRoof` | `MeshPhysicalMaterial` | `color: '#cfe6ff', transparent: true, opacity: 0.10, roughness: 0.06, depthWrite: false` | Transparent roof panels allowing crisp isometric cutaway visibility |
| `matChampagneBrass` | `MeshStandardMaterial` | `color: '#e2c286', metalness: 0.76, roughness: 0.24, emissive: '#e2c286', emissiveIntensity: 0.12` | Pedestal trim inlays, Study lectern frame, Foyer plaque, Lab table bus |
| `matBlueprintHologram` | `MeshBasicMaterial` / `MeshStandardMaterial` | `color: '#0c222b', emissive: '#5ce1e6', emissiveIntensity: 0.75, transparent: true, opacity: 0.92` | Studio North-wall blueprint display & active CI/CD pipeline telemetry |
| `matReflectionWater` | `MeshPhysicalMaterial` | `color: '#2b6375', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.84` | Reflection pool surface (`[5.8, 0.04, 10.2]`) & twin waterfall ribbons |
| `matBasaltUnderside` | `MeshStandardMaterial` | `color: '#1e222d', roughness: 0.92, metalness: 0.08, flatShading: true` | Faceted tapered floating-island rock base (`y < 0`) |

---

## 5. Architectural Lighting & Shadow Specification

The lighting scheme balances **high-altitude natural twilight/daylight** on the exterior glass and limestone with **warm `2800K–3000K` interior pools** on the walnut floors:

1. **Sky & Bounce Fill (`HemisphereLight`):**
   - Sky color `#b9d0ff`, Ground bounce `#5c3f28`, `intensity: 0.65`. Ensures no interior corner crushes to pure black while giving limestone walls cool-to-warm dimensional separation.
2. **Primary Architectural Sun/Moon Key (`DirectionalLight`):**
   - Position `[18, 26, 16]`, color `#fff5e6`, `intensity: 1.35`, `castShadow: true`.
   - Shadow map: `2048×2048` desktop (`1024×1024` mobile), orthographic camera bounds `left/right: ±16, top/bottom: ±16, near: 2, far: 60`, `shadow.bias: -0.0004`, `shadow.normalBias: 0.02`.
3. **Cool Rim Counter-Light (`DirectionalLight`):**
   - Position `[-16, 12, -18]`, color `#6d8cff`, `intensity: 0.38`, `castShadow: false`. Sculpts the faceted basalt island underside and black steel mullions against `#06080d` space.
4. **Interior Warm Architectural Pools (`PointLight` — no shadow maps to protect frame budget):**
   - **Foyer Warm Pool:** `[0.0, 3.4, 0.4]`, `#ffd29d`, `intensity: 1.1, distance: 9, decay: 2`
   - **Study Library & Lectern Pool:** `[-7.2, 3.3, 0.4]`, `#ffca8a`, `intensity: 1.15, distance: 9, decay: 2`
   - **Experience Gallery Wash:** `[7.0, 3.4, -0.2]`, `#ffe0b5`, `intensity: 1.1, distance: 9, decay: 2`
   - **Innovation Studio Workstation & Blueprint Glow:** `[-5.6, 3.3, -6.6]` (`#ffd4a3`, `intensity: 1.0`) + subtle cyan screen wash `[-5.6, 2.2, -9.2]` (`#5ce1e6`, `intensity: 0.45, distance: 5`)
   - **Systems Lab CI/CD Projection Table Pool:** `[5.4, 2.8, -6.4]`, `#ffe1ad`, `intensity: 1.2, distance: 9, decay: 2`
   - **Connect Terrace Bollard Glow:** `[6.8, 1.1, 7.5]`, `#ffc987`, `intensity: 0.75, distance: 7, decay: 2`
5. **Tone Mapping & Color Management:**
   - `THREE.ACESFilmicToneMapping`, `toneMappingExposure: 1.08`, `outputColorSpace: THREE.SRGBColorSpace`.
   - Zero heavy post-processing composer passes required (emissive halo meshes + additive sprite glows simulate soft architectural bloom at `< 0.2 ms` GPU cost).

---

## 6. Performance & Asset Budgets

| Metric | Desktop Target | Mobile Target | Enforcement Strategy |
| :--- | :--- | :--- | :--- |
| **Total Main Scene Payload** | **`<= 5.0 MB`** (target `< 1.5 MB`) | **`<= 5.0 MB`** | 100% procedural architectural geometry + in-memory `CanvasTexture` herringbone/blueprint textures |
| **Frame Rate** | `60 FPS` steady | `45–60 FPS` | Adaptive `dpr={[1, 1.75]}` desktop, `dpr={[1, 1.25]}` mobile |
| **Draw Calls** | `<= 140` | `<= 85` | `THREE.InstancedMesh` for bookshelf volumes, roof mullions, constellation nodes, waterfall particles & pines |
| **Triangle Count** | `<= 110,000` | `<= 75,000` | Clean architectural box/cylinder/extrude primitives; faceted rock cone `<= 400` tris |
| **Shadow-Casting Lights** | `1` (`DirectionalLight`) | `1` (`DirectionalLight`) | Interior `PointLight` pools strictly `castShadow={false}` |
| **WebGL Lifecycle Stability** | Zero scene teardowns | Zero scene teardowns | Store parent React callbacks in `useRef`; never place inline callbacks in WebGL setup dependencies |

---

## 7. Motion, Interaction & Fallback Guidelines

### 7.1 Camera & UI Motion
- **Camera Transitions:** Smooth damped interpolation (`damp3` / exponential lerp, `smoothTime = 0.55s`) along collision-free arcs between `RoomCameraSpec` presets. When moving between opposite wings (e.g., `study` to `terrace`), slightly elevate midpoint `y` (`+1.8m` arc) so the camera glides gracefully above interior partitions without clipping walls.
- **UI Panels & Drawers:** Framer Motion spring/ease (`duration: 0.28s, ease: [0.22, 1, 0.36, 1]`). Panels occupy **at most `34%–38%` of desktop viewport width** (docked right) so the 3D architectural world remains the primary hero experience.
- **3D Hotspots:** Restrained floating pills (`JetBrains Mono` index + `Space Grotesk` label) anchored via `@react-three/drei` `<Html distanceFactor={14} occlude={false}>` or screen-projected markers with `1px` champagne/cyan hairlines.

### 7.2 `prefers-reduced-motion: reduce`
- Automatically detected via `window.matchMedia('(prefers-reduced-motion: reduce)')` plus an explicit HUD user toggle (`Motion: Full / Reduced`).
- When active:
  - Camera transitions snap or quick-fade (`<= 120ms`) directly to target `RoomCameraSpec` coordinates with zero sweeping flight arcs.
  - Continuous idle motions (island micro-float, constellation slow orbit, waterfall particle drift, pipeline pulse packets) pause at a clean static keyframe.
  - Framer Motion drawers switch to opacity fade (`0.15s`) without positional translation.

### 7.3 No-WebGL / Low-Power Architectural Fallback
- Before mounting `<Canvas>`, verify WebGL context availability (`webgl2` or `webgl`). Expose a top-HUD `"2D Editorial Mode"` toggle as well so any visitor or recruiter on restricted hardware can switch freely.
- When WebGL is unavailable or disabled:
  - Render a structured, high-craft **Architectural Dossier Interface** using the exact same Obsidian, Cream Limestone, Warm Walnut, and Champagne Gold tokens.
  - All 6 rooms, all 4 Certifications, all 4 Experience chapters, all 8 Project 8-part case studies, the interactive 8-stage CI/CD Deployment Pipeline diagram, and a searchable/filterable 2D Knowledge Constellation directory remain 100% interactive and URL-routable (`/`, `/about`, `/experience`, `/projects`, `/engineering`, `/contact`).
