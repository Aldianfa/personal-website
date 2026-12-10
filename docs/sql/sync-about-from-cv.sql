  -- ============================================================================
  -- Sync About Page & Site Settings Data from CV-AldianFa-2026_2.pdf
  -- Run once in the Supabase SQL Editor (after about-cms-setup.sql & site-settings-cms-setup.sql).
  -- Replaces placeholder seed rows in about_experiences, about_education,
  -- about_awards, and about_tech_stack with real CV data (EN + ID).
  -- ============================================================================

  begin;

  -- ----------------------------------------------------------------------------
  -- 1. Work & Internship Experiences (6 roles)
  -- ----------------------------------------------------------------------------
  delete from public.about_experiences;

  insert into public.about_experiences (
    company, role, period, description, achievements, skills, translations, sort_order, is_published
  )
  values
    (
      'Hospital Penawar — Johor Bahru, Malaysia',
      'Fullstack Developer',
      'Jan 2025 — Present',
      'Analyzing hospital business workflows across 6+ departments and building internal healthcare systems supporting clinical, pharmacy, and administrative teams.',
      '[
        "Analyzed hospital business workflows across 6+ departments to identify key pain points and define system requirements.",
        "Created 10+ Use Case Diagrams, Feature Breakdowns, and Flowcharts to map out system functionalities and ensure seamless hospital operations.",
        "Collaborated with medical staff, pharmacists, and administrative teams to gather user feedback and iterate system improvements based on real-world usage.",
        "Designed and developed 5+ features of internal hospital systems, including patient management, inventory tracking, and administrative workflows."
      ]'::jsonb,
      '["Laravel","PHP","SQL","System Analysis","Use Case & Flowcharts","Healthcare IT"]'::jsonb,
      '{
        "id": {
          "period": "Jan 2025 — Sekarang",
          "description": "Menganalisis alur bisnis rumah sakit di 6+ departemen dan membangun sistem internal kesehatan untuk tim medis, farmasi, dan administrasi.",
          "achievements": [
            "Menganalisis alur bisnis rumah sakit di 6+ departemen untuk memetakan kendala utama dan merumuskan kebutuhan sistem.",
            "Menyusun 10+ Use Case Diagram, Feature Breakdown, dan Flowchart guna memastikan kelancaran operasional rumah sakit.",
            "Berkolaborasi dengan tenaga medis, apoteker, dan tim administrasi untuk menghimpun umpan balik pengguna nyata dan menyempurnakan sistem.",
            "Merancang dan mengembangkan 5+ fitur sistem internal rumah sakit termasuk manajemen pasien, pelacakan inventaris, dan alur administrasi."
          ]
        }
      }'::jsonb,
      0, true
    ),
    (
      'EKATA Technology Indonesia — Malang, Indonesia',
      'Web and Mobile Developer',
      'Jan 2024 — Dec 2024',
      'Developed custom web and Android applications for clients at a software house / startup, from requirement gathering through QA testing.',
      '[
        "Responsible for developing web and Android systems tailored to client requirements.",
        "Contributed to over 5 projects within six months, both independently and collaborating with teams to deliver client specifications.",
        "Built database-backed web and Android applications using PHP, HTML, CSS, SQL, and Dart.",
        "Performed testing across applications and websites, achieving a 95% functional success rate.",
        "Gathered user requirements and authored system user guides for various deployments."
      ]'::jsonb,
      '["PHP","Dart","Flutter","SQL","HTML/CSS","QA Testing"]'::jsonb,
      '{
        "id": {
          "period": "Jan 2024 — Des 2024",
          "description": "Mengembangkan sistem web dan aplikasi Android sesuai kebutuhan klien di software house / startup, mulai dari pengumpulan kebutuhan hingga pengujian.",
          "achievements": [
            "Bertanggung jawab mengembangkan sistem web dan Android sesuai spesifikasi kebutuhan klien.",
            "Berkontribusi pada lebih dari 5 proyek dalam enam bulan secara individu maupun kolaborasi tim.",
            "Mengembangkan aplikasi web dan Android berbasis basis data menggunakan PHP, HTML, CSS, SQL, dan Dart.",
            "Melakukan pengujian aplikasi dan website dengan tingkat keberhasilan fungsional mencapai 95%.",
            "Menghimpun kebutuhan pengguna dan menyusun buku panduan (user guide) untuk berbagai sistem."
          ]
        }
      }'::jsonb,
      1, true
    ),
    (
      'Best-Q Institute — IAIN Manado',
      'IT and Onsite Staff Audit ISO 21001:2018',
      'Jul 2024 — Oct 2024',
      'Supported institutional ISO 21001:2018 quality management audits and built reporting automation tools.',
      '[
        "Coordinated preparation and archiving of audit documentation, ensuring full compliance with ISO 21001:2018 standards.",
        "Assisted internal and external auditors throughout the onsite audit process.",
        "Developed Excel automation tools to improve efficiency in data processing and audit reporting."
      ]'::jsonb,
      '["ISO 21001:2018","Excel Automation","Compliance","Documentation"]'::jsonb,
      '{
        "id": {
          "period": "Jul 2024 — Okt 2024",
          "description": "Mendukung proses audit sistem manajemen mutu ISO 21001:2018 serta membangun alat otomatisasi pelaporan.",
          "achievements": [
            "Mengoordinasikan persiapan dan pengarsipan dokumen audit agar seluruhnya sesuai standar ISO 21001:2018.",
            "Mendampingi auditor internal dan eksternal selama pelaksanaan audit.",
            "Membangun alat otomatisasi berbasis Excel untuk meningkatkan efisiensi pengolahan data dan pelaporan audit."
          ]
        }
      }'::jsonb,
      2, true
    ),
    (
      'UIN Malang Halal Inspection Institute (LPH) — Malang, Indonesia',
      'Web Developer',
      'Jan 2024 — Mar 2024',
      'Directed the launch of a Laravel web platform to streamline halal inspection data processing and certification reporting.',
      '[
        "Coordinated with 4 divisions to gather system needs and operational requirements.",
        "Assisted in analyzing over 130 halal inspection reports to streamline data processing and certification reporting.",
        "Directed the launch of a new web-based system for LPH using Laravel, PHP, SQL, HTML, and CSS.",
        "Organized rollout efforts to ensure smooth implementation and reliable functionality."
      ]'::jsonb,
      '["Laravel","PHP","SQL","HTML/CSS","System Analysis"]'::jsonb,
      '{
        "id": {
          "company": "Lembaga Pemeriksa Halal (LPH) UIN Malang — Malang, Indonesia",
          "description": "Memimpin peluncuran sistem web berbasis Laravel untuk memperlancar pengolahan data pemeriksaan halal dan pelaporan sertifikasi.",
          "achievements": [
            "Berkoordinasi dengan 4 divisi untuk menghimpun kebutuhan sistem.",
            "Membantu menganalisis lebih dari 130 laporan pemeriksaan halal untuk menyederhanakan pengolahan data dan pelaporan sertifikasi.",
            "Mengarahkan peluncuran sistem web baru untuk LPH menggunakan Laravel, PHP, SQL, HTML, dan CSS.",
            "Mengawal proses implementasi guna memastikan sistem berjalan lancar."
          ]
        }
      }'::jsonb,
      3, true
    ),
    (
      'Best-Q Institute — UIN Malang',
      'IT and Onsite Staff Audit ISO 21001:2018',
      'Oct 2023 — Dec 2023',
      'Led SOP creation and risk management guidance across university units and faculties for ISO 21001:2018 audits.',
      '[
        "Coordinated preparation of audit documents in compliance with ISO 21001:2018 standards.",
        "Led the creation of SOP documents for each unit and faculty.",
        "Guided units through discussions on SOP documentation and Risk Management.",
        "Supported internal and external auditors during the audit process."
      ]'::jsonb,
      '["ISO 21001:2018","SOP Design","Risk Management","Audit Support"]'::jsonb,
      '{
        "id": {
          "period": "Okt 2023 — Des 2023",
          "description": "Memimpin penyusunan SOP dan pendampingan manajemen risiko di setiap unit serta fakultas untuk audit ISO 21001:2018.",
          "achievements": [
            "Mengoordinasikan persiapan dokumen audit sesuai standar ISO 21001:2018.",
            "Memimpin pembuatan dokumen SOP untuk setiap unit dan fakultas.",
            "Membimbing unit kerja dalam diskusi dokumentasi SOP dan Manajemen Risiko.",
            "Mendampingi auditor internal dan eksternal selama proses audit."
          ]
        }
      }'::jsonb,
      4, true
    ),
    (
      'DISKOMINFO Kota Batu — Batu, Indonesia',
      'Internship Fullstack Developer',
      'Jun 2023 — Aug 2023',
      'Led a 4-member team to map departmental workflows and launch a digital letter disposition system for the municipal communications office.',
      '[
        "Coordinated with 8 Diskominfo divisions to develop an accurate departmental Business Map.",
        "Led a team of 4 members to design and develop the digital system on schedule within 3 months.",
        "Directed the design and launch of a digital letter disposition system handling 60+ letters monthly.",
        "Used Figma for UI design and PHP, SQL, HTML for development, supporting 141 active users."
      ]'::jsonb,
      '["PHP","SQL","HTML","Figma","Business Mapping","Team Leadership"]'::jsonb,
      '{
        "id": {
          "period": "Jun 2023 — Agu 2023",
          "description": "Memimpin tim beranggotakan 4 orang untuk memetakan alur kerja dinas dan meluncurkan sistem disposisi surat digital.",
          "achievements": [
            "Berkoordinasi dengan 8 divisi Diskominfo untuk menyusun Business Map alur kerja departemen.",
            "Memimpin tim 4 orang menyelesaikan perancangan dan pengembangan sistem tepat waktu dalam 3 bulan.",
            "Mengarahkan perancangan dan peluncuran sistem disposisi surat digital yang menangani 60+ surat per bulan.",
            "Menggunakan Figma untuk desain UI serta PHP, SQL, dan HTML untuk pengembangan bagi 141 pengguna aktif."
          ]
        }
      }'::jsonb,
      5, true
    );

  -- ----------------------------------------------------------------------------
  -- 2. Education (Fast-Track Master + Bachelor)
  -- ----------------------------------------------------------------------------
  delete from public.about_education;

  insert into public.about_education (
    institution, degree, period, location, description, modules, translations, sort_order, is_published
  )
  values
    (
      'Universitas Islam Negeri Maulana Malik Ibrahim Malang',
      'Master of Informatics (M.Kom) — GPA 3.70/4.00',
      'Aug 2023 — Oct 2025',
      'Malang, Indonesia',
      'Completed a fast-track master’s program, finishing both bachelor’s and master’s degrees in five years with strong discipline and time management. Participated in lecturer-led R&D projects supporting system design, data processing, and informatics education innovation.',
      '["Fast-Track 5-Year Program","System Design & Data Processing","Informatics Education Innovation","Lecturer-Led R&D Projects"]'::jsonb,
      '{
        "id": {
          "degree": "Magister Informatika (M.Kom) — IPK 3.70/4.00",
          "period": "Agu 2023 — Okt 2025",
          "description": "Menyelesaikan program fast-track magister dengan menuntaskan jenjang S1 dan S2 dalam lima tahun. Aktif dalam proyek riset & pengembangan bersama dosen di bidang perancangan sistem, pengolahan data, serta inovasi pendidikan informatika.",
          "modules": [
            "Program Fast-Track 5 Tahun",
            "Perancangan Sistem & Pengolahan Data",
            "Inovasi Pendidikan Informatika",
            "Proyek Riset & Pengembangan Dosen"
          ]
        }
      }'::jsonb,
      0, true
    ),
    (
      'Universitas Islam Negeri Maulana Malik Ibrahim Malang',
      'Bachelor of Informatics Engineering (S.Kom) — GPA 3.74/4.00',
      'Aug 2020 — Jun 2024',
      'Malang, Indonesia',
      'Thesis: Community Project Member Recommendation System Using Web-Based Content-Based Filtering. Served as Vice President of HMPS Encoder (2022), PIC for 10 Department Communities, participated in 15+ department activities, and won 2 Mobile App competition awards.',
      '["Content-Based Filtering (Thesis)","Web & Mobile Engineering","Relational Databases","Vice Chairman HMPS Encoder (2022)","Core Team GDSC Maliki"]'::jsonb,
      '{
        "id": {
          "degree": "Sarjana Teknik Informatika (S.Kom) — IPK 3.74/4.00",
          "period": "Agu 2020 — Jun 2024",
          "description": "Skripsi: Community Project Member Recommendation System Using Web-Based Content-Based Filtering. Menjabat Wakil Ketua HMPS Encoder (2022), PIC 10 Komunitas Jurusan, aktif di 15+ kegiatan prodi, dan meraih 2 penghargaan kompetisi aplikasi mobile.",
          "modules": [
            "Content-Based Filtering (Skripsi)",
            "Rekayasa Web & Mobile",
            "Basis Data Relasional",
            "Wakil Ketua HMPS Encoder (2022)",
            "Core Team GDSC Maliki"
          ]
        }
      }'::jsonb,
      1, true
    );

  -- ----------------------------------------------------------------------------
  -- 3. Awards & Honors
  -- ----------------------------------------------------------------------------
  delete from public.about_awards;

  insert into public.about_awards (
    title, issuer, period, category, description, accent_color, icon_type, translations, sort_order, is_published
  )
  values
    (
      '1st Runner-Up, International Islamic and Science Expo',
      'International Islamic and Science Expo',
      '2022',
      'Mobile App Competition',
      'Developed Shollu Tech App, a prayer motion detector mobile application designed to support interactive worship guidance.',
      'amber', 'trophy',
      '{
        "id": {
          "title": "Juara 2 (1st Runner-Up), International Islamic and Science Expo",
          "category": "Kompetisi Aplikasi Mobile",
          "description": "Mengembangkan Shollu Tech App, aplikasi mobile pendeteksi gerakan salat untuk membantu pembelajaran ibadah."
        }
      }'::jsonb,
      0, true
    ),
    (
      '3rd Winner, Backend Programming Flutter',
      'Flutter & Backend Competition',
      '2021',
      'Competition',
      'Built the backend and Flutter mobile application for Miauw App, a dedicated cat supply store platform.',
      'blue', 'medal',
      '{
        "id": {
          "title": "Juara 3, Backend Programming Flutter",
          "issuer": "Kompetisi Flutter & Backend",
          "category": "Kompetisi",
          "description": "Mengembangkan backend dan aplikasi mobile Flutter untuk Miauw App, platform toko kebutuhan kucing."
        }
      }'::jsonb,
      1, true
    ),
    (
      'Fast-Track Master’s Graduate (S1 + S2 in 5 Years)',
      'UIN Maulana Malik Ibrahim Malang',
      '2020 — 2025',
      'Academic Honor',
      'Completed both Bachelor of Informatics Engineering (GPA 3.74/4.00) and Master of Informatics (GPA 3.70/4.00) within five years.',
      'emerald', 'star',
      '{
        "id": {
          "title": "Lulusan Fast-Track Magister (S1 + S2 dalam 5 Tahun)",
          "category": "Prestasi Akademik",
          "description": "Menuntaskan S1 Teknik Informatika (IPK 3.74/4.00) dan S2 Informatika (IPK 3.70/4.00) dalam lima tahun."
        }
      }'::jsonb,
      2, true
    );

  -- ----------------------------------------------------------------------------
  -- 4. Tech Stack (Updated with Flutter/Dart, Figma, SQL)
  -- ----------------------------------------------------------------------------
  delete from public.about_tech_stack;

  insert into public.about_tech_stack (
    name, category, icon_key, icon_url, accent_color, translations, sort_order, is_published
  )
  values
    ('Laravel', 'Backend Framework', 'laravel', null, 'red', '{}'::jsonb, 0, true),
    ('PHP', 'Backend Core', 'php', null, 'indigo', '{}'::jsonb, 1, true),
    ('Filament', 'Admin Panel & TALL', 'filament', null, 'amber', '{}'::jsonb, 2, true),
    ('React', 'Frontend Ecosystem', 'react', null, 'cyan', '{}'::jsonb, 3, true),
    ('Flutter & Dart', 'Android & Mobile Apps', 'mobile', null, 'sky', '{"id":{"category":"Aplikasi Android & Mobile"}}'::jsonb, 4, true),
    ('Tailwind CSS', 'Design Systems', 'tailwind', null, 'blue', '{}'::jsonb, 5, true),
    ('SQL & PostgreSQL', 'Database & Schemas', 'postgres', null, 'slate', '{"id":{"category":"Basis Data & Skema"}}'::jsonb, 6, true),
    ('Figma', 'UI Design & Flows', 'code', null, 'purple', '{"id":{"category":"Desain UI & Alur"}}'::jsonb, 7, true),
    ('Docker', 'Containers & DevOps', 'docker', null, 'blue', '{}'::jsonb, 8, true),
    ('AI Workflows', 'Automation & Agents', 'ai', null, 'emerald', '{"id":{"category":"Otomatisasi & Agen AI"}}'::jsonb, 9, true);

  -- ----------------------------------------------------------------------------
  -- 4b. Organizational & Leadership Experience (3 roles)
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

  delete from public.about_organizations;

  insert into public.about_organizations (
    organization, role, period, location, description, highlights, skills, translations, sort_order, is_published
  )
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
    );

  -- ----------------------------------------------------------------------------
  -- 5. Sync Contact Email & Social Links in site_settings (preserves CV URL & CMS appearance)
  -- ----------------------------------------------------------------------------
  insert into public.site_settings (id, email, website_label, linkedin_url, github_url, cv_filename)
  values (
    'default',
    'aldianfa7@gmail.com',
    'izzul.dev',
    'https://www.linkedin.com/in/aldianfa/',
    'https://github.com/Aldianfa',
    'CV-Aldian-Faizzul-Anwar.pdf'
  )
  on conflict (id) do update
  set
    email = excluded.email,
    linkedin_url = excluded.linkedin_url,
    github_url = excluded.github_url,
    cv_filename = coalesce(nullif(btrim(public.site_settings.cv_filename), ''), excluded.cv_filename);

  commit;

  notify pgrst, 'reload schema';
