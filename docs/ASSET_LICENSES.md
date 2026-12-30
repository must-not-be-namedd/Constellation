# Asset Licenses & Provenance — Khushi's Digital World

This project intentionally avoids fragile remote 3D model CDNs and paid stock assets. Every visual element in the initial 3D scene is either generated procedurally in Three.js or supplied directly by the portfolio owner.

## Included Local Assets

| Path | Origin / Author | License / Usage Rights | Notes |
| --- | --- | --- | --- |
| `public/images/khushi-profile.png` | Portfolio owner (Khushi Nataraj) — supplied in workspace session (`229,560 bytes`) | Personal copyright of Khushi Nataraj | Used for the Welcome Foyer portrait frame and About view. |
| Procedural 3D island, house, furniture, waterfalls, CI/CD table, and constellation nodes (`src/scene/**`) | Original procedural geometry & PBR materials authored for this project | Project-owned (all rights reserved by Khushi Nataraj) | Built directly with Three.js primitives and procedural canvas textures; zero external `.glb`/`.gltf` downloads required. |
| UI Icons (`lucide-react`) | Lucide Icons (`0.475.0`) | ISC License | Bundled via npm. |
| Typography (`Space Grotesk`, `Inter`, `JetBrains Mono`) | Google Fonts (loaded via stylesheet `<link>` with system fallbacks) | SIL Open Font License 1.1 | Resilient offline/build-safe loading with instant system fallback. |

## Open-Source Runtime Dependencies

| Package | Version | License |
| --- | --- | --- |
| `next` | `14.2.25` | MIT |
| `react` / `react-dom` | `18.3.1` | MIT |
| `three` | `0.169.0` | MIT |
| `@react-three/fiber` | `8.17.10` | MIT |
| `@react-three/drei` | `9.117.3` | MIT |
| `framer-motion` | `11.15.0` | MIT |
| `lucide-react` | `0.475.0` | ISC |
| `tailwindcss` | `3.4.17` | MIT |

## External Reference Links (Not Bundled)

Project case studies link out to Khushi Nataraj's own public GitHub repositories, live demos, and historical project screenshots hosted on GitHub Pages (`must-not-be-namedd.github.io/My_Portfolio/`) where documented in `docs/ORIGINAL_PORTFOLIO_INVENTORY.md`. No third-party copyrighted images or textures are copied into this repository.

## Resume Asset Policy

No fabricated resume PDF is included. Place the owner's verified PDF under `public/resume/` and update `pdfPath` in `src/data/profile.ts` (or set `NEXT_PUBLIC_RESUME_PDF_URL`) to activate direct downloading.
