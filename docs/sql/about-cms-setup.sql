-- ============================================================================
-- About Page CMS Migration for izzul-story-site
-- Tables: about_experiences, about_education, about_organizations, about_awards, about_tech_stack
-- Run once in the Supabase SQL Editor. Safe to re-run (idempotent).
-- ============================================================================

create extension if not exists pgcrypto;

-- Ensure helper functions exist (in case run before cms-setup.sql)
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
-- 1. Work Experience
-- ----------------------------------------------------------------------------
create table if not exists public.about_experiences (
  id uuid primary key default gen_random_uuid(),
  company varchar not null,
  role varchar not null,
  period varchar,
  description text,
  achievements jsonb not null default '[]'::jsonb,
  skills jsonb not null default '[]'::jsonb,
  translations jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

drop trigger if exists trg_about_experiences_updated_at on public.about_experiences;
create trigger trg_about_experiences_updated_at
  before update on public.about_experiences
  for each row execute function public.set_updated_at();

alter table public.about_experiences enable row level security;

drop policy if exists "Public read published about_experiences" on public.about_experiences;
create policy "Public read published about_experiences"
  on public.about_experiences for select
  using (is_published = true);

drop policy if exists "CMS admin read all about_experiences" on public.about_experiences;
create policy "CMS admin read all about_experiences"
  on public.about_experiences for select to authenticated
  using (public.is_cms_admin());

drop policy if exists "CMS admin insert about_experiences" on public.about_experiences;
create policy "CMS admin insert about_experiences"
  on public.about_experiences for insert to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update about_experiences" on public.about_experiences;
create policy "CMS admin update about_experiences"
  on public.about_experiences for update to authenticated
  using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "CMS admin delete about_experiences" on public.about_experiences;
create policy "CMS admin delete about_experiences"
  on public.about_experiences for delete to authenticated
  using (public.is_cms_admin());

-- ----------------------------------------------------------------------------
-- 2. Education
-- ----------------------------------------------------------------------------
create table if not exists public.about_education (
  id uuid primary key default gen_random_uuid(),
  institution varchar not null,
  degree varchar not null,
  period varchar,
  location varchar,
  description text,
  modules jsonb not null default '[]'::jsonb,
  translations jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

drop trigger if exists trg_about_education_updated_at on public.about_education;
create trigger trg_about_education_updated_at
  before update on public.about_education
  for each row execute function public.set_updated_at();

alter table public.about_education enable row level security;

drop policy if exists "Public read published about_education" on public.about_education;
create policy "Public read published about_education"
  on public.about_education for select
  using (is_published = true);

drop policy if exists "CMS admin read all about_education" on public.about_education;
create policy "CMS admin read all about_education"
  on public.about_education for select to authenticated
  using (public.is_cms_admin());

drop policy if exists "CMS admin insert about_education" on public.about_education;
create policy "CMS admin insert about_education"
  on public.about_education for insert to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update about_education" on public.about_education;
create policy "CMS admin update about_education"
  on public.about_education for update to authenticated
  using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "CMS admin delete about_education" on public.about_education;
create policy "CMS admin delete about_education"
  on public.about_education for delete to authenticated
  using (public.is_cms_admin());

-- ----------------------------------------------------------------------------
-- 3. Awards
-- ----------------------------------------------------------------------------
create table if not exists public.about_awards (
  id uuid primary key default gen_random_uuid(),
  title varchar not null,
  issuer varchar,
  period varchar,
  category varchar,
  description text,
  accent_color varchar not null default 'amber',
  icon_type varchar not null default 'medal',
  translations jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

drop trigger if exists trg_about_awards_updated_at on public.about_awards;
create trigger trg_about_awards_updated_at
  before update on public.about_awards
  for each row execute function public.set_updated_at();

alter table public.about_awards enable row level security;

drop policy if exists "Public read published about_awards" on public.about_awards;
create policy "Public read published about_awards"
  on public.about_awards for select
  using (is_published = true);

drop policy if exists "CMS admin read all about_awards" on public.about_awards;
create policy "CMS admin read all about_awards"
  on public.about_awards for select to authenticated
  using (public.is_cms_admin());

drop policy if exists "CMS admin insert about_awards" on public.about_awards;
create policy "CMS admin insert about_awards"
  on public.about_awards for insert to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update about_awards" on public.about_awards;
create policy "CMS admin update about_awards"
  on public.about_awards for update to authenticated
  using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "CMS admin delete about_awards" on public.about_awards;
create policy "CMS admin delete about_awards"
  on public.about_awards for delete to authenticated
  using (public.is_cms_admin());

-- ----------------------------------------------------------------------------
-- 4. Tech Stack (About showcase)
-- ----------------------------------------------------------------------------
create table if not exists public.about_tech_stack (
  id uuid primary key default gen_random_uuid(),
  name varchar not null,
  category varchar,
  icon_key varchar not null default 'code',
  icon_url text,
  accent_color varchar not null default 'blue',
  translations jsonb not null default '{}'::jsonb,
  sort_order int not null default 0,
  is_published boolean not null default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

drop trigger if exists trg_about_tech_stack_updated_at on public.about_tech_stack;
create trigger trg_about_tech_stack_updated_at
  before update on public.about_tech_stack
  for each row execute function public.set_updated_at();

alter table public.about_tech_stack enable row level security;

drop policy if exists "Public read published about_tech_stack" on public.about_tech_stack;
create policy "Public read published about_tech_stack"
  on public.about_tech_stack for select
  using (is_published = true);

drop policy if exists "CMS admin read all about_tech_stack" on public.about_tech_stack;
create policy "CMS admin read all about_tech_stack"
  on public.about_tech_stack for select to authenticated
  using (public.is_cms_admin());

drop policy if exists "CMS admin insert about_tech_stack" on public.about_tech_stack;
create policy "CMS admin insert about_tech_stack"
  on public.about_tech_stack for insert to authenticated
  with check (public.is_cms_admin());

drop policy if exists "CMS admin update about_tech_stack" on public.about_tech_stack;
create policy "CMS admin update about_tech_stack"
  on public.about_tech_stack for update to authenticated
  using (public.is_cms_admin()) with check (public.is_cms_admin());

drop policy if exists "CMS admin delete about_tech_stack" on public.about_tech_stack;
create policy "CMS admin delete about_tech_stack"
  on public.about_tech_stack for delete to authenticated
  using (public.is_cms_admin());

-- ----------------------------------------------------------------------------
-- 4b. Organizations & Leadership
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
-- 5. Initial Seed (only inserts when each table is empty)
-- ----------------------------------------------------------------------------
insert into public.about_experiences (company, role, period, description, achievements, skills, translations, sort_order, is_published)
select * from (
  values
    (
      'Medicare Health Systems',
      'Full-Stack Developer / Backend Specialist',
      '2024 — Present',
      'Leading the architecture and development of clinical backend monolith systems, electronic medical records (EMR), and pharmacy inventory workflows.',
      '["Developed 12+ modular clinical micro-features connecting doctors, pharmacy inventory, and lab results.","Refactored relational queries & indexes, improving database response times across high-traffic clinical hours.","Designed frictionless TALL-stack admin workflows with Filament reducing clinic staff administrative processing time."]'::jsonb,
      '["Laravel","Filament","PHP","PostgreSQL","Livewire","REST APIs"]'::jsonb,
      '{"id":{"role":"Full-Stack Developer / Spesialis Backend","period":"2024 — Sekarang","description":"Memimpin arsitektur dan pengembangan sistem backend klinis, rekam medis elektronik (EMR), serta alur inventaris farmasi.","achievements":["Mengembangkan 12+ modul fitur klinis yang menghubungkan dokter, stok farmasi, dan hasil laboratorium.","Mengoptimasi query relasional & indeks database untuk menjaga kecepatan akses pada jam operasional padat.","Merancang panel admin TALL-stack dengan Filament untuk memangkas waktu administrasi staf klinik."]}}'::jsonb,
      0, true
    ),
    (
      'Independent Software & Web Projects',
      'Full-Stack Developer',
      '2023 — 2024',
      'Engineered modern reactive client web applications, database schema migrations, and real-time backend integrations.',
      '["Built fast modern web applications with React, Vite, and Tailwind CSS with sub-second page loads.","Implemented real-time database synchronizations and row-level security with Supabase.","Constructed animated interactive storytelling portfolios and client admin dashboards."]'::jsonb,
      '["React","Tailwind CSS","Vite","Supabase","Framer Motion"]'::jsonb,
      '{"id":{"company":"Proyek Perangkat Lunak & Web Independen","description":"Membangun aplikasi web reaktif modern, migrasi skema database, dan integrasi backend real-time.","achievements":["Membangun aplikasi web modern yang cepat menggunakan React, Vite, dan Tailwind CSS.","Mengimplementasikan sinkronisasi database real-time dan Row-Level Security dengan Supabase.","Merancang portofolio storytelling interaktif dan dashboard admin untuk klien."]}}'::jsonb,
      1, true
    ),
    (
      'Clinical Systems Research',
      'Software Engineer',
      '2022 — 2023',
      'Researched healthcare data compliance, database optimization, and high-reliability API architectures for medical workflows.',
      '["Analyzed electronic health record data pipelines to improve security and audit trail logging.","Designed database schemas tailored for relational integrity across multi-tenant medical clinics."]'::jsonb,
      '["Database Design","MySQL","PHP","Architecture"]'::jsonb,
      '{"id":{"company":"Riset Sistem Klinis","description":"Meneliti kepatuhan data kesehatan, optimasi database, dan arsitektur API berkeandalan tinggi untuk alur medis.","achievements":["Menganalisis alur data rekam medis elektronik untuk meningkatkan keamanan dan pencatatan audit trail.","Merancang skema database dengan integritas relasional tinggi untuk klinik medis multi-tenant."]}}'::jsonb,
      2, true
    )
) as v(company, role, period, description, achievements, skills, translations, sort_order, is_published)
where not exists (select 1 from public.about_experiences);

insert into public.about_education (institution, degree, period, location, description, modules, translations, sort_order, is_published)
select * from (
  values
    (
      'Universitas / Academic Institution',
      'Bachelor of Computer Science / Informatics',
      '2020 — 2024',
      'Indonesia',
      'Specialized in Software Engineering, Enterprise Architecture, Database Normalization, and Scalable Web Technologies.',
      '["Relational Database Systems","Software Architecture","Data Structures & Algorithms","Web Engineering","Clinical Information Systems"]'::jsonb,
      '{"id":{"institution":"Universitas / Institusi Akademik","degree":"Sarjana Ilmu Komputer / Informatika","description":"Fokus pada Rekayasa Perangkat Lunak, Arsitektur Enterprise, Normalisasi Basis Data, dan Teknologi Web Skalabel.","modules":["Sistem Basis Data Relasional","Arsitektur Perangkat Lunak","Struktur Data & Algoritma","Rekayasa Web","Sistem Informasi Klinis"]}}'::jsonb,
      0, true
    )
) as v(institution, degree, period, location, description, modules, translations, sort_order, is_published)
where not exists (select 1 from public.about_education);

insert into public.about_awards (title, issuer, period, category, description, accent_color, icon_type, translations, sort_order, is_published)
select * from (
  values
    (
      'Outstanding Project Award',
      'University / Tech Showcase',
      '2024',
      'Innovation',
      'Awarded for engineering an integrated electronic health record and pharmacy stock management system with real-time analytics.',
      'amber', 'medal',
      '{"id":{"issuer":"Universitas / Tech Showcase","category":"Inovasi","description":"Dianugerahkan atas pengembangan sistem rekam medis elektronik dan manajemen stok farmasi terintegrasi dengan analitik real-time."}}'::jsonb,
      0, true
    ),
    (
      'Academic Excellence & Dean’s List',
      'Faculty of Computer Science',
      '2022 — 2024',
      'Academic Honor',
      'Recognized for exceptional academic performance and top percentile grades in Software Engineering and Database Systems.',
      'emerald', 'trophy',
      '{"id":{"issuer":"Fakultas Ilmu Komputer","category":"Prestasi Akademik","description":"Diakui atas prestasi akademik unggul pada mata kuliah Rekayasa Perangkat Lunak dan Sistem Basis Data."}}'::jsonb,
      1, true
    ),
    (
      'HealthTech Hackathon Finalist',
      'Regional Health Innovation Hub',
      '2023',
      'Competition',
      'Built a prototype for clinical triage automation and medicine dispatch optimization within 48 hours using Laravel & Livewire.',
      'blue', 'star',
      '{"id":{"title":"Finalis HealthTech Hackathon","category":"Kompetisi","description":"Membangun prototipe otomatisasi triase klinis dan optimasi distribusi obat dalam 48 jam menggunakan Laravel & Livewire."}}'::jsonb,
      2, true
    )
) as v(title, issuer, period, category, description, accent_color, icon_type, translations, sort_order, is_published)
where not exists (select 1 from public.about_awards);

insert into public.about_tech_stack (name, category, icon_key, icon_url, accent_color, translations, sort_order, is_published)
select * from (
  values
    ('Laravel', 'Backend Framework', 'laravel', null, 'red', '{}'::jsonb, 0, true),
    ('PHP', 'Backend Core', 'php', null, 'indigo', '{}'::jsonb, 1, true),
    ('Filament', 'Admin Panel & TALL', 'filament', null, 'amber', '{}'::jsonb, 2, true),
    ('React', 'Frontend Ecosystem', 'react', null, 'cyan', '{}'::jsonb, 3, true),
    ('Tailwind', 'Design Systems', 'tailwind', null, 'sky', '{}'::jsonb, 4, true),
    ('PostgreSQL', 'Database & Schemas', 'postgres', null, 'slate', '{}'::jsonb, 5, true),
    ('Docker', 'Containers & DevOps', 'docker', null, 'blue', '{}'::jsonb, 6, true),
    ('AI Agents', 'Automation & Workflows', 'ai', null, 'purple', '{"id":{"category":"Otomatisasi & Alur Kerja"}}'::jsonb, 7, true)
) as v(name, category, icon_key, icon_url, accent_color, translations, sort_order, is_published)
where not exists (select 1 from public.about_tech_stack);

-- Refresh PostgREST schema cache so new tables are available immediately
notify pgrst, 'reload schema';
