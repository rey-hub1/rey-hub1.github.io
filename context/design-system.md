# Design system: minimal black/white/green + dark/light toggle

Editorial minimal theme. Heavy whitespace, flat surfaces (no shadows/gradients), one accent color.

## Color tokens (`tailwind.config.js` + `src/index.css`)
CSS vars in `:root` (light) and `.dark` (dark), exposed as Tailwind colors:
- `bg` / `text-ink` — page background & primary text (white/near-black ↔ near-black/white)
- `bg-surface` — slightly-offset panel background
- `text-muted` — secondary text/captions
- `border-line` — thin borders/dividers
- `text-accent` / `bg-accent` / `border-accent` — the single accent green; use sparingly (CTAs, links, tags, hover borders)
- `bg-accent-soft` — pale green tile for badges/tech tags

`darkMode: "class"` — `.dark` on `<html>` flips all vars at once. Most components never need explicit `dark:` variants.

## Fonts
- `font-display` = Fraunces (serif, headings, can go italic for emphasis words)
- `font-sans` (default) = Manrope (body/UI)

## Theme toggle
- `src/context/ThemeContext.jsx` — `ThemeProvider` (wraps app in `main.jsx`) + `useTheme()` → `{ theme, toggleTheme }`, persists to `localStorage('theme')`
- `src/Components/ThemeToggle.jsx` — ready-made sun/moon button, used in `Navbar` and `AdminDashboard`
- `index.html` has an inline pre-paint script that applies `dark` class from `localStorage` to avoid a flash of wrong theme

## Conventions
- `transition-colors duration-300` on elements whose color changes between themes
- Cards/panels: `border border-line` (+ optional `bg-surface`), not shadows
- Buttons: `src/Components/Button/Button.jsx` — solid (`bg-ink text-bg hover:bg-accent hover:text-white`) / outline (`border-line` → `hover:border-accent hover:text-accent`), `rounded-full`
- ClipLoader (react-spinners) needs a hex color prop, not a Tailwind class — use `#16a34a` (matches `accent`)
- Admin delete actions may keep red (`text-red-600`) outside the black/white/green rule for destructive-action clarity

## Gotchas
- Don't reintroduce the old `Az-*` palette or hardcoded hex colors — use the tokens above
- DaisyUI is still a Tailwind plugin (`daisyui: { themes: false }`) but its themed `btn`/`card` classes etc. shouldn't be used — plain Tailwind with the tokens instead
