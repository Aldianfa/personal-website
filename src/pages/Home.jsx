import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getAllStories, getFeaturedProject } from '../lib/queries'
import { localizeProject } from '../lib/i18n'
import { getCvDownloadUrl } from '../lib/siteSettings'
import { useLanguage } from '../components/languageContext'
import { useSiteSettings } from '../components/siteSettingsContext'
import NavBar from '../components/NavBar'
import SpotifyCard from '../components/SpotifyCard'
import JourneyPhotoStack from '../components/JourneyPhotoStack'
import PortfolioKeyboard from '../components/PortfolioKeyboard'

function BentoCard({
  children,
  className = '',
  cardClassName = '',
  to,
  href,
  target,
  download,
  delay = 0,
}) {
  const cardClasses = `group relative block h-full w-full overflow-hidden rounded-[2rem] bg-surface transition duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(29,29,31,0.1)] ${cardClassName}`
  const motionProps = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
    className: `h-full ${className}`,
  }

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link to={to} className={cardClasses}>
          {children}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    const isExternal = href.startsWith('http') || target === '_blank'
    return (
      <motion.div {...motionProps}>
        <a
          href={href}
          download={download}
          target={target || (isExternal ? '_blank' : undefined)}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className={cardClasses}
        >
          {children}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.div {...motionProps}>
      <div className={cardClasses}>{children}</div>
    </motion.div>
  )
}

const TECH_ITEMS = [
  {
    name: 'PHP',
    category: 'Backend Core',
    color: '#777BB4',
    bg: 'bg-[#777BB4]/10 text-[#777BB4]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.8 13.5h-1.5l1.2-5.4h2.4c1.2 0 1.9.6 1.7 1.8-.2 1.4-1.3 2.1-2.5 2.1h-1l-.3 1.5zm6 0h-1.5l1.2-5.4h2.4c1.2 0 1.9.6 1.7 1.8-.2 1.4-1.3 2.1-2.5 2.1h-1l-.3 1.5z" />
      </svg>
    ),
  },
  {
    name: 'Laravel',
    category: 'Framework & API',
    color: '#FF2D20',
    bg: 'bg-[#FF2D20]/10 text-[#FF2D20]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
        <path d="m3.608 6.77 7.022-4.045a2.744 2.744 0 0 1 2.74 0l7.022 4.045a2.735 2.735 0 0 1 1.368 2.37v8.09a2.735 2.735 0 0 1-1.368 2.37l-7.022 4.045a2.744 2.744 0 0 1-2.74 0l-7.022-4.045A2.735 2.735 0 0 1 2.24 17.23V9.14a2.735 2.735 0 0 1 1.368-2.37Zm7.666 4.417-6.03-3.472v6.945l6.03 3.473v-6.946Zm1.452 0v6.946l6.03-3.473V7.715l-6.03 3.472Zm-.726-1.258 6.03-3.472-6.03-3.472-6.03 3.472 6.03 3.472Z" />
      </svg>
    ),
  },
  {
    name: 'Filament',
    category: 'Admin Panel & TALL',
    color: '#F59E0B',
    bg: 'bg-[#F59E0B]/10 text-[#F59E0B]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    name: 'AI Workflow',
    category: 'Automation & Agents',
    color: '#8B5CF6',
    bg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    name: 'Health Tech',
    category: 'Clinical Systems',
    color: '#10B981',
    bg: 'bg-[#10B981]/10 text-[#10B981]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    name: 'Admin Dashboard',
    category: 'Analytics & Management',
    color: '#3B82F6',
    bg: 'bg-[#3B82F6]/10 text-[#3B82F6]',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    ),
  },
]

function TechFocusCard({ h }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TECH_ITEMS.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  const current = TECH_ITEMS[currentIndex]

  return (
    <div className="flex h-full min-h-52 flex-col justify-between p-6 lg:min-h-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
            {h.focusAndTech}
          </p>
        </div>

        {/* Progress Dots */}
        <div className="flex items-center gap-1">
          {TECH_ITEMS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'w-4 bg-ink' : 'w-1.5 bg-ink/15 hover:bg-ink/30'
                }`}
              aria-label={`Jump to ${TECH_ITEMS[i].name}`}
            />
          ))}
        </div>
      </div>

      <div className="relative my-auto overflow-hidden py-1">
        <div
          key={currentIndex}
          className="flex items-center gap-3.5 transition-all duration-500 ease-out animate-in fade-in slide-in-from-bottom-2"
        >
          <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${current.bg} shadow-sm transition-transform duration-300 group-hover:scale-105`}>
            {current.icon}
          </div>
          <div className="min-w-0">
            <p className="text-lg font-semibold leading-snug tracking-tight text-ink">
              {current.name}
            </p>
            <p className="text-xs font-medium text-muted">
              {current.category}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-black/5 pt-3">
        <span className="text-[11px] font-medium text-muted">
          {h.activeStackDomain}
        </span>
        <span className="text-[11px] font-semibold text-accent">
          {currentIndex + 1} {h.ofWord} {TECH_ITEMS.length}
        </span>
      </div>
    </div>
  )
}

function Home() {
  const { lang, t } = useLanguage()
  const { settings } = useSiteSettings()
  const h = t.home
  const cvDownloadUrl = getCvDownloadUrl(settings.cv_url, settings.cv_filename)
  const [stories, setStories] = useState([])
  const [featuredProject, setFeaturedProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [isVibeHovered, setIsVibeHovered] = useState(false)

  useEffect(() => {
    async function fetchData() {
      const [storiesResult, projectResult] = await Promise.all([
        getAllStories(),
        getFeaturedProject(),
      ])
      setStories(storiesResult)
      setFeaturedProject(projectResult)
      setLoading(false)
    }
    fetchData()
  }, [])

  const localizedFeatured = localizeProject(featuredProject, lang)
  const storyCountLabel = loading ? h.loadingChapters : `${stories.length} ${h.chaptersSuffix}`

  return (
    <main className="min-h-screen bg-paper">
      <NavBar />

      <section className="relative mx-auto flex min-h-[100dvh] w-full max-w-6xl snap-start snap-always flex-col justify-center px-6 pt-16 pb-4 sm:pt-20 sm:pb-6">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-accent">{h.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
            {h.greeting}
            <br />
            {h.articlePrefix}{' '}
            <Link
              to="/story/1"
              onMouseEnter={() => setIsVibeHovered(true)}
              onMouseLeave={() => setIsVibeHovered(false)}
              onFocus={() => setIsVibeHovered(true)}
              onBlur={() => setIsVibeHovered(false)}
              className="group relative inline-flex items-baseline font-serif italic text-[#c85378] transition-colors duration-200 hover:text-[#9e2b50] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent pr-1"
              aria-label="Story: vibe coder"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isVibeHovered ? 'hovered' : 'normal'}
                  initial={{ opacity: 0, y: 4, filter: 'blur(2px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -4, filter: 'blur(2px)' }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-block"
                >
                  {isVibeHovered ? h.softwareDeveloper : h.vibeCoder}
                </motion.span>
              </AnimatePresence>
            </Link>{' '}
            {h.withWord}
            <br />
            {h.curiousMind}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base md:text-lg">
            {h.subtitle}
          </p>
        </div>

        {/* <PortfolioKeyboard /> */}
      </section>

      <section id="work" className="relative mx-auto flex min-h-[100dvh] w-full max-w-6xl snap-start snap-always flex-col justify-center px-6 py-8 md:py-12">
        <p className="mb-2.5 text-right text-xs text-muted">{h.clickAround}</p>

        {/* 
          Bento Grid Layout (3x3 on lg):
          | Photo Tall (col 1, row 1-2) | Curiosity Wide (col 2, row 1)    | LinkedIn (col 3, row 1)       |
          | Photo Tall (col 1, row 1-2) | Featured Project (col 2, row 2-3) | Small Status 2 (col 3, row 2) |
          | Download Me (col 1, row 3)  | Featured Project (col 2, row 2-3) | Spotify (col 3, row 3)        |
        */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.25fr_1fr] lg:gap-5 lg:auto-rows-[11.25rem] xl:auto-rows-[12.25rem]">
          {/* 1. Photo Stack: Col 1, Row 1-2 */}
          <BentoCard
            delay={0}
            className="lg:col-start-1 lg:row-start-1 lg:row-span-2"
          >
            <div className="relative flex h-full min-h-[28rem] flex-col justify-between p-6 lg:min-h-0">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  {h.memoriesBadge}
                </span>
                <Link
                  to="/about"
                  className="rounded-full bg-black/5 p-1.5 text-muted transition-all duration-300 hover:bg-accent hover:text-white"
                  title="About Me"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </Link>
              </div>

              {/* Interactive Journey Photo Stack */}
              <div className="my-auto py-2">
                <JourneyPhotoStack />
              </div>

              <div className="flex items-center justify-between border-t border-black/5 pt-3 text-xs text-muted">
                <span>{h.clickPhotoToCycle}</span>
                <span className="font-semibold text-ink">{h.photoMemories}</span>
              </div>
            </div>
          </BentoCard>

          {/* 2. Curiosity Wide: Col 2, Row 1 */}
          <BentoCard
            to="/about"
            delay={0.05}
            className="lg:col-start-2 lg:row-start-1"
          >
            <div className="flex h-full min-h-52 flex-col justify-between p-6 lg:min-h-0">
              <div className="flex items-center justify-between gap-5">
                <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                  {h.startHere}
                </span>
                <span className="text-sm text-muted">{storyCountLabel}</span>
              </div>
              <h2 className="max-w-xl text-3xl font-semibold leading-tight md:text-4xl">
                {h.shortVersionNotEnough}
              </h2>
            </div>
          </BentoCard>

          {/* 3. Small Status 1 (LinkedIn): Col 3, Row 1 */}
          <BentoCard
            href={settings.linkedin_url || 'https://www.linkedin.com'}
            target="_blank"
            delay={0.1}
            className="lg:col-start-3 lg:row-start-1"
            cardClassName="linkedin-card transition-all duration-700 ease-out hover:shadow-[0_24px_60px_rgba(0,119,181,0.35)]"
          >
            <div className="relative flex h-full min-h-52 flex-col justify-between overflow-hidden p-6 lg:min-h-0">
              <div className="linkedin-water" aria-hidden="true">
                {[0, 1].map((layer) => (
                  <svg key={layer} className={`linkedin-wave linkedin-wave-${layer}`} viewBox="0 0 1200 400" preserveAspectRatio="none">
                    <path d="M0 40 Q150 0 300 40 T600 40 T900 40 T1200 40 V400 H0Z" fill="currentColor" />
                  </svg>
                ))}
              </div>

              {/* Top Header */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <svg
                    className="h-6 w-6 text-[#0077B5] transition-all duration-500 ease-out group-hover:scale-110 group-hover:text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3Z" />
                  </svg>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors duration-500 ease-out group-hover:text-blue-100">
                    LinkedIn
                  </span>
                </div>
                <span className="rounded-full bg-black/5 p-1.5 text-muted transition-all duration-500 ease-out group-hover:bg-white/20 group-hover:text-white group-hover:shadow-sm">
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 mt-auto pt-4">
                <div className="flex items-center gap-2">
                  <p className="text-xl font-semibold leading-tight text-ink transition-colors duration-500 ease-out group-hover:text-white">
                    {h.letsConnect}
                  </p>
                  {/* Connect Emoji appears only on hover */}
                  <span className="inline-block select-none text-lg opacity-0 scale-50 -translate-x-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-0 group-hover:scale-110 group-hover:opacity-100 group-hover:rotate-12">
                    🤝
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted transition-colors duration-500 ease-out group-hover:text-white/85">
                  {h.linkedinDesc}
                </p>
              </div>
            </div>
          </BentoCard>

          {/* 4. Featured Project: Col 2, Row 2-3 (From Projects Data) */}
          <BentoCard
            href={localizedFeatured?.project_url || localizedFeatured?.github_url || undefined}
            to={!localizedFeatured?.project_url && !localizedFeatured?.github_url ? '/work' : undefined}
            target={localizedFeatured?.project_url || localizedFeatured?.github_url ? '_blank' : undefined}
            delay={0.15}
            className="lg:col-start-2 lg:row-start-2 lg:row-span-2"
          >
            <div className="flex h-full min-h-[28rem] flex-col lg:min-h-0">
              <div className="relative min-h-0 flex-1 overflow-hidden bg-white">
                {localizedFeatured?.cover_image ? (
                  <img
                    src={localizedFeatured.cover_image}
                    alt={localizedFeatured.title}
                    className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-stone-100 to-stone-200 text-ink/20">
                    <svg
                      className="h-12 w-12 stroke-[1.2]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                      <line x1="8" y1="21" x2="16" y2="21" />
                      <line x1="12" y1="17" x2="12" y2="21" />
                    </svg>
                    <span className="text-xs font-semibold uppercase tracking-wider">{h.projectLabel}</span>
                  </div>
                )}
                {localizedFeatured?.year && (
                  <span className="absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {localizedFeatured.year}
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                    {h.featuredProject}
                  </p>
                  {(localizedFeatured?.project_url || localizedFeatured?.github_url) && (
                    <span className="text-xs font-semibold text-accent">
                      {h.visit}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-xl font-semibold leading-tight">
                  {localizedFeatured?.title || h.selectedWorksFallback}
                </h3>
                {localizedFeatured?.summary && (
                  <p className="mt-1 line-clamp-2 text-sm text-muted">
                    {localizedFeatured.summary}
                  </p>
                )}
              </div>
            </div>
          </BentoCard>

          {/* 5. Tech Focus (Auto-Slide): Col 3, Row 2 */}
          <BentoCard
            delay={0.2}
            className="lg:col-start-3 lg:row-start-2"
          >
            <TechFocusCard h={h} />
          </BentoCard>

          {/* 6. Download CTA: Col 1, Row 3 */}
          <BentoCard
            href={cvDownloadUrl}
            download={settings.cv_filename}
            delay={0.25}
            className="lg:col-start-1 lg:row-start-3"
            cardClassName="transition-all duration-700 ease-out hover:shadow-[0_24px_60px_rgba(199,210,254,0.5)]"
          >
            <div className="relative flex h-full min-h-52 flex-col justify-between overflow-hidden p-6 lg:min-h-0">
              {/* Solid Pastel #E0E7FF expansion on Hover (No gradients) */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                {/* Base solid pastel background */}
                <div className="absolute inset-0 bg-[#E0E7FF] opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100" />

                {/* Expanding solid pastel circle */}
                <div className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E0E7FF] opacity-0 blur-md transition-all duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[8] group-hover:opacity-100" />
              </div>

              {/* Floating Emojis appearing with Smooth Staggered Motion */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                {/* Emoji: Top Sparkle */}
                <span className="absolute right-12 top-4 select-none text-base opacity-0 scale-50 -translate-y-2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:opacity-100 group-hover:rotate-12 group-hover:translate-y-0">
                  ✨
                </span>
                {/* Emoji: Floating Document */}
                <span className="absolute right-4 bottom-14 select-none text-xl opacity-0 scale-50 translate-x-2 transition-all duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125 group-hover:opacity-100 group-hover:-rotate-12 group-hover:translate-x-0">
                  📄
                </span>
                {/* Emoji: Rocket */}
                <span className="absolute left-28 top-3.5 select-none text-sm opacity-0 scale-50 translate-y-2 transition-all duration-700 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:opacity-100 group-hover:rotate-12 group-hover:translate-y-0">
                  🚀
                </span>
                {/* Emoji: Lightning */}
                <span className="absolute right-1/3 bottom-5 select-none text-sm opacity-0 scale-50 transition-all duration-700 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:opacity-90 group-hover:-rotate-6">
                  ⚡
                </span>
              </div>

              {/* Top Header */}
              <div className="relative z-10 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted transition-colors duration-500 ease-out group-hover:text-indigo-600">
                  {h.curiousAboutMe}
                </p>
                <div className="flex items-center gap-1.5 rounded-full bg-black/5 px-2.5 py-1 text-xs font-medium text-muted transition-all duration-500 ease-out group-hover:bg-white/80 group-hover:text-indigo-900 group-hover:shadow-sm">
                  {/* Icon appears only on hover with smooth fade & float */}
                  <span className="inline-block text-xs opacity-0 scale-50 -translate-y-1 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100">
                    📥
                  </span>
                  <span className="font-semibold">CV • PDF</span>
                </div>
              </div>

              {/* Main Content */}
              <div className="relative z-10 mt-auto pt-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl font-semibold leading-tight text-ink transition-colors duration-500 ease-out group-hover:text-slate-900">
                    {h.downloadMe}
                  </h3>
                  {/* Title Emoji appears only on hover with spring glide */}
                  <span className="inline-block select-none text-xl opacity-0 scale-50 -translate-x-2 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-0 group-hover:scale-110 group-hover:opacity-100 group-hover:rotate-12">
                    💼
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted transition-colors duration-500 ease-out group-hover:text-slate-600">
                  {h.downloadDesc}
                </p>

                {/* Interactive Action Indicator */}
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-accent transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:text-indigo-600">
                  <span>{h.clickToDownload}</span>
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-y-0.5 group-hover:animate-bounce"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <polyline points="19 12 12 19 5 12" />
                  </svg>
                </div>
              </div>
            </div>
          </BentoCard>

          {/* 7. Spotify: Col 3, Row 3 */}
          <BentoCard
            delay={0.3}
            className="lg:col-start-3 lg:row-start-3"
          >
            <SpotifyCard />
          </BentoCard>
        </div>
      </section>
    </main>
  )
}

export default Home
