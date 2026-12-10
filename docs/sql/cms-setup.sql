-- ============================================================================
-- CMS Setup Migration for izzul-story-site (Work / Projects + Technologies)
-- Run once in the Supabase SQL Editor. Safe to re-run (idempotent).
-- ============================================================================

-- 1. Ensure project detail, gallery & translation fields exist (safe if already applied)
alter table public.projects
  add column if not exists role text,
  add column if not exists context text,
  add column if not exists country_code varchar(16),
  add column if not exists gallery_images jsonb not null default '[]'::jsonb,
  add column if not exists translations jsonb not null default '{}'::jsonb;

comment on column public.projects.role is 'Personal role and responsibilities for the project.';
comment on column public.projects.context is 'Project background, audience, and problem being addressed.';
comment on column public.projects.country_code is 'Optional ISO country code (e.g. ID, SG, US, JP, GLOBAL) for project branding.';
comment on column public.projects.gallery_images is 'Ordered array of project gallery images: [{"url": "...", "caption": "...", "caption_id": "..."}]. First image stays synced with cover_image.';
comment on column public.projects.translations is 'Optional localized fields per language code, e.g. {"id": {"title": "...", "summary": "...", "role": "...", "context": "...", "description": "..."}}.';

-- Backfill gallery_images from cover_image for existing rows that have no gallery yet
update public.projects
set gallery_images = jsonb_build_array(jsonb_build_object('url', cover_image, 'caption', ''))
where cover_image is not null
  and btrim(cover_image) <> ''
  and (gallery_images is null or jsonb_array_length(gallery_images) = 0);

-- 2. Auto-maintain updated_at on projects and technologies
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row
  execute function public.set_updated_at();

drop trigger if exists trg_technologies_updated_at on public.technologies;
create trigger trg_technologies_updated_at
  before update on public.technologies
  for each row
  execute function public.set_updated_at();

-- 3. Admin helper function for RLS
-- By default, any authenticated Supabase user is treated as CMS admin.
-- Make sure "Allow new users to sign up" is DISABLED in Supabase Auth > Providers > Email.
-- Optional extra lock: replace `true` below with:
--   lower(coalesce(auth.jwt() ->> 'email', '')) in ('your-admin-email@example.com')
create or replace function public.is_cms_admin()
returns boolean
language sql
stable
as $$
  select auth.role() = 'authenticated' and true;
$$;

-- 4. RLS Policies for projects, technologies, project_technologies
alter table public.projects enable row level security;
alter table public.technologies enable row level security;
alter table public.project_technologies enable row level security;

-- Projects: admin can read ALL rows (including drafts) and write
drop policy if exists "CMS admin read all projects" on public.projects;
create policy "CMS admin read all projects"
  on public.projects
  for select
  to authenticated
  using (public.is_cms_admin());

drop policy if exists "CMS admin insert projects" on public.projects;
create policy "CMS admin insert projects"
  on public.projects
  for insert
  to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update projects" on public.projects;
create policy "CMS admin update projects"
  on public.projects
  for update
  to authenticated
  using (public.is_cms_admin())
  with check (public.is_cms_admin());

drop policy if exists "CMS admin delete projects" on public.projects;
create policy "CMS admin delete projects"
  on public.projects
  for delete
  to authenticated
  using (public.is_cms_admin());

-- Technologies: admin write access (public read already exists)
drop policy if exists "CMS admin insert technologies" on public.technologies;
create policy "CMS admin insert technologies"
  on public.technologies
  for insert
  to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update technologies" on public.technologies;
create policy "CMS admin update technologies"
  on public.technologies
  for update
  to authenticated
  using (public.is_cms_admin())
  with check (public.is_cms_admin());

drop policy if exists "CMS admin delete technologies" on public.technologies;
create policy "CMS admin delete technologies"
  on public.technologies
  for delete
  to authenticated
  using (public.is_cms_admin());

-- Project <-> Technologies join table: admin write access
drop policy if exists "CMS admin insert project_technologies" on public.project_technologies;
create policy "CMS admin insert project_technologies"
  on public.project_technologies
  for insert
  to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update project_technologies" on public.project_technologies;
create policy "CMS admin update project_technologies"
  on public.project_technologies
  for update
  to authenticated
  using (public.is_cms_admin())
  with check (public.is_cms_admin());

drop policy if exists "CMS admin delete project_technologies" on public.project_technologies;
create policy "CMS admin delete project_technologies"
  on public.project_technologies
  for delete
  to authenticated
  using (public.is_cms_admin());

-- 5. Supabase Storage bucket for project cover images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'image/svg+xml']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Storage RLS policies for portfolio-media bucket
drop policy if exists "Public read portfolio-media" on storage.objects;
create policy "Public read portfolio-media"
  on storage.objects
  for select
  using (bucket_id = 'portfolio-media');

drop policy if exists "CMS admin upload portfolio-media" on storage.objects;
create policy "CMS admin upload portfolio-media"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_cms_admin());

drop policy if exists "CMS admin update portfolio-media" on storage.objects;
create policy "CMS admin update portfolio-media"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_cms_admin())
  with check (bucket_id = 'portfolio-media' and public.is_cms_admin());

drop policy if exists "CMS admin delete portfolio-media" on storage.objects;
create policy "CMS admin delete portfolio-media"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'portfolio-media' and public.is_cms_admin());

-- Refresh PostgREST schema cache so new columns are available immediately
notify pgrst, 'reload schema';
