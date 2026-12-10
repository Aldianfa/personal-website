import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, MotionConfig, useReducedMotion } from 'framer-motion'
import NavBar from '../components/NavBar'
import { useLanguage } from '../components/languageContext'
import { useSiteSettings } from '../components/siteSettingsContext'
import { getCvDownloadUrl } from '../lib/siteSettings'
import { getAboutData } from '../lib/queries'
import {
  localizeAward,
  localizeEducation,
  localizeExperience,
  localizeOrganization,
  localizeTechStackItem,
} from '../lib/i18n'
import { AwardIcon, TechStackIcon } from '../lib/aboutIcons'
import { getAccentClasses } from '../lib/aboutPresets'

const FALLBACK_AWARD_META = [
  { accent_color: 'amber', icon_type: 'medal' },
  { accent_color: 'emerald', icon_type: 'trophy' },
  { accent_color: 'blue', icon_type: 'star' },
]

const FALLBACK_TECH_STACK = [
  { id: 'laravel', name: 'Laravel', category: 'Backend Framework', icon_key: 'laravel', accent_color: 'red' },
  { id: 'php', name: 'PHP', category: 'Backend Core', icon_key: 'php', accent_color: 'indigo' },
  { id: 'filament', name: 'Filament', category: 'Admin Panel & TALL', icon_key: 'filament', accent_color: 'amber' },
  { id: 'react', name: 'React', category: 'Frontend Ecosystem', icon_key: 'react', accent_color: 'cyan' },
  { id: 'flutter', name: 'Flutter & Dart', category: 'Android & Mobile Apps', icon_key: 'mobile', accent_color: 'sky' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Design Systems', icon_key: 'tailwind', accent_color: 'blue' },
  { id: 'sql', name: 'SQL & PostgreSQL', category: 'Database & Schemas', icon_key: 'postgres', accent_color: 'slate' },
  { id: 'figma', name: 'Figma', category: 'UI Design & Flows', icon_key: 'code', accent_color: 'purple' },
  { id: 'docker', name: 'Docker', category: 'Containers & DevOps', icon_key: 'docker', accent_color: 'blue' },
  { id: 'ai', name: 'AI Workflows', category: 'Automation & Agents', icon_key: 'ai', accent_color: 'emerald' },
]

const SECTION_LAYOUT = [
  { id: 'about', size: 'sm:col-span-2', icon: '\u2733' },
  { id: 'work', size: 'sm:row-span-3', icon: '\u2197' },
  { id: 'education', size: '', icon: '\u2318' },
  { id: 'organizations', size: '', icon: '\u25C8' },
  { id: 'awards', size: '', icon: '\u2727' },
  { id: 'stack', size: 'sm:col-span-2', icon: '\u2301' },
]

// Apple fluid spring transitions
const springTransition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.8,
}

const hoverSpring = {
  type: 'spring',
  stiffness: 420,
  damping: 22,
}

function AboutBento() {
  const { lang, t } = useLanguage()
  const { settings } = useSiteSettings()
  const a = t.about
  const cvDownloadUrl = getCvDownloadUrl(settings.cv_url, settings.cv_filename)
  const [cmsAbout, setCmsAbout] = useState(null)

  useEffect(() => {
    let active = true
    getAboutData()
      .then((data) => {
        if (active) setCmsAbout(data)
      })
      .catch(() => { })
    return () => {
      active = false
    }
  }, [])

  const WORK_EXPERIENCES =
    Array.isArray(cmsAbout?.experiences) && cmsAbout.experiences.length > 0
      ? cmsAbout.experiences.map((item) => localizeExperience(item, lang))
      : a.experiences

  const EDUCATION_DATA =
    Array.isArray(cmsAbout?.education) && cmsAbout.education.length > 0
      ? cmsAbout.education.map((item) => localizeEducation(item, lang))
      : a.education

  const ORGANIZATIONS_DATA =
    Array.isArray(cmsAbout?.organizations) && cmsAbout.organizations.length > 0
      ? cmsAbout.organizations.map((item) => localizeOrganization(item, lang))
      : a.organizations || []

  const AWARDS_DATA = (
    Array.isArray(cmsAbout?.awards) && cmsAbout.awards.length > 0
      ? cmsAbout.awards.map((item) => localizeAward(item, lang))
      : a.awards.map((award, idx) => ({
        ...award,
        ...FALLBACK_AWARD_META[idx % FALLBACK_AWARD_META.length],
      }))
  ).map((award) => ({
    ...award,
    iconBg: getAccentClasses(award.accent_color, 'amber'),
    icon: <AwardIcon type={award.icon_type} />,
  }))

  const TECH_STACK_ITEMS = (
    Array.isArray(cmsAbout?.techStack) && cmsAbout.techStack.length > 0
      ? cmsAbout.techStack.map((item) => localizeTechStackItem(item, lang))
      : FALLBACK_TECH_STACK
  ).map((item) => ({
    ...item,
    bg: getAccentClasses(item.accent_color, 'blue'),
    icon: (
      <TechStackIcon
        iconKey={item.icon_key}
        iconUrl={item.icon_url}
        name={item.name}
      />
    ),
  }))

  const SECTIONS = SECTION_LAYOUT.map((item) => {
    const base = a.sections[item.id]
    let meta = base.meta
    if (item.id === 'work' && cmsAbout?.experiences?.length) {
      meta = lang === 'id' ? `${WORK_EXPERIENCES.length} peran` : `${WORK_EXPERIENCES.length} roles`
    } else if (item.id === 'organizations' && cmsAbout?.organizations?.length) {
      meta =
        lang === 'id'
          ? `${ORGANIZATIONS_DATA.length} peran kepemimpinan`
          : `${ORGANIZATIONS_DATA.length} leadership roles`
    } else if (item.id === 'awards' && cmsAbout?.awards?.length) {
      meta =
        lang === 'id'
          ? `${AWARDS_DATA.length} penghargaan`
          : `${AWARDS_DATA.length} recognitions`
    } else if (item.id === 'stack' && cmsAbout?.techStack?.length) {
      meta =
        lang === 'id'
          ? `${TECH_STACK_ITEMS.length} teknologi`
          : `${TECH_STACK_ITEMS.length} technologies`
    }
    return { ...item, ...base, meta }
  })
  const [activeSection, setActiveSection] = useState(null)
  const [hoveredSection, setHoveredSection] = useState(null)
  const [focusedSection, setFocusedSection] = useState(null)
  const gridRef = useRef(null)
  const sectionButtons = useRef({})
  const backButton = useRef(null)
  const lastSection = useRef(null)
  const reduceMotion = useReducedMotion()
  const emphasizedSection = hoveredSection ?? focusedSection

  useEffect(() => {
    if (activeSection) {
      backButton.current?.focus({ preventScroll: true })
    } else if (lastSection.current) {
      sectionButtons.current[lastSection.current]?.focus({ preventScroll: true })
    }
  }, [activeSection])

  const openSection = (id) => {
    lastSection.current = id
    setHoveredSection(null)
    setFocusedSection(null)
    setActiveSection(id)
    if (window.matchMedia('(max-width: 1023px)').matches) {
      gridRef.current?.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' })
    }
  }

  const closeSection = () => {
    setHoveredSection(null)
    setFocusedSection(null)
    setActiveSection(null)
  }
  const [expandedWork, setExpandedWork] = useState({})
  const [expandedOrg, setExpandedOrg] = useState({})
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = (e) => {
    e.preventDefault()
    navigator.clipboard.writeText(settings.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  const toggleWork = (id, defaultOpen = false) => {
    setExpandedWork((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? defaultOpen),
    }))
  }

  const toggleOrg = (id, defaultOpen = false) => {
    setExpandedOrg((prev) => ({
      ...prev,
      [id]: !(prev[id] ?? defaultOpen),
    }))
  }

  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-paper text-ink selection:bg-accent/15 selection:text-accent pb-20">
        <NavBar />

        <div className="mx-auto max-w-5xl px-4 pt-6 md:px-6 md:pt-10">
          {/* Main Bento Layout Grid */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr] xl:grid-cols-[340px_1fr]">
            {/* ================= LEFT COLUMN: Fixed Profile & Info ================= */}
            <div className="flex flex-col gap-5">
              {/* 1. Full-Bleed Portrait Photo Card (Borderless) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: hoverSpring }}
                className="group relative aspect-3/4 w-full overflow-hidden rounded-[2rem] bg-panel text-white shadow-sm transition-shadow duration-500 hover:shadow-[0_24px_80px_rgba(29,29,31,0.12)]"
              >
                {/* Full-bleed Portrait Photo */}
                <img
                  src="/profile.jpg"
                  alt="Izzul"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15 pointer-events-none" />

                {/* Top Badge */}
                <div className="relative z-10 flex items-center justify-between p-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md border border-white/20 shadow-sm">
                    {a.badge}
                  </span>
                  <span className="rounded-full bg-white/15 p-1.5 text-white backdrop-blur-md">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </span>
                </div>

                {/* Bottom Info directly on Photo */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">
                    {a.behindTheScenes}
                  </p>
                  <h3 className="mt-0.5 text-xl font-bold text-white">{a.whoIsIzzul}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/80 line-clamp-2">
                    {a.photoTagline}
                  </p>
                </div>
              </motion.div>

              {/* 2. Personal Info & Contact Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -3, transition: hoverSpring }}
                className="flex flex-col justify-between rounded-[2rem] bg-surface p-6 transition-shadow duration-500 hover:shadow-[0_24px_80px_rgba(29,29,31,0.08)]"
              >
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-ink">Aldian Faizzul Anwar</h1>
                  <p className="mt-0.5 text-xs font-semibold text-accent">
                    {a.roleTagline}
                  </p>

                  {/* Key-Value Meta Rows */}
                  <div className="mt-6 space-y-2.5 border-t border-black/[0.06] pt-5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-muted">{a.website}</span>
                      <a href="/" className="font-semibold text-ink hover:underline">
                        {settings.website_label}
                      </a>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium text-muted">{a.email}</span>
                      <button
                        onClick={handleCopyEmail}
                        className="font-semibold text-ink hover:text-accent transition-colors duration-200"
                      >
                        {copied ? (
                          <span className="text-emerald-600 font-bold animate-in fade-in duration-200">
                            {t.common.copied} ✓
                          </span>
                        ) : (
                          settings.email
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium text-muted">{a.location}</span>
                      <span className="font-semibold text-ink">{a.locationValue}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-medium text-muted">{a.focus}</span>
                      <span className="font-semibold text-ink">{a.focusValue}</span>
                    </div>
                  </div>

                  {/* Social Icon Row */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-black/[0.06] pt-4">
                    {settings.linkedin_url && (
                      <motion.a
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href={settings.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-xs border border-black/[0.04] transition-colors hover:bg-accent hover:text-white"
                        title="LinkedIn"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Z" />
                        </svg>
                      </motion.a>
                    )}

                    {settings.github_url && (
                      <motion.a
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href={settings.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-xs border border-black/[0.04] transition-colors hover:bg-accent hover:text-white"
                        title="GitHub"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                        </svg>
                      </motion.a>
                    )}

                    {settings.instagram_url && (
                      <motion.a
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href={settings.instagram_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-xs border border-black/[0.04] transition-colors hover:bg-accent hover:text-white"
                        title="Instagram"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      </motion.a>
                    )}

                    {settings.x_url && (
                      <motion.a
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        href={settings.x_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-xs border border-black/[0.04] transition-colors hover:bg-accent hover:text-white"
                        title="X / Twitter"
                      >
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </motion.a>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCopyEmail}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/10 text-accent shadow-xs border border-black/[0.04] transition-colors hover:bg-accent hover:text-white"
                      title="Copy Email"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </motion.button>
                  </div>
                </div>

                {/* Download Resume Action Pill */}
                <div className="mt-6 border-t border-black/[0.06] pt-4">
                  <motion.a
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={hoverSpring}
                    href={cvDownloadUrl}
                    download={settings.cv_filename}
                    className="flex w-full items-center justify-center rounded-full bg-accent px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-accent/85 hover:shadow-md"
                  >
                    <span>{a.downloadResume}</span>

                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Only section cards participate in hover focus and expansion. */}
            <div
              ref={gridRef}
              className="relative isolate min-w-0 scroll-mt-24 self-start grid"
              onKeyDown={(event) => {
                if (event.key === 'Escape' && activeSection) {
                  event.stopPropagation()
                  closeSection()
                }
              }}
            >
              <div
                inert={activeSection ? true : undefined}
                aria-hidden={activeSection ? true : undefined}
                className={`col-start-1 row-start-1 grid grid-cols-1 gap-4 sm:grid-cols-2 ${activeSection ? 'invisible pointer-events-none' : ''}`}
                onMouseLeave={() => setHoveredSection(null)}
              >
                {SECTIONS.map((section) => {
                  const dimmed = Boolean(emphasizedSection && emphasizedSection !== section.id)
                  return (
                    <motion.button
                      key={section.id}
                      ref={(node) => { sectionButtons.current[section.id] = node }}
                      type="button"
                      layoutId={activeSection ? undefined : `bento-${section.id}`}
                      transition={reduceMotion ? { duration: 0 } : springTransition}
                      animate={{ opacity: dimmed ? 0.5 : 1, filter: dimmed ? 'blur(3px)' : 'blur(0px)', y: !reduceMotion && emphasizedSection === section.id ? -3 : 0 }}
                      onHoverStart={() => {
                        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setHoveredSection(section.id)
                      }}
                      onHoverEnd={() => setHoveredSection(null)}
                      onFocus={(event) => {
                        if (event.currentTarget.matches(':focus-visible')) setFocusedSection(section.id)
                      }}
                      onBlur={() => setFocusedSection(null)}
                      onClick={() => openSection(section.id)}
                      aria-label={`Open ${section.label}`}
                      aria-expanded={false}
                      className={`group relative flex min-h-44 min-w-0 cursor-pointer flex-col items-start rounded-[2rem] border border-black/[0.04] bg-surface p-6 text-left transition-shadow hover:shadow-[0_16px_48px_rgba(29,29,31,0.10)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${section.size}`}
                    >
                      <span className="mb-5 flex w-full items-center justify-between gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-xl text-accent shadow-xs" aria-hidden="true">{section.icon}</span>
                        <span className="rounded-full bg-black/5 p-1.5 text-muted transition group-hover:bg-accent group-hover:text-white" aria-hidden="true">
                          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="7" y1="17" x2="17" y2="7" />
                            <polyline points="7 7 17 7 17 17" />
                          </svg>
                        </span>
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{section.eyebrow}</span>
                      <span className="mt-2 text-xl font-bold tracking-tight text-ink">{section.label}</span>
                      <span className="mt-2 text-sm leading-relaxed text-muted">{section.summary}</span>
                      {section.id === 'work' && (
                        <span className="my-6 space-y-4 border-l border-ink/10 pl-4">
                          {WORK_EXPERIENCES.map((work) => (
                            <span key={work.id} className="block">
                              <span className="block text-[10px] font-semibold text-accent">{work.period}</span>
                              <span className="mt-1 block text-xs font-semibold text-ink">{work.company}</span>
                            </span>
                          ))}
                        </span>
                      )}
                      {section.id === 'stack' && (
                        <span className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
                          {TECH_STACK_ITEMS.map((item) => (
                            <span key={item.name} className={`flex h-9 w-9 items-center justify-center rounded-xl ${item.bg}`}>{item.icon}</span>
                          ))}
                        </span>
                      )}
                      <span className="mt-auto pt-5 text-[11px] font-semibold text-accent">{section.meta}</span>
                    </motion.button>
                  )
                })}
              </div>

              {activeSection && (
                <motion.section
                  key={activeSection}
                  layoutId={`bento-${activeSection}`}
                  transition={reduceMotion ? { duration: 0 } : springTransition}
                  aria-label={SECTIONS.find((section) => section.id === activeSection).label}
                  className="relative z-10 col-start-1 row-start-1 min-w-0 rounded-[2rem] border border-black/[0.04] bg-surface p-5 shadow-sm sm:p-8"
                >
                  <div className="mb-7 flex items-center justify-between border-b border-black/[0.06] pb-4">
                    <motion.button
                      ref={backButton}
                      type="button"
                      aria-label={a.backToOverview}
                      title={a.backToOverview}
                      onClick={closeSection}
                      whileHover={reduceMotion ? undefined : { y: -2, scale: 1.03 }}
                      whileTap={reduceMotion ? undefined : { y: 0, scale: 0.96 }}
                      transition={hoverSpring}
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-accent text-white transition-colors duration-200 hover:bg-[#0077ED] active:bg-[#005BB5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M19 12H5m7 7-7-7 7-7" />
                      </svg>
                    </motion.button>
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">{a.explore}</span>
                  </div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.2, delay: reduceMotion ? 0 : 0.12 }}>
                    {/* TAB 1: ABOUT & BIO */}
                    {activeSection === 'about' && (
                      <motion.div
                        key="about"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="space-y-5"
                      >
                        <h2 className="text-xl font-bold tracking-tight text-ink">
                          {a.aboutTitle}
                        </h2>

                        <blockquote className="rounded-2xl border-l-2 border-ink/20 bg-white p-4.5 text-sm font-medium leading-relaxed text-ink shadow-xs">
                          {a.bioQuote}
                        </blockquote>

                        <p className="text-xs leading-relaxed text-muted md:text-sm">
                          {a.bioParagraph}
                        </p>

                        <div className="grid grid-cols-2 gap-3 pt-1">
                          <div className="rounded-2xl bg-white p-4 shadow-xs border border-black/[0.04]">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                              {a.philosophyLabel}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-ink">
                              {a.philosophyValue}
                            </p>
                          </div>
                          <div className="rounded-2xl bg-white p-4 shadow-xs border border-black/[0.04]">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
                              {a.domainLabel}
                            </p>
                            <p className="mt-1 text-xs font-semibold text-ink">
                              {a.domainValue}
                            </p>
                          </div>
                        </div>

                        {/* Apple Cupertino Style Story Link Tile */}
                        <Link
                          to="/stories"
                          className="group flex items-center justify-between rounded-2xl bg-white p-4 shadow-xs border border-black/[0.04] transition-all duration-300 hover:border-black/15 hover:shadow-sm"
                        >
                          <div className="flex items-center gap-3.5">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-ink shadow-xs border border-black/[0.04] transition-transform duration-300 group-hover:scale-105">
                              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
                                <path d="M6 6h10" />
                                <path d="M6 10h10" />
                              </svg>
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                                  {a.storyLogsLabel}
                                </span>
                                <span className="text-ink/20">•</span>
                                <span className="text-xs font-semibold text-accent">{a.chaptersLabel}</span>
                              </div>
                              <p className="mt-0.5 text-xs font-medium text-ink">
                                {a.storyLogsDesc}
                              </p>
                            </div>
                          </div>

                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-ink shadow-xs border border-black/[0.04] transition-all duration-300 group-hover:bg-accent group-hover:text-white group-hover:translate-x-1">
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="5" y1="12" x2="19" y2="12" />
                              <polyline points="12 5 19 12 12 19" />
                            </svg>
                          </div>
                        </Link>
                      </motion.div>
                    )}

                    {/* TAB 2: WORK EXPERIENCE (EXPANDABLE ACCORDION) */}
                    {activeSection === 'work' && (
                      <motion.div
                        key="work"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h2 className="text-xl font-bold tracking-tight text-ink">{a.workExpTitle}</h2>
                          <span className="text-[11px] font-medium text-muted">{a.clickToExpand}</span>
                        </div>

                        <div className="space-y-3">
                          {WORK_EXPERIENCES.map((work, workIdx) => {
                            const defaultOpen = workIdx === 0
                            const isExpanded = expandedWork[work.id] ?? defaultOpen

                            return (
                              <motion.div
                                key={work.id}
                                layout="position"
                                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                className="rounded-2xl bg-white p-4.5 shadow-xs border border-black/[0.04] transition-all duration-200 hover:border-black/15 md:p-5"
                              >
                                {/* Accordion Header (Clickable) */}
                                <div
                                  role="button"
                                  tabIndex={0}
                                  aria-expanded={isExpanded}
                                  aria-label={`${work.company}: ${isExpanded ? 'collapse' : 'expand'} details`}
                                  onKeyDown={(event) => {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                      event.preventDefault()
                                      toggleWork(work.id, defaultOpen)
                                    }
                                  }}
                                  onClick={() => toggleWork(work.id, defaultOpen)}
                                  className="flex cursor-pointer flex-wrap items-start justify-between gap-3 rounded-lg select-none focus-visible:outline-2 focus-visible:outline-accent"
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <h3 className="text-sm font-bold text-ink md:text-base">
                                        {work.company}
                                      </h3>
                                    </div>
                                    <p className="text-xs font-semibold text-accent">{work.role}</p>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted shadow-xs border border-black/[0.04]">
                                      {work.period}
                                    </span>
                                    {/* Smooth Rotating Toggle Chevron */}
                                    <motion.div
                                      animate={{ rotate: isExpanded ? 180 : 0 }}
                                      transition={{ duration: 0.2, ease: 'easeOut' }}
                                      className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-muted shadow-xs border border-black/[0.04]"
                                    >
                                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                        <polyline points="6 9 12 15 18 9" />
                                      </svg>
                                    </motion.div>
                                  </div>
                                </div>

                                <p className="mt-2 text-xs leading-relaxed text-muted">
                                  {work.description}
                                </p>

                                {/* Accordion Body */}
                                <AnimatePresence initial={false}>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                      className="overflow-hidden"
                                    >
                                      <div className="mt-3.5 border-t border-black/[0.06] pt-3">
                                        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                          {a.keyImpact}
                                        </p>
                                        <ul className="mt-2 space-y-1.5">
                                          {work.achievements.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-ink/80">
                                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                              <span>{item}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>

                                {/* Skills Tags */}
                                <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                                  {work.skills.map((skill) => (
                                    <span
                                      key={skill}
                                      className="rounded-lg bg-surface px-2.5 py-0.5 text-[10px] font-medium text-ink/75 border border-black/[0.04] shadow-xs cursor-default"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}

                    {/* TAB 3: EDUCATION */}
                    {activeSection === 'education' && (
                      <motion.div
                        key="education"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="space-y-5"
                      >
                        <h2 className="text-xl font-bold tracking-tight text-ink">
                          {a.academicTitle}
                        </h2>

                        <div className="space-y-4">
                          {EDUCATION_DATA.map((edu, idx) => (
                            <div
                              key={idx}
                              className="rounded-2xl bg-white p-5 shadow-xs border border-black/[0.04]"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h3 className="text-base font-bold text-ink">{edu.degree}</h3>
                                <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-ink shadow-xs">
                                  {edu.period}
                                </span>
                              </div>
                              <p className="mt-1 text-xs font-semibold text-muted">{edu.institution} • {edu.location}</p>
                              <p className="mt-3 text-xs leading-relaxed text-muted">
                                {edu.description}
                              </p>

                              <div className="mt-4 border-t border-black/[0.06] pt-3">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                  {a.coreFocusAreas}
                                </p>
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                  {edu.modules.map((mod) => (
                                    <span
                                      key={mod}
                                      className="rounded-lg bg-surface px-2.5 py-1 text-[11px] font-medium text-ink shadow-xs border border-black/[0.04]"
                                    >
                                      {mod}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* TAB 3B: ORGANIZATIONS & LEADERSHIP */}
                    {activeSection === 'organizations' && (
                      <motion.div
                        key="organizations"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div>
                            <h2 className="text-xl font-bold tracking-tight text-ink">
                              {a.organizationsTitle}
                            </h2>
                            <p className="mt-0.5 text-xs text-muted">{a.organizationsSubtitle}</p>
                          </div>
                          <span className="text-[11px] font-medium text-muted">{a.clickToExpand}</span>
                        </div>

                        <div className="space-y-3">
                          {ORGANIZATIONS_DATA.map((org, orgIdx) => {
                            const orgKey = org.id || `${org.organization}-${orgIdx}`
                            const defaultOpen = orgIdx === 0
                            const isExpanded = expandedOrg[orgKey] ?? defaultOpen
                            const hasHighlights =
                              Array.isArray(org.highlights) && org.highlights.length > 0

                            return (
                              <motion.div
                                key={orgKey}
                                layout="position"
                                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                className="rounded-2xl bg-white p-4.5 shadow-xs border border-black/[0.04] transition-all duration-200 hover:border-black/15 md:p-5"
                              >
                                <div
                                  role={hasHighlights ? 'button' : undefined}
                                  tabIndex={hasHighlights ? 0 : undefined}
                                  aria-expanded={hasHighlights ? isExpanded : undefined}
                                  aria-label={
                                    hasHighlights
                                      ? `${org.organization}: ${isExpanded ? 'collapse' : 'expand'} details`
                                      : undefined
                                  }
                                  onKeyDown={
                                    hasHighlights
                                      ? (event) => {
                                        if (event.key === 'Enter' || event.key === ' ') {
                                          event.preventDefault()
                                          toggleOrg(orgKey, defaultOpen)
                                        }
                                      }
                                      : undefined
                                  }
                                  onClick={
                                    hasHighlights
                                      ? () => toggleOrg(orgKey, defaultOpen)
                                      : undefined
                                  }
                                  className={`flex flex-wrap items-start justify-between gap-3 rounded-lg select-none focus-visible:outline-2 focus-visible:outline-accent ${hasHighlights ? 'cursor-pointer' : ''
                                    }`}
                                >
                                  <div>
                                    <h3 className="text-sm font-bold text-ink md:text-base">
                                      {org.organization}
                                    </h3>
                                    <p className="text-xs font-semibold text-accent">{org.role}</p>
                                    {org.location && (
                                      <p className="mt-0.5 text-[11px] text-muted">{org.location}</p>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2">
                                    {org.period && (
                                      <span className="rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-semibold text-muted shadow-xs border border-black/[0.04]">
                                        {org.period}
                                      </span>
                                    )}
                                    {hasHighlights && (
                                      <motion.div
                                        animate={{ rotate: isExpanded ? 180 : 0 }}
                                        transition={{ duration: 0.2, ease: 'easeOut' }}
                                        className="flex h-6 w-6 items-center justify-center rounded-full bg-surface text-muted shadow-xs border border-black/[0.04]"
                                      >
                                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                          <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                      </motion.div>
                                    )}
                                  </div>
                                </div>

                                {org.description && (
                                  <p className="mt-2 text-xs leading-relaxed text-muted">
                                    {org.description}
                                  </p>
                                )}

                                {hasHighlights && (
                                  <AnimatePresence initial={false}>
                                    {isExpanded && (
                                      <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                                        className="overflow-hidden"
                                      >
                                        <div className="mt-3.5 border-t border-black/[0.06] pt-3">
                                          <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                                            {a.orgHighlightsLabel}
                                          </p>
                                          <ul className="mt-2 space-y-1.5">
                                            {org.highlights.map((item, i) => (
                                              <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-ink/80">
                                                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                                <span>{item}</span>
                                              </li>
                                            ))}
                                          </ul>
                                        </div>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                )}

                                {Array.isArray(org.skills) && org.skills.length > 0 && (
                                  <div className="mt-3 flex flex-wrap gap-1.5 pt-2">
                                    {org.skills.map((skill) => (
                                      <span
                                        key={skill}
                                        className="rounded-lg bg-surface px-2.5 py-0.5 text-[10px] font-medium text-ink/75 border border-black/[0.04] shadow-xs cursor-default"
                                      >
                                        {skill}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </motion.div>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}

                    {/* TAB 4: AWARDS */}
                    {activeSection === 'awards' && (
                      <motion.div
                        key="awards"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <h2 className="text-xl font-bold tracking-tight text-ink">
                            {a.awardsTitle}
                          </h2>
                          <span className="text-[11px] font-medium text-muted">
                            {AWARDS_DATA.length} {a.recognitionsSuffix}
                          </span>
                        </div>

                        <div className="space-y-3">
                          {AWARDS_DATA.map((award, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-4 rounded-2xl bg-white p-4.5 shadow-xs border border-black/[0.04] transition-colors hover:border-black/15"
                            >
                              {/* Award Squircle Icon */}
                              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${award.iconBg} shadow-xs`}>
                                {award.icon}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-baseline justify-between gap-2">
                                  <h3 className="text-sm font-bold text-ink">{award.title}</h3>
                                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-[10px] font-semibold text-muted shadow-xs border border-black/[0.04]">
                                    {award.period}
                                  </span>
                                </div>
                                <p className="text-xs font-semibold text-accent">{award.issuer}</p>
                                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                                  {award.description}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                    {activeSection === 'stack' && (
                      <div className="space-y-5">
                        <h2 className="text-xl font-bold tracking-tight text-ink">{a.techStackTitle}</h2>
                        <p className="text-sm leading-relaxed text-muted">{a.techStackDesc}</p>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {TECH_STACK_ITEMS.map((item) => (
                            <div key={item.name} className="flex items-center gap-3 rounded-2xl border border-black/[0.04] bg-white p-4">
                              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${item.bg}`}>{item.icon}</div>
                              <div className="min-w-0">
                                <h3 className="text-sm font-bold text-ink">{item.name}</h3>
                                <p className="mt-1 text-xs text-muted">{item.category}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>

                </motion.section>
              )}
            </div>
          </div>
        </div>
      </main>
    </MotionConfig>
  )
}

export default AboutBento
