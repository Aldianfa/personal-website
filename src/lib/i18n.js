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
      photoTagline: 'Full-Stack Developer & M.Kom building hospital, web, and mobile systems across Malaysia & Indonesia.',
      roleTagline: 'Full-Stack Developer @ Hospital Penawar',
      website: 'Website',
      email: 'Email',
      location: 'Location',
      locationValue: 'Malaysia & Indonesia',
      focus: 'Focus',
      focusValue: 'HealthTech, Web & Mobile',
      downloadResume: 'Download Resume',
      backToOverview: 'Back to overview',
      explore: 'Explore',
      aboutTitle: 'About the Developer',
      bioQuote:
        '"Hi, I\'m Aldian Faizzul Anwar (Izzul) — a Master of Computer Science (M.Kom) graduate and Full-Stack Developer building reliable hospital, web, and mobile systems across Malaysia and Indonesia."',
      bioParagraph:
        'With over 2 years of hands-on experience in healthcare, hospitality, government, and education sectors, I bridge business workflow analysis (Use Case Diagrams, Flowcharts, and ISO 21001:2018 compliance) with clean full-stack execution using Laravel, PHP, React, Flutter/Dart, and SQL.',
      philosophyLabel: 'Philosophy',
      philosophyValue: 'Workflow clarity first, then reliable and maintainable software.',
      domainLabel: 'Domain',
      domainValue: 'Hospital systems, web & Android apps, and ISO-compliant workflows.',
      storyLogsLabel: 'Story Logs',
      chaptersLabel: 'Chapters',
      storyLogsDesc: 'Read retrospective case studies & project decisions',
      workExpTitle: 'Work Experience',
      clickToExpand: 'Click to expand details',
      keyImpact: 'Key Impact & Responsibilities',
      academicTitle: 'Academic Background',
      coreFocusAreas: 'Core Focus Areas',
      organizationsTitle: 'Organizations & Leadership',
      organizationsSubtitle: 'Student governance, developer communities & partnerships',
      orgHighlightsLabel: 'Leadership & Impact',
      awardsTitle: 'Honors & Awards',
      recognitionsSuffix: 'Recognitions',
      techStackTitle: 'Tech Stack',
      techStackDesc:
        'The tools behind my clinical systems, web applications, and automated workflows.',
      sections: {
        about: {
          label: 'About & Bio',
          eyebrow: 'The person behind the code',
          summary: 'M.Kom graduate & Full-Stack Developer working across Malaysia & Indonesia.',
          meta: 'Philosophy & approach',
        },
        work: {
          label: 'Work Experience',
          eyebrow: 'My journey',
          summary: 'From government & software house projects to hospital systems in Malaysia.',
          meta: '6 roles / 2023 - Present',
        },
        education: {
          label: 'Education',
          eyebrow: 'Foundations',
          summary: 'Fast-Track Master (M.Kom) & Bachelor of Informatics',
          meta: '2020 - 2025',
        },
        organizations: {
          label: 'Organizations',
          eyebrow: 'Leadership & Community',
          summary: 'Vice Chairman HMPS Encoder & Core Team GDSC Maliki.',
          meta: '3 leadership roles',
        },
        awards: {
          label: 'Awards',
          eyebrow: 'Milestones',
          summary: 'Mobile app competitions & fast-track academic honors.',
          meta: '3 recognitions',
        },
        stack: {
          label: 'Tech Stack',
          eyebrow: 'Tools I work with',
          summary: 'Web, mobile, database, and UI design tools I ship with.',
          meta: '10 technologies',
        },
      },
      experiences: [
        {
          id: 'hospital-penawar',
          company: 'Hospital Penawar — Johor Bahru, Malaysia',
          role: 'Fullstack Developer',
          period: 'Jan 2025 — Present',
          description:
            'Analyzing hospital business workflows across 6+ departments and building internal healthcare systems supporting clinical, pharmacy, and administrative teams.',
          achievements: [
            'Analyzed hospital business workflows across 6+ departments to identify key pain points and define system requirements.',
            'Created 10+ Use Case Diagrams, Feature Breakdowns, and Flowcharts to map out seamless hospital operations.',
            'Collaborated with medical staff, pharmacists, and administrative teams to gather real-world feedback and iterate improvements.',
            'Designed and developed 5+ internal hospital system features including patient management, inventory tracking, and administrative workflows.',
          ],
          skills: ['Laravel', 'PHP', 'SQL', 'System Analysis', 'Use Case & Flowcharts', 'Healthcare IT'],
        },
        {
          id: 'ekata-technology',
          company: 'EKATA Technology Indonesia — Malang, Indonesia',
          role: 'Web and Mobile Developer',
          period: 'Jan 2024 — Dec 2024',
          description:
            'Developed custom web and Android applications for clients at a software house / startup, from requirement gathering through QA testing.',
          achievements: [
            'Contributed to over 5 web and Android projects within six months, both independently and in cross-functional teams.',
            'Built database-backed web and mobile applications using PHP, HTML, CSS, SQL, and Dart.',
            'Performed functional testing across websites and apps, achieving a 95% functional success rate.',
            'Gathered user requirements and authored system user guides for client handovers.',
          ],
          skills: ['PHP', 'Dart', 'Flutter', 'SQL', 'HTML/CSS', 'QA Testing'],
        },
        {
          id: 'best-q-manado',
          company: 'Best-Q Institute — IAIN Manado',
          role: 'IT and Onsite Staff Audit ISO 21001:2018',
          period: 'Jul 2024 — Oct 2024',
          description:
            'Supported institutional ISO 21001:2018 quality management audits and built reporting automation tools.',
          achievements: [
            'Coordinated preparation and archiving of audit documentation in full compliance with ISO 21001:2018 standards.',
            'Assisted internal and external auditors throughout onsite audit sessions.',
            'Built Excel automation tools to accelerate audit data processing and reporting.',
          ],
          skills: ['ISO 21001:2018', 'Excel Automation', 'Compliance', 'Documentation'],
        },
        {
          id: 'lph-uin-malang',
          company: 'UIN Malang Halal Inspection Institute (LPH) — Malang, Indonesia',
          role: 'Web Developer',
          period: 'Jan 2024 — Mar 2024',
          description:
            'Led development and launch of a Laravel web platform to streamline halal inspection data processing and certification reporting.',
          achievements: [
            'Coordinated with 4 divisions to gather system requirements and operational needs.',
            'Assisted in analyzing 130+ halal inspection reports to streamline certification data workflows.',
            'Directed the launch of a new Laravel web system using PHP, SQL, HTML, and CSS.',
          ],
          skills: ['Laravel', 'PHP', 'SQL', 'HTML/CSS', 'System Analysis'],
        },
        {
          id: 'best-q-uin-malang',
          company: 'Best-Q Institute — UIN Malang',
          role: 'IT and Onsite Staff Audit ISO 21001:2018',
          period: 'Oct 2023 — Dec 2023',
          description:
            'Led SOP creation and risk management guidance across university units and faculties for ISO 21001:2018 audits.',
          achievements: [
            'Coordinated preparation of audit documents compliant with ISO 21001:2018 standards.',
            'Led creation of SOP documentation for each institutional unit and faculty.',
            'Guided units through SOP documentation and Risk Management workshops alongside auditors.',
          ],
          skills: ['ISO 21001:2018', 'SOP Design', 'Risk Management', 'Audit Support'],
        },
        {
          id: 'diskominfo-batu',
          company: 'DISKOMINFO Kota Batu — Batu, Indonesia',
          role: 'Internship Fullstack Developer',
          period: 'Jun 2023 — Aug 2023',
          description:
            'Led a 4-member team to map departmental workflows and launch a digital letter disposition system for the municipal communications office.',
          achievements: [
            'Coordinated with 8 Diskominfo divisions to construct an accurate departmental Business Map.',
            'Led a team of 4 members to deliver the digital system on schedule within 3 months.',
            'Launched a digital letter disposition platform handling 60+ letters monthly for 141 active users.',
            'Designed UI prototypes in Figma and implemented backend & frontend with PHP, SQL, and HTML.',
          ],
          skills: ['PHP', 'SQL', 'HTML', 'Figma', 'Business Mapping', 'Team Leadership'],
        },
      ],
      education: [
        {
          institution: 'Universitas Islam Negeri Maulana Malik Ibrahim Malang',
          degree: 'Master of Informatics (M.Kom) — GPA 3.70/4.00',
          period: 'Aug 2023 — Oct 2025',
          location: 'Malang, Indonesia',
          description:
            'Completed an accelerated fast-track master’s program, earning both Bachelor’s and Master’s degrees within five years while contributing to lecturer-led R&D projects.',
          modules: [
            'Fast-Track 5-Year Program',
            'System Design & Data Processing',
            'Informatics Education Innovation',
            'Applied R&D Projects',
          ],
        },
        {
          institution: 'Universitas Islam Negeri Maulana Malik Ibrahim Malang',
          degree: 'Bachelor of Informatics Engineering (S.Kom) — GPA 3.74/4.00',
          period: 'Aug 2020 — Jun 2024',
          location: 'Malang, Indonesia',
          description:
            'Thesis: Community Project Member Recommendation System Using Web-Based Content-Based Filtering. Served as Vice President of HMPS Encoder (2022), PIC for 10 Department Communities, and won 2 Mobile App competition awards.',
          modules: [
            'Content-Based Filtering (Thesis)',
            'Web & Mobile Engineering',
            'Relational Databases',
            'HMPS Encoder Vice President',
            'GDSC Maliki Core Team',
          ],
        },
      ],
      organizations: [
        {
          id: 'hmps-encoder-vc',
          organization: 'HMPS Encoder (Informatics Student Association)',
          role: 'Vice Chairman',
          period: 'Jul 2022 — Dec 2022',
          location: 'UIN Maulana Malik Ibrahim Malang',
          description:
            'Directed cross-divisional student governance and IT community programs for the Informatics Engineering department.',
          highlights: [
            'Managed 7 divisions with 60 members, successfully overseeing the execution of 30+ departmental programs.',
            'Served as Person in Charge (PIC) for the IT Community, organizing 15+ IT workshops and events to sharpen students’ practical technology skills.',
            'Coordinated strategic alignment between department leadership, student committees, and 10 technical communities.',
          ],
          skills: ['Leadership', 'Team Management', 'Program Strategy', 'IT Community', 'Public Speaking'],
        },
        {
          id: 'gdsc-maliki',
          organization: 'GDSC Maliki (Google Developer Student Club)',
          role: 'Core Team Partnership & Affiliation',
          period: 'Sep 2022 — Jan 2023',
          location: 'UIN Maulana Malik Ibrahim Malang',
          description:
            'Built strategic external partnerships and strengthened collaboration across campus developer communities.',
          highlights: [
            'Led a team of 4 members to coordinate partnership initiatives and event collaborations.',
            'Established partnerships with 2+ external tech organizations to broaden industry exposure for students.',
            'Managed affiliation and collaborative programs with 11 internal campus communities.',
          ],
          skills: ['Partnership', 'Stakeholder Communication', 'Community Building', 'Team Leadership'],
        },
        {
          id: 'hmps-encoder-pr',
          organization: 'HMPS Encoder (Informatics Student Association)',
          role: 'Staff of Public Relation',
          period: 'Jul 2021 — Dec 2021',
          location: 'UIN Maulana Malik Ibrahim Malang',
          description:
            'Managed external communications, student liaison channels, and digital outreach for large-scale department events.',
          highlights: [
            'Acted as primary liaison between the student association and 400+ department students.',
            'Co-organized a virtual event that attracted over 1,000 participants.',
            'Grew the association’s Instagram engagement by 90% through targeted digital campaigns and consistent content.',
          ],
          skills: ['Public Relations', 'Event Communication', 'Digital Outreach', 'Community Engagement'],
        },
      ],
      awards: [
        {
          title: '1st Runner-Up, International Islamic and Science Expo',
          issuer: 'International Islamic and Science Expo',
          period: '2022',
          description:
            'Developed Shollu Tech App, a mobile prayer motion detector application built to assist worship guidance.',
        },
        {
          title: '3rd Winner, Backend Programming Flutter',
          issuer: 'Mobile App & Backend Competition',
          period: '2021',
          description:
            'Engineered the backend and Flutter application for Miauw App, a dedicated cat supply store platform.',
        },
        {
          title: 'Fast-Track Master’s Graduate (S1 + S2 in 5 Years)',
          issuer: 'UIN Maulana Malik Ibrahim Malang',
          period: '2020 — 2025',
          description:
            'Completed both Bachelor of Informatics Engineering (GPA 3.74/4.00) and Master of Informatics (GPA 3.70/4.00) in five years.',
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
      photoTagline: 'Full-Stack Developer & M.Kom yang membangun sistem rumah sakit, web, dan mobile di Malaysia & Indonesia.',
      roleTagline: 'Full-Stack Developer @ Hospital Penawar',
      website: 'Website',
      email: 'Email',
      location: 'Lokasi',
      locationValue: 'Malaysia & Indonesia',
      focus: 'Fokus',
      focusValue: 'HealthTech, Web & Mobile',
      downloadResume: 'Unduh Resume',
      backToOverview: 'Kembali ke ringkasan',
      explore: 'Jelajahi',
      aboutTitle: 'Tentang Developer',
      bioQuote:
        '"Hai, saya Aldian Faizzul Anwar (Izzul) — lulusan Magister Ilmu Komputer (M.Kom) dan Full-Stack Developer yang membangun sistem rumah sakit, web, dan mobile di Malaysia serta Indonesia."',
      bioParagraph:
        'Dengan pengalaman lebih dari 2 tahun di sektor kesehatan, hospitaliti, pemerintahan, dan pendidikan, saya memadukan analisis proses bisnis (Use Case Diagram, Flowchart, hingga audit ISO 21001:2018) dengan eksekusi full-stack menggunakan Laravel, PHP, React, Flutter/Dart, dan SQL.',
      philosophyLabel: 'Filosofi',
      philosophyValue: 'Kejelasan alur bisnis lebih dulu, baru perangkat lunak yang andal & mudah dirawat.',
      domainLabel: 'Domain',
      domainValue: 'Sistem rumah sakit, aplikasi web & Android, dan alur kerja standar ISO.',
      storyLogsLabel: 'Catatan Cerita',
      chaptersLabel: 'Bab',
      storyLogsDesc: 'Baca studi kasus retrospektif & keputusan arsitektur proyek',
      workExpTitle: 'Pengalaman Kerja',
      clickToExpand: 'Klik untuk lihat detail',
      keyImpact: 'Dampak Utama & Tanggung Jawab',
      academicTitle: 'Latar Belakang Pendidikan',
      coreFocusAreas: 'Bidang Fokus Utama',
      organizationsTitle: 'Organisasi & Kepemimpinan',
      organizationsSubtitle: 'Kepengurusan mahasiswa, komunitas developer & kemitraan',
      orgHighlightsLabel: 'Kepemimpinan & Dampak',
      awardsTitle: 'Penghargaan & Prestasi',
      recognitionsSuffix: 'Penghargaan',
      techStackTitle: 'Tech Stack',
      techStackDesc:
        'Teknologi di balik sistem klinis, aplikasi web, dan alur otomatisasi yang saya bangun.',
      sections: {
        about: {
          label: 'Tentang & Bio',
          eyebrow: 'Sosok di balik kode',
          summary: 'Lulusan M.Kom & Full-Stack Developer dengan pengalaman di Malaysia & Indonesia.',
          meta: 'Filosofi & pendekatan',
        },
        work: {
          label: 'Pengalaman Kerja',
          eyebrow: 'Perjalanan karier',
          summary: 'Dari instansi pemerintah & software house hingga sistem rumah sakit di Malaysia.',
          meta: '6 peran / 2023 - Sekarang',
        },
        education: {
          label: 'Pendidikan',
          eyebrow: 'Fondasi',
          summary: 'Fast-Track Magister (M.Kom) & Sarjana Teknik Informatika',
          meta: '2020 - 2025',
        },
        organizations: {
          label: 'Organisasi',
          eyebrow: 'Kepemimpinan & Komunitas',
          summary: 'Wakil Ketua HMPS Encoder & Core Team GDSC Maliki.',
          meta: '3 peran kepemimpinan',
        },
        awards: {
          label: 'Penghargaan',
          eyebrow: 'Pencapaian',
          summary: 'Kompetisi aplikasi mobile & prestasi akademik fast-track.',
          meta: '3 penghargaan',
        },
        stack: {
          label: 'Tech Stack',
          eyebrow: 'Perangkat kerja saya',
          summary: 'Teknologi web, mobile, basis data, dan desain UI yang saya gunakan.',
          meta: '10 teknologi',
        },
      },
      experiences: [
        {
          id: 'hospital-penawar',
          company: 'Hospital Penawar — Johor Bahru, Malaysia',
          role: 'Fullstack Developer',
          period: 'Jan 2025 — Sekarang',
          description:
            'Menganalisis alur bisnis rumah sakit di 6+ departemen dan membangun sistem internal kesehatan untuk tim medis, farmasi, dan administrasi.',
          achievements: [
            'Menganalisis alur bisnis rumah sakit di 6+ departemen untuk memetakan kendala utama dan merumuskan kebutuhan sistem.',
            'Menyusun 10+ Use Case Diagram, Feature Breakdown, dan Flowchart guna memastikan kelancaran operasional rumah sakit.',
            'Berkolaborasi dengan tenaga medis, apoteker, dan tim administrasi untuk menghimpun umpan balik pengguna nyata.',
            'Merancang dan mengembangkan 5+ fitur sistem internal rumah sakit termasuk manajemen pasien, pelacakan inventaris, dan alur administrasi.',
          ],
          skills: ['Laravel', 'PHP', 'SQL', 'System Analysis', 'Use Case & Flowcharts', 'Healthcare IT'],
        },
        {
          id: 'ekata-technology',
          company: 'EKATA Technology Indonesia — Malang, Indonesia',
          role: 'Web and Mobile Developer',
          period: 'Jan 2024 — Des 2024',
          description:
            'Mengembangkan sistem web dan aplikasi Android sesuai kebutuhan klien di software house / startup, mulai dari pengumpulan kebutuhan hingga pengujian.',
          achievements: [
            'Berkontribusi pada lebih dari 5 proyek web & Android dalam enam bulan secara individu maupun kolaborasi tim.',
            'Mengembangkan aplikasi berbasis PHP, HTML, CSS, SQL, dan Dart untuk pengelolaan basis data, web, dan Android.',
            'Melakukan pengujian aplikasi dan website dengan tingkat keberhasilan fungsional mencapai 95%.',
            'Menyusun dokumen kebutuhan pengguna dan panduan penggunaan (user guide) untuk berbagai sistem.',
          ],
          skills: ['PHP', 'Dart', 'Flutter', 'SQL', 'HTML/CSS', 'QA Testing'],
        },
        {
          id: 'best-q-manado',
          company: 'Best-Q Institute — IAIN Manado',
          role: 'IT and Onsite Staff Audit ISO 21001:2018',
          period: 'Jul 2024 — Okt 2024',
          description:
            'Mendukung proses audit sistem manajemen mutu ISO 21001:2018 serta membangun alat otomatisasi pelaporan.',
          achievements: [
            'Mengoordinasikan persiapan dan pengarsipan dokumen audit agar seluruhnya sesuai standar ISO 21001:2018.',
            'Mendampingi auditor internal dan eksternal selama pelaksanaan audit.',
            'Membangun alat otomatisasi berbasis Excel untuk meningkatkan efisiensi pengolahan data dan pelaporan audit.',
          ],
          skills: ['ISO 21001:2018', 'Excel Automation', 'Compliance', 'Documentation'],
        },
        {
          id: 'lph-uin-malang',
          company: 'Lembaga Pemeriksa Halal (LPH) UIN Malang — Malang, Indonesia',
          role: 'Web Developer',
          period: 'Jan 2024 — Mar 2024',
          description:
            'Memimpin peluncuran sistem web berbasis Laravel untuk memperlancar pengolahan data pemeriksaan halal dan pelaporan sertifikasi.',
          achievements: [
            'Berkoordinasi dengan 4 divisi untuk menghimpun kebutuhan sistem.',
            'Membantu menganalisis lebih dari 130 laporan pemeriksaan halal guna menyederhanakan pelaporan sertifikasi.',
            'Mengarahkan peluncuran sistem web baru untuk LPH menggunakan Laravel, PHP, SQL, HTML, dan CSS.',
          ],
          skills: ['Laravel', 'PHP', 'SQL', 'HTML/CSS', 'System Analysis'],
        },
        {
          id: 'best-q-uin-malang',
          company: 'Best-Q Institute — UIN Malang',
          role: 'IT and Onsite Staff Audit ISO 21001:2018',
          period: 'Okt 2023 — Des 2023',
          description:
            'Memimpin penyusunan SOP dan pendampingan manajemen risiko di setiap unit serta fakultas untuk audit ISO 21001:2018.',
          achievements: [
            'Mengoordinasikan persiapan dokumen audit sesuai standar ISO 21001:2018.',
            'Memimpin pembuatan dokumen SOP untuk setiap unit dan fakultas.',
            'Membimbing unit kerja dalam diskusi dokumentasi SOP dan Manajemen Risiko serta mendampingi auditor.',
          ],
          skills: ['ISO 21001:2018', 'SOP Design', 'Risk Management', 'Audit Support'],
        },
        {
          id: 'diskominfo-batu',
          company: 'DISKOMINFO Kota Batu — Batu, Indonesia',
          role: 'Internship Fullstack Developer',
          period: 'Jun 2023 — Agu 2023',
          description:
            'Memimpin tim beranggotakan 4 orang untuk memetakan alur kerja dinas dan meluncurkan sistem disposisi surat digital.',
          achievements: [
            'Berkoordinasi dengan 8 divisi Diskominfo untuk menyusun Business Map alur kerja departemen.',
            'Memimpin tim 4 orang menyelesaikan perancangan dan pengembangan sistem tepat waktu dalam 3 bulan.',
            'Meluncurkan sistem disposisi surat digital yang menangani 60+ surat per bulan untuk 141 pengguna aktif.',
            'Merancang UI di Figma serta mengembangkan sistem dengan PHP, SQL, dan HTML.',
          ],
          skills: ['PHP', 'SQL', 'HTML', 'Figma', 'Business Mapping', 'Team Leadership'],
        },
      ],
      education: [
        {
          institution: 'Universitas Islam Negeri Maulana Malik Ibrahim Malang',
          degree: 'Magister Informatika (M.Kom) — IPK 3.70/4.00',
          period: 'Agu 2023 — Okt 2025',
          location: 'Malang, Indonesia',
          description:
            'Menyelesaikan program fast-track magister dengan menuntaskan jenjang S1 dan S2 dalam lima tahun, serta aktif dalam proyek riset & pengembangan bersama dosen.',
          modules: [
            'Program Fast-Track 5 Tahun',
            'Perancangan Sistem & Pengolahan Data',
            'Inovasi Pendidikan Informatika',
            'Proyek Riset & Pengembangan',
          ],
        },
        {
          institution: 'Universitas Islam Negeri Maulana Malik Ibrahim Malang',
          degree: 'Sarjana Teknik Informatika (S.Kom) — IPK 3.74/4.00',
          period: 'Agu 2020 — Jun 2024',
          location: 'Malang, Indonesia',
          description:
            'Skripsi: Community Project Member Recommendation System Using Web-Based Content-Based Filtering. Wakil Ketua HMPS Encoder (2022), PIC 10 Komunitas Jurusan, dan peraih 2 penghargaan kompetisi aplikasi mobile.',
          modules: [
            'Content-Based Filtering (Skripsi)',
            'Rekayasa Web & Mobile',
            'Basis Data Relasional',
            'Wakil Ketua HMPS Encoder',
            'Core Team GDSC Maliki',
          ],
        },
      ],
      organizations: [
        {
          id: 'hmps-encoder-vc',
          organization: 'HMPS Encoder (Himpunan Mahasiswa Teknik Informatika)',
          role: 'Wakil Ketua (Vice Chairman)',
          period: 'Jul 2022 — Des 2022',
          location: 'UIN Maulana Malik Ibrahim Malang',
          description:
            'Mengarahkan tata kelola lintas divisi dan program komunitas IT di jurusan Teknik Informatika.',
          highlights: [
            'Mengelola 7 divisi dengan 60 anggota serta mengawal pelaksanaan lebih dari 30 program kerja jurusan.',
            'Menjabat sebagai Person in Charge (PIC) Komunitas IT yang menyelenggarakan 15+ acara dan workshop IT untuk meningkatkan keterampilan praktis mahasiswa.',
            'Menyelaraskan kolaborasi antara pimpinan jurusan, panitia kegiatan, dan 10 komunitas teknis.',
          ],
          skills: ['Leadership', 'Team Management', 'Program Strategy', 'IT Community', 'Public Speaking'],
        },
        {
          id: 'gdsc-maliki',
          organization: 'GDSC Maliki (Google Developer Student Club)',
          role: 'Core Team Partnership & Afiliasi',
          period: 'Sep 2022 — Jan 2023',
          location: 'UIN Maulana Malik Ibrahim Malang',
          description:
            'Membangun kemitraan strategis eksternal dan memperkuat kolaborasi antar komunitas developer kampus.',
          highlights: [
            'Memimpin tim beranggotakan 4 orang untuk mengoordinasikan inisiatif kemitraan dan kolaborasi acara.',
            'Menjalin kemitraan dengan 2+ organisasi teknologi eksternal untuk memperluas wawasan industri mahasiswa.',
            'Mengelola afiliasi dan program kolaboratif bersama 11 komunitas internal kampus.',
          ],
          skills: ['Partnership', 'Stakeholder Communication', 'Community Building', 'Team Leadership'],
        },
        {
          id: 'hmps-encoder-pr',
          organization: 'HMPS Encoder (Himpunan Mahasiswa Teknik Informatika)',
          role: 'Staf Hubungan Masyarakat (Public Relation)',
          period: 'Jul 2021 — Des 2021',
          location: 'UIN Maulana Malik Ibrahim Malang',
          description:
            'Mengelola komunikasi eksternal, saluran penghubung mahasiswa, dan publikasi digital untuk acara berskala besar.',
          highlights: [
            'Berperan sebagai penghubung utama antara himpunan dan 400+ mahasiswa jurusan.',
            'Turut menyelenggarakan acara virtual yang diikuti lebih dari 1.000 peserta.',
            'Meningkatkan engagement Instagram himpunan sebesar 90% melalui strategi publikasi digital yang terarah.',
          ],
          skills: ['Public Relations', 'Event Communication', 'Digital Outreach', 'Community Engagement'],
        },
      ],
      awards: [
        {
          title: 'Juara 2 (1st Runner-Up), International Islamic and Science Expo',
          issuer: 'International Islamic and Science Expo',
          period: '2022',
          description:
            'Mengembangkan Shollu Tech App, aplikasi mobile pendeteksi gerakan salat untuk membantu pembelajaran ibadah.',
        },
        {
          title: 'Juara 3, Backend Programming Flutter',
          issuer: 'Kompetisi Aplikasi Mobile & Backend',
          period: '2021',
          description:
            'Mengembangkan backend dan aplikasi Flutter untuk Miauw App, platform toko kebutuhan kucing.',
        },
        {
          title: 'Lulusan Fast-Track Magister (S1 + S2 dalam 5 Tahun)',
          issuer: 'UIN Maulana Malik Ibrahim Malang',
          period: '2020 — 2025',
          description:
            'Menyelesaikan S1 Teknik Informatika (IPK 3.74/4.00) dan S2 Informatika (IPK 3.70/4.00) dalam lima tahun.',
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

export function localizeOrganization(item, lang = DEFAULT_LANG) {
  if (!item) return item
  return {
    ...item,
    organization: pickLocalizedText(item, lang, 'organization'),
    role: pickLocalizedText(item, lang, 'role'),
    period: pickLocalizedText(item, lang, 'period'),
    location: pickLocalizedText(item, lang, 'location'),
    description: pickLocalizedText(item, lang, 'description'),
    highlights: pickLocalizedArray(item, lang, 'highlights'),
    skills: Array.isArray(item.skills) ? item.skills : [],
  }
}

export function localizeTechStackItem(item, lang = DEFAULT_LANG) {
  if (!item) return item
  return {
    ...item,
    category: pickLocalizedText(item, lang, 'category'),
  }
}
