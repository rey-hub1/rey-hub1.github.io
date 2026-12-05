# Single-page landing layout

`/` is the only public route. Old separate pages (Home/About/Projects/Contact) are now sections on one page.

## Key files
- `src/Pages/Home.jsx` — renders Hero, Projects, Experience, Certificate and Contact in order
- `src/Components/sections/HeroSection.jsx` — `<section id="home">`, Pixel Studio intro with portrait, short bio and social links
- `src/Components/sections/ExperienceSection.jsx` — career history, displayed when entries are available
- `src/Components/sections/ProjectsSection.jsx` — `<section id="projects">`, Gallery layout and project dialogs
- `src/Components/sections/CertificateSection.jsx` — `<section id="certificate">`, certificate grid
- `src/Components/sections/ContactSection.jsx` — `<section id="contact">`, EmailJS form
- `src/Components/Navbar/Navbar.jsx`, `Footer.jsx` — section anchor links in GooeyNav, StaggeredMenu and the footer

## How it works
- `App.jsx` mounts Lenis on `/`. Section anchors update the URL fragment, focus the destination and scroll via Lenis.
- Gallery is the default Projects layout. Its highlighted first card shares the Pixel Studio hero's grid and palette through `.pixel-studio-grid`. In Vite dev mode, `/?projects-layout=gallery#projects` still opens the comparison with Spotlight and Index.
- Lenis respects reduced motion and leaves touch scrolling and nested scrollers native. When the body is locked by a modal, wheel events stay native.
- `TargetCursor.jsx` checks the element beneath the pointer as the page or a project modal scrolls, so the cursor frame tracks the hovered card without mouse movement.
- `Navbar` and `Footer` are hidden on `/admin*`.

## Gotchas
- Don't reintroduce route-based navigation (`/about`, `/projects`, etc.) — those routes no longer exist.
- The hero links to `#projects` and `#contact`. The footer also links to `#contact`.
- Pixel Studio is the homepage hero. Vite dev also serves the comparison switcher at `/?hero=editorial`, `/?hero=pixel`, and `/?hero=portrait`.
