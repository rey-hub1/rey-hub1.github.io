# Portfolio content and Supabase

## Local projects and certificates

- The public sections read `public/portfolio-content/projects.json` and `certificates.json` via `src/lib/portfolioContent.js`. Array order is display order. Vite copies the JSON and the `images/` directory to `dist/` for GitHub Pages.
- Project rows carry title, description, links, status, tech stack and gallery images. `image_url` is the cover and `images` contains the gallery. Certificate rows carry title, organization, issue date and one image.
- Public cards can point to a source or showcase repository with `github_url`. Leave `link` empty for screenshot-only entries. A private card can keep its public portfolio screenshots and omit project links.
- View all projects opens a searchable archive in `ProjectsModal.jsx`. It filters titles, descriptions, and technologies. Each result can open the project detail, and published site and GitHub links appear when provided.
- Use `npm run dev` and open `/admin` on localhost. The Projects and Certificates tabs add, edit, reorder and delete entries. Their forms send uploads together with the record. Projects still use the 16:9 crop UI.
- `vite/portfolioContent.js` handles local writes. It stores images by content hash and replaces the JSON atomically. Check content changes into Git to publish them via the existing build. Images removed from a row remain on disk and can be removed manually once all references are gone.
- The initial migration copied the public Supabase rows and image files. Historical SQL for those tables remains in `supabase/migrations/`.

## Supabase services

- `src/lib/supabaseClient.js` uses `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` (or the legacy anon key). Public projects and certificates also work without these values.
- `AuthGuard.jsx` and `AdminLogin.jsx` use Supabase Auth for `/admin`. The linked project ref is `rajmpbiagccsmczlsmju`.
- `ExperienceSection.jsx` reads `experiences` in order. Rows can show a year range and open an experience modal. Manage them in the Experience tab.
- `HeroSection.jsx` reads `site_settings.cv_url` from row 1. The Settings tab uploads CVs to the `site-assets` bucket.
