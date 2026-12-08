import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AdminToastContext, useAdminAuth } from './adminContexts'

const SIDEBAR_STORAGE_KEY = 'izzul-cms-sidebar-collapsed'

const NAV_GROUPS = [
  {
    label: 'Work',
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
        label: 'Project Tools',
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
  {
    label: 'About Page',
    items: [
      {
        to: '/admin/about/experience',
        label: 'Work Experience',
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
            <path d="M8 21h8M12 17v4M4 5h16a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1Z" />
          </svg>
        ),
      },
      {
        to: '/admin/about/education',
        label: 'Education',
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
            <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
            <path d="M6 12v5c3 3 9 3 12 0v-5" />
          </svg>
        ),
      },
      {
        to: '/admin/about/awards',
        label: 'Awards',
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
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
          </svg>
        ),
      },
      {
        to: '/admin/about/tech-stack',
        label: 'Tech Stack',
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
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        ),
      },
    ],
  },
  {
    label: 'Settings',
    items: [
      {
        to: '/admin/settings',
        label: 'CV & Social Links',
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
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="12" y2="12" />
            <polyline points="9 15 12 18 15 15" />
          </svg>
        ),
      },
    ],
  },
]

const EXTERNAL_LINKS = [
  { to: '/work', label: 'Live Work', short: 'W' },
  { to: '/about', label: 'Live About', short: 'A' },
  { to: '/', label: 'Portfolio Home', short: 'H' },
]

function getInitialCollapsed() {
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function SidebarContent({
  user,
  signingOut,
  onSignOut,
  onNavigate,
  collapsed = false,
  onToggleCollapse,
}) {
  const navItemClass = ({ isActive }) =>
    `flex items-center rounded-xl text-sm font-medium transition-colors ${
      collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
    } ${
      isActive
        ? 'bg-ink text-white shadow-xs'
        : 'text-ink/70 hover:bg-surface hover:text-ink'
    }`

  return (
    <div className="flex h-full flex-col">
      {/* Brand + Desktop Collapse Toggle */}
      <div
        className={`flex items-center border-b border-black/[0.06] py-4 ${
          collapsed ? 'flex-col gap-2.5 px-2' : 'justify-between gap-2 px-4'
        }`}
      >
        <Link
          to="/admin/projects"
          onClick={onNavigate}
          title={collapsed ? 'Studio CMS' : undefined}
          className="flex min-w-0 items-center gap-3"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-ink text-xs font-bold text-white shadow-xs">
            IZ
          </span>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-ink">
                Studio CMS
              </p>
              <p className="truncate text-[11px] text-muted">izzul-story-site</p>
            </div>
          )}
        </Link>

        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!collapsed}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-black/[0.07] bg-paper text-muted transition hover:border-black/15 hover:bg-surface hover:text-ink"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <rect x="3" y="3" width="18" height="18" rx="2.5" />
              <line x1="9" y1="3" x2="9" y2="21" />
              {collapsed ? (
                <path d="m14 9 3 3-3 3" />
              ) : (
                <path d="m16 9-3 3 3 3" />
              )}
            </svg>
          </button>
        )}
      </div>

      {/* Navigation groups */}
      <nav
        aria-label="CMS navigation"
        className={`flex-1 overflow-y-auto py-4 ${
          collapsed ? 'space-y-4 px-2' : 'space-y-6 px-3'
        }`}
      >
        {NAV_GROUPS.map((group, groupIdx) => (
          <div key={group.label}>
            {collapsed ? (
              groupIdx > 0 && <div className="mx-2 mb-3 border-t border-black/[0.06]" />
            ) : (
              <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {group.label}
              </p>
            )}
            <div className="space-y-1">
              {group.items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  aria-label={collapsed ? item.label : undefined}
                  className={navItemClass}
                >
                  {item.icon}
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}

        <div>
          {collapsed ? (
            <div className="mx-2 mb-3 border-t border-black/[0.06]" />
          ) : (
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Site
            </p>
          )}
          <div className="space-y-1">
            {EXTERNAL_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onNavigate}
                title={collapsed ? `${link.label} ↗` : undefined}
                aria-label={collapsed ? link.label : undefined}
                className={`flex items-center rounded-xl text-sm font-medium text-ink/65 transition-colors hover:bg-surface hover:text-ink ${
                  collapsed ? 'justify-center px-2 py-2' : 'justify-between px-3 py-2'
                }`}
              >
                {collapsed ? (
                  <span className="text-xs font-semibold">{link.short}&#8599;</span>
                ) : (
                  <>
                    <span className="truncate">{link.label}</span>
                    <span aria-hidden="true" className="text-xs text-muted">
                      &#8599;
                    </span>
                  </>
                )}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Account footer */}
      <div className={`border-t border-black/[0.06] ${collapsed ? 'p-2' : 'p-3'}`}>
        {collapsed ? (
          <button
            type="button"
            onClick={onSignOut}
            disabled={signingOut}
            title={`Sign out${user?.email ? ` (${user.email})` : ''}`}
            aria-label="Sign out"
            className="flex w-full cursor-pointer items-center justify-center rounded-xl border border-black/[0.08] bg-surface/75 py-2.5 text-ink/75 transition hover:border-black/15 hover:bg-surface hover:text-ink disabled:opacity-50"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
          </button>
        ) : (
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
        )}
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const { user, signOut } = useAdminAuth()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(getInitialCollapsed)
  const [toasts, setToasts] = useState([])
  const toastTimers = useRef(new Map())

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next))
      } catch {
        // Ignore storage write errors
      }
      return next
    })
  }, [])

  // Disable public scroll-snap behavior while editing inside CMS
  useEffect(() => {
    const html = document.documentElement
    const prevSnap = html.style.scrollSnapType
    html.style.scrollSnapType = 'none'
    return () => {
      html.style.scrollSnapType = prevSnap
    }
  }, [])

  // Keyboard shortcut: Ctrl+B / Cmd+B toggles desktop sidebar
  useEffect(() => {
    const handleKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'b') {
        event.preventDefault()
        toggleSidebar()
      } else if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [mobileMenuOpen, toggleSidebar])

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
        {/* Desktop collapsible sidebar */}
        <aside
          className={`sticky top-0 hidden h-screen shrink-0 border-r border-black/[0.06] bg-paper transition-[width] duration-200 ease-out lg:block ${
            sidebarCollapsed ? 'w-[72px]' : 'w-64'
          }`}
        >
          <SidebarContent
            user={user}
            signingOut={signingOut}
            onSignOut={handleSignOut}
            collapsed={sidebarCollapsed}
            onToggleCollapse={toggleSidebar}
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
