# Zeez Portfolio API

Express API for the portfolio. Supabase credentials and the service-role key stay on the backend; never add them to frontend environment variables.

## Requirements and local setup

1. Use Node.js 22 or newer.
2. Create a Supabase project.
3. In Supabase **SQL Editor**, run [`db/schema.sql`](./db/schema.sql).
   The schema includes an idempotent `builds.category` migration that defaults existing records to `web`.
4. In Supabase **Storage**, create a bucket named `portfolio-media` and set it to **Public** so public portfolio images can load. Keep upload permissions on the backend only; uploads are performed using the service-role key.
5. Copy `.env.example` to `.env`. Fill in the project URL and service-role key, admin email, JWT secret, and optional SMTP/GitHub values.
6. Generate a password hash with `npm run hash-password`; paste the printed value into `ADMIN_PASSWORD_HASH`.
7. From `backend/`, run `npm install`, `npm run seed`, then `npm run dev`.
8. Copy `frontend/.env.example` to `frontend/.env` if needed. Run `npm run dev` from `frontend/`.

The seed command only fills each content table when that table is empty. It does not overwrite existing portfolio records.

## Environment

See [`.env.example`](./.env.example). Important values:

- `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`: server-only Supabase configuration
- `SUPABASE_STORAGE_BUCKET`: optional, defaults to `portfolio-media`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, `JWT_SECRET`: administrator login
- `CORS_ORIGIN`: comma-separated allowed frontend origins
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_RECEIVER_EMAIL`: optional notification mail
- `GITHUB_TOKEN`: optional token for higher GitHub REST API rate limits

## API routes

- Public: `GET /api/health`, `GET /api/portfolio`, `POST /api/inquiries`
- Auth: `POST /api/auth/login`, `GET /api/auth/verify`
- Admin (Bearer JWT): `/api/admin/builds`, `/api/admin/graphics`, `/api/admin/writing`, `/api/admin/inquiries`, `POST /api/admin/upload`, `POST /api/admin/github-tech`

Inquiries are persisted before attempting email delivery. SMTP failures are logged and do not discard an inquiry.

## Production checklist

- Apply the latest `db/schema.sql` in the same Supabase project used by the backend. In particular, existing projects need the `builds.category` migration; the API health check remains `503` until it exists.
- Apply the `documents` table migration before using document uploads. The backend creates signed PDF upload URLs and stores public document metadata in Supabase.
- Set backend environment variables in the hosting provider, including a production `CORS_ORIGIN` matching the frontend's exact HTTPS origin. The server refuses to start in production if `CORS_ORIGIN` is absent.
- Set frontend `VITE_API_URL` to the deployed backend origin in the frontend host before building. It is embedded at build time; a change requires rebuilding/redeploying the frontend.
- Keep the service-role key, JWT secret, SMTP password, and optional GitHub token in backend secrets only. Rotate any credentials that have been shared.
- After deploy, confirm `GET /api/health` returns `200`, then verify public portfolio loading and sign in at `/admin`. Test inquiry email delivery with a deliberate test inquiry; the automated checks do not send email.
