# Portofolio

Personal portfolio website (Reyno Nawfal Ghaisan) — single-page React + Vite app, deployed to GitHub Pages, with a local project and certificate editor and Supabase-backed experience/CV settings.

## Stack
- React 18 + Vite 5, React Router v6 (BrowserRouter)
- Styling: Tailwind CSS (CSS-var color tokens, dark mode via `class`, custom screen breakpoints) + DaisyUI (themes disabled)
- Animation: Lenis (smooth scroll on the homepage), Framer Motion, React Bits (DotField, GlassSurface, ShuffleText, GlareHover, GradualBlur), `react-theme-switch-animation`
- Storage: Git-tracked JSON and images for projects and certificates. Supabase handles admin login, experiences and CV settings.
- Other: EmailJS (contact form), react-toastify, react-icons, react-spinners

## Commands
- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Preview: `npx vite preview`
- Deploy: `npm run deploy` (gh-pages -d dist) — also auto-deployed via GitHub Actions on push to `V2`

## Structure
- `src/Pages/Home.jsx` — single landing page, renders the section components in order
- `src/Components/sections/` — Hero/About/Projects/Contact sections (anchor ids: `home`, `about`, `projects`, `contact`)
- `src/Components/Projects/` — ProjectLayouts (Gallery and local layout comparison), ProjectModal (detail), ProjectsModal (view all)
- `src/Pages/Admin/` + `src/Components/Admin/` — admin login/dashboard, local project and certificate CRUD, experience and CV settings
- `src/Components/AppRoutes.jsx` — route table (`/`, `/admin/login`, `/admin`, `*`)
- `src/context/ThemeContext.jsx` + `src/Components/ThemeToggle.jsx` — dark/light theme
- `src/lib/supabaseClient.js` — Supabase client (env-based)
- `supabase/migrations/` — schema migrations for the linked Supabase project (`supabase db push`)
- `context/` — short explainers per feature/area (see index below)

## Context index
- `context/single-page-layout.md` — section structure, anchor scroll nav
- `context/supabase-projects.md` — local portfolio data, project and certificate CRUD, remaining Supabase services
- `context/deployment.md` — GitHub Pages deploy, BrowserRouter + 404.html SPA redirect trick
- `context/design-system.md` — color tokens, fonts, dark/light theme toggle

## Conventions
- Color tokens: `bg`/`ink`/`surface`/`muted`/`line`/`accent`/`accent-soft` (CSS vars, see `context/design-system.md`) — don't reintroduce hardcoded hex or the old `Az-*` palette
- Fonts: `font-display` = Silkscreen (headings), `font-sans`/body = Space Grotesk
- Nav links are anchors (`<a href="#section-id">`), not router `<Link>` — site is single-page except `/admin*`

## Gotchas
- Theme: `<html>` gets a `dark` class toggled by `ThemeProvider` (`src/context/ThemeContext.jsx`), persisted in `localStorage('theme')`; inline script in `index.html` applies it pre-paint to avoid flash. Transition uses `react-theme-switch-animation`.
- `vite.config.js` sets `base: "/"` and `main.jsx` uses `<Router basename="/">` — deployed as the GitHub Pages *user site* `https://rey-hub1.github.io/` (repo must be named `rey-hub1.github.io`). All absolute OG/canonical/sitemap URLs use that origin. `vite.config.js` also splits vendor bundles via `build.rollupOptions.output.manualChunks` (react-vendor/motion/supabase).
- `public/404.html` + decoder script in `index.html` make deep links (e.g. `/admin`) work on GitHub Pages refresh (`pathSegmentsToKeep` is 0, matching the root base).
- Navbar/Footer hidden on `/admin*` routes (see `App.jsx`). Admin routes are `lazy()`-loaded in `AppRoutes.jsx` (kept out of the public bundle).
- `.env` (VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, VITE_EMAILJS_SERVICE_ID/TEMPLATE_ID/PUBLIC_KEY) used for admin login, experiences, CV and the contact form — see `.env.example`
- SEO/social: `index.html` has OG/Twitter/canonical/theme-color meta; `public/{og-image.png,favicon-32.png,apple-touch-icon.png,robots.txt,sitemap.xml}`. Regenerate the PNGs with the Pillow script pattern if brand text changes.
- Modal a11y: `src/utils/useModalA11y.js` (Escape-to-close, focus-on-open, Tab focus-trap, focus restore, body scroll-lock) — used by ProjectModal/ProjectsModal/ExperienceModal/EventPopup. Reduced-motion: `useReducedMotion()` in `App.jsx` gates the splash/DotField/TargetCursor; `index.css` has a global reduced-motion net.

## Working style
Follow the `lean-coding` skill: read the Context index before exploring, read narrowly, plan briefly before
multi-file edits, keep diffs small, keep sessions focused — and update CLAUDE.md and context/ whenever a feature changes.
