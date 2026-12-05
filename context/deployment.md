# Deployment on GitHub Pages and Vercel

The portfolio uses BrowserRouter. It deploys to GitHub Pages at `https://rey-hub1.github.io/` and to the `portfolio-reyno` project on Vercel.

## Key files
- `vite.config.js` — `base: "/"`
- `src/main.jsx` — `<BrowserRouter basename="/">`
- `public/404.html` — rafgraph spa-github-pages redirect (`pathSegmentsToKeep = 0`)
- `index.html` — inline decoder script in `<head>`, runs before `main.jsx` mounts
- `.github/workflows/main.yml` — Actions build+deploy on push to `V2`
- `package.json` — `npm run deploy` (gh-pages -d dist)
- `vercel.json` — Vite preset and SPA rewrite for direct links on Vercel

## How it works
1. GitHub Pages serves `404.html` for any unknown path (e.g. `/admin` on refresh).
2. `404.html` rewrites the URL into `/?/admin` and redirects.
3. `index.html`'s decoder script reads that query string before React mounts, calls `history.replaceState` to restore `/admin`.
4. React Router then renders the correct route normally.

## Gotchas
- Vite copies `public/` verbatim to `dist/` — `404.html` must stay in `public/`, not `src/`.
- If `base` in `vite.config.js` ever changes, `pathSegmentsToKeep` in `404.html` and `basename` in `main.jsx` must match.
