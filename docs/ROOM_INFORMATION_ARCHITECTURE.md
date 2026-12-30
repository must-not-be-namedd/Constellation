# Room Information Architecture & 3D Spatial Specification

> **Single Source of Truth** shared between `scene-engineer` (`src/scene/**`) and `app-engineer` (`src/data/**`, `src/components/**`, `src/app/**`). Every coordinate, bounding box, doorway, camera preset, and route mapping below must be implemented 1:1.

---

## 1. World Coordinate Convention & Global Envelope

- **Coordinate System:** Three.js right-handed Y-up Cartesian meters (`1.0 unit = 1.0 meter`).
  - `+X` = **East** (Right in front-facing view)
  - `-X` = **West** (Left in front-facing view)
  - `+Y` = **Up** (Skyward) / `-Y` = **Down** (Island rock apex)
  - `+Z` = **South** (Front entrance steps, reflection pool & primary isometric camera side)
  - `-Z` = **North** (Rear Innovation Studio & Systems Lab wings)

### 1.1 Vertical Elevation Datum Planes (`Y` Axis)

| Datum Plane | `Y` Coordinate | Description |
| :--- | :--- | :--- |
| **Island Rock Apex** | `y = -13.50` | Bottom point `[0.0, -13.50, 0.50]` of the tapered faceted basalt-and-earth island cone |
| **Waterfall Drop Tail** | `y = -8.50` | Mist dissipation plane for the twin cascades falling off the South-East & South-West rims |
| **Island Landscape Plateau** | `y = 0.00` | Manicured moss/pine lawn, limestone garden paths, and reflection pool rim |
| **Reflection Pool Surface** | `y = +0.04` | Tranquil oval stone-rimmed pool centered at `[5.80, 0.04, 10.20]` (`3.4m × 2.4m`) |
| **Connect Terrace Cedar Deck** | `y = +0.20` | Stepped outdoor cedar plank deck (`Room 6`) bridging the house plinth and reflection pool |
| **Interior Walnut Floor** | `y = +0.35` | Raised cream-limestone plinth top & unified herringbone walnut floor across Rooms 1–5 |
| **Open Doorway Head** | `y = +3.05` | `2.70m` clear open architectural doorway height (`1.80m` width, anodized steel reveal) |
| **Interior Partition Top** | `y = +3.55` | Cream-limestone interior cutaway wall height (`3.20m` tall; `y = 3.55..4.15` is open clerestory) |
| **Glass Roof & Steel Fascia** | `y = +4.15` | Black anodized steel roof beam grid & transparent architectural glass roof plane |
| **Constellation Orbital Shell** | `y ∈ [-4.5, +14.5]` | Ellipsoidal radial shell `R ∈ [14.5m, 26.0m]` centered at `[0.0, 3.20, -1.50]` (zero terrain/house collision) |

### 1.2 Island Landscape & Twin Water Cascades
- **Island Top Plateau Footprint:** Rounded faceted polygon spanning `X: [-16.0, +16.0]`, `Z: [-15.0, +16.5]` at `y = 0.0`.
- **Main Entrance Steps:** Floating walnut treads on black-steel stringers at `X: [-1.8, +1.8]`, `Z: [+4.0, +6.4]`, rising from `y = 0.0` (`Z = +6.4`) to `y = +0.35` (`Z = +4.0`).
- **Stone Reflection Pool:** Centered at `[5.8, 0.04, 10.2]`, bounding box `X: [4.1, 7.5]`, `Z: [9.0, 11.4]`, framed by cream-limestone coping stones and dwarf pine planters.
- **Cascade A (Primary South-East Waterfall):** Flows from reflection pool spillway `[6.4, 0.0, 11.4]` across a carved stone channel to island rim `[6.8, -0.15, 14.4]`, dropping vertically to `[6.8, -8.5, 14.6]`.
- **Cascade B (Secondary South-West Rim Cascade):** Quiet balancing stream spilling over the South-West rock facet at `[-7.2, -0.15, 13.8]` down to `[-7.2, -7.2, 14.0]`.

---

## 2. Multi-Wing Architectural Floorplan & Open Doorways

```mermaid
flowchart TD
  subgraph NorthWings["North Architectural Wings (Z: -10.0 to -3.0)"]
    Studio["Room 4: Innovation Studio<br/>X: [-10.5, -0.2], Z: [-10.0, -3.0]<br/>8 Project Terminals + Cyan Blueprint Wall"]
    Lab["Room 5: Systems & Engineering Lab<br/>X: [+0.2, +10.5], Z: [-10.0, -3.0]<br/>8-Stage CI/CD Table + 6 Capability Bays"]
    Studio <-->|"Central Archway<br/>X=0.0, Z:[-7.4,-5.6]"| Lab
  end

  subgraph CentralWings["Central Core & Flanking Wings (Z: -3.0 to +4.0)"]
    Study["Room 2: Personal Study<br/>X: [-10.5, -3.5], Z: [-3.0, +4.0]<br/>Walnut Library, BMSCE 9.65, 4 Certifications"]
    Foyer["Room 1: Welcome Foyer<br/>X: [-3.5, +3.5], Z: [-3.0, +4.0]<br/>Portrait Console & Quick Actions"]
    Experience["Room 3: Experience Gallery<br/>X: [+3.5, +10.5], Z: [-3.0, +2.5]<br/>4 Illuminated Exhibition Pedestals"]
    Study <-->|"West Doorway<br/>X=-3.5, Z:[-0.9,+0.9]"| Foyer
    Foyer <-->|"East Doorway<br/>X=+3.5, Z:[-0.9,+0.9]"| Experience
  end

  subgraph SouthExterior["South Entrance & Outdoor Terrace (Z: +2.5 to +14.4)"]
    Steps["Floating Walnut Entrance Steps<br/>X: [-1.8, +1.8], Z: [+4.0, +6.4]"]
    Terrace["Room 6: Connect Terrace & Reflection Pool<br/>X: [+3.5, +11.5], Z: [+2.5, +11.8]<br/>Cedar Lounge, Connect Stela & Twin Cascades"]
  end

  Studio <-->|"NW Passage X:[-7.9,-6.1]"| Study
  Studio <-->|"NW Foyer Door X:[-2.8,-1.0]"| Foyer
  Lab <-->|"NE Foyer Door X:[+1.0,+2.8]"| Foyer
  Lab <-->|"NE Passage X:[+6.1,+7.9]"| Experience
  Steps -->|"Glass Portal Z=+4.0"| Foyer
  Foyer <-->|"SE Glass Portal X=+3.5, Z:[+1.8,+3.4]"| Terrace
  Experience <-->|"South Glass Portal Z=+2.5, X:[+5.8,+8.2]"| Terrace
```

### 2.1 Exact Open Doorway Registry (`Y: [0.35, 3.05]`, Height `2.70m`)

| Doorway ID | Connects | Partition Plane | Span (`1.80m` – `3.20m`) | Center `[x, y, z]` |
| :--- | :--- | :--- | :--- | :--- |
| `door-south-main` | `Island Steps <-> foyer` | `Z = +4.0` (Glass Facade) | `X: [-1.6, +1.6]` (`3.2m`) | `[0.0, 1.70, 4.0]` |
| `door-foyer-study` | `foyer <-> study` | `X = -3.5` (Limestone) | `Z: [-0.9, +0.9]` (`1.8m`) | `[-3.5, 1.70, 0.0]` |
| `door-foyer-experience` | `foyer <-> experience` | `X = +3.5` (Limestone) | `Z: [-0.9, +0.9]` (`1.8m`) | `[3.5, 1.70, 0.0]` |
| `door-foyer-studio` | `foyer <-> studio` | `Z = -3.0` (Limestone) | `X: [-2.8, -1.0]` (`1.8m`) | `[-1.9, 1.70, -3.0]` |
| `door-foyer-lab` | `foyer <-> lab` | `Z = -3.0` (Limestone) | `X: [+1.0, +2.8]` (`1.8m`) | `[1.9, 1.70, -3.0]` |
| `door-study-studio` | `study <-> studio` | `Z = -3.0` (Limestone) | `X: [-7.9, -6.1]` (`1.8m`) | `[-7.0, 1.70, -3.0]` |
| `door-experience-lab` | `experience <-> lab` | `Z = -3.0` (Limestone) | `X: [+6.1, +7.9]` (`1.8m`) | `[7.0, 1.70, -3.0]` |
| `door-studio-lab` | `studio <-> lab` | `X = 0.0` (Spine Wall `±0.2`) | `Z: [-7.4, -5.6]` (`1.8m`) | `[0.0, 1.70, -6.5]` |
| `door-foyer-terrace` | `foyer <-> terrace` | `X = +3.5` (Glass Sliding) | `Z: [+1.8, +3.4]` (`1.6m`) | `[3.5, 1.70, 2.6]` |
| `door-exp-terrace` | `experience <-> terrace` | `Z = +2.5` (Glass Facade) | `X: [+5.8, +8.2]` (`2.4m`) | `[7.0, 1.70, 2.5]` |

---

## 3. Canonical Camera Presets & Route Synchronization

Every `RoomId` maps to a deterministic camera preset (`position`, `lookAt`, `fov`, orbit constraints) and canonical Next.js App Router URL so browser history, deep links, 3D hotspot clicks, and top-HUD navigation stay 100% synchronized.

| `RoomId` | Display Title | App Route | Bounds `[min] -> [max]` | Camera `position` | Camera `lookAt` | `fov` | `minDist / maxDist` | `polarAngle` `[min, max]` |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `overview` | **Island & Studio Overview** | `/` | `[-16.0, -13.5, -15.0]` → `[+16.0, +6.0, +16.5]` | `[22.0, 18.5, 24.0]` | `[0.0, 1.2, -1.0]` | `38` | `14.0 / 46.0` | `[0.35, 1.42]` |
| `foyer` | **Room 01 — Welcome Foyer** | `/?room=foyer` | `[-3.5, 0.35, -3.0]` → `[+3.5, 4.15, +4.0]` | `[1.6, 2.75, 3.4]` | `[0.0, 1.25, -0.4]` | `45` | `2.8 / 9.5` | `[0.45, 1.48]` |
| `study` | **Room 02 — Personal Study** | `/about` | `[-10.5, 0.35, -3.0]` → `[-3.5, 4.15, +4.0]` | `[-4.1, 2.75, 3.2]` | `[-7.8, 1.45, -0.8]` | `45` | `3.0 / 9.5` | `[0.45, 1.48]` |
| `experience` | **Room 03 — Experience Gallery** | `/experience` | `[+3.5, 0.35, -3.0]` → `[+10.5, 4.15, +2.5]` | `[4.2, 2.85, 2.1]` | `[7.4, 1.25, -0.6]` | `45` | `2.8 / 9.5` | `[0.45, 1.48]` |
| `studio` | **Room 04 — Innovation Studio** | `/projects` | `[-10.5, 0.35, -10.0]` → `[-0.2, 4.15, -3.0]` | `[-1.4, 2.95, -3.6]` | `[-6.0, 1.45, -7.6]` | `45` | `3.2 / 11.0` | `[0.42, 1.46]` |
| `lab` | **Room 05 — Systems & Engineering Lab** | `/engineering` | `[+0.2, 0.35, -10.0]` → `[+10.5, 4.15, -3.0]` | `[1.5, 3.05, -3.6]` | `[5.8, 1.20, -6.8]` | `45` | `3.0 / 11.0` | `[0.40, 1.45]` |
| `terrace` | **Room 06 — Connect Terrace** | `/contact` | `[+3.5, 0.00, +2.5]` → `[+11.5, 3.60, +11.8]` | `[11.8, 3.40, 12.6]` | `[6.2, 1.05, 6.6]` | `42` | `4.0 / 16.0` | `[0.42, 1.48]` |
| `constellation` | **3D Knowledge Constellation** | `/?mode=constellation` | `[-26.0, -4.5, -26.0]` → `[+26.0, +14.5, +26.0]` | `[0.0, 22.0, 34.0]` | `[0.0, 2.4, -1.0]` | `42` | `18.0 / 56.0` | `[0.20, 1.52]` |

> **Sightline Verification Guarantee:** In every interior room preset (`foyer`, `study`, `experience`, `studio`, `lab`), both `position` and `lookAt` lie **strictly inside that room's `[x, y, z]` interior bounding volume**, guaranteeing zero partition-wall occlusion at rest.

---

## 4. Detailed Room-by-Room Architectural & Content Specification

### 4.1 `overview` — Full Island & Architectural Pavilion View
- **Purpose:** Hero arrival vista (`/`). Showcases the floating faceted island, twin water cascades, reflection pool, glowing glass-and-walnut multi-wing house, room entrance markers, and a subtle ambient halo of the surrounding 3D Knowledge Constellation.
- **Visible Floating Room Badges (7 clickable 3D anchors):**
  - `foyer`: `[0.0, 2.6, 2.2]` — `"01 · Welcome Foyer"`
  - `study`: `[-7.2, 2.6, 0.5]` — `"02 · Personal Study"`
  - `experience`: `[7.2, 2.6, -0.2]` — `"03 · Experience Gallery"`
  - `studio`: `[-5.6, 2.8, -6.8]` — `"04 · Innovation Studio"`
  - `lab`: `[5.6, 2.8, -6.5]` — `"05 · Systems & CI/CD Lab"`
  - `terrace`: `[6.6, 1.6, 7.6]` — `"06 · Connect Terrace"`
  - `constellation`: `[0.0, 8.2, -2.0]` — `"Knowledge Constellation"`

### 4.2 `foyer` — Room 01: Welcome Foyer (`/`, `/?room=foyer`)
- **Bounds:** `X: [-3.5, +3.5]`, `Y: [0.35, 4.15]`, `Z: [-3.0, +4.0]`.
- **Architectural Composition:**
  - **Portrait & Identity Console** at `[0.0, 0.35, 0.2]` (`2.2m × 0.75m × 1.05m` walnut & cream-limestone monolith with champagne-brass trim): displays framed portrait (`/images/khushi-profile.png`), **Khushi Nataraj**, subtitle *"A space built through ideas, engineering and innovation."*, and top-line proof metrics (`4th Global DISPLACE 2026`, `800ms → 100ms API @ 500 Users`, `CGPA 9.65 / 10`, `Fidelity & Samsung R&D`).
  - **Lounge Seating & Warm Lamp** at `[2.1, 0.35, 1.8]`; **Sculpted Planter** at `[-2.3, 0.35, 2.2]`.
- **Interactive Actions:**
  - Enter **Guided Tour** (`Foyer -> Study -> Experience -> Studio -> Lab -> Terrace -> Constellation`).
  - Jump directly to **Projects (`studio`)**, **CI/CD Lab (`lab`)**, **3D Knowledge Constellation (`constellation`)**, or **Resume / Printable Dossier**.

### 4.3 `study` — Room 02: Personal Study (`/about`)
- **Bounds:** `X: [-10.5, -3.5]`, `Y: [0.35, 4.15]`, `Z: [-3.0, +4.0]`.
- **Architectural Props & Exact Coordinates:**
  1. **Floor-to-Ceiling Walnut Bookshelf (`X = -10.35`, `Z: [-2.6, +3.6]`, `Y: [0.35, 3.75]`):** Instanced architectural volumes, warm shelf LED washes, and subtle trailing greenery. Represents core CS foundations (`DSA, OOP, DBMS, OS, Computer Networks, Computer Architecture`) and 6 personal off-duty curations (`LeetCode`, `Cycling & hiking`, `Running marathons`, `Bengaluru specialty cafes`, `CODEIO photography`, `Architectural & UI moodboards`).
  2. **Illuminated BMSCE Academic Lectern (`[-7.2, 0.35, 0.4]`):** Walnut-and-brass angled pedestal highlighting **B.M.S. College of Engineering** (`B.E. in Computer Science & Engineering · 2023 – Aug 2027 · CGPA 9.65 / 10`).
  3. **North Cream-Limestone Wall — 4 Framed Licenses & Certifications (`Z = -2.88`, `Y = 2.05`):**
     - Slot 0 (`[-9.3, 2.05, -2.88]`): **Nvidia Certified AI Practitioner** — *NVIDIA* (`credentialUrl: null`, documented placeholder configuration point)
     - Slot 1 (`[-7.7, 2.05, -2.88]`): **Certified Meshery Contributor** — *Layer5 · Issued Sep 2026 · Expires Sep 2028* (`credentialUrl: null`, placeholder config)
     - Slot 2 (`[-6.1, 2.05, -2.88]`): **AWS Course Completion Certificate** — *KodeKloud* (`credentialUrl: null`, placeholder config)
     - Slot 3 (`[-4.5, 2.05, -2.88]`): **Kubernetes in Google Cloud** — *Google · Issued Aug 2026 · Expires Sep 2027* (`credentialUrl: null`, placeholder config)
  4. **Honours & Distinctions Display Credenza (`[-5.4, 0.35, 2.7]`):**
     - `4th Place Globally — DISPLACE Challenge 2026 (Track 1)`
     - `Rank 98 / 1,000 Nationwide — Flipkart GRID 7.0 (93.8% R², 90.70 score)`
     - `National Semi-Finalist — Smart India Hackathon (SIH) 2024`
     - `Semi-Finalist — Visa AI Hackathon & TechXcelerate (BITS Pilani)`
     - `Campus & Community — Protocol Club Technical Head (117 events, 375 mentees), CODEIO Photography (2024), NSS & Rotaract Volunteer (2023)`

### 4.4 `experience` — Room 03: Experience Gallery (`/experience`)
- **Bounds:** `X: [+3.5, +10.5]`, `Y: [0.35, 4.15]`, `Z: [-3.0, +2.5]`.
- **4 Illuminated Architectural Exhibition Pedestals (`Y: [0.35, 1.45]` with champagne-gold base light rings & hovering architectural artifacts):**

| Pedestal | Coordinates `[x, y, z]` | Organization & Role | Verified Headline Metric | Linked Studio Project |
| :--- | :--- | :--- | :--- | :--- |
| **Pedestal 1** | `[5.2, 0.35, -1.6]` | **Fidelity Investments** — SWE Intern, Full Stack (`May 2026 – Jul 2026`) | Selected from `1,200+` applicants; Angular, TypeScript, REST APIs, Linux, Jenkins CI/CD, Docker, K8s, AWS (EC2, S3) | `cloud-air-quality` |
| **Pedestal 2** | `[8.6, 0.35, -1.6]` | **Samsung R&D Institute India** — R&D Intern, AI/ML (`2025`) | Co-built 6-stage `LADDER` speaker diarization (`4th Globally — DISPLACE 2026`), `DiariZen` (`DER 10.54%`), LLMs/RAG/Agentic AI | `flipkart-grid` |
| **Pedestal 3** | `[5.2, 0.35, +1.0]` | **Meshery & AOSSIE (PictoPy)** — Open Source Contributor (`2025 – Present`) | Cloud-native web/dev tooling at Meshery & AI/ML media workflows in AOSSIE PictoPy | `campusplacify` |
| **Pedestal 4** | `[8.6, 0.35, +1.0]` | **Protocol Club, BMSCE** — Technical Head (`2024 – 2026`) & Junior Core | Directed `117` events (`500+` users), mentored `375` mentees in Full-Stack, DSA & CP; PHASESHIFT 2024 & UTSAV 2025 | `protocol-daily-challenge` |

### 4.5 `studio` — Room 04: Innovation Studio (`/projects`)
- **Bounds:** `X: [-10.5, -0.2]`, `Y: [0.35, 4.15]`, `Z: [-10.0, -3.0]`.
- **Architectural Focal Point:**
  - **North Dual-Monitor Engineering Desk** centered at `[-5.6, 0.35, -8.6]` (`4.8m` wide walnut workbench) beneath the **Restrained Cyan (`#5ce1e6`) Architectural Blueprint Wall Display** at `[-5.6, 2.35, -9.85]` (`3.8m × 1.5m`). Selecting any of the 8 project terminals updates the cyan wall blueprint and opens the structured **8-Part Case Study Drawer** (`Problem`, `Solution`, `Architecture`, `Technologies`, `Contribution`, `Implementation`, `Outcomes`, `Links`).
- **8 Interactive Project Terminal Coordinates:**

| Index | `ProjectCaseStudy['id']` | Title | Terminal Position `[x, y, z]` | Zone |
| :--- | :--- | :--- | :--- | :--- |
| `01` | `protocol-daily-challenge` | Protocol Daily Challenge – Real-Time Quiz & Leaderboard | `[-8.2, 1.12, -8.6]` | North Workbench West |
| `02` | `flipkart-grid` | Flipkart GRID 7.0 – Traffic Demand Forecasting | `[-5.6, 1.18, -8.6]` | North Workbench Center (Dual Monitor) |
| `03` | `cloud-air-quality` | Cloud-Based Air Quality Intelligence Dashboard | `[-3.0, 1.12, -8.6]` | North Workbench East |
| `04` | `campusplacify` | CampusPlacify – Placement Analytics Platform | `[-7.2, 1.02, -5.8]` | Central Drafting Island West |
| `05` | `schrodingers-chat` | Schrödinger's Chat (8 Quantum & AI Modules) | `[-4.4, 1.02, -5.8]` | Central Drafting Island East |
| `06` | `payscale-ai` | PayScale AI Compensation Engine | `[-9.5, 1.08, -7.0]` | West Studio Console North |
| `07` | `protocol-website` | Protocol "Unofficial" Website | `[-9.5, 1.08, -4.7]` | West Studio Console South |
| `08` | `portable-electronics` | Portable Electronics Management System | `[-1.6, 1.08, -5.8]` | East Spine Console |

### 4.6 `lab` — Room 05: Systems & Engineering Lab (`/engineering`)
- **Bounds:** `X: [+0.2, +10.5]`, `Y: [0.35, 4.15]`, `Z: [-10.0, -3.0]`.
- **Centerpiece — Illuminated 8-Stage CI/CD Deployment Pipeline Projection Table:**
  - Table footprint centered at `[5.4, 0.35, -6.4]`, surface elevation `y = 1.02`, dimensions `4.8m` (`X: [3.0, 7.8]`) × `2.0m` (`Z: [-7.4, -5.4]`).
  - Clicking any 3D stage node highlights its upstream/downstream flow pulse (`#e2c286` champagne bus + `#5ce1e6` active packet pulse) and inspects its pipeline gate, tooling, and real-world engineering anchor:

| Step | `PipelineStageId` | Stage Label | Table 3D Node `[x, y, z]` | Row / Flow |
| :--- | :--- | :--- | :--- | :--- |
| `01` | `source-code` | **Source Code** | `[3.45, 1.08, -6.95]` | North Bus (`+X` →) |
| `02` | `git-github` | **Git / GitHub** | `[4.75, 1.08, -6.95]` | North Bus (`+X` →) |
| `03` | `jenkins-ci` | **Jenkins CI** | `[6.05, 1.08, -6.95]` | North Bus (`+X` →) |
| `04` | `build-test` | **Build & Test** | `[7.35, 1.08, -6.95]` | North Bus Turn (`+Z` ↓) |
| `05` | `docker-image` | **Docker Image** | `[7.35, 1.08, -5.85]` | South Bus (`-X` ←) |
| `06` | `jfrog-artifactory` | **JFrog Artifactory** | `[6.05, 1.08, -5.85]` | South Bus (`-X` ←) |
| `07` | `kubernetes` | **Kubernetes** | `[4.75, 1.08, -5.85]` | South Bus (`-X` ←) |
| `08` | `cloud-deployment` | **Cloud Deployment** | `[3.45, 1.08, -5.85]` | South Bus Terminal (Live Telemetry) |

  > *Flow path:* Serpentine clock-loop (`01 -> 02 -> 03 -> 04` across `Z = -6.95`, turning down to `05 -> 06 -> 07 -> 08` across `Z = -5.85` with a continuous telemetry feedback arc from `08` back to `01`), keeping every node generously spaced (`1.30m` apart) for crisp raycasting on desktop and touch devices.

- **6 Surrounding Engineering Capability Bays (Strictly ZERO Java Spring Boot):**
  1. `cloud-devops` (`[2.2, 1.65, -9.75]`): **Cloud & DevOps** — Linux, Bash, Jenkins CI/CD, Docker, Kubernetes, AWS (EC2, S3), GCP Kubernetes.
  2. `system-design` (`[5.4, 1.65, -9.75]`): **System Design & Low-Latency Architecture** — Microservices, API & container orchestration, Redis caching, query optimisation (`800ms → 100ms`), atomic transactions, app security.
  3. `ai-ml-genai` (`[8.6, 1.65, -9.75]`): **AI, GenAI & Deep Learning** — LLMs, RAG, Agentic AI, Vector Search, Speaker Diarization (`LADDER` / `DiariZen`), Transformers, TensorFlow, CatBoost, XGBoost.
  4. `fullstack-apps` (`[10.2, 1.65, -8.10]`): **Full-Stack & Application Engineering** — **Python, FastAPI, Angular, TypeScript**, React, Next.js, Node.js, Express.js, WebSockets, REST APIs.
  5. `data-persistence` (`[10.2, 1.65, -6.00]`): **Databases & Data Engineering** — **PostgreSQL, MongoDB, Redis**, MySQL, Pandas, NumPy, leakage-free feature pipelines.
  6. `cs-core-ai-native` (`[10.2, 1.65, -3.90]`): **Languages, CS Core & AI-Native Workflows** — **Python, TypeScript, Java**, C, SQL, DSA, OOP, DBMS, OS, Computer Networks, Prompt Engineering, Codex/Gemini/Antigravity.

### 4.7 `terrace` — Room 06: Connect Terrace (`/contact`)
- **Bounds:** `X: [+3.5, +11.5]`, `Y: [0.00, 3.60]`, `Z: [+2.5, +11.8]`.
- **Architectural Props & Exact Coordinates:**
  - **Brushed Steel & Glass Connect Stela** at `[6.2, 0.20, 6.8]`: Interactive outdoor architectural monolith presenting primary `mailto:khushinataraj@gmail.com`, academic `mailto:khushinataraj.cs23@bmsce.ac.in`, LinkedIn (`/in/khushi-nataraj-28npk12`), GitHub (`/must-not-be-namedd/Khushi-Nataraj`), one-click copy for emails & `+91-6363492192`, and Resume / Printable Dossier launch.
  - **Cedar Lounge Bench & Warm Bollard Lanterns** at `[8.0, 0.20, 5.4]`.
  - **Stone Reflection Pool** at `[5.8, 0.04, 10.2]` leading visually into the South-East waterfall spillway `[6.4, 0.0, 12.6]`.

---

## 5. Signature Mode — 3D Knowledge Constellation (`constellation`)

- **Activation:** Top HUD `"Constellation"` mode pill (`/?mode=constellation`), Foyer quick action, or pressing `/` / `Cmd+K` to focus the live Constellation keyword search bar.
- **Orbital Cluster Geometry (`Center = [0.0, 3.2, -1.5]`, `R ∈ [15.5m, 24.5m]`):**
  Six semantic cluster centroids surround the studio house at `60°` azimuthal intervals, with child nodes offset within `±3.8m` of their cluster hub and connected back to the architectural steel roof fascia (`y = 4.15`) via delicate curved spline threads:

| Cluster Category (`ConstellationCategory`) | Accent Hex | Hub Centroid `[x, y, z]` | Roof Filament Anchor `[x, y, z]` | Representative Nodes |
| :--- | :--- | :--- | :--- | :--- |
| `project` (**Projects — 8**) | `#5ce1e6` | `[-16.5, 6.8, -11.5]` | `[-6.0, 4.15, -8.5]` | All 8 projects (`Protocol Daily Challenge` & `Flipkart GRID 7.0` ringed hubs) |
| `experience` (**Experience — 4**) | `#e2c286` | `[+16.5, 6.4, +1.5]` | `[+8.5, 4.15, -0.5]` | Fidelity, Samsung R&D (`LADDER` ringed hub), Meshery/AOSSIE, Protocol Club |
| `skill` (**Core Technologies**) | `#63b3ed` | `[+15.5, 7.5, -12.5]` | `[+6.0, 4.15, -8.5]` | Python, FastAPI, Angular, TypeScript, Java, PostgreSQL, MongoDB, Redis, Docker, K8s, AWS |
| `domain` (**AI & Architecture Domains**) | `#b8a4ff` | `[0.0, 11.2, -18.5]` | `[0.0, 4.15, -9.8]` | Speaker Diarization, LLMs & RAG, Low-Latency WebSockets, End-to-End CI/CD |
| `certification` (**Certifications — 4**) | `#f3dfb9` | `[-17.0, 5.8, +3.5]` | `[-8.5, 4.15, +0.5]` | NVIDIA AI Practitioner, Layer5 Meshery, KodeKloud AWS, Google Cloud K8s |
| `honour` (**Education & Honours**) | `#6ee7b7` | `[-2.5, 5.2, +18.0]` | `[0.0, 4.15, +3.8]` | BMSCE 9.65 CGPA, DISPLACE 2026 P4 Global, SIH 2024, Visa AI & BITS TechXcelerate |

- **Interactive Behaviors:**
  1. **Search & Category Filter:** Typing in `"Search any node by keyword..."` or toggling a bottom legend category dims non-matching nodes/edges to `15%` opacity and pulses matching nodes + 1-hop neighbors.
  2. **Node Inspection & Deep Jump:** Clicking any `ConstellationNode` smoothly focuses the camera toward the node, displays its summary card (`category`, `summary`, `tags`, connected neighbors), and offers a primary `"Enter Room ->"` CTA that transitions directly into the corresponding interior room (`linkedRoomId`) and highlights `linkedEntityId`.

---

## 6. Responsive HUD & Mobile Viewport Architecture

- **Desktop (`>= 1024px`):**
  - **Top HUD Bar (`height: 56px`, `padding: 12px 20px`):** Brand monogram + active room breadcrumb (left), Constellation keyword search pill (center), Room switcher + `Constellation` + `2D Mode` + `Motion` controls (right).
  - **Context Drawer:** Right-docked glassmorphic drawer (`width: min(440px, 36vw)`, `top: 72px`, `bottom: 64px`), leaving `>= 64%` of the 3D canvas unobstructed.
  - **Bottom Bar:** Constellation category legend / Guided Tour step indicator + subtle keyboard/orbit hints.
- **Tablet & Mobile (`< 1024px`, verified down to `390px` width):**
  - Top HUD collapses cleanly into Brand + Active Room dropdown pill + Search icon + Menu sheet trigger (zero horizontal overflow).
  - Right drawer transforms into a **swipeable/collapsible Bottom Sheet** (`max-height: 52vh` default peek, expandable to `82vh` for reading 8-part project case studies) so the 3D room remains visible in the upper viewport half.
  - Touch controls: 1-finger orbit, 2-finger pinch zoom (clamped to `RoomCameraSpec`), generous `>= 44×44px` tap targets on all room pills and 3D hotspot markers.
