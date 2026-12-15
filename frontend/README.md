# Zeez Portfolio

A React + Vite portfolio built with JSX and Tailwind CSS. Portfolio content is served by the Express API in [`../backend`](../backend/README.md).

## Structure

- `src/data/portfolioData.js` - initial portfolio records used by the backend seed script and as a display fallback.
- `src/context/PortfolioContext.jsx` - shared portfolio state/actions provider and context hook.
- `src/hooks/usePortfolio.js` - frontend data boundary for API loading, content CRUD, admin auth, inquiries, and overlay interactions.
- `src/services/api.js` - public and authenticated API requests, JWT session handling, and image uploads.
- `src/components/` - reusable public page sections, navigation, overlays, contact form, and admin editors.
- `src/components/OverviewHero.jsx` - animated role typewriter, technical motion, and primary portrait slot.
- `src/components/BioSection.jsx` and `ExperienceSection.jsx` - editable overview biography and experience ledger.
- `src/components/admin/` - build, graphic, writing, tag, and inquiry management UI.
- `src/utils/media.js` - resizes and compresses selected images in the browser before authenticated upload.
- `src/pages/` - routed overview, builds, graphics, writing, contact, and admin pages.
- `src/App.jsx` - route composition and shared application layout.

The public routes are `/`, `/builds`, `/graphics`, `/writing`, and `/contact`. `/admin` provides the protected-by-login content studio; an authentication/protected-route boundary can be added around the page later without changing its editors.

## Backend integration

Set `VITE_API_URL` in `frontend/.env` to the backend origin. Copy [`.env.example`](./.env.example) for local development; the development default is `http://localhost:4000`. In production, configure `VITE_API_URL` in the frontend hosting provider to the deployed backend origin before building/deploying. Vite embeds this value at build time, so changing it requires a new frontend build/deploy. Do not put Supabase service-role credentials or other server secrets in frontend variables.

On startup, `usePortfolio.js` loads builds, graphics, and writing from `GET /api/portfolio`; create, update, and delete operations use authenticated admin endpoints. The frontend keeps the bundled initial records visible if the API is unavailable and displays an API error notice. Admin JWTs are kept in `sessionStorage` and verified against `GET /api/auth/verify`.

The `/admin` page includes login/logout and CRUD management for builds, graphic projects and Substack entries, plus an inquiries inbox. Graphic/build images can be entered as URLs or selected locally; local images are resized and compressed before upload to `POST /api/admin/upload`. Build editors can request repository languages and topics through the authenticated `POST /api/admin/github-tech` proxy. Contact inquiries are sent to `POST /api/inquiries`.

The overview page uses `src/assets/profile-hero.jpg` and `src/assets/profile-bio.jpg`; replacing those files updates both portrait slots because Vite bundles them with the application. Technical-frame fallbacks remain available if an image cannot load. Technical builds are grouped into Web and Embedded categories, defaulting missing categories to `web`, and the admin build editor includes a category selector.

The `/admin` Documents tab accepts CV and graphics PDF uploads. Large PDFs are uploaded directly to Supabase Storage through a short-lived signed URL, while document metadata is stored in the `documents` table. The public document buttons use the uploaded URLs and fall back to the PDFs in `public/documents/` until replacements are published.

Writing navigation uses `WRITING_LAUNCH_AT` and `WRITING_NEW_UNTIL` in `src/data/portfolioData.js`: it is disabled before launch, displays a `NEW` badge for the first month after launch, then remains enabled without a badge. Update those ISO date values if the launch schedule changes. The experience ledger is intentionally empty until verified roles are added to `EXPERIENCE_ENTRIES`.

See [`../backend/README.md`](../backend/README.md) for Supabase schema setup, Storage configuration, backend environment values, seeding, and local development commands.

## Commands

```bash
npm run dev
npm run lint
npm run build
```
