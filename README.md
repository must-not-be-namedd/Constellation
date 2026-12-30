# Khushi's Digital World — 3D Architectural Portfolio

> *"A space built through ideas, engineering and innovation."*

An interactive 3D architectural portfolio website for **Khushi Nataraj** — Computer Science Engineering student at B.M.S. College of Engineering (`CGPA 9.65/10`), Software Engineering Intern at Fidelity Investments, Samsung R&D Institute India AI/ML Research Intern, and Open Source Contributor (Meshery & AOSSIE).

Built around **one cohesive modern glass, warm walnut, and cream-limestone studio house** resting on a **floating landscaped island** encircled by an interactive **3D Knowledge Constellation**. Every room, case study, skill zone, and contact link is also directly accessible via dedicated semantic Next.js routes without requiring 3D interaction or WebGL.

---

## Features & Spatial Structure

- **Overview (`/`):** Isometric three-quarter floating island with faceted basalt base, reflection pond, twin cascading waterfalls, architectural pine perimeter, and transparent steel-mullioned studio house.
- **Room 1 — Welcome Foyer (`/?room=foyer`):** Khushi Nataraj intro, portrait frame (`/images/khushi-profile.png`), key verified metrics, quick room navigation, and printable resume dossier trigger.
- **Room 2 — Personal Study (`/about`):** About Me, BMSCE education (`CGPA 9.65/10`, expected Aug 2027), **4 Licenses & Certifications** (NVIDIA, Layer5 Meshery, KodeKloud AWS, Google Cloud Kubernetes), achievements, and interests.
- **Room 3 — Experience Gallery (`/experience`):** Exhibition pedestals and detail views for Fidelity Investments, Samsung R&D Institute India (LADDER / DISPLACE 2026 — 4th globally), Meshery & AOSSIE (`PictoPy`), Protocol Club BMSCE, CODEIO, and NSS/Rotaract.
- **Room 4 — Innovation Studio (`/projects`):** Interactive workstation displays for all **8 verified projects**, each opening a full **8-part case study** (*Problem, Solution, Architecture, Technologies, Contribution, Implementation, Outcomes, Links*).
- **Room 5 — Systems & Engineering Lab (`/engineering`):** 6 technical capability zones highlighting preferred technologies (`Python, FastAPI, Angular, TypeScript, Java, PostgreSQL, MongoDB, Redis`) plus an explorable **8-stage illustrative CI/CD deployment pipeline** (`Source code → Git/GitHub → Jenkins CI → Build & test → Docker image → JFrog Artifactory → Kubernetes → Cloud deployment`).
- **Room 6 — Connect Terrace (`/contact`):** Calm cedar deck by the reflection pond with working `mailto:` links (`khushinataraj@gmail.com`, `khushinataraj.cs23@bmsce.ac.in`), phone, LinkedIn, GitHub, legacy portfolio link, and resume configuration note.
- **Signature Mode — 3D Knowledge Constellation (`/?mode=constellation`):** Searchable, filterable orbital 3D node-and-edge graph connecting AI Research, AI Engineering, Cloud & DevOps, System Design, projects, experiences, and certifications.

---

## Tech Stack

- **Framework:** Next.js `14.2.25` (App Router)
- **UI & Language:** React `18.3.1`, TypeScript `5.7.3`, Tailwind CSS `3.4.17`
- **3D Engine:** Three.js `0.169.0`, React Three Fiber `8.17.10`, `@react-three/drei` `9.117.3`
- **Motion & Icons:** Framer Motion `11.15.0`, Lucide React `0.475.0`
- **Typography:** `Space Grotesk`, `Inter`, `JetBrains Mono` (Google Fonts stylesheet with system fallbacks)

---

## Folder Structure

```text
khushi-3d-portfolio/
├── docs/
│   ├── ACCEPTANCE_TESTS.md
│   ├── ASSET_LICENSES.md
│   ├── DESIGN_SYSTEM.md
│   ├── LOCAL_SETUP.md
│   ├── ORIGINAL_PORTFOLIO_INVENTORY.md
│   ├── PROJECT_ARCHITECTURE.md
│   ├── ROOM_INFORMATION_ARCHITECTURE.md
│   └── VERCEL_DEPLOYMENT.md
├── public/
│   ├── images/khushi-profile.png
│   └── robots.txt
├── src/
│   ├── app/            # App Router routes (/, /about, /experience, /projects, /engineering, /contact, sitemap)
│   ├── components/     # Header, footer, world HUD/drawer, fallback floorplan, dossier & case-study UI
│   ├── data/           # Typed portfolio data, room specs, pipeline stages, constellation graph
│   ├── hooks/          # Media preferences (reduced-motion, mobile, WebGL) & keyboard navigation
│   ├── lib/            # Safe WebGL detection utilities
│   ├── scene/          # Procedural 3D island, house, 6 rooms, camera controller, hotspots, constellation
│   └── types/          # Shared TypeScript interfaces
├── next.config.mjs
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Quick Start (Local)

```bash
cd khushi-3d-portfolio
npm install
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)**.

### Verification Commands

```bash
npm run typecheck   # TypeScript strict check (tsc --noEmit)
npm run lint        # ESLint (next lint)
npm run build       # Production Next.js build
npm run start       # Serve production build locally
```

---

## Assets, Fallbacks & Accessibility

- **Zero External 3D CDN Dependencies:** The island, glass-and-walnut studio house, room interiors, reflection pond, CI/CD projection table, and constellation nodes are rendered procedurally with Three.js and generated canvas textures. See [`docs/ASSET_LICENSES.md`](docs/ASSET_LICENSES.md).
- **Accessible & No-WebGL Fallback:** Every section has a dedicated HTML route, plus an interactive 2D architectural floorplan fallback if WebGL is unavailable or disabled.
- **Reduced Motion:** Respects `prefers-reduced-motion: reduce` by snapping camera transitions and halting continuous water/particle/orbital animations.
- **Resume PDF Configuration:** No fabricated PDF is bundled. Place your official PDF under `public/resume/` and update `pdfPath` in `src/data/profile.ts` to activate direct downloading. Until then, the Resume button opens a clean printable dossier view (`window.print()`).

---

## Deployment

Prepared for Vercel — see [`docs/VERCEL_DEPLOYMENT.md`](docs/VERCEL_DEPLOYMENT.md) for step-by-step GitHub and Vercel import instructions. Do not commit `.env*` files.
