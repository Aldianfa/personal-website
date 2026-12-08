import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { signInAdmin } from '../../lib/adminQueries'
import { useAdminAuth } from '../../components/admin/adminContexts'
import { useSiteSettings } from '../../components/siteSettingsContext'
import { CmsAppIcon } from '../../lib/cmsIcons'

export default function AdminLogin() {
  const { session, loading: authLoading } = useAdminAuth()
  const { settings } = useSiteSettings()
  const appearance = settings.cms_appearance
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from?.pathname || '/admin/projects'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const prevTitle = document.title
    document.title = 'Admin Sign In | Izzul'
    return () => {
      document.title = prevTitle
    }
  }, [])

  if (!authLoading && session) {
    return <Navigate to={redirectTo} replace />
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Enter both email and password.')
      return
    }

    setSubmitting(true)
    try {
      await signInAdmin(email, password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message || 'Invalid credentials.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface/60 px-4 py-12 text-ink">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-4 flex justify-center">
            <CmsAppIcon appearance={appearance} size="lg" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight">
            {appearance?.app_name || 'Studio CMS'}
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Sign in with your Supabase admin account to manage work &amp; technologies.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-black/[0.06] bg-paper p-6 shadow-sm sm:p-8"
        >
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 flex w-full cursor-pointer items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="text-xs font-medium text-muted transition-colors hover:text-ink"
          >
            &#8592; Back to portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
