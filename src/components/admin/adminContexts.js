import { createContext, useContext } from 'react'

export const AdminAuthContext = createContext(null)
export const AdminToastContext = createContext(null)

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) {
    throw new Error('useAdminAuth must be used inside AdminAuthProvider')
  }
  return ctx
}

export function useAdminToast() {
  const ctx = useContext(AdminToastContext)
  if (!ctx) {
    throw new Error('useAdminToast must be used inside AdminLayout')
  }
  return ctx
}
