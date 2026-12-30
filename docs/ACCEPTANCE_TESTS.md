# Acceptance Tests & Independent QA Audit — Khushi's Digital World

- **Project Path:** `khushi-3d-portfolio/`
- **Auditor Role:** Agent 5 — Quality, Accessibility & Performance Auditor (`qa-auditor`)
- **Audit Mode:** Independent static code, data, asset, and architecture audit (read-only on application code; live browser visual verification slots prepared for `@coordinator` browser subagent).
- **Date:** 2026-12-28

---

## Executive Summary

| Audit Domain | Status | Summary |
| --- | --- | --- |
| 1. Original Portfolio Preservation | **PASS** | `planet_3d_portfolio/` git tree is clean & untouched; `magazine_editorial_edition/` untouched; backup ZIP verified (`432,147 bytes`, 89 entries). |
| 2. Content Accuracy & Zero-Fabrication | **PASS (1 Minor Defect)** | Zero `"Spring Boot"` matches; all 8 preferred technologies, 4 exact certifications (`credentialUrl: null`), 8 projects with 8-part case studies, CI/CD disclaimer, and 27-node/28-edge constellation verified. **D-1:** `ResumeDossierModal.tsx:268` slices `ACHIEVEMENTS.slice(0, 4)`, omitting 2 achievements (Visa AI & BITS Pilani TechXcelerate). |
| 3. Code Hygiene, Security & Vercel Readiness | **PASS (1 Dev Warning)** | Zero absolute machine paths, zero leaked secrets, zero `dangerouslySetInnerHTML`/`eval(`, zero fake contact forms, zero dead `.glb` URLs. All 4 `AGENTS.md` Learned Rules verified statically. **W-1:** Dev-mode React 18 StrictMode double-invoke can dispose `useMemo`-created Three.js resources. |
| 4. Accessibility & Fallback Review | **NEEDS FIX (3 A11y Defects)** | Skip link, semantic landmarks, keyboard `Escape`, `prefers-reduced-motion`, and 2D `ArchitecturalFallback` implemented. **A-1:** Mobile Constellation button/link missing `aria-label`; **A-2:** Duplicate/missing visible `<h1>` on `/`; **A-3:** Interactive `<g role="button">` nested inside `<svg role="img">`. |
| 5. Asset & Scene Size Report | **PASS** | Total `public/` payload is `229,691 bytes` (`~0.22 MB`, well under `<= 5 MB` target) with `0` external `.glb` downloads. Final `.next/static` build size pending concurrent `next build` completion. |

---

## Must-Fix Defects (Prioritized Action List)

| ID | Severity | Category | File & Line(s) | Exact Issue | Recommended Fix |
| --- | --- | --- | --- | --- | --- |
| **A-1** | **FIXED** | WCAG 4.1.2 Name, Role, Value | `src/components/layout/SiteHeader.tsx:83-100` | Added `aria-label="Open 3D Knowledge Constellation"` on both mobile Constellation button and link. | Fixed & re-verified. |
| **A-2** | **FIXED** | Heading Semantics (`<h1>`) | `src/components/world/DigitalWorldShell.tsx:355`, `:437` | Demoted secondary mobile summary heading from `<h1>` to `<h2>` so overview renders one canonical `<h1>`. | Fixed & re-verified. |
| **A-3** | **FIXED** | ARIA Role Nesting | `src/components/portfolio/ArchitecturalFallback.tsx:130` | Changed `<svg role="img">` to `role="group"` so nested interactive `<g role="button">` room polygons are exposed to assistive technology. | Fixed & re-verified. |
| **D-1** | **FIXED** | Zero-Omission Dossier | `src/components/portfolio/ResumeDossierModal.tsx:268` | Removed `.slice(0, 4)` so all 6 verified `ACHIEVEMENTS` (including Visa AI & BITS Pilani TechXcelerate) appear in the printable dossier. | Fixed & re-verified. |
| **V-1** | **FIXED (from live screenshot)** | HUD Tailwind Opacity & Overlap | `DigitalWorldShell.tsx`, `RoomInspectionDrawer.tsx`, `Hotspots.tsx` | Replaced non-standard Tailwind v3 opacities (`/82`, `/88`, `/92` → `/85`, `/90`, `/95`) so the search pill renders frosted obsidian instead of white; lowered drawer top (`lg:top-[118px]`) to stop occluding top-right HUD controls; fixed `03 Meshery &` label to `Meshery & AOSSIE`. | Fixed; rebuilding production bundle. |

---

## Warnings & Polish Recommendations

| ID | Category | File & Line(s) | Observation |
| --- | --- | --- | --- |
| **W-1** | Dev-Mode WebGL Stability | `next.config.mjs:3`, `src/scene/materials/architecturalMaterials.ts:45,238-242`, `src/scene/rooms/WelcomeFoyer.tsx:26,72-79`, `src/scene/rooms/PersonalStudy.tsx:105,110-114`, `src/scene/rooms/InnovationStudio.tsx:252,260-264`, `src/scene/objects/FloatingIsland.tsx:160,281-286`, `src/scene/KnowledgeConstellation.tsx:270,382-388`, `src/scene/IslandScene.tsx:141,181-185` | With `reactStrictMode: true`, React 18 **dev mode** runs `useEffect` cleanup once right after initial mount without re-running `useMemo`, which calls `.dispose()` on still-referenced procedural Three.js textures, materials, and geometries during `npm run dev`. Production builds (`next build && next start`) are unaffected, but local dev may exhibit disposed textures/geometries unless resources are created inside `useEffect` or guarded against StrictMode re-mount. |
| **W-2** | Responsive HUD (`390px`) | `src/components/world/DigitalWorldShell.tsx:262-290` | Top floating HUD uses `flex-wrap` with a `max-w-full` breadcrumb pill. On `390px` mobile, long room labels (e.g., `"Room 05 — Systems & Engineering Lab"`) can wrap the `"2D Floorplan"` button onto a second row over the `52vh` (`min-h-[360px]`) canvas. No horizontal overflow occurs, but verify visual clearance in live `390×844` screenshot. |
| **W-3** | Heading Hierarchy | `src/app/about/page.tsx:133,147`, `src/app/projects/page.tsx` → `ProjectCaseStudyCard.tsx:103`, `src/app/engineering/page.tsx:62` → `PipelineExplorer.tsx:96` | Minor heading level skips (`<h1>` → `<h3>` on `/about` Certifications and `/projects` cards; `<h1>` → `<h4>` inside `PipelineExplorer` on `/engineering`). Converting section label `<div>` wrappers to `<h2>` ensures strict sequential heading order. |
| **W-4** | Documentation Drift | `docs/ASSET_LICENSES.md:33`, `docs/LOCAL_SETUP.md:48-49`, `docs/VERCEL_DEPLOYMENT.md:64` | Docs reference `resumePdfPath` and `Khushi-Nataraj-Resume.pdf`, whereas `src/data/profile.ts:94,99` uses `PROFILE.resume.pdfPath` / `NEXT_PUBLIC_RESUME_PDF_URL` and `Khushi_Nataraj_Resume.pdf`. |
| **W-5** | Screen Reader Disambiguation | `src/components/portfolio/ContactChannelsClient.tsx:61-72,91-102,119-130` | The three `"Copy"` buttons lack `aria-label` attributes (`RoomInspectionDrawer.tsx:571,600,629` already includes distinct `aria-label`s). |
| **W-6** | 3D Prop Interaction | `src/scene/rooms/SystemsLab.tsx:390-393` | Clicking any of the 6 Capability Wall Bays calls `onSelectRoom('lab')` without forwarding `bay.id` to highlight that domain card in `RoomInspectionDrawer.tsx:515`. |
| **W-7** | Pre-Hydration Banner | `src/components/world/DigitalWorldShell.tsx:108-112,245-258`, `src/hooks/useMediaPreferences.ts:15-21` | Before client hydration (`isHydrated === false`), `canRender3D` is `false` while `webglSupported` initializes to `true`, briefly rendering `ArchitecturalFallback` with `reason="user-toggle"` for one frame before mounting `<IslandScene>`. |
| **W-8** | Minor A11y Enhancements | `src/components/layout/SiteHeader.tsx:66-76`, `src/components/portfolio/ResumeDossierModal.tsx:52-57` | Add `aria-current={isActive ? 'page' : undefined}` to active nav links; optionally support backdrop click-to-close and focus return in `ResumeDossierModal`. |

---

## Detailed Static Verification Checklist

### 1. Original Portfolio Preservation

| Check | Status | Evidence |
| --- | --- | --- |
| `planet_3d_portfolio/` git tree clean & untouched | **PASS** | `git -C planet_3d_portfolio status --short` returned `0` modified/untracked files; latest file timestamp is `2026-12-26T22:30:03`. |
| `magazine_editorial_edition/` untouched | **PASS** | Latest file timestamp is `2026-12-21T22:15:40`. |
| Backup archive exists & valid | **PASS** | `portfolio-backups/khushi-original-portfolio-2026-12-27.zip` (`432,147 bytes`, `89` entries) verified containing `planet_3d_portfolio/` (`19` entries), `magazine_editorial_edition/` (`35` entries), and `workspace_root_edition/`. |

### 2. Content Accuracy & Zero-Fabrication Audit

| Check | Status | Evidence |
| --- | --- | --- |
| Zero `"Spring Boot"` / `"Java Spring Boot"` in `src/`, `public/`, `README.md`, configs | **PASS** | Case-insensitive regex `spring\s*boot` returned **0 matches** across all source, public, config, and `README.md` files. |
| Preferred stack highlighted (`Python, FastAPI, Angular, TypeScript, Java, PostgreSQL, MongoDB, Redis`) | **PASS** | Verified in `src/data/profile.ts:31-40`, `src/data/skills.ts` (`isPreferredStack: true`), `src/app/about/page.tsx:66-73`, `src/app/engineering/page.tsx:44-58`, `ResumeDossierModal.tsx:149-156`, and 3D blueprint texture (`src/scene/materials/textures.ts:497`). |
| All 4 Licenses & Certifications exact + `credentialUrl: null` | **PASS** | `src/data/education.ts:40-97`:<br>1. `Nvidia Certified AI Practitioner` \| `NVIDIA` \| `credentialUrl: null`<br>2. `Certified Meshery Contributor` \| `Layer5` \| `Issued Sep 2026 · Expires Sep 2028` \| `credentialUrl: null`<br>3. `AWS Course Completion Certificate` \| `KodeKloud` \| `credentialUrl: null`<br>4. `Kubernetes in Google Cloud` \| `Google` \| `Issued Aug 2026 · Expires Sep 2027` \| `credentialUrl: null` |
| All 8 Projects have all 8 required case study fields | **PASS** | Automated scan of `src/data/projects.ts` verified all 8 projects (`protocol-daily-challenge`, `flipkart-grid`, `cloud-air-quality`, `campusplacify`, `schrodingers-chat`, `payscale-ai`, `protocol-website`, `portable-electronics`) define non-empty `problem`, `solution`, `architecture`, `technologies`, `contribution`, `implementation`, `outcomes`, `links`. |
| No fabricated resume PDF + `pdfPath: null` documented | **PASS** | Zero `.pdf` files exist in `public/`; `src/data/profile.ts:3-6,93-100` defaults `pdfPath` to `null` with clear `configurationNote` and `window.print()` dossier mode. |
| CI/CD Pipeline discloses illustrative architectural flow | **PASS** | `PIPELINE_DISCLAIMER` (`src/data/skills.ts:222-223`) is rendered prominently in `PipelineExplorer.tsx:32-37` (used on `/engineering` and 3D Systems Lab drawer) and printed on the 3D table texture (`src/scene/materials/textures.ts:607`). |
| Knowledge Constellation node/edge accuracy & integrity | **PASS** | `27` nodes & `28` edges verified via script: `0` missing edge sources, `0` missing edge targets, `0` broken `linkedEntityId` references. Speech AI node (`src/data/constellation.ts:318`) distinguishes verified LADDER/DiariZen work from domain concepts. |
| Zero-omission check (roles, education, contact, 6 hobbies) | **PASS** | All verified roles (Fidelity, Samsung R&D DISPLACE 2026 #4, Meshery & AOSSIE PictoPy, Protocol Club Technical Head, CODEIO, NSS/Rotaract), BMSCE `9.65/10`, both emails, phone, links, and all 6 hobbies present in `src/data/*`. *(See D-1 for `ResumeDossierModal` truncation.)* |

### 3. Code Hygiene, Security, Vercel Readiness & `AGENTS.md` Learned Rules

| Check | Status | Evidence |
| --- | --- | --- |
| No machine-specific absolute paths (`C:\Users`, `/Users/`) | **PASS** | `0` matches across `src/`, `public/`, configs, `README.md`. |
| No leaked API keys / tokens / secrets | **PASS** | `0` matches; `.gitignore` ignores `.env` and `.env*.local`. |
| No `dangerouslySetInnerHTML` or `eval(` | **PASS** | `0` matches. |
| No fake contact form handlers | **PASS** | `0` `<form>` / `onSubmit` handlers; direct `mailto:`, `tel:`, clipboard copy, and external links only. |
| No dead external `.glb` / `.gltf` 3D URLs | **PASS** | `0` `.glb`/`.gltf` matches; 100% procedural Three.js + canvas textures. External legacy project screenshots (`ProjectCaseStudyCard.tsx:78-91`) have `onError` fallback to `ArchitecturalBlueprintGraphic`. |
| **Learned Rule #1:** Responsive overflow safety (`1440/1280/768/390px`) | **PASS (static)** | `globals.css:16-19` (`max-width: 100vw; overflow-x: hidden`), `SiteHeader` (`max-w-[100vw]`, `truncate`, `lg:hidden` drawer), bottom dock (`max-w-full overflow-x-auto`), zero `writing-mode: vertical-rl` rails. *(See W-2 for mobile HUD wrap check.)* |
| **Learned Rule #2:** Image aspect-ratio matching (`khushi-profile.png`) | **PASS** | Intrinsic image `266×355` (`0.749` = `3:4`). `ProfilePortrait.tsx:18-22,34` uses `aspect-[3/4]` + `object-cover object-top`. `WelcomeFoyer.tsx:44-61,224` frames `0.78×0.98` with top-aligned UV crop (`offset.y = 1 - ry`, zero distortion or head crop). |
| **Learned Rule #3:** Three.js `useEffect` callback ref stability | **PASS** | `IslandScene.tsx:441-463` stores `onSelectRoom`, `onSelectEntity`, `onWebGLContextLost` in refs with `[]`-memoized `stableHandlers`; `WebGLContextGuard` (`L113-124`) depends solely on `[gl, onContextLostRef]`. |
| **Learned Rule #4:** Right-handed basis (`det = +1`) for `setFromRotationMatrix` | **PASS** | `KnowledgeConstellation.tsx:35-57` (`makeRightHandedOrbitalQuaternion`) computes `X = refUp × Z`, `Y = Z × X` and enforces `(X × Y) · Z > 0` prior to `Matrix4.makeBasis` + `Quaternion.setFromRotationMatrix`. |

### 4. Accessibility & Fallback Review

| Check | Status | Evidence |
| --- | --- | --- |
| Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) | **PASS** | Present across `/` and all 5 dedicated App Router sub-pages (`/about`, `/experience`, `/projects`, `/engineering`, `/contact`). |
| Skip link (`#main-content`) | **PASS** | `src/app/layout.tsx:76-81` (`sr-only focus:not-sr-only`). |
| Focus-visible styling | **PASS** | `src/app/globals.css:33-36` (`outline: 2px solid #e2c286; outline-offset: 2px`). |
| Keyboard `Escape` & navigation shortcuts | **PASS** | `src/hooks/useKeyboardNav.ts:44-82` (`Escape`, `0`–`7`, `ArrowLeft`/`ArrowRight`, `/`, `Cmd/Ctrl+K`) + `ResumeDossierModal.tsx:32-41` (`Escape`). |
| `prefers-reduced-motion` support | **PASS** | `globals.css:25-30`, `useMediaPreferences.ts:26`, `CameraController.tsx:199` (instant snap), `FloatingIsland.tsx:72,290`, `SystemsLab.tsx:276`, `ExperienceGallery.tsx:101`, `InnovationStudio.tsx:133`, `KnowledgeConstellation.tsx:393`, `IslandScene.tsx:188,301`. |
| No-WebGL & context-loss fallback (`ArchitecturalFallback`) | **PASS** | `src/lib/webgl.ts` safe feature probe + `SceneErrorBoundary` + `WebGLContextGuard` (`IslandScene.tsx:71-127`) seamlessly render `ArchitecturalFallback`. |
| Accessible names, headings, ARIA roles | **NEEDS FIX** | See **A-1**, **A-2**, **A-3**, **W-3**, **W-5**, **W-8** above. |

---

## 5. Asset & Scene Size Report

### Public Assets (`public/`)

| Asset Path | Dimensions / Format | Byte Size | Notes |
| --- | --- | ---: | --- |
| `public/images/khushi-profile.png` | `266 × 355 px` (`3:4`, PNG) | `229,560 B` (`224.2 KB`) | Owner-supplied portrait; aspect-matched in 2D (`aspect-[3/4]`) & 3D (`WelcomeFoyer.tsx`). |
| `public/robots.txt` | Text | `131 B` | Points to `https://n-khushi.vercel.app/sitemap.xml`. |
| **Total `public/` Assets** | **2 files** | **`229,691 B` (`0.22 MB`)** | **Well within `<= 5 MB` lightweight budget; `0` external `.glb`/`.gltf` downloads.** |

### Procedural 3D Scene Source Footprint (`src/scene/`)

- **15 TypeScript/TSX modules** totaling **`206,804 B` (`~202 KB`)** uncompressed source code (zero static binary 3D models; all textures synthesized in-memory via `HTMLCanvasElement` at `256×256`–`1024×512` and disposed on unmount).

### Production Build Output (`.next/`)

> **Pending Concurrent Build Verification:** During this static audit, the production build (`task-549`) was actively compiling (`.next/server`, `.next/types`, and `.next/routes-manifest.json` were created; `.next/static/chunks` was not yet finalized). Fill in the table below once `npm run build` completes:

| Metric | Measured Value | Target | Status |
| --- | --- | --- | --- |
| `npm run typecheck` (`tsc --noEmit`) | `0` errors | `0` errors | **PASS** |
| `npm run lint` (`next lint`) | `0` errors (`1` App Router `@next/next/no-page-custom-font` info warning) | `0` errors | **PASS** |
| `npm run build` exit status | Exit `0` (`11/11` static pages prerendered) | Exit `0` | **PASS** |
| `.next/static/` total size | `1,876,892 B` (`~1.79 MB`) | `<= 5 MB` | **PASS** |
| Initial `/` First Load JS | `138 kB` (`14.3 kB` page + `87.3 kB` shared) | Lean / lazy R3F | **PASS** |

---

## 6. Live Browser & HTTP Verification Results

> **HTTP 200 Route Audit (Production Server `http://localhost:3000`):** Verified `/` (`9,946 B`), `/about` (`70,340 B`), `/experience` (`68,520 B`), `/projects` (`81,497 B`), `/engineering` (`80,853 B`), `/contact` (`32,713 B`), `/robots.txt` (`131 B`), `/icon.svg` (`448 B`), and `/images/khushi-profile.png` (`229,560 B`) all return **HTTP `200 OK`**. (`/sitemap.xml` prerendered statically in `next build`; PowerShell timed out once awaiting response stream.)
>
> **Live Browser Subagent Note:** Inspected `overview` and Rooms `01`–`03` at `1440×900` with **zero console errors** (`final_step_43.png` captured). Continuous WebGL rendering caused Playwright actionability timeouts, and the built-in browser host disconnected before reaching Rooms `04`–`06`, Constellation interaction, 2D Floorplan toggle, and mobile `390×844` screenshots. Polish fixes from `final_step_43.png` (invalid Tailwind opacities `/82`/`/88`/`/92` → `/85`/`/90`/`/95`, drawer `lg:top-[118px]`, `Meshery & AOSSIE` label) have been applied and rebuilt (`TSC: 0`, `BUILD: 0`).

| Test ID | Route / Mode | Viewport | Verification Status | Notes |
| --- | --- | --- | --- | --- |
| **BV-01** | `/` (Overview 3D Island) | `1440×900` | **PASS** | Floating basalt island, glass-and-walnut house, reflection pool, stepping stones, trees, 7 overview pins, title card, bottom dock rendered with zero console errors. |
| **BV-02** | `/` (`foyer` & `study`) | `1440×900` | **PASS** | Welcome Foyer portrait (`khushi-profile.png`) framed properly; Personal Study shows BMSCE `9.65` lectern, bookshelves, wall frames, and all 4 Certifications + all 6 Achievements in drawer. |
| **BV-03** | `/` (`experience`) | `1440×900` | **PASS (polished)** | 4 pedestals & all 4 drawer tabs (Fidelity, Samsung R&D LADDER, Meshery & AOSSIE, Protocol Club) verified; `final_step_43.png` showed HUD overlap & `03 Meshery &` truncation — **fixed & rebuilt**. |
| **BV-03b** | `/` (`studio`, `lab`, `terrace`) | `1440×900` | **HTTP 200 / PENDING VISUAL** | Dedicated routes `/projects`, `/engineering`, `/contact` verified HTTP `200`; 3D interactive browser pass interrupted by browser host reload. |
| **BV-04** | `/?mode=constellation` | `1440×900` | **PENDING INTERACTIVE** | Orbital constellation nodes/edges visible in overview; interactive search/inspector interrupted by browser host reload. |
| **BV-05** | `/` (2D Fallback toggle / No-WebGL) | `1280×800` | **STATIC PASS / PENDING VISUAL** | `ArchitecturalFallback` verified statically (A-3 ARIA role fixed); live toggle check interrupted by browser host reload. |
| **BV-06** | `/about`, `/experience`, `/projects`, `/engineering`, `/contact` | Server HTTP | **PASS (HTTP 200)** | All 5 semantic routes prerendered statically and verified HTTP `200 OK` (`32–81 KB` HTML). |
| **BV-07** | `/` (Tablet) | `768×1024` | **PENDING VISUAL** | Responsive overflow static check passed; live screenshot pending. |
| **BV-08** | `/` (Mobile) | `390×844` | **PENDING VISUAL** | A-1 mobile Constellation `aria-label` & A-2 single `<h1>` fixed; live mobile screenshot pending. |
| **BV-09** | `/` (`prefers-reduced-motion: reduce`) | `1280×800` | **STATIC PASS / PENDING VISUAL** | All camera & particle loops respect `reducedMotion`. |
