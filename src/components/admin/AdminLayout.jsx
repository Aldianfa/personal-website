import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { AdminToastContext, useAdminAuth } from './adminContexts'

export default function AdminLayout() {
  const { user, signOut } = useAdminAuth()
  const navigate = useNavigate()
  const [signingOut, setSigningOut] = useState(false)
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

  const pushToast = useCallback(
    (message, variant = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
      setToasts((prev) => [...prev.slice(-2), { id, message, variant }])
      const timer = setTimeout(() => {
        toastTimers.current.delete(id)
        setToasts((prev) => prev.filter((item) => item.id !== id))
      }, 3600)
      toastTimers.current.set(id, timer)
    },
    []
  )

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

  const navClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-ink text-white shadow-xs'
        : 'text-ink/65 hover:bg-black/[0.05] hover:text-ink'
    }`

  return (
    <AdminToastContext.Provider value={{ pushToast }}>
      <div className="min-h-screen bg-surface/60 text-ink selection:bg-accent/15 selection:text-accent">
        <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-paper/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-4 sm:gap-6">
              <Link
                to="/admin/projects"
                className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-ink text-xs font-bold text-white">
                  IZ
                </span>
                <span>Studio CMS</span>
              </Link>

              <nav aria-label="CMS navigation" className="flex items-center gap-1">
                <NavLink to="/admin/projects" className={navClass}>
                  Projects
                </NavLink>
                <NavLink to="/admin/technologies" className={navClass}>
                  Technologies
                </NavLink>
              </nav>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/work"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.08] bg-paper px-3 py-1.5 text-xs font-medium text-ink/75 transition-colors hover:border-black/15 hover:text-ink"
              >
                View Work
                <span aria-hidden="true">&#8599;</span>
              </Link>

              {user?.email && (
                <span className="hidden max-w-[180px] truncate text-xs text-muted md:inline">
                  {user.email}
                </span>
              )}

              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-ink/65 transition-colors hover:bg-black/[0.05] hover:text-ink disabled:opacity-50"
              >
                {signingOut ? 'Signing out...' : 'Sign out'}
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <Outlet />
        </main>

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
