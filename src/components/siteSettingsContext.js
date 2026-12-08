import { createContext, useContext } from 'react'
import { DEFAULT_SITE_SETTINGS } from '../lib/siteSettings'

export const SiteSettingsContext = createContext({
  settings: DEFAULT_SITE_SETTINGS,
  refreshSettings: async () => {},
})

export function useSiteSettings() {
  return useContext(SiteSettingsContext)
}
