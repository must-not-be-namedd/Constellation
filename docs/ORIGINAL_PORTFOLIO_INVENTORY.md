# Original Portfolio Inventory & Content Audit

**Audit Date:** 2026-12-27  
**Auditor:** `recon-auditor` (Agent 1 — Read-Only Reconnaissance)  
**Target Workspace:** `<workspace-root>/`  
**Policy:** Zero-omission verified inventory. All existing archives (`planet_3d_portfolio/`, `magazine_editorial_edition/`, and workspace root) were inspected read-only and remain unmodified. **Zero Java Spring Boot** is recommended or listed anywhere; preferred application technologies highlighted are `Python, FastAPI, Angular, TypeScript, Java, PostgreSQL, MongoDB, Redis`.

---

## 1. Original Project Roots, Tooling, Git & Deployment Config

### 1.1 `planet_3d_portfolio/` (Nocturnal 3D Miniature Planet Railway Edition)
- **Path:** `planet_3d_portfolio/`
- **Package Name & Version:** `khushi-nataraj-3d-planet-railway` (`1.0.0`, `"private": true`, `"type": "module"`)
- **Framework & Core Dependencies:**
  - `react`: `^19.0.0`, `react-dom`: `^19.0.0`
  - `three`: `^0.173.0` (with `@types/three`: `^0.173.0`)
  - `lucide-react`: `^0.475.0`
- **Dev Dependencies & Build Tooling:**
  - `vite`: `^6.1.0`, `@vitejs/plugin-react`: `^4.3.4`, `typescript`: `~5.7.2`
  - `@types/react`: `^19.0.8`, `@types/react-dom`: `^19.0.3`
- **Scripts:**
  - `dev`: `vite`
  - `build`: `tsc --noEmit && vite build`
  - `preview`: `vite preview`
- **Git Status & History:**
  - **Branch:** `main`
  - **Latest Commit:** `6e29fd7` (`feat: nocturnal 3D miniature planet railway portfolio (Vercel-ready)`)
  - **Remote (`origin`):** `https://github.com/must-not-be-namedd/3D_Portfolio.git`
  - **Working Tree:** Clean (no uncommitted changes)
- **Deployment Config (`vercel.json`):**
  ```json
  {
    "framework": "vite",
    "buildCommand": "npm run build",
    "outputDirectory": "dist",
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
- **Source Structure:**
  - `index.html` (Title: `Khushi Nataraj — Midnight Express 3D World`, Google Fonts: `JetBrains Mono`, `Plus Jakarta Sans`, `Sora`, `Space Grotesk`)
  - `src/App.tsx`, `src/main.tsx`, `src/styles/planet.css`
  - `src/data/planetWorldData.ts` (all structured portfolio data)
  - `src/components/`: `PlanetWorldCanvas.tsx`, `SplitFlapBoard.tsx`, `BottomStopsDock.tsx`, `StationSidebarCard.tsx`, `ExpressAndModals.tsx`
  - `public/`: `khushi-profile.png` (229,560 bytes), `profile-cutout.svg` (2,528 bytes)
  - `dist/`: Pre-built static bundle (`index.html`, `khushi-profile.png`, `profile-cutout.svg`, `assets/index-*.css`, `assets/index-*.js`, `assets/three-*.js`, `assets/vendor-*.js`)

### 1.2 `magazine_editorial_edition/` (Preserved Editorial Monochrome Lookbook)
- **Path:** `magazine_editorial_edition/` (also archived in `khushi_nataraj_magazine_editorial_portfolio.zip`)
- **Package Name & Version:** `khushi-nataraj-editorial-portfolio` (`3.0.0`, `"private": true`, `"type": "module"`)
- **Framework & Dependencies:** `react` (`^19.0.0`), `react-dom` (`^19.0.0`), `lucide-react` (`^0.475.0`), `vite` (`^6.1.0`), `typescript` (`~5.7.2`)
- **Scripts:** `dev` (`vite`), `build` (`tsc --noEmit && vite build`), `preview` (`vite preview`)
- **Git Status:** Not a standalone `.git` repository (preserved archive directory).
- **Source Structure:**
  - `src/data/editorialData.ts`
  - `src/components/`: `CoverHero.tsx`, `EditorialNav.tsx`, `WelcomeSpread.tsx`, `IndexSpread.tsx`, `GallerySpreads.tsx`, `ColophonContact.tsx`, `EditorialDossierModal.tsx`, `EditorialImage.tsx`
  - `src/styles/`: `tokens.css`, `editorial.css`
  - `public/plates/`: 7 custom SVG editorial plates (`cover-portrait.svg`, `welcome-study.svg`, `index-monolith.svg`, `colophon-portrait.svg`, `project-daily-challenge.svg`, `project-grid-forecasting.svg`, `project-cloud-aqi.svg`)

### 1.3 Target New Application (`khushi-3d-portfolio/`)
- **Framework:** Next.js `14.2.25` (App Router) + React `18.3.1` + Three.js `0.169.0` + `@react-three/fiber` `8.17.10` + `@react-three/drei` `9.117.3` + `framer-motion` `11.15.0` + `lucide-react` `0.475.0` + Tailwind CSS `3.4.17` + TypeScript `5.7.3`.

---

## 2. Live Deployed Site Verification (`https://n-khushi.vercel.app/`)

> **Verified Read-Only via Browser Subagent (2026-12-28):**  
> Visited origins confirmed: `https://n-khushi.vercel.app` (zero blocked origins).

- **Observed Page Title:** `Khushi Nataraj — Midnight Express 3D World` (`HTTP 200 OK`)
- **Deployed Architecture / Visual Match vs. `planet_3d_portfolio/`:** Matches `planet_3d_portfolio/` (`Midnight Express 3D World` — nocturnal 3D miniature planet railway with circular tracks, 9 platforms `#/home`–`#/contact`, split-flap departure board, bottom dock, `Driver's seat`, `Zoom out to whole planet`, `Express: 30-second version`, Lantern Hill & Airmail Runway).
- **Console / Network Errors:** None surfaced in browser HUD across visited views.
- **Live Media / Asset Status:** Profile photo (`Photo of Khushi Nataraj`) and all 5 Gallery thumbnails rendered cleanly without broken image icons.
- **Resume / PDF Status on Live Site:** Clicking `Résumé` opens an in-page **OFFICIAL 2026 DOSSIER** modal with a `Print / PDF` button (no standalone external PDF URL).
- **Certifications Check:** No Certifications section appears on the live deployed site — the **4 newly supplied Licenses & Certifications** (NVIDIA, Layer5 Meshery, KodeKloud AWS, Google Cloud Kubernetes) are newly added in `khushi-3d-portfolio/`.
- **`Spring Boot` Check:** Zero occurrences of `"Spring Boot"` or `"Java Spring Boot"` anywhere on the live deployed page, skills, experience, projects, or dossier modal.
- **Minor Link Observation:** First three projects (`Protocol Daily Challenge`, `Flipkart GRID 7.0`, `Cloud-Based Air Quality Intelligence Dashboard`) link to the general GitHub profile/repo (`https://github.com/must-not-be-namedd/Khushi-Nataraj`) rather than dedicated sub-repositories.

---

## 3. Verified Portfolio Content Inventory

### 3.1 Profile & Bio
- **Name:** `Khushi Nataraj`
- **Short Bio (`planetWorldData.ts`):** `"CS engineer who's built across cloud & DevOps, global Top-4 AI research, and low-latency full-stack systems."`
- **Discipline Line (`editorialData.ts`):** `Cloud & DevOps · AI Automation · Full-Stack Engineering`
- **Extended Bio:**
  1. Computer Science and Engineering undergraduate at B.M.S. College of Engineering, Bengaluru (`CGPA 9.65/10`, graduating August 2027), passionate about turning complex distributed systems and deep-learning pipelines into resilient, joyful software.
  2. Built enterprise Angular & cloud CI/CD workflows at Fidelity Investments (selected from 1,200+ applicants), co-built the six-stage LADDER speaker diarization pipeline at Samsung R&D Institute India (ranked 4th globally in DISPLACE Challenge 2026), and ships open-source code for Meshery & AOSSIE (PictoPy).
  3. Led technical planning across 117 events as Technical Head of Protocol Club BMSCE (supporting 500+ student users and 375 mentees) and cut real-time competition API latency from 800 ms to 100 ms (-87.5%) under 500 concurrent WebSocket users.
- **Location:** `Bengaluru, India` (`12.9716° N, 77.5946° E`)
- **Off-Duty Interests (all 6):**
  1. **LeetCode** — Never-ending quest to master DSA & algorithmic recurrences
  2. **Cycling & hiking** — Sunrise ridge climbs & outdoor endurance trails
  3. **Running marathons** — Long-distance pacing, negative splits & grit
  4. **Cafe Hopping** — Scouting specialty pour-overs & cozy indie cafes in Bengaluru
  5. **Photography & Meme-snapping** — CODEIO visual storytelling & candid campus humor
  6. **Pinterest** — Curating moodboards, architecture & UI aesthetics

### 3.2 Education
- **Institution:** `B.M.S. College of Engineering`, Bengaluru, India
- **Degree:** `B.E. in Computer Science & Engineering`
- **Period / Graduation:** `2023 – August 2027 (Expected)` (`Aug 2027`)
- **CGPA:** `9.65 / 10`
- **Core CS Rigor:** Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), Database Management Systems (DBMS), Operating Systems, Computer Networks, Network Programming, Computer Architecture, and System Design.
- **Campus Leadership:** Technical Head of Protocol Club BMSCE (`2024–2026`), CODEIO Content & Photography Team (`2024`), NSS & Rotaract Club Student Volunteer (`2023`).

### 3.3 Licenses & Certifications (4 Verified Entries — Credential Links Pending Configuration)
1. **Nvidia Certified AI Practitioner**
   - **Issuer:** `NVIDIA`
   - **Issue / Expiry:** Not specified
   - **Credential URL:** *Placeholder to be configured* (e.g., `credentialUrl?: string` / `isPlaceholder: true`)
2. **Certified Meshery Contributor**
   - **Issuer:** `Layer5`
   - **Issue / Expiry:** `Issued Sep 2026 · Expires Sep 2028`
   - **Credential URL:** *Placeholder to be configured*
3. **AWS Course Completion Certificate**
   - **Issuer:** `KodeKloud`
   - **Issue / Expiry:** Not specified
   - **Credential URL:** *Placeholder to be configured*
4. **Kubernetes in Google Cloud**
   - **Issuer:** `Google`
   - **Issue / Expiry:** `Issued Aug 2026 · Expires Sep 2027`
   - **Credential URL:** *Placeholder to be configured*

### 3.4 Work Experience & Open Source (4 Verified Entries)
1. **Fidelity Investments**
   - **Role:** `Software Engineering Intern – Full Stack (Angular, TypeScript)`
   - **Period:** `May 2026 – Jul 2026`
   - **Badge / Distinction:** `TOP SELECTION / 1,200+ APPLICANTS`
   - **Details:** Contributed to enterprise full-stack applications with modular Angular & TypeScript components and REST API workflows; operated across Linux, shell scripting, Git/GitHub, Jenkins end-to-end CI/CD pipelines, Docker, Kubernetes, and AWS (EC2, S3).
   - **Stack:** `Angular`, `TypeScript`, `REST APIs`, `Linux`, `Bash`, `Jenkins CI/CD`, `Docker`, `Kubernetes`, `AWS (EC2, S3)`
2. **Samsung R&D Institute India**
   - **Role:** `Research & Development Intern – AI/ML, Speaker Diarization`
   - **Period:** `2025`
   - **Badge / Distinction:** `RANKED 4TH GLOBALLY — DISPLACE 2026`
   - **Details:** Co-built **LADDER**, a six-stage speaker diarization system for far-field Hindi, Kannada, and Hindi–English healthcare recordings (DISPLACE Challenge 2026, Track 1 — ranked 4th globally); benchmarked against DiariZen baseline (DER `10.54%`); built end-to-end Python audio preprocessing pipelines; worked hands-on with LLMs, RAG, agentic AI, AI automation, and vector search.
   - **Stack:** `Python`, `Deep Learning`, `Speaker Diarization (LADDER)`, `DiariZen (DER 10.54%)`, `LLMs`, `RAG`, `Agentic AI`, `Vector Search`
3. **Meshery & AOSSIE**
   - **Role:** `Open Source Contributor`
   - **Period:** `2025 – Present`
   - **Badge / Distinction:** `CLOUD-NATIVE & AI/ML (PICTOPY)`
   - **Details:** Collaborated with distributed maintainers at Meshery across cloud-native web architecture and developer tooling; contributed full-stack and AI/ML enhancements to AOSSIE projects including **PictoPy**.
   - **Stack:** `Meshery`, `AOSSIE`, `PictoPy`, `Open Source`, `React / TypeScript`, `Python`, `AI/ML`
4. **Protocol Club, B.M.S. College of Engineering**
   - **Role:** `Technical Head (2024–2026) & Junior Core Tech Team (2024)`
   - **Period:** `2024 – 2026`
   - **Badge / Distinction:** `117 EVENTS · 500+ USERS · 375 MENTEES`
   - **Details:** Led technical planning across 117 club events and student software platforms serving 500+ active students; mentored 375 mentees in full-stack development, DSA, and competitive programming; hosted flagship technical events during PHASESHIFT 2024 and gamified competitions during UTSAV 2025.
   - **Stack:** `Technical Leadership`, `Mentorship (375 Mentees)`, `DSA & CP`, `PHASESHIFT 2024`, `UTSAV 2025`

*(Plus community & creative foundations from `editorialData.ts`: **CODEIO Team** Content & Photography 2024, **NSS & Rotaract Club** Student Volunteer 2023.)*

### 3.5 All 8 Engineered Projects (Exact Titles, Stacks, Metrics, URLs & Assets)

| # | Title | Period | Verified Metrics / Badge | Stack | Live Demo URL | GitHub Repo URL | Existing Visual Asset |
|---|---|---|---|---|---|---|---|
| 1 | **Protocol Daily Challenge – Real-Time Quiz & Leaderboard** | `2025` | `800ms → 100ms (-87.5%)` · `500 concurrent users` · `35 competitions` | `Node.js`, `Express.js`, `React`, `MongoDB`, `WebSockets`, `REST APIs`, `Query Optimisation` | *(None — GitHub repo only)* | `https://github.com/must-not-be-namedd/Khushi-Nataraj` | `magazine_editorial_edition/public/plates/project-daily-challenge.svg` |
| 2 | **Flipkart GRID 7.0 – Traffic Demand Forecasting** | `2025` | `93.8% R²` · `90.70 score` · `Rank 98 / 1,000` | `Python`, `TensorFlow`, `Transformers`, `CatBoost`, `XGBoost`, `Feature Engineering` | *(None — GitHub repo only)* | `https://github.com/must-not-be-namedd/Khushi-Nataraj` | `magazine_editorial_edition/public/plates/project-grid-forecasting.svg` |
| 3 | **Cloud-Based Air Quality Intelligence Dashboard** | `2025` | `Docker + AWS EC2` · `Multi-city AQI` | `Python`, `Streamlit`, `MongoDB`, `Docker`, `AWS EC2` | *(None — GitHub repo only)* | `https://github.com/must-not-be-namedd/Khushi-Nataraj` | `magazine_editorial_edition/public/plates/project-cloud-aqi.svg` |
| 4 | **CampusPlacify – Placement Analytics Platform** | `2025` | `React + Node + PostgreSQL` | `React`, `Vite`, `Node.js`, `Express.js`, `PostgreSQL`, `REST APIs` | `https://must-not-be-namedd.github.io/MyBMSPlacementTracker/` | `https://github.com/must-not-be-namedd/MyBMSPlacementTracker` | `https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753691853482.png` |
| 5 | **Schrödinger's Chat** | `2025` | `Next.js + WebSockets + 8 AI Modules` | `React`, `Next.js`, `Node.js`, `WebSockets`, `MongoDB`, `AI Integration` | `https://schrodingerschat.netlify.app/` | `https://github.com/must-not-be-namedd/message-mingle-magic` | `https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753629419605.png` |
| 6 | **PayScale AI** | `2025` | `TensorFlow · Predictive ML` | `Python`, `TensorFlow`, `Machine Learning`, `Streamlit`, `Predictive Analytics` | `https://www.linkedin.com/posts/khushi-nataraj-28npk12_streamlit-pythonfordatascience-interactiveapps-activity-7304370947954749440-wyjW?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEarnC8BRSG7CqHFtPGH7Bs59d5AU_lnJ-M` | `https://github.com/must-not-be-namedd/ml_SalaryPrediction` | `https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753629299293.png` |
| 7 | **Protocol "Unofficial" Website** | `2024` | `Interactive Club Portal` | `HTML5`, `CSS3`, `Interactive JavaScript`, `Responsive Design` | `https://must-not-be-namedd.github.io/proto_website/` | `https://github.com/must-not-be-namedd/proto_website` | `https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753691926034.png` |
| 8 | **Portable Electronics Management System** | `2024` | `SQL + MongoDB Inventory` | `HTML5`, `CSS3`, `JavaScript`, `SQL Database`, `MongoDB` | `https://must-not-be-namedd.github.io/FULL_STACK/` | `https://github.com/must-not-be-namedd/FULL_STACK` | `https://must-not-be-namedd.github.io/My_Portfolio/attached_assets/image_1753629510941.png` |

### 3.6 Technical Skills (All 7 Domains)
*(Preferred core application stack highlighted: `Python`, `FastAPI`, `Angular`, `TypeScript`, `Java`, `PostgreSQL`, `MongoDB`, `Redis`. Zero Java Spring Boot.)*
1. **Cloud & DevOps:** Linux & Shell scripting, Jenkins (end-to-end CI/CD), Docker, Kubernetes, AWS (EC2, S3) & End-to-End Deployment, Git & GitHub Workflows (+ JFrog Artifactory in 8-stage CI/CD architecture).
2. **System Design & Architecture:** System Design & Microservices, API Architecture & Container Orchestration, Redis Caching & Query Optimisation, Authentication & App Security Fundamentals.
3. **AI, Generative AI & Deep Learning:** LLMs, RAG & Agentic AI / Automation, Vector Search / Database Concepts, Speaker Diarization (LADDER / DiariZen), Transformers, TensorFlow & Scikit-learn, Time-Series Forecasting, CatBoost & XGBoost.
4. **AI-Assisted Development:** Prompt Engineering, Codex, Gemini & Antigravity.
5. **Full-Stack Development:** Angular & TypeScript, React.js, Next.js & HTML/CSS, FastAPI, Node.js & Express.js, WebSockets & REST APIs.
6. **Databases & Data Engineering:** PostgreSQL & MySQL (Schema Design), MongoDB & Redis (Atomic Tx & Caching), Pandas, NumPy, Feature Engineering & Model Evaluation.
7. **Languages & CS Core:** Python, Java & C, JavaScript, TypeScript, SQL & Bash, DSA, OOP, DBMS, OS, Computer Networks, Network Programming & Computer Architecture (+ mobile Android/iOS exploration).

### 3.7 Achievements & Honours
- **Global AI Research Podium:** `4th Place Globally — DISPLACE Challenge 2026` (Track 1, Samsung R&D Institute India, LADDER vs. DiariZen DER 10.54%).
- **Campus Technical Leadership:** `Technical Head — Protocol Club BMSCE (2024–2026)` — 117 events, 500+ student users, 375 mentees, PHASESHIFT 2024, UTSAV 2025.
- **National Hackathons & Engineering Grids:**
  - `Rank 98 of 1,000 teams` — Flipkart GRID 7.0 (`93.8% R²`, `90.70` score).
  - `National Semi-Finalist` — Smart India Hackathon (SIH) 2024.
  - `Semi-Finalist` — Visa AI Hackathon.
  - `Semi-Finalist` — TechXcelerate (BITS Pilani).
- **Academic, Creative & Community:** `CGPA 9.65/10` (BMSCE), Fidelity SWE selection from `1,200+` applicants, Meshery & AOSSIE (PictoPy) open-source contributor, CODEIO Content & Photography Team (2024), NSS & Rotaract Club Student Volunteer (2023).

### 3.8 Contact & Social Links
- **Primary Email:** `khushinataraj@gmail.com` (`mailto:khushinataraj@gmail.com`)
- **Academic Email:** `khushinataraj.cs23@bmsce.ac.in` (`mailto:khushinataraj.cs23@bmsce.ac.in`)
- **Phone:** `+91-6363492192` (`tel:+916363492192`)
- **LinkedIn:** `https://www.linkedin.com/in/khushi-nataraj-28npk12` (`/in/khushi-nataraj-28npk12`)
- **GitHub:** `https://github.com/must-not-be-namedd/Khushi-Nataraj` (`/must-not-be-namedd/Khushi-Nataraj`)
- **Legacy Portfolio:** `https://must-not-be-namedd.github.io/My_Portfolio/`
- **LeetCode:** Listed in `planetWorldData.ts` as `'LeetCode (DSA & Contest Time-Trials)'` and in `editorialData.ts` as `https://leetcode.com/` *(exact personal handle URL not yet verified — see Section 4)*.

### 3.9 Media Assets & Resume PDF Status
- **Verified Profile Image:** `/images/khushi-profile.png` exists in `khushi-3d-portfolio/public/images/khushi-profile.png` (`229,560` bytes, SHA-256 `68DCFF251CFF5A495E1B1F683771E444B225EC2665B5D3E19D2A5E4B5CADDC87` — byte-for-byte identical to `planet_3d_portfolio/public/khushi-profile.png`).
- **Resume `.pdf` File Status:** **NO `.pdf` (or `.doc`/`.docx`) resume file exists anywhere in the local workspace** (`planet_3d_portfolio/`, `magazine_editorial_edition/`, `khushi-3d-portfolio/`, or root).
  - In `planet_3d_portfolio/`, clicking `Résumé` or `resume.pdf (2026 Dossier)` opens the interactive `ExpressAndResumeModal` in `'resume'` mode with a `Print / PDF` (`window.print()`) action.
  - **Required Implementation Note:** Do NOT fabricate a fake PDF. Instead, expose a clean configuration point (e.g., `NEXT_PUBLIC_RESUME_PDF_URL` / `RESUME_PDF_PATH` in `src/data/` or `public/resume/`), and provide a **Printable Dossier / Save as PDF (`window.print()`)** fallback when no static PDF file is configured.

---

## 4. Explicit Placeholders vs. Verified Facts

| Item | Status | Action Required in New App |
|---|---|---|
| Profile, Bio, Education (`9.65/10`, `Aug 2027`), 4 Experiences, 8 Projects, 7 Skill Domains, Achievements, Emails, Phone, LinkedIn, GitHub, `/images/khushi-profile.png` | **100% Verified** | Render verbatim from typed `src/data/` modules. |
| 4 Licenses & Certifications (`NVIDIA`, `Layer5`, `KodeKloud`, `Google`) | **Verified Metadata, Missing Credential URLs** | Render all 4 cards with verified titles/issuers/dates; mark credential links as configurable placeholders (`"Credential link pending"` / disabled link until URL is supplied). |
| Static `.pdf` Resume File | **Not Present Locally** | Configure optional `NEXT_PUBLIC_RESUME_PDF_URL` hook + provide working printable dossier (`window.print()`) fallback. |
| LeetCode Profile URL | **Generic Link Only (`https://leetcode.com/`)** | Either link to `https://leetcode.com/` or configure a handle placeholder if exact username is desired. |
| Projects #1, #2, #3 Live Demo URLs & Screenshots | **No Live URLs in Archive** | Link to `https://github.com/must-not-be-namedd/Khushi-Nataraj`; use architectural diagrams / SVG visualizers (referencing `magazine_editorial_edition/public/plates/` designs) rather than broken image links. |
| Live Site `https://n-khushi.vercel.app/` Comparison | **Pending Coordinator Browser Check** | Coordinator to append live-site verification notes in Section 2. |
