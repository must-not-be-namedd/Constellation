# Local Setup Guide — Khushi's Digital World

This guide covers running **Khushi's Digital World** locally on Windows, macOS, or Linux.

## Prerequisites

- **Node.js** `>= 18.17` (tested with Node 20 LTS)
- **npm** `>= 9` (lockfile preserved in `package-lock.json`)
- A modern browser with WebGL 2 support (Chrome, Edge, Firefox, or Safari). Devices without WebGL automatically receive the accessible 2D architectural overview and full content routes.

## Installation

From inside the `khushi-3d-portfolio/` directory:

```bash
cd khushi-3d-portfolio
npm install
```

Dependencies are pinned for mutual compatibility between Next.js 14, React 18, Three.js `0.169.0`, React Three Fiber `8.17.10`, and `@react-three/drei` `9.117.3`.

## Start the Local Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser. If port `3000` is already occupied, Next.js prints the actual fallback port (e.g., `http://localhost:3001`) in the terminal, or pass `-p <port>`:

```bash
npx next dev -p 3001
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server with Fast Refresh |
| `npm run build` | Compile the production Next.js build into `.next/` |
| `npm run start` | Serve the production build locally (run after `npm run build`) |
| `npm run typecheck` | Run TypeScript checks (`tsc --noEmit`) without emitting files |
| `npm run lint` | Run ESLint (`next lint`) across the codebase |

## Resume PDF Configuration

No resume `.pdf` file is bundled inside this repository to avoid fabricating a placeholder PDF. To enable a direct PDF download button:

1. Place your verified PDF resume at `public/resume/Khushi-Nataraj-Resume.pdf`.
2. Update `pdfPath` in `src/data/profile.ts` (or set `NEXT_PUBLIC_RESUME_PDF_URL`) to `'/resume/Khushi-Nataraj-Resume.pdf'`.

## Troubleshooting

- **Blank canvas or WebGL warning:** Check that hardware acceleration is enabled in your browser settings. The site provides a full 2D architectural fallback and direct navigation to `/about`, `/experience`, `/projects`, `/engineering`, and `/contact`.
- **Port already in use:** Stop the existing server on port `3000` or start with `npx next dev -p 3001`.
- **Reduced motion preference:** When `prefers-reduced-motion: reduce` is enabled in your OS/browser, camera transitions snap immediately and continuous floating/particle animations pause.
- **Note on Next.js 14 version:** `next@14.2.25` is intentionally pinned alongside `react@18.3.1` and `@react-three/fiber@8.17.10` for stable Three.js compatibility. See `docs/PROJECT_ARCHITECTURE.md` for upgrade notes.
