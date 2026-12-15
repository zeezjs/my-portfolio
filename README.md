# Zeez Portfolio

A full-stack portfolio for Zeez, built with React and JSX on the frontend and Express with Supabase on the backend.

## Project Structure

```text
Portfolio/
├── frontend/       # React + Vite + Tailwind CSS application
├── backend/        # Express API, Supabase integration, and admin authentication
├── .gitignore      # Ignores environment files, dependencies, build output, and logs
└── README.md
```

## Features

- Responsive dark technical/spec-sheet design
- Overview, builds, graphics, writing, contact, and admin routes
- Animated hero with reduced-motion support
- Web and embedded build categories
- Build, graphics, writing, inquiry, and document management
- Supabase PostgreSQL persistence
- Supabase Storage for images and PDF documents
- JWT-protected admin area
- GitHub technology extraction
- Nodemailer inquiry notifications
- CV and graphics portfolio PDF previews
- Profile portraits and favicon assets

## Requirements

- Node.js 22 or newer
- A Supabase project
- A public Supabase Storage bucket named `portfolio-media` by default
- An SMTP account for optional inquiry email notifications
- A Vercel, Render, or other Node-capable hosting account for deployment

## Local Setup

### 1. Configure Supabase

In the Supabase SQL Editor, run [`backend/db/schema.sql`](./backend/db/schema.sql). The schema creates the portfolio tables, document table, row-level security, permissions, and update triggers.

Create a public Storage bucket named `portfolio-media`. The backend performs uploads with the service-role key, while public portfolio assets are read through public URLs.

### 2. Configure the backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
```

Fill in `backend/.env`:

```dotenv
PORT=4000
CORS_ORIGIN=http://localhost:5173
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_STORAGE_BUCKET=portfolio-media

ADMIN_EMAIL=your-admin-email@example.com
ADMIN_PASSWORD_HASH=generated-bcrypt-hash
JWT_SECRET=long-random-secret

GITHUB_TOKEN=
CONTACT_RECEIVER_EMAIL=your-inbox@example.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
SMTP_FROM=your-smtp-user
```

Generate the admin password hash:

```powershell
npm run hash-password
```

Start the backend:

```powershell
npm start
```

The API is available at `http://localhost:4000`.

### 3. Configure the frontend

```powershell
cd ../frontend
Copy-Item .env.example .env
npm install
npm run dev
```

For local development, `frontend/.env` should contain:

```dotenv
VITE_API_URL=http://localhost:4000
```

The frontend is available at `http://localhost:5173`.

## Admin Access

Open `/admin` on the frontend and sign in with `ADMIN_EMAIL` and the plaintext password used to generate `ADMIN_PASSWORD_HASH`.

The admin interface manages:

- Builds
- Graphic design projects
- Substack writing entries
- CV and graphics portfolio PDFs
- Inquiries

## Document Uploads

The Documents tab accepts PDF files up to 25 MB. Large files are uploaded directly from the browser to Supabase Storage through a short-lived signed URL. The backend stores the public URL and file metadata in the `documents` table.

The public document controls fall back to the PDFs in `frontend/public/documents/` until replacements are published through `/admin`.

## Deployment

The frontend and backend can be deployed as separate projects on Vercel, Render, or another hosting provider.

### Backend environment

Set the production values for all required backend variables. `CORS_ORIGIN` must be the exact frontend origin, without a trailing slash:

```text
https://your-portfolio-domain.example
```

Multiple frontend origins can be separated with commas.

### Frontend environment

Set `VITE_API_URL` to the deployed backend origin, without `/api`:

```text
https://your-api-domain.example
```

`VITE_API_URL` is embedded during the frontend build. Rebuild and redeploy the frontend after changing it.

### Deployment checks

1. Apply the latest `backend/db/schema.sql` in Supabase.
2. Confirm `GET /api/health` returns a successful response.
3. Confirm `GET /api/portfolio` responds successfully.
4. Open `/admin` and verify login.
5. Upload a test PDF from the Documents tab.
6. Submit a test inquiry and verify SMTP delivery.

## Verification Commands

Frontend:

```powershell
cd frontend
npm run lint
npm run build
```

Backend:

```powershell
cd backend
npm audit --omit=dev
node --check src/server.js
```

## Security Notes

- Never commit `.env` files or backend secrets.
- Keep `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET`, SMTP credentials, and `GITHUB_TOKEN` on the backend only.
- Rotate credentials if they have been shared or exposed.
- The frontend uses `VITE_API_URL` only; it must not contain server secrets.
- Supabase RLS is enabled, and backend service-role access is used by the Express API.

## Documentation

- [Frontend documentation](./frontend/README.md)
- [Backend setup and API documentation](./backend/README.md)
