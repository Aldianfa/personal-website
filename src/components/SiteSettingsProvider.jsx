import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_SITE_SETTINGS, getSiteSettings } from '../lib/siteSettings'
import { SiteSettingsContext } from './siteSettingsContext'

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SITE_SETTINGS)

  const refreshSettings = useCallback(async () => {
    try {
      const next = await getSiteSettings()
      setSettings(next)
    } catch {
      // Keep current/default settings on error
    }
  }, [])

  useEffect(() => {
    let active = true
    getSiteSettings()
      .then((next) => {
        if (active) setSettings(next)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  const value = useMemo(
    () => ({ settings, refreshSettings }),
    [settings, refreshSettings]
  )

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  )
}
