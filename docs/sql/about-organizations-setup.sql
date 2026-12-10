-- ============================================================================
-- About Page CMS Migration: Organizational Experience (about_organizations)
-- Run once in the Supabase SQL Editor. Safe to re-run (idempotent).
-- Seeds real organizational & leadership roles from CV-AldianFa-2026_2.pdf (EN + ID).
-- ============================================================================

create extension if not exists pgcrypto;

-- Ensure helper functions exist (in case run standalone)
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

-- ----------------------------------------------------------------------------
-- Table: about_organizations
-- ----------------------------------------------------------------------------
create table if not exists public.about_organizations (
  id uuid primary key default gen_random_uuid(),
  organization varchar not null,
  role varchar not null,
  period varchar,
  location varchar,
  description text,
  highlights jsonb not null default '[]'::jsonb,
  skills jsonb not null default '[]'::jsonb,
  translations jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

drop trigger if exists trg_about_organizations_updated_at on public.about_organizations;
create trigger trg_about_organizations_updated_at
  before update on public.about_organizations
  for each row execute function public.set_updated_at();

alter table public.about_organizations enable row level security;

drop policy if exists "Public read published about_organizations" on public.about_organizations;
create policy "Public read published about_organizations"
  on public.about_organizations for select
  using (is_published = true);

drop policy if exists "CMS admin read all about_organizations" on public.about_organizations;
create policy "CMS admin read all about_organizations"
  on public.about_organizations for select to authenticated
  using (public.is_cms_admin());

drop policy if exists "CMS admin insert about_organizations" on public.about_organizations;
create policy "CMS admin insert about_organizations"
  on public.about_organizations for insert to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update about_organizations" on public.about_organizations;
create policy "CMS admin update about_organizations"
  on public.about_organizations for update to authenticated
  using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "CMS admin delete about_organizations" on public.about_organizations;
create policy "CMS admin delete about_organizations"
  on public.about_organizations for delete to authenticated
  using (public.is_cms_admin());

-- ----------------------------------------------------------------------------
-- Seed from CV (inserts only if table is empty)
-- ----------------------------------------------------------------------------
insert into public.about_organizations (
  organization, role, period, location, description, highlights, skills, translations, sort_order, is_published
)
select * from (
  values
    (
      'HMPS Encoder (Informatics Student Association)',
      'Vice Chairman',
      'Jul 2022 — Dec 2022',
      'UIN Maulana Malik Ibrahim Malang',
      'Directed cross-divisional student governance and IT community programs for the Informatics Engineering department.',
      '[
        "Managed 7 divisions with 60 members, successfully overseeing the execution of 30+ departmental programs.",
        "Served as Person in Charge (PIC) for the IT Community, organizing 15+ IT workshops and events to sharpen students’ practical technology skills.",
        "Coordinated strategic alignment between department leadership, student committees, and 10 technical communities."
      ]'::jsonb,
      '["Leadership","Team Management","Program Strategy","IT Community","Public Speaking"]'::jsonb,
      '{
        "id": {
          "organization": "HMPS Encoder (Himpunan Mahasiswa Teknik Informatika)",
          "role": "Wakil Ketua (Vice Chairman)",
          "period": "Jul 2022 — Des 2022",
          "description": "Mengarahkan tata kelola lintas divisi dan program komunitas IT di jurusan Teknik Informatika.",
          "highlights": [
            "Mengelola 7 divisi dengan 60 anggota serta mengawal pelaksanaan lebih dari 30 program kerja jurusan.",
            "Menjabat sebagai Person in Charge (PIC) Komunitas IT yang menyelenggarakan 15+ acara dan workshop IT untuk meningkatkan keterampilan praktis mahasiswa.",
            "Menyelaraskan kolaborasi antara pimpinan jurusan, panitia kegiatan, dan 10 komunitas teknis."
          ]
        }
      }'::jsonb,
      0, true
    ),
    (
      'GDSC Maliki (Google Developer Student Club)',
      'Core Team Partnership & Affiliation',
      'Sep 2022 — Jan 2023',
      'UIN Maulana Malik Ibrahim Malang',
      'Built strategic external partnerships and strengthened collaboration across campus developer communities.',
      '[
        "Led a team of 4 members to coordinate partnership initiatives and event collaborations.",
        "Established partnerships with 2+ external tech organizations to broaden industry exposure for students.",
        "Managed affiliation and collaborative programs with 11 internal campus communities."
      ]'::jsonb,
      '["Partnership","Stakeholder Communication","Community Building","Team Leadership"]'::jsonb,
      '{
        "id": {
          "role": "Core Team Partnership & Afiliasi",
          "description": "Membangun kemitraan strategis eksternal dan memperkuat kolaborasi antar komunitas developer kampus.",
          "highlights": [
            "Memimpin tim beranggotakan 4 orang untuk mengoordinasikan inisiatif kemitraan dan kolaborasi acara.",
            "Menjalin kemitraan dengan 2+ organisasi teknologi eksternal untuk memperluas wawasan industri mahasiswa.",
            "Mengelola afiliasi dan program kolaboratif bersama 11 komunitas internal kampus."
          ]
        }
      }'::jsonb,
      1, true
    ),
    (
      'HMPS Encoder (Informatics Student Association)',
      'Staff of Public Relation',
      'Jul 2021 — Dec 2021',
      'UIN Maulana Malik Ibrahim Malang',
      'Managed external communications, student liaison channels, and digital outreach for large-scale department events.',
      '[
        "Acted as primary liaison between the student association and 400+ department students.",
        "Co-organized a virtual event that attracted over 1,000 participants.",
        "Grew the association’s Instagram engagement by 90% through targeted digital campaigns and consistent content."
      ]'::jsonb,
      '["Public Relations","Event Communication","Digital Outreach","Community Engagement"]'::jsonb,
      '{
        "id": {
          "organization": "HMPS Encoder (Himpunan Mahasiswa Teknik Informatika)",
          "role": "Staf Hubungan Masyarakat (Public Relation)",
          "period": "Jul 2021 — Des 2021",
          "description": "Mengelola komunikasi eksternal, saluran penghubung mahasiswa, dan publikasi digital untuk acara berskala besar.",
          "highlights": [
            "Berperan sebagai penghubung utama antara himpunan dan 400+ mahasiswa jurusan.",
            "Turut menyelenggarakan acara virtual yang diikuti lebih dari 1.000 peserta.",
            "Meningkatkan engagement Instagram himpunan sebesar 90% melalui strategi publikasi digital yang terarah."
          ]
        }
      }'::jsonb,
      2, true
    )
) as v(organization, role, period, location, description, highlights, skills, translations, sort_order, is_published)
where not exists (select 1 from public.about_organizations);

notify pgrst, 'reload schema';
