import { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_SITE_SETTINGS, getSiteSettings } from '../lib/siteSettings'
import {
  buildFaviconHref,
  normalizeCmsAppearance,
  readCachedCmsAppearance,
  writeCachedCmsAppearance,
} from '../lib/cmsAppearancePresets'
import { SiteSettingsContext } from './siteSettingsContext'

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SITE_SETTINGS,
    cms_appearance: readCachedCmsAppearance(),
  }))

  const refreshSettings = useCallback(async () => {
    try {
      const next = await getSiteSettings()
      setSettings(next)
    } catch {
      // Keep current/default settings on error
    }
  }, [])

  const previewCmsAppearance = useCallback((nextAppearance) => {
    const normalized = normalizeCmsAppearance(nextAppearance)
    writeCachedCmsAppearance(normalized)
    setSettings((prev) => ({
      ...prev,
      cms_appearance: normalized,
    }))
  }, [])

  useEffect(() => {
    const href = buildFaviconHref(settings.cms_appearance)
    if (!href) return

    const ensureLink = (rel) => {
      let el = document.querySelector(`link[rel="${rel}"]`)
      if (!el) {
        el = document.createElement('link')
        el.rel = rel
        document.head.appendChild(el)
      }
      if (href.startsWith('data:image/svg+xml')) {
        el.type = 'image/svg+xml'
      } else {
        el.removeAttribute('type')
      }
      el.href = href
    }

    ensureLink('icon')
    ensureLink('apple-touch-icon')
  }, [settings.cms_appearance])

  useEffect(() => {
    let active = true
    getSiteSettings()
      .then((next) => {
        if (active) setSettings(next)
      })
      .catch(() => { })
    return () => {
      active = false
    }
  }, [])

  const value = useMemo(
    () => ({ settings, refreshSettings, previewCmsAppearance }),
    [settings, refreshSettings, previewCmsAppearance]
  )

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  )
}
