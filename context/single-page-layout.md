# Single-page landing layout

`/` is the only public route. Old separate pages (Home/About/Projects/Contact) are now sections on one page.

## Key files
- `src/Pages/Home.jsx` — orchestrator: renders the 4 sections in order (no Lenis — smooth scroll is plain CSS)
- `src/Components/sections/HeroSection.jsx` — `<section id="home">`, intro/hero
- `src/Components/sections/AboutSection.jsx` — `<section id="about">`, "Why should me" + Who/Skills/Experience
- `src/Components/sections/ProjectsSection.jsx` — `<section id="projects">`, Supabase project grid
- `src/Components/sections/ContactSection.jsx` — `<section id="contact">`, EmailJS form
- `src/Components/Navbar/Navbar.jsx`, `Footer.jsx` — anchor links (`<a href="#id">`) to scroll between sections

## How it works
- Navigation is pure anchor scroll: `html { scroll-behavior: smooth }` in `src/index.css` handles the smooth jump.
- `Navbar` mobile menu uses HeadlessUI `DisclosureButton as="a"` for nav items so the menu auto-closes on click.
- `App.jsx` only renders `Navbar`/`Footer`/`EventPopup` when not on `/admin*`.

## Gotchas
- Don't reintroduce route-based navigation (`/about`, `/projects`, etc.) — those routes no longer exist.
- `AboutSection` "See My Work" CTA scrolls to `#projects`; Footer "Contact Me" scrolls to `#contact`.
