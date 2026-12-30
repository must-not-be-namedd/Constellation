# Vercel Deployment Guide — Khushi's Digital World

> **Status:** Prepared and verified for Vercel compatibility. **Not yet deployed** — deploy only when you explicitly choose to publish.

## Architecture Compatibility

- **Framework:** Next.js `14.2.25` (App Router)
- **Runtime:** Zero backend/database required; all portfolio content is statically typed inside `src/data/`.
- **Assets:** Self-contained inside `public/images/` and procedural Three.js geometry (no local machine absolute paths, no fragile third-party 3D CDN dependencies).
- **Images:** Configured with `images: { unoptimized: true }` in `next.config.mjs` so assets deploy cleanly with predictable sizing.
- **Environment Variables:** None required for the base portfolio. Do not commit `.env*` files.

## Prerequisites

1. A GitHub account with a **new, dedicated repository** (for example `khushi-digital-world`) — avoid overwriting your existing repository unless you explicitly intend to replace it.
2. A [Vercel](https://vercel.com) account linked to GitHub.
3. Local verification passing:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Step 1 — Push to a New GitHub Repository

From inside `khushi-3d-portfolio/`:

```bash
cd khushi-3d-portfolio
git init
git add .
git commit -m "feat: initial Khushi's Digital World 3D architectural portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<new-repo-name>.git
git push -u origin main
```

Verify `.gitignore` excludes `node_modules/`, `.next/`, `.env*`, and build logs before committing.

## Step 2 — Import into Vercel

1. Sign in to [vercel.com/new](https://vercel.com/new) and select **Import Git Repository**.
2. Choose `<your-username>/<new-repo-name>`.
3. If this project sits inside a monorepo subfolder (`khushi-3d-portfolio/`), set **Root Directory** to `khushi-3d-portfolio`. If pushed from inside `khushi-3d-portfolio/`, leave Root Directory as `.`.
4. Confirm build settings:
   - **Framework Preset:** Next.js (auto-detected)
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default)
5. **Environment Variables:** None required. If you later add a contact-form backend or analytics, configure keys in Vercel Project Settings → Environment Variables.
6. Click **Deploy**.

## Step 3 — Post-Deployment Verification

Once Vercel prints the deployment URL, verify:

- [ ] `/` loads the floating architectural island, glass-and-walnut house, and room hotspots with zero console errors.
- [ ] All 6 rooms (`Welcome Foyer`, `Personal Study`, `Experience Gallery`, `Innovation Studio`, `Systems & Engineering Lab`, `Connect Terrace`) and the `Knowledge Constellation` transition smoothly.
- [ ] Dedicated App Router routes render properly: `/about`, `/experience`, `/projects`, `/engineering`, `/contact`.
- [ ] `public/images/khushi-profile.png` displays correctly with proper aspect ratio.
- [ ] External links (LinkedIn, GitHub, live demos) and `mailto:` links resolve properly.
- [ ] `/sitemap.xml` and `/robots.txt` return valid responses.
- [ ] Mobile viewport (`390×844`) shows the responsive navigation and scrollable portfolio sections cleanly without horizontal overflow.
- [ ] When you add your final resume PDF to `public/resume/Khushi-Nataraj-Resume.pdf` and set `pdfPath` in `src/data/profile.ts` (or `NEXT_PUBLIC_RESUME_PDF_URL`), verify the download link returns HTTP `200`.

## Updating the Existing Vercel Project Later

To connect a custom domain or promote this deployment to replace `n-khushi.vercel.app`, configure the domain inside the **new** Vercel project only after verifying the preview URL and keeping a backup of the previous deployment.
