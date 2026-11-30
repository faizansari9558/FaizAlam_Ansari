# Faiz Alam Ansari — Portfolio

Personal developer portfolio for **Faiz Alam Ansari** (**Junior Software Developer · Full-Stack & Backend Development**, M.Sc. Computer Science at MIT World Peace University, Pune).

## Live Links

- **Vercel:** https://faiz-alam-ansari.vercel.app/
- **Netlify:** https://faiz-alam-ansari.netlify.app/
- **GitHub:** https://github.com/faizansari9558/FaizAlam_Ansari

## Key Features

- **Editorial Hero & Portrait Stage:** Cutout portrait composition with layered backdrop typography, responsive sizing for desktop and mobile, direct résumé download, and social links.
- **Interactive Background System (`src/components/background/`):** Four non-intrusive visual layers (`AuroraBackground`, `ParticleBackground`, `LiquidTrail`, and `MouseGlow`) tuned for both dark and light themes and scaled down on smaller/reduced-motion devices.
- **Selected Work & Multi-Page Case Studies:** Featured **EduPredict** showcase plus **EduVault** and **Railway Ticket Booking**, with dedicated detailed case studies (plus **VERIFY** research project) and Project Required Documents (PRD PDFs) on `/projects` (`projects.html`).
- **About, Skills & Journey:**
  - Categorized technical skills grid and editorial biography.
  - **Education** timeline (M.Sc. CS, B.Sc. IT, 12th, and 10th) and **Leadership & experience** timeline (campus leadership roles and Salesman experience).
  - **Certifications & activities** with click-to-preview modal displaying high-resolution certificate photos stored locally in `public/assets/certificates/`.
  - **Beyond technology** interests, current availability, and résumé download.
- **Accessible Contact, Theme Customizer & Navigation:** Responsive popover navigation, dark/light theme toggle (`light-dark()` + `localStorage` sync), **interactive circular accent colour selector** (`#7C3AED` purple default, 12 preset swatches + custom HEX picker synced to all UI & background animations), accessible form validation, and structured footer.

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4, Lucide React
- **Hosting & Deployment:** Vercel (`vercel.json` with `cleanUrls: true`) & Netlify (`netlify.toml`)

## Project Structure

```text
├── index.html                  # Home page entry point
├── projects.html               # Project case studies entry point
├── vercel.json                 # Vercel clean URLs configuration
├── netlify.toml                # Netlify build and publish settings
├── public/
│   └── assets/
│       ├── certificates/       # Click-to-view certificate images (.jpg)
│       ├── docs/               # Project Required Documents (PRD PDFs & VERIFY synopsis)
│       ├── Faiz_Resume.pdf     # Downloadable résumé PDF
│       └── ...                 # Optimized WebP/PNG/JPEG portraits & screenshots
├── src/
│   ├── App.jsx                 # Page routing, layout shell, and section orchestration
│   ├── main.jsx                # React mount entry
│   ├── data/
│   │   └── portfolio.js        # Centralized portfolio content & metadata
│   ├── components/
│   │   ├── Navbar.jsx          # Responsive header, popover drawer, and theme switcher
│   │   ├── Hero.jsx            # Hero intro and layered portrait composition
│   │   ├── SelectedWork.jsx    # Featured & secondary project cards
│   │   ├── AboutSkills.jsx     # Technical stack & biography
│   │   ├── Journey.jsx         # Education, leadership/experience, certificates modal & interests
│   │   ├── Contact.jsx         # Interactive contact form & quick links
│   │   ├── Footer.jsx          # Site footer with quick navigation & social cards
│   │   ├── ProjectsPage.jsx    # Detailed case studies view
│   │   ├── SocialMarks.jsx     # GitHub & LinkedIn SVG marks
│   │   ├── background/         # InteractiveBackground, Aurora, Particles, LiquidTrail, MouseGlow
│   │   └── theme/              # ThemeColorProvider, ThemeColorSelector, ColorSwatch, CustomColorPicker
│   └── styles/
│       └── app.css             # Theme tokens, responsive typography, and utility styles
└── site/                       # Preserved baseline static HTML/CSS/JS site
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the local development server**

   ```bash
   npm run dev
   ```

3. **Build for production (`dist/`)**

   ```bash
   npm run build
   ```

4. **Preview the production build locally**

   ```bash
   npm run preview
   ```
