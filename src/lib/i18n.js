export const STORAGE_KEY = 'izzul-lang'
export const DEFAULT_LANG = 'en'
export const SUPPORTED_LANGS = ['en', 'id']

export const TRANSLATIONS = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      work: 'Work',
      stories: 'Stories',
      contact: 'Contact',
      searchTitle: 'Quick search & actions (⌘K / Ctrl+K)',
      searchAria: 'Open command palette',
      switchLanguage: 'Switch language',
    },
    common: {
      loadingPage: 'Loading page...',
      tryAgain: 'Try again',
      copied: 'Copied!',
    },
    home: {
      eyebrow: 'Izzul is building a story archive.',
      greeting: "Hi, I'm Izzul.",
      articlePrefix: 'A',
      vibeCoder: 'vibe coder',
      softwareDeveloper: 'software developer',
      withWord: 'with',
      curiousMind: 'a curious mind.',
      subtitle:
        'A personal website for healthcare, systems, technology, and the small decisions behind meaningful projects.',
      clickAround: 'Click around...',
      memoriesBadge: 'Memories & Journey',
      clickPhotoToCycle: 'Click photo to cycle',
      photoMemories: 'Photo Memories',
      startHere: 'Start here',
      loadingChapters: 'Loading',
      chaptersSuffix: 'chapters',
      shortVersionNotEnough: 'The short version is not enough.',
      letsConnect: "Let's connect.",
      linkedinDesc: 'Professional updates & network.',
      featuredProject: 'Featured project',
      selectedWorksFallback: 'Selected Works & Projects',
      visit: 'Visit ↗',
      projectLabel: 'Project',
      focusAndTech: 'Focus & Tech',
      activeStackDomain: 'Active stack & domain',
      ofWord: 'of',
      curiousAboutMe: 'Curious about me?',
      downloadMe: 'Download me',
      downloadDesc: 'Get my complete CV and experience summary.',
      clickToDownload: 'Click to download',
    },
    work: {
      srTitle: 'Selected work by Izzul',
      hint: 'Explore the work...',
      loadingSr: 'Loading projects…',
      loadErrorTitle: 'The work couldn’t load.',
      loadErrorDesc: 'Please try again in a moment.',
      emptyEyebrow: 'A little more soon',
      emptyTitle: 'Good work takes shape.',
      emptyDesc:
        'Projects will appear here as they’re published. In the meantime, explore the stories behind my journey.',
      exploreStories: 'Explore stories',
      previewComingSoon: 'Preview coming soon',
      sourceCode: 'Source code',
      readAbout: 'Read about',
      linkUnavailable: 'Project link not available',
    },
    projectDetail: {
      allWork: 'All work',
      loadingSr: 'Loading project...',
      loadErrorTitle: 'Project could not load.',
      loadErrorDesc: 'Please try again in a moment.',
      notFoundTitle: 'Project not found.',
      notFoundDesc: 'This project may no longer be published.',
      exploreWork: 'Explore the work',
      selectedWork: 'Selected work',
      visitWebsite: 'Visit Website',
      sourceCode: 'Source code',
      opensNewTab: '(opens in a new tab)',
      previewComingSoon: 'Project preview coming soon.',
      myRole: 'My Role',
      roleFallback: 'Role details coming soon.',
      location: 'Location',
      tools: 'Tools',
      toolsFallback: 'Tools will be added soon.',
      context: 'Context',
      contextFallback: 'The background behind this project will be added soon.',
      description: 'Description',
      descriptionFallback: 'More details about this project are coming soon.',
      nextProject: 'Next project',
    },
    stories: {
      eyebrow: 'A journal by Izzul',
      heading: 'Every chapter shaped the next.',
      subtitle:
        'The work, the experiments, and the decisions along the way. These are the stories behind what I build and how I think.',
      loadingSr: 'Loading stories...',
      loadError: 'Stories could not be loaded. Please try again.',
      empty: 'No story logs published yet.',
      theChapters: 'The chapters',
      storySingular: 'story',
      storyPlural: 'stories',
      chapterLabel: 'Chapter',
      readChapter: 'Read chapter',
      stillBeingWritten: 'The story is still being written.',
      minRead: 'min read',
      backToAll: 'Back to all stories',
      loadingChapter: 'Loading chapter...',
      chapterLoadError: 'This chapter could not be loaded.',
      continueJourney: 'Continue the journey',
      previousChapter: 'Previous chapter',
      nextChapter: 'Next chapter',
      allChapters: 'All chapters',
    },
    about: {
      badge: 'About Me',
      behindTheScenes: 'Behind the scenes',
      whoIsIzzul: 'Who is Izzul?',
      photoTagline: 'Building systems, learning through experiments, and sharing stories.',
      roleTagline: 'Full-Stack Developer @ Medicare',
      website: 'Website',
      email: 'Email',
      location: 'Location',
      locationValue: 'Indonesia / Remote',
      focus: 'Focus',
      focusValue: 'HealthTech & Backend',
      downloadResume: 'Download Resume',
      backToOverview: 'Back to overview',
      explore: 'Explore',
      aboutTitle: 'About the Developer',
      bioQuote:
        '"Hi, I\'m Izzul. I engineer scalable clinical software and intuitive digital systems that solve complex real-world operational challenges."',
      bioParagraph:
        'Specializing in backend monolith architectures with Laravel, Filament, and PostgreSQL, I focus on high-reliability healthcare systems, automated clinic workflows, and responsive user interfaces that reduce mental fatigue for operators.',
      philosophyLabel: 'Philosophy',
      philosophyValue: 'Cognitive simplicity & relational data precision.',
      domainLabel: 'Domain',
      domainValue: 'Healthcare IT, EHR systems, and enterprise tools.',
      storyLogsLabel: 'Story Logs',
      chaptersLabel: 'Chapters',
      storyLogsDesc: 'Read retrospective case studies & project decisions',
      workExpTitle: 'Work Experience',
      clickToExpand: 'Click to expand details',
      keyImpact: 'Key Impact & Responsibilities',
      academicTitle: 'Academic Background',
      coreFocusAreas: 'Core Focus Areas',
      awardsTitle: 'Honors & Awards',
      recognitionsSuffix: 'Recognitions',
      techStackTitle: 'Tech Stack',
      techStackDesc:
        'The tools behind my clinical systems, web applications, and automated workflows.',
      sections: {
        about: {
          label: 'About & Bio',
          eyebrow: 'The person behind the code',
          summary: 'Building thoughtful software for real-world healthcare.',
          meta: 'Philosophy & approach',
        },
        work: {
          label: 'Work Experience',
          eyebrow: 'My journey',
          summary: 'From independent projects to connected clinical systems.',
          meta: '3 roles / 2022 - Present',
        },
        education: {
          label: 'Education',
          eyebrow: 'Foundations',
          summary: 'Computer Science & Informatics',
          meta: '2020 - 2024',
        },
        awards: {
          label: 'Awards',
          eyebrow: 'Milestones',
          summary: 'Recognition for engineering and innovation.',
          meta: '3 recognitions',
        },
        stack: {
          label: 'Tech Stack',
          eyebrow: 'Tools I work with',
          summary: 'From backend architecture to expressive interfaces.',
          meta: '8 technologies',
        },
      },
      experiences: [
        {
          id: 'medicare',
          company: 'Medicare Health Systems',
          role: 'Full-Stack Developer / Backend Specialist',
          period: '2024 — Present',
          description:
            'Leading the architecture and development of clinical backend monolith systems, electronic medical records (EMR), and pharmacy inventory workflows.',
          achievements: [
            'Developed 12+ modular clinical micro-features connecting doctors, pharmacy inventory, and lab results.',
            'Refactored relational queries & indexes, improving database response times across high-traffic clinical hours.',
            'Designed frictionless TALL-stack admin workflows with Filament reducing clinic staff administrative processing time.',
          ],
          skills: ['Laravel', 'Filament', 'PHP', 'PostgreSQL', 'Livewire', 'REST APIs'],
        },
        {
          id: 'independent',
          company: 'Independent Software & Web Projects',
          role: 'Full-Stack Developer',
          period: '2023 — 2024',
          description:
            'Engineered modern reactive client web applications, database schema migrations, and real-time backend integrations.',
          achievements: [
            'Built fast modern web applications with React, Vite, and Tailwind CSS with sub-second page loads.',
            'Implemented real-time database synchronizations and row-level security with Supabase.',
            'Constructed animated interactive storytelling portfolios and client admin dashboards.',
          ],
          skills: ['React', 'Tailwind CSS', 'Vite', 'Supabase', 'Framer Motion'],
        },
        {
          id: 'research',
          company: 'Clinical Systems Research',
          role: 'Software Engineer',
          period: '2022 — 2023',
          description:
            'Researched healthcare data compliance, database optimization, and high-reliability API architectures for medical workflows.',
          achievements: [
            'Analyzed electronic health record data pipelines to improve security and audit trail logging.',
            'Designed database schemas tailored for relational integrity across multi-tenant medical clinics.',
          ],
          skills: ['Database Design', 'MySQL', 'PHP', 'Architecture'],
        },
      ],
      education: [
        {
          institution: 'Universitas / Academic Institution',
          degree: 'Bachelor of Computer Science / Informatics',
          period: '2020 — 2024',
          location: 'Indonesia',
          description:
            'Specialized in Software Engineering, Enterprise Architecture, Database Normalization, and Scalable Web Technologies.',
          modules: [
            'Relational Database Systems',
            'Software Architecture',
            'Data Structures & Algorithms',
            'Web Engineering',
            'Clinical Information Systems',
          ],
        },
      ],
      awards: [
        {
          title: 'Outstanding Project Award',
          issuer: 'University / Tech Showcase',
          period: '2024',
          description:
            'Awarded for engineering an integrated electronic health record and pharmacy stock management system with real-time analytics.',
        },
        {
          title: 'Academic Excellence & Dean’s List',
          issuer: 'Faculty of Computer Science',
          period: '2022 — 2024',
          description:
            'Recognized for exceptional academic performance and top percentile grades in Software Engineering and Database Systems.',
        },
        {
          title: 'HealthTech Hackathon Finalist',
          issuer: 'Regional Health Innovation Hub',
          period: '2023',
          description:
            'Built a prototype for clinical triage automation and medicine dispatch optimization within 48 hours using Laravel & Livewire.',
        },
      ],
    },
    footer: {
      available: 'Available for collaboration',
      headline: "Let's build something meaningful together.",
      description:
        "Have a clinical system, complex product, or engineering problem to discuss? I'm always open to discussing new opportunities.",
      copied: 'Copied! 📋',
      sendEmail: 'Send Email',
      localTime: 'Local Time',
      location: 'Jakarta, Indonesia (GMT+7)',
      navigation: 'Navigation',
      overview: 'Overview',
      aboutMe: 'About Me',
      selectedWork: 'Selected Work',
      storyArchive: 'Story Archive',
      connect: 'Connect',
      resumePdf: 'Resume (PDF)',
      status: 'Status',
      statusCopy: 'Crafting intentional software with high-velocity curiosity.',
      backToTop: 'Back to top',
      rights: 'All rights reserved.',
      colophon: 'Designed with Apple minimalist aesthetics & intentional engineering.',
    },
    palette: {
      placeholder: 'Type a command or search...',
      noResults: 'No results found for',
      trySearching: 'Try searching for Home, Work, Stories, or CV',
      navigate: 'navigate',
      select: 'select',
      footerTitle: 'Izzul Quick Menu',
      catNavigation: 'Navigation',
      catActions: 'Actions',
      catSocials: 'Socials',
      homeTitle: 'Home',
      homeDesc: 'Go to overview & hero story',
      aboutTitle: 'About Me',
      aboutDesc: 'Experience, education, tech stack & honors',
      workTitle: 'Selected Work',
      workDesc: 'Engineering projects, clinical systems & case studies',
      storiesTitle: 'Story Archive',
      storiesDesc: 'Retrospective logs & decision-making essays',
      fontsTitle: 'Typography Lab',
      fontsDesc: 'Font pairing sandbox & design aesthetics',
      switchLangTitle: 'Switch to Bahasa Indonesia',
      switchLangDesc: 'Change website language to Indonesian (ID)',
      switchLangToast: 'Switched to Bahasa Indonesia',
      cvTitle: 'Download Resume (PDF)',
      cvDesc: 'Get complete experience summary and CV',
      cvToast: 'Downloading resume...',
      emailTitle: 'Copy Email Address',
      emailToast: 'Email copied to clipboard! 📋',
      linkedinTitle: 'Open LinkedIn Profile',
      linkedinDesc: 'Professional networking & career updates',
      githubTitle: 'Open GitHub Profile',
      githubDesc: 'Code repositories & open-source activity',
    },
  },

  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      work: 'Karya',
      stories: 'Cerita',
      contact: 'Kontak',
      searchTitle: 'Pencarian cepat & aksi (⌘K / Ctrl+K)',
      searchAria: 'Buka menu perintah cepat',
      switchLanguage: 'Ganti bahasa',
    },
    common: {
      loadingPage: 'Memuat halaman...',
      tryAgain: 'Coba lagi',
      copied: 'Tersalin!',
    },
    home: {
      eyebrow: 'Izzul sedang menyusun arsip cerita.',
      greeting: 'Hai, saya Izzul.',
      articlePrefix: 'Seorang',
      vibeCoder: 'vibe coder',
      softwareDeveloper: 'software developer',
      withWord: 'dengan',
      curiousMind: 'rasa ingin tahu tinggi.',
      subtitle:
        'Website personal tentang teknologi kesehatan, sistem, rekayasa perangkat lunak, dan keputusan kecil di balik proyek bermakna.',
      clickAround: 'Jelajahi kartu...',
      memoriesBadge: 'Kenangan & Perjalanan',
      clickPhotoToCycle: 'Klik foto untuk ganti',
      photoMemories: 'Galeri Foto',
      startHere: 'Mulai di sini',
      loadingChapters: 'Memuat',
      chaptersSuffix: 'bab',
      shortVersionNotEnough: 'Versi singkat saja tidak cukup.',
      letsConnect: 'Mari terhubung.',
      linkedinDesc: 'Pembaruan profesional & jejaring.',
      featuredProject: 'Proyek unggulan',
      selectedWorksFallback: 'Karya & Proyek Pilihan',
      visit: 'Kunjungi ↗',
      projectLabel: 'Proyek',
      focusAndTech: 'Fokus & Teknologi',
      activeStackDomain: 'Stack & domain aktif',
      ofWord: 'dari',
      curiousAboutMe: 'Ingin kenal lebih dekat?',
      downloadMe: 'Unduh CV',
      downloadDesc: 'Dapatkan CV lengkap dan ringkasan pengalaman saya.',
      clickToDownload: 'Klik untuk mengunduh',
    },
    work: {
      srTitle: 'Karya pilihan oleh Izzul',
      hint: 'Jelajahi karya...',
      loadingSr: 'Memuat proyek…',
      loadErrorTitle: 'Daftar karya gagal dimuat.',
      loadErrorDesc: 'Silakan coba lagi beberapa saat lagi.',
      emptyEyebrow: 'Segera hadir',
      emptyTitle: 'Karya baik sedang dibentuk.',
      emptyDesc:
        'Proyek akan tampil di sini saat dipublikasikan. Sementara itu, jelajahi cerita di balik perjalanan saya.',
      exploreStories: 'Jelajahi cerita',
      previewComingSoon: 'Pratinjau segera hadir',
      sourceCode: 'Kode sumber',
      readAbout: 'Baca tentang',
      linkUnavailable: 'Tautan proyek belum tersedia',
    },
    projectDetail: {
      allWork: 'Semua karya',
      loadingSr: 'Memuat proyek...',
      loadErrorTitle: 'Proyek gagal dimuat.',
      loadErrorDesc: 'Silakan coba lagi beberapa saat lagi.',
      notFoundTitle: 'Proyek tidak ditemukan.',
      notFoundDesc: 'Proyek ini mungkin sudah tidak dipublikasikan.',
      exploreWork: 'Jelajahi karya',
      selectedWork: 'Karya pilihan',
      visitWebsite: 'Kunjungi Website',
      sourceCode: 'Kode sumber',
      opensNewTab: '(dibuka di tab baru)',
      previewComingSoon: 'Pratinjau proyek segera hadir.',
      myRole: 'Peran Saya',
      roleFallback: 'Detail peran akan segera ditambahkan.',
      location: 'Lokasi',
      tools: 'Teknologi',
      toolsFallback: 'Daftar teknologi akan segera ditambahkan.',
      context: 'Konteks',
      contextFallback: 'Latar belakang proyek ini akan segera ditambahkan.',
      description: 'Deskripsi',
      descriptionFallback: 'Detail lengkap proyek ini akan segera ditambahkan.',
      nextProject: 'Proyek berikutnya',
    },
    stories: {
      eyebrow: 'Jurnal oleh Izzul',
      heading: 'Setiap bab membentuk bab berikutnya.',
      subtitle:
        'Karya, eksperimen, dan keputusan di sepanjang perjalanan. Inilah cerita di balik apa yang saya bangun dan cara saya berpikir.',
      loadingSr: 'Memuat cerita...',
      loadError: 'Cerita gagal dimuat. Silakan coba lagi.',
      empty: 'Belum ada cerita yang dipublikasikan.',
      theChapters: 'Daftar bab',
      storySingular: 'cerita',
      storyPlural: 'cerita',
      chapterLabel: 'Bab',
      readChapter: 'Baca bab',
      stillBeingWritten: 'Cerita ini masih terus ditulis.',
      minRead: 'menit baca',
      backToAll: 'Kembali ke semua cerita',
      loadingChapter: 'Memuat bab...',
      chapterLoadError: 'Bab ini gagal dimuat.',
      continueJourney: 'Lanjutkan perjalanan',
      previousChapter: 'Bab sebelumnya',
      nextChapter: 'Bab berikutnya',
      allChapters: 'Semua bab',
    },
    about: {
      badge: 'Tentang Saya',
      behindTheScenes: 'Di balik layar',
      whoIsIzzul: 'Siapa itu Izzul?',
      photoTagline: 'Membangun sistem, belajar lewat eksperimen, dan berbagi cerita.',
      roleTagline: 'Full-Stack Developer @ Medicare',
      website: 'Website',
      email: 'Email',
      location: 'Lokasi',
      locationValue: 'Indonesia / Remote',
      focus: 'Fokus',
      focusValue: 'HealthTech & Backend',
      downloadResume: 'Unduh Resume',
      backToOverview: 'Kembali ke ringkasan',
      explore: 'Jelajahi',
      aboutTitle: 'Tentang Developer',
      bioQuote:
        '"Hai, saya Izzul. Saya merancang perangkat lunak klinis yang skalabel dan sistem digital intuitif untuk menyelesaikan tantangan operasional nyata."',
      bioParagraph:
        'Berfokus pada arsitektur backend monolit menggunakan Laravel, Filament, dan PostgreSQL, saya membangun sistem layanan kesehatan dengan reliabilitas tinggi, alur kerja klinik otomatis, dan antarmuka responsif yang meringankan beban operasional pengguna.',
      philosophyLabel: 'Filosofi',
      philosophyValue: 'Kesederhanaan kognitif & presisi data relasional.',
      domainLabel: 'Domain',
      domainValue: 'IT Kesehatan, sistem rekam medis (EMR/EHR), dan perangkat enterprise.',
      storyLogsLabel: 'Catatan Cerita',
      chaptersLabel: 'Bab',
      storyLogsDesc: 'Baca studi kasus retrospektif & keputusan arsitektur proyek',
      workExpTitle: 'Pengalaman Kerja',
      clickToExpand: 'Klik untuk lihat detail',
      keyImpact: 'Dampak Utama & Tanggung Jawab',
      academicTitle: 'Latar Belakang Pendidikan',
      coreFocusAreas: 'Bidang Fokus Utama',
      awardsTitle: 'Penghargaan & Prestasi',
      recognitionsSuffix: 'Penghargaan',
      techStackTitle: 'Tech Stack',
      techStackDesc:
        'Teknologi di balik sistem klinis, aplikasi web, dan alur otomatisasi yang saya bangun.',
      sections: {
        about: {
          label: 'Tentang & Bio',
          eyebrow: 'Sosok di balik kode',
          summary: 'Membangun perangkat lunak yang berdampak nyata untuk dunia kesehatan.',
          meta: 'Filosofi & pendekatan',
        },
        work: {
          label: 'Pengalaman Kerja',
          eyebrow: 'Perjalanan karier',
          summary: 'Dari proyek independen hingga sistem klinis terintegrasi.',
          meta: '3 peran / 2022 - Sekarang',
        },
        education: {
          label: 'Pendidikan',
          eyebrow: 'Fondasi',
          summary: 'Ilmu Komputer & Informatika',
          meta: '2020 - 2024',
        },
        awards: {
          label: 'Penghargaan',
          eyebrow: 'Pencapaian',
          summary: 'Apresiasi di bidang rekayasa dan inovasi.',
          meta: '3 penghargaan',
        },
        stack: {
          label: 'Tech Stack',
          eyebrow: 'Perangkat kerja saya',
          summary: 'Dari arsitektur backend hingga antarmuka yang ekspresif.',
          meta: '8 teknologi',
        },
      },
      experiences: [
        {
          id: 'medicare',
          company: 'Medicare Health Systems',
          role: 'Full-Stack Developer / Spesialis Backend',
          period: '2024 — Sekarang',
          description:
            'Memimpin arsitektur dan pengembangan sistem backend klinis, rekam medis elektronik (EMR), serta alur inventaris farmasi.',
          achievements: [
            'Mengembangkan 12+ modul fitur klinis yang menghubungkan dokter, stok farmasi, dan hasil laboratorium.',
            'Mengoptimasi query relasional & indeks database untuk menjaga kecepatan akses pada jam operasional padat.',
            'Merancang panel admin TALL-stack dengan Filament untuk memangkas waktu administrasi staf klinik.',
          ],
          skills: ['Laravel', 'Filament', 'PHP', 'PostgreSQL', 'Livewire', 'REST APIs'],
        },
        {
          id: 'independent',
          company: 'Proyek Perangkat Lunak & Web Independen',
          role: 'Full-Stack Developer',
          period: '2023 — 2024',
          description:
            'Membangun aplikasi web reaktif modern, migrasi skema database, dan integrasi backend real-time.',
          achievements: [
            'Membangun aplikasi web modern yang cepat menggunakan React, Vite, dan Tailwind CSS.',
            'Mengimplementasikan sinkronisasi database real-time dan Row-Level Security dengan Supabase.',
            'Merancang portofolio storytelling interaktif dan dashboard admin untuk klien.',
          ],
          skills: ['React', 'Tailwind CSS', 'Vite', 'Supabase', 'Framer Motion'],
        },
        {
          id: 'research',
          company: 'Riset Sistem Klinis',
          role: 'Software Engineer',
          period: '2022 — 2023',
          description:
            'Meneliti kepatuhan data kesehatan, optimasi database, dan arsitektur API berkeandalan tinggi untuk alur medis.',
          achievements: [
            'Menganalisis alur data rekam medis elektronik untuk meningkatkan keamanan dan pencatatan audit trail.',
            'Merancang skema database dengan integritas relasional tinggi untuk klinik medis multi-tenant.',
          ],
          skills: ['Database Design', 'MySQL', 'PHP', 'Architecture'],
        },
      ],
      education: [
        {
          institution: 'Universitas / Institusi Akademik',
          degree: 'Sarjana Ilmu Komputer / Informatika',
          period: '2020 — 2024',
          location: 'Indonesia',
          description:
            'Fokus pada Rekayasa Perangkat Lunak, Arsitektur Enterprise, Normalisasi Basis Data, dan Teknologi Web Skalabel.',
          modules: [
            'Sistem Basis Data Relasional',
            'Arsitektur Perangkat Lunak',
            'Struktur Data & Algoritma',
            'Rekayasa Web',
            'Sistem Informasi Klinis',
          ],
        },
      ],
      awards: [
        {
          title: 'Outstanding Project Award',
          issuer: 'Universitas / Tech Showcase',
          period: '2024',
          description:
            'Dianugerahkan atas pengembangan sistem rekam medis elektronik dan manajemen stok farmasi terintegrasi dengan analitik real-time.',
        },
        {
          title: 'Academic Excellence & Dean’s List',
          issuer: 'Fakultas Ilmu Komputer',
          period: '2022 — 2024',
          description:
            'Diakui atas prestasi akademik unggul pada mata kuliah Rekayasa Perangkat Lunak dan Sistem Basis Data.',
        },
        {
          title: 'Finalis HealthTech Hackathon',
          issuer: 'Regional Health Innovation Hub',
          period: '2023',
          description:
            'Membangun prototipe otomatisasi triase klinis dan optimasi distribusi obat dalam 48 jam menggunakan Laravel & Livewire.',
        },
      ],
    },
    footer: {
      available: 'Terbuka untuk kolaborasi',
      headline: 'Mari bangun sesuatu yang bermakna bersama.',
      description:
        'Punya sistem klinis, produk kompleks, atau tantangan engineering untuk didiskusikan? Saya selalu terbuka untuk peluang baru.',
      copied: 'Tersalin! 📋',
      sendEmail: 'Kirim Email',
      localTime: 'Waktu Lokal',
      location: 'Jakarta, Indonesia (GMT+7)',
      navigation: 'Navigasi',
      overview: 'Ringkasan',
      aboutMe: 'Tentang Saya',
      selectedWork: 'Karya Pilihan',
      storyArchive: 'Arsip Cerita',
      connect: 'Terhubung',
      resumePdf: 'Resume (PDF)',
      status: 'Status',
      statusCopy: 'Merancang perangkat lunak penuh niat dengan rasa ingin tahu tinggi.',
      backToTop: 'Kembali ke atas',
      rights: 'Seluruh hak cipta dilindungi.',
      colophon: 'Dirancang dengan estetika minimalis & rekayasa perangkat lunak yang terencana.',
    },
    palette: {
      placeholder: 'Ketik perintah atau cari...',
      noResults: 'Tidak ada hasil untuk',
      trySearching: 'Coba cari Beranda, Karya, Cerita, atau CV',
      navigate: 'navigasi',
      select: 'pilih',
      footerTitle: 'Menu Cepat Izzul',
      catNavigation: 'Navigasi',
      catActions: 'Aksi',
      catSocials: 'Sosial',
      homeTitle: 'Beranda',
      homeDesc: 'Buka ringkasan & cerita utama',
      aboutTitle: 'Tentang Saya',
      aboutDesc: 'Pengalaman, pendidikan, tech stack & penghargaan',
      workTitle: 'Karya Pilihan',
      workDesc: 'Proyek engineering, sistem klinis & studi kasus',
      storiesTitle: 'Arsip Cerita',
      storiesDesc: 'Catatan retrospektif & esai pengambilan keputusan',
      fontsTitle: 'Lab Tipografi',
      fontsDesc: 'Eksperimen font & estetika desain',
      switchLangTitle: 'Ganti ke English (EN)',
      switchLangDesc: 'Ubah bahasa website ke bahasa Inggris (EN)',
      switchLangToast: 'Switched to English',
      cvTitle: 'Unduh Resume (PDF)',
      cvDesc: 'Dapatkan ringkasan pengalaman lengkap dan CV',
      cvToast: 'Mengunduh resume...',
      emailTitle: 'Salin Alamat Email',
      emailToast: 'Email disalin ke clipboard! 📋',
      linkedinTitle: 'Buka Profil LinkedIn',
      linkedinDesc: 'Jejaring profesional & pembaruan karier',
      githubTitle: 'Buka Profil GitHub',
      githubDesc: 'Repositori kode & aktivitas open-source',
    },
  },
}

/**
 * Returns a localized view of a Supabase `projects` row for the active language.
 * Falls back cleanly to English default fields whenever a translation field is blank.
 */
export function localizeProject(project, lang = DEFAULT_LANG) {
  if (!project) return project
  if (!lang || lang === 'en') return project

  const localized = project.translations?.[lang]
  const pick = (key) => {
    const val = localized?.[key]
    return typeof val === 'string' && val.trim() ? val : project[key]
  }

  const gallery = Array.isArray(project.gallery_images)
    ? project.gallery_images.map((item) => {
        if (!item || typeof item !== 'object') return item
        const altCaptionKey = `caption_${lang}`
        const translatedCaption = item[altCaptionKey]
        return {
          ...item,
          caption:
            typeof translatedCaption === 'string' && translatedCaption.trim()
              ? translatedCaption
              : item.caption || '',
        }
      })
    : project.gallery_images

  return {
    ...project,
    title: pick('title'),
    summary: pick('summary'),
    role: pick('role'),
    context: pick('context'),
    description: pick('description'),
    gallery_images: gallery,
  }
}

function pickLocalizedText(item, lang, key) {
  if (!lang || lang === 'en') return item?.[key]
  const val = item?.translations?.[lang]?.[key]
  return typeof val === 'string' && val.trim() ? val : item?.[key]
}

function pickLocalizedArray(item, lang, key) {
  const base = Array.isArray(item?.[key]) ? item[key] : []
  if (!lang || lang === 'en') return base
  const val = item?.translations?.[lang]?.[key]
  return Array.isArray(val) && val.length > 0 ? val : base
}

export function localizeExperience(item, lang = DEFAULT_LANG) {
  if (!item) return item
  return {
    ...item,
    company: pickLocalizedText(item, lang, 'company'),
    role: pickLocalizedText(item, lang, 'role'),
    period: pickLocalizedText(item, lang, 'period'),
    description: pickLocalizedText(item, lang, 'description'),
    achievements: pickLocalizedArray(item, lang, 'achievements'),
    skills: Array.isArray(item.skills) ? item.skills : [],
  }
}

export function localizeEducation(item, lang = DEFAULT_LANG) {
  if (!item) return item
  return {
    ...item,
    institution: pickLocalizedText(item, lang, 'institution'),
    degree: pickLocalizedText(item, lang, 'degree'),
    period: pickLocalizedText(item, lang, 'period'),
    location: pickLocalizedText(item, lang, 'location'),
    description: pickLocalizedText(item, lang, 'description'),
    modules: pickLocalizedArray(item, lang, 'modules'),
  }
}

export function localizeAward(item, lang = DEFAULT_LANG) {
  if (!item) return item
  return {
    ...item,
    title: pickLocalizedText(item, lang, 'title'),
    issuer: pickLocalizedText(item, lang, 'issuer'),
    period: pickLocalizedText(item, lang, 'period'),
    category: pickLocalizedText(item, lang, 'category'),
    description: pickLocalizedText(item, lang, 'description'),
  }
}

export function localizeTechStackItem(item, lang = DEFAULT_LANG) {
  if (!item) return item
  return {
    ...item,
    category: pickLocalizedText(item, lang, 'category'),
  }
}
