import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import {
  getAdminSession,
  signOutAdmin,
  subscribeAdminAuth,
} from '../../lib/adminQueries'
import { AdminAuthContext, useAdminAuth } from './adminContexts'

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getAdminSession()
      .then((initialSession) => {
        if (active) {
          setSession(initialSession)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setSession(null)
          setLoading(false)
        }
      })

    const unsubscribe = subscribeAdminAuth((nextSession) => {
      if (active) {
        setSession(nextSession)
        setLoading(false)
      }
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [])

  const signOut = async () => {
    await signOutAdmin()
    setSession(null)
  }

  return (
    <AdminAuthContext.Provider value={{ session, user: session?.user ?? null, loading, signOut }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function RequireAdmin({ children }) {
  const { session, loading } = useAdminAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-paper text-sm text-muted">
        Checking admin session...
      </div>
    )
  }

  if (!session) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  return children
}
