import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AdminToastContext, useAdminAuth } from './adminContexts'

const NAV_GROUPS = [
  {
    label: 'Content',
    items: [
      {
        to: '/admin/projects',
        label: 'Projects',
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          </svg>
        ),
      },
      {
        to: '/admin/technologies',
        label: 'Technologies',
        icon: (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
          >
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
        ),
      },
    ],
  },
]

const EXTERNAL_LINKS = [
  { to: '/work', label: 'Live Work' },
  { to: '/', label: 'Portfolio Home' },
]

function SidebarContent({ user, signingOut, onSignOut, onNavigate }) {
  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-ink text-white shadow-xs'
        : 'text-ink/70 hover:bg-surface hover:text-ink'
    }`

  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between gap-2 border-b border-black/[0.06] px-4 py-4">
        <Link
          to="/admin/projects"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ink text-xs font-bold text-white shadow-xs">
            IZ
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-ink">
              Studio CMS
            </p>
            <p className="truncate text-[11px] text-muted">izzul-story-site</p>
          </div>
        </Link>
      </div>

      {/* Navigation groups */}
      <nav aria-label="CMS navigation" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  className={navItemClass}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}

        <div>
          <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
            Site
          </p>
          <div className="space-y-1">
            {EXTERNAL_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-ink/65 transition-colors hover:bg-surface hover:text-ink"
              >
                <span className="truncate">{link.label}</span>
                <span aria-hidden="true" className="text-xs text-muted">
                  &#8599;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Account footer */}
      <div className="border-t border-black/[0.06] p-3">
        <div className="rounded-2xl bg-surface/75 p-3">
          {user?.email && (
            <p className="truncate text-xs font-medium text-ink" title={user.email}>
              {user.email}
            </p>
          )}
          <p className="mt-0.5 text-[11px] text-muted">Admin session</p>
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            className="mt-2.5 w-full cursor-pointer rounded-xl border border-black/[0.08] bg-paper px-3 py-1.5 text-xs font-semibold text-ink/80 transition hover:border-black/15 hover:text-ink disabled:opacity-50"
          >
            {signingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { user, signOut } = useAdminAuth()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const toastTimers = useRef(new Map())

  // Disable public scroll-snap behavior while editing inside CMS
  useEffect(() => {
    const html = document.documentElement
    const prevSnap = html.style.scrollSnapType
    html.style.scrollSnapType = 'none'
    return () => {
      html.style.scrollSnapType = prevSnap
    }
  }, [])

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKey = (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileMenuOpen])

  useEffect(() => {
    const timers = toastTimers.current
    return () => {
      timers.forEach((timerId) => clearTimeout(timerId))
      timers.clear()
    }
  }, [])

  const dismissToast = useCallback((id) => {
    const timer = toastTimers.current.get(id)
    if (timer) {
      clearTimeout(timer)
      toastTimers.current.delete(id)
    }
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const pushToast = useCallback((message, variant = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev.slice(-2), { id, message, variant }])
    const timer = setTimeout(() => {
      toastTimers.current.delete(id)
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 3600)
    toastTimers.current.set(id, timer)
  }, [])

  const handleSignOut = async () => {
    setSigningOut(true)
    try {
      await signOut()
      navigate('/admin/login', { replace: true })
    } catch (err) {
      pushToast(err.message || 'Sign out failed.', 'error')
      setSigningOut(false)
    }
  }

  return (
    <AdminToastContext.Provider value={{ pushToast }}>
      <div className="flex min-h-screen bg-surface/60 text-ink selection:bg-accent/15 selection:text-accent">
        {/* Desktop persistent sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-black/[0.06] bg-paper lg:block">
          <SidebarContent
            user={user}
            signingOut={signingOut}
            onSignOut={handleSignOut}
          />
        </aside>

        {/* Mobile slide-over drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative z-10 flex h-full w-64 max-w-[80vw] flex-col border-r border-black/[0.08] bg-paper shadow-2xl">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="absolute right-3 top-4 cursor-pointer rounded-lg p-1.5 text-xs text-muted hover:bg-surface hover:text-ink"
              >
                ✕
              </button>
              <SidebarContent
                user={user}
                signingOut={signingOut}
                onSignOut={handleSignOut}
                onNavigate={() => setMobileMenuOpen(false)}
              />
            </aside>
          </div>
        )}

        {/* Main workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile topbar */}
          <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-black/[0.06] bg-paper/90 px-4 py-3 backdrop-blur-xl lg:hidden">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-black/[0.08] bg-paper text-ink transition hover:bg-surface"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="h-4 w-4"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
              <Link
                to="/admin/projects"
                className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-xs font-bold text-white">
                  IZ
                </span>
                <span>Studio CMS</span>
              </Link>
            </div>

            <Link
              to="/work"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/[0.08] bg-paper px-3 py-1.5 text-xs font-medium text-ink/75"
            >
              View Work &#8599;
            </Link>
          </header>

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <Outlet />
          </main>
        </div>

        {/* Toast stack */}
        <div
          aria-live="polite"
          className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2"
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur-md ${
                toast.variant === 'error'
                  ? 'border-red-200 bg-red-50/95 text-red-800'
                  : 'border-black/10 bg-ink/95 text-white'
              }`}
            >
              <span>{toast.message}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="cursor-pointer text-xs opacity-70 hover:opacity-100"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminToastContext.Provider>
  )
}
