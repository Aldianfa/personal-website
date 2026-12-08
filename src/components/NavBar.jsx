import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from './languageContext'
import { useSiteSettings } from './siteSettingsContext'

function NavBar() {
  const location = useLocation()
  const { lang, setLang, t } = useLanguage()
  const { settings } = useSiteSettings()
  const linkBase = 'shrink-0 rounded-full px-2 py-2 sm:px-3 font-semibold transition duration-300 ease-out md:px-4'
  const mutedLink = `${linkBase} text-ink/45 hover:bg-white/45 hover:text-ink`
  const activeLink = `${linkBase} flex items-center gap-2 bg-white/55 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_24px_rgba(29,29,31,0.08)]`
  const activeItem = ['/about', '/about-scroll'].includes(location.pathname)
    ? 'about'
    : (location.pathname === '/stories' || location.pathname.startsWith('/story/'))
      ? 'stories'
      : location.pathname === '/work' || location.pathname.startsWith('/work/') || location.hash === '#work'
        ? 'work'
        : 'home'
  const workLink = `${linkBase} flex items-center gap-2 ${
    activeItem === 'work'
      ? 'bg-white/55 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_24px_rgba(29,29,31,0.08)]'
      : 'text-ink/45 hover:bg-white/45 hover:text-ink'
  }`

  return (
    <header className="sticky top-3 z-20 flex justify-center px-3 md:top-4">
      <nav className="relative flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/55 bg-white/35 p-1 text-xs sm:text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.75),0_18px_50px_rgba(29,29,31,0.14)] backdrop-blur-2xl">
        <span className="pointer-events-none absolute inset-x-3 top-0 h-px bg-white/80" />
        <Link
          to="/"
          className={activeItem === 'home' ? activeLink : mutedLink}
        >
          {t.nav.home}
        </Link>

        <Link
          to="/about"
          className={activeItem === 'about' ? activeLink : mutedLink}
        >
          {t.nav.about}
        </Link>
        <Link
          to="/work"
          aria-current={activeItem === 'work' ? 'page' : undefined}
          className={workLink}
        >
          <span className="block h-2 w-2 rounded-full bg-red-500" />
          {t.nav.work}
        </Link>
        <Link
          to="/stories"
          aria-current={activeItem === 'stories' ? 'page' : undefined}
          className={activeItem === 'stories' ? activeLink : mutedLink}
        >
          {t.nav.stories}
        </Link>
        <a
          href={`mailto:${settings.email}`}
          className={mutedLink}
        >
          {t.nav.contact}
        </a>

        {/* Language switcher */}
        <div
          role="group"
          aria-label={t.nav.switchLanguage}
          className="ml-0.5 flex shrink-0 items-center rounded-full border border-black/[0.08] bg-black/[0.04] p-0.5 text-[10px] font-bold sm:text-[11px]"
        >
          <button
            type="button"
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
            className={`cursor-pointer rounded-full px-2 py-1 transition duration-200 ${
              lang === 'en'
                ? 'bg-white text-ink shadow-xs'
                : 'text-ink/45 hover:text-ink'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('id')}
            aria-pressed={lang === 'id'}
            className={`cursor-pointer rounded-full px-2 py-1 transition duration-200 ${
              lang === 'id'
                ? 'bg-white text-ink shadow-xs'
                : 'text-ink/45 hover:text-ink'
            }`}
          >
            ID
          </button>
        </div>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
          className="shrink-0 flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs font-semibold text-ink/50 hover:bg-white/50 hover:text-ink transition duration-300"
          title={t.nav.searchTitle}
          aria-label={t.nav.searchAria}
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <kbd className="hidden sm:inline-block rounded border border-black/10 bg-black/5 px-1.5 py-0.5 font-mono text-[9px] text-ink/70">
            ⌘K
          </kbd>
        </button>
      </nav>
    </header>
  )
}

export default NavBar
