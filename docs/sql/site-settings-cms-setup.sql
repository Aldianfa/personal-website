-- ============================================================================
-- Site Settings CMS Migration (CV / Resume Upload + Contact & Social Links)
-- Run once in the Supabase SQL Editor. Safe to re-run (idempotent).
-- ============================================================================

-- Ensure helper functions exist
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.is_cms_admin()
returns boolean
language sql
stable
as $$
  select auth.role() = 'authenticated' and true;
$$;

-- 1. Singleton site_settings table
create table if not exists public.site_settings (
  id text primary key default 'default',
  email text,
  website_label text,
  cv_url text,
  cv_filename text default 'CV-Izzul.pdf',
  linkedin_url text,
  github_url text,
  instagram_url text,
  x_url text,
  cms_appearance jsonb not null default '{}'::jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Ensure cms_appearance column exists if table was created earlier
alter table public.site_settings
  add column if not exists cms_appearance jsonb not null default '{}'::jsonb;

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

alter table public.site_settings enable row level security;

drop policy if exists "Public read site_settings" on public.site_settings;
create policy "Public read site_settings"
  on public.site_settings for select
  using (true);

drop policy if exists "CMS admin insert site_settings" on public.site_settings;
create policy "CMS admin insert site_settings"
  on public.site_settings for insert to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update site_settings" on public.site_settings;
create policy "CMS admin update site_settings"
  on public.site_settings for update to authenticated
  using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "CMS admin delete site_settings" on public.site_settings;
create policy "CMS admin delete site_settings"
  on public.site_settings for delete to authenticated
  using (public.is_cms_admin());

-- Seed default singleton row if missing
insert into public.site_settings (
  id,
  email,
  website_label,
  cv_url,
  cv_filename,
  linkedin_url,
  github_url
)
values (
  'default',
  'hi@izzul.dev',
  'izzul.dev',
  '/cv.pdf',
  'CV-Izzul.pdf',
  'https://www.linkedin.com/in/izzul',
  'https://github.com'
)
on conflict (id) do nothing;

-- 2. Storage bucket for CV / Resume PDF uploads (public read, admin write, 10 MB max)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-documents',
  'portfolio-documents',
  true,
  10485760, -- 10 MB
  array['application/pdf']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read portfolio-documents" on storage.objects;
create policy "Public read portfolio-documents"
  on storage.objects for select
  using (bucket_id = 'portfolio-documents');

drop policy if exists "CMS admin upload portfolio-documents" on storage.objects;
create policy "CMS admin upload portfolio-documents"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-documents' and public.is_cms_admin());

drop policy if exists "CMS admin update portfolio-documents" on storage.objects;
create policy "CMS admin update portfolio-documents"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-documents' and public.is_cms_admin())
  with check (bucket_id = 'portfolio-documents' and public.is_cms_admin());

drop policy if exists "CMS admin delete portfolio-documents" on storage.objects;
create policy "CMS admin delete portfolio-documents"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-documents' and public.is_cms_admin());

-- Refresh PostgREST schema cache
notify pgrst, 'reload schema';
