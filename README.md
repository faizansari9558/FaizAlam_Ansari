# Faiz Alam Ansari — Portfolio

Developer portfolio for **Faiz Alam Ansari** (M.Sc. Computer Science student at MIT World Peace University, Pune), built with React, Vite, Tailwind CSS v4, and Lucide icons.

## Project Structure

- `src/data/portfolio.js` — Editable portfolio content (profile details, projects and case studies, skills, education, leadership, certifications, and links).
- `src/components/` — Semantic UI components (`Navbar`, `Hero`, `SelectedWork`, `AboutSkills`, `Journey`, `Contact`, `ProjectsPage`, `SocialMarks`) and modular background effects in `src/components/background/` (`InteractiveBackground`, `AuroraBackground`, `ParticleBackground`, `LiquidTrail`, `MouseGlow`).
- `src/styles/app.css` — Tailwind CSS v4 theme tokens (`light-dark()` with system fallback and `forced-colors` support), responsive editorial typography, popover navigation styling, and reduced-motion rules.
- `index.html` & `projects.html` — Multi-page Vite entry points for the Home page and Project Case Studies page.
- `public/assets/` — Optimized web assets (`faiz-hero-cutout.webp`/`.png`, `edupredict.webp`, `alternate-portrait.webp`/`.jpeg`, and `Faiz_Resume.pdf`).
- `site/` — Preserved baseline static HTML/CSS/JS site and original assets.

## Commands

Install dependencies:

```sh
npm install
```

Run local development server:

```sh
npm run dev
```

Build production bundle to `dist/`:

```sh
npm run build
```

Preview production build locally:

```sh
npm run preview
```

