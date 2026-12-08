import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  DEFAULT_LANG,
  STORAGE_KEY,
  SUPPORTED_LANGS,
  TRANSLATIONS,
} from '../lib/i18n'
import { LanguageContext } from './languageContext'

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LANGS.includes(saved)) return saved
  } catch {
    // Ignore storage access errors in restricted browsers
  }
  return DEFAULT_LANG
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage write errors
    }
  }, [lang])

  const setLang = useCallback((nextLang) => {
    if (SUPPORTED_LANGS.includes(nextLang)) {
      setLangState(nextLang)
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'id' : 'en'))
  }, [])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG],
    }),
    [lang, setLang, toggleLang]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
