CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.builds (
  id text PRIMARY KEY,
  code text NOT NULL,
  category text NOT NULL DEFAULT 'web',
  title text NOT NULL,
  status text NOT NULL DEFAULT 'IN PROGRESS',
  featured boolean NOT NULL DEFAULT false,
  summary text NOT NULL DEFAULT '',
  tags jsonb NOT NULL DEFAULT '[]'::jsonb,
  link_type text NOT NULL DEFAULT 'repo',
  repo_url text NOT NULL DEFAULT '',
  live_url text NOT NULL DEFAULT '',
  outbound_url text NOT NULL DEFAULT '',
  outbound_label text NOT NULL DEFAULT '',
  preview_image text NOT NULL DEFAULT '',
  case_study jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.builds
ADD COLUMN IF NOT EXISTS category TEXT NOT NULL DEFAULT 'web';

CREATE TABLE IF NOT EXISTS public.graphics (
  id text PRIMARY KEY,
  code text NOT NULL,
  title text NOT NULL,
  status text NOT NULL DEFAULT 'IN PROGRESS',
  lead_project boolean NOT NULL DEFAULT false,
  summary text NOT NULL DEFAULT '',
  deliverable_details text NOT NULL DEFAULT '',
  tools jsonb NOT NULL DEFAULT '[]'::jsonb,
  project_intent text NOT NULL DEFAULT '',
  slides jsonb NOT NULL DEFAULT '[]'::jsonb,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.writing (
  id text PRIMARY KEY,
  code text NOT NULL,
  pub_date text NOT NULL DEFAULT '',
  topic text NOT NULL DEFAULT '',
  title text NOT NULL,
  excerpt text NOT NULL,
  external_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  focus jsonb NOT NULL DEFAULT '[]'::jsonb,
  timeline text NOT NULL DEFAULT '',
  reference_url text NOT NULL DEFAULT '',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.documents (
  id text PRIMARY KEY,
  kind text NOT NULL CHECK (kind IN ('cv', 'graphics')),
  title text NOT NULL,
  file_name text NOT NULL,
  url text NOT NULL,
  storage_path text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.builds ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.graphics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.writing ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

GRANT USAGE ON SCHEMA public TO service_role;
GRANT SELECT, INSERT, UPDATE, DELETE
ON TABLE public.builds, public.graphics, public.writing, public.inquiries, public.documents
TO service_role;

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS builds_updated_at ON public.builds;
CREATE TRIGGER builds_updated_at BEFORE UPDATE ON public.builds
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS graphics_updated_at ON public.graphics;
CREATE TRIGGER graphics_updated_at BEFORE UPDATE ON public.graphics
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS writing_updated_at ON public.writing;
CREATE TRIGGER writing_updated_at BEFORE UPDATE ON public.writing
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS documents_updated_at ON public.documents;
CREATE TRIGGER documents_updated_at BEFORE UPDATE ON public.documents
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
