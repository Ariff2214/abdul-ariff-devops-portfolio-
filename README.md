# S. Abdul Ariff — Portfolio

A single-page cinematic portfolio built with **Vite + React 19 + Tailwind CSS v4 + Framer Motion + Lenis + Lucide**. All content comes from the real resume; the photograph and downloadable résumé are the original uploaded files.

## Run locally

Requirements: **Node.js 20.19+** (Vite 8).

```bash
cd portfolio-abdul-ariff
npm install
npm run dev
```

`npm install` also installs the single motion dependency, `lenis`. If updating an older checkout manually, run `npm install lenis`.

Open the URL printed by Vite (normally <http://127.0.0.1:5173/>).

Other commands:

```bash
npm run lint     # Oxlint
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`.

1. Create a new public GitHub repository.
2. Upload the full contents of this folder to `main` or `master`.
3. In the repo, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. Push to `main`/`master` or run the workflow manually from the **Actions** tab.
5. The live URL appears in **Settings → Pages** (and in the deployment logs).

The workflow auto-detects `VITE_BASE`:

- `https://<owner>.github.io/` → `/`
- `https://<owner>.github.io/<repo>/` → `/<repo>/`

For a custom domain, set `VITE_BASE` to `/` in the workflow or as a repository variable.

## Content

`src/data/profile.js` is the single source of truth for every fact, link, project, and label. To change a project image or add a live demo URL, set the `image` / `liveUrl` fields there — no component changes are needed.

Assets:

- `public/images/profile.png` — uploaded photograph
- `public/resume/S_Abdul_Ariff_Resume.docx` — uploaded résumé (served with `download`)
- `public/icons/skills/*.svg` — local Devicon brand marks used by the Technical Arsenal; generic concepts use Lucide icons

## Deploy

### Vercel (recommended)

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the detected **Vite** preset; no environment variables are required.
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every push to the default branch redeploys automatically.
5. After deployment, set the absolute URL in `index.html` (`og:url`) for accurate social previews.

### Netlify

1. Push this folder to a Git repository.
2. In Netlify, choose **Add new site → Import an existing project** and connect the repository.
3. Build settings:
   - Base directory: `portfolio-abdul-ariff` (if the repo root is the parent folder)
   - Build command: `npm run build`
   - Publish directory: `portfolio-abdul-ariff/dist`
4. Click **Deploy site**. Set `og:url` in `index.html` to the final URL.

### Manual static hosting

```bash
npm run build
```

Upload the contents of `dist/` to any static host. Single-page anchors work without server rewrite rules because no client-side router is used.

## Design and verification notes

- Design tokens and component rules: `DESIGN.md` (CINEMATIC EDITION)
- Hero layout, portrait treatment, motion choreography: `specs/hero-cinematic.md`
- Section-by-section copy and behavior: `specs/sections.md`
- Implemented file map and checks: `specs/implementation-summary.md`
- Hero uses the real portrait with natural proportions, a cinematic edge mask/rim light, six factual tech marks, an Earth-horizon glow, real-data stats, and reduced-motion fallbacks.
- Premium hero motion: 2.6s AA preloader with terminal typing and split curtain, 0.12s staggered entrance, masked name reveal, gradient shimmer, typewriter roles, spring CTAs, magnetic hover, count-up stats, 3D tilt/glare, custom cursor, aurora/grid/scanline background, and Lenis smooth scrolling.
- About is a cinematic profile with staggered reveals, highlighted résumé terms, info panels, and subtle parallax; Skills is an interactive Technical Arsenal dashboard with real Devicon logos, category cards, and a scoped live readout.
- Final production-preview checks: Lighthouse **100 / 100 / 100** (Accessibility / Best Practices / SEO), no console errors, no failed network requests, all local assets loaded.
- Responsive checks passed at **390, 768, 1440px** for the redesign (and **360–1440px** in the earlier full-site pass) with no horizontal overflow.
- Reduced motion is fully supported: the loader and custom cursor are skipped, Lenis is not mounted, scroll reveals settle immediately, typewriter is static, and ambient loops/shimmers are disabled.
- The intro loader is skipped on reduced motion and on repeat visits in the same session via `aa-intro-seen`.
- Anchor scrolling is handled through `src/lib/scroll.js`; sections own their `96px` sticky-nav offset via CSS `scroll-margin-top`.
- Motion tweak points: `INTRO_MS` / `CURTAIN_MS` in `src/components/Loader.jsx`, `MOTION_STEP` / durations / ease in `src/lib/motion.js`, `heroRoles` in `src/data/profile.js`, and accent/cyan tokens at the top of `src/index.css`.
- Implementation file map and latest browser verification: `specs/implementation-summary.md`. Final screenshots: `qa/hero-desktop-final.png`, `qa/hero-mobile-final.png`.
