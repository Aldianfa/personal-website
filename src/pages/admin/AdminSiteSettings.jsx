import { useCallback, useEffect, useRef, useState } from 'react'
import { isValidOptionalHttpUrl } from '../../lib/adminQueries'
import {
  DEFAULT_SITE_SETTINGS,
  deleteManagedDocumentByUrl,
  getAdminSiteSettings,
  getCvDownloadUrl,
  isManagedDocumentUrl,
  isValidCvUrl,
  saveSiteSettings,
  uploadCmsBrandLogo,
  uploadCvPdf,
} from '../../lib/siteSettings'
import {
  APP_ICON_BG_STYLES,
  APP_ICON_PRESETS,
  DEFAULT_CMS_APPEARANCE,
  SIDEBAR_ICON_STYLES,
  buildFaviconHref,
} from '../../lib/cmsAppearancePresets'
import { CmsAppIcon, SidebarNavIcon } from '../../lib/cmsIcons'
import { useAdminToast } from '../../components/admin/adminContexts'
import { useSiteSettings } from '../../components/siteSettingsContext'

const inputBase =
  'w-full rounded-xl border border-black/10 bg-surface/40 px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/65 focus:border-accent focus:bg-paper focus:ring-2 focus:ring-accent/15'
const labelBase = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted'

function extractFileLabel(url) {
  if (!url) return 'No CV configured'
  try {
    if (url.startsWith('/')) return url
    const parsed = new URL(url)
    const parts = parsed.pathname.split('/').filter(Boolean)
    return decodeURIComponent(parts[parts.length - 1] || parsed.hostname)
  } catch {
    return url
  }
}

export default function AdminSiteSettings() {
  const { pushToast } = useAdminToast()
  const { refreshSettings, previewCmsAppearance } = useSiteSettings()

  const [form, setForm] = useState(DEFAULT_SITE_SETTINGS)
  const [savedCvUrl, setSavedCvUrl] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [dirty, setDirty] = useState(false)

  const fileInputRef = useRef(null)
  const logoInputRef = useRef(null)
  const sessionUploadedCvUrlsRef = useRef(new Set())

  useEffect(() => {
    const prev = document.title
    document.title = 'CV & Social Links | Studio CMS'
    return () => {
      document.title = prev
    }
  }, [])

  useEffect(() => {
    if (!dirty) return
    const handleBeforeUnload = (event) => {
      event.preventDefault()
      event.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [dirty])

  useEffect(() => {
    let active = true
    getAdminSiteSettings()
      .then((data) => {
        if (!active) return
        setForm(data)
        setSavedCvUrl(data.cv_url || '')
        setDirty(false)
      })
      .catch((err) => {
        if (active) setLoadError(err.message || 'Failed to load site settings.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [attempt])

  const retryLoad = () => {
    setLoading(true)
    setLoadError('')
    setAttempt((v) => v + 1)
  }

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setDirty(true)
  }

  const updateAppearance = (key, value) => {
    const nextAppearance = {
      ...DEFAULT_CMS_APPEARANCE,
      ...(form.cms_appearance || {}),
      [key]: value,
    }
    setForm((prev) => ({
      ...prev,
      cms_appearance: nextAppearance,
    }))
    previewCmsAppearance(nextAppearance)
    setDirty(true)
  }

  const handleUploadBrandLogo = async (file) => {
    if (!file) return
    setUploadingLogo(true)
    try {
      const { publicUrl } = await uploadCmsBrandLogo(file)
      const nextAppearance = {
        ...DEFAULT_CMS_APPEARANCE,
        ...(form.cms_appearance || {}),
        app_icon_type: 'custom',
        app_icon_url: publicUrl,
      }
      setForm((prev) => ({
        ...prev,
        cms_appearance: nextAppearance,
      }))
      previewCmsAppearance(nextAppearance)
      setDirty(true)
      pushToast('App logo uploaded. Click "Save Settings" to persist.')
    } catch (err) {
      pushToast(err.message || 'Failed to upload logo.', 'error')
    } finally {
      setUploadingLogo(false)
      if (logoInputRef.current) logoInputRef.current.value = ''
    }
  }

  const handleUploadCv = async (file) => {
    if (!file) return
    setUploading(true)
    try {
      const { publicUrl } = await uploadCvPdf(file)
      sessionUploadedCvUrlsRef.current.add(publicUrl)
      setForm((prev) => ({
        ...prev,
        cv_url: publicUrl,
        cv_filename: prev.cv_filename?.trim() || file.name || 'CV-Izzul.pdf',
      }))
      setDirty(true)
      pushToast('CV PDF uploaded. Click "Save Settings" to publish.')
    } catch (err) {
      pushToast(err.message || 'Failed to upload PDF.', 'error')
    } finally {
      setUploading(false)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleClearCv = async () => {
    const currentUrl = form.cv_url
    updateField('cv_url', '/cv.pdf')
    if (
      currentUrl &&
      sessionUploadedCvUrlsRef.current.has(currentUrl) &&
      currentUrl !== savedCvUrl
    ) {
      sessionUploadedCvUrlsRef.current.delete(currentUrl)
      await deleteManagedDocumentByUrl(currentUrl)
    }
  }

  const handleSave = useCallback(
    async (event) => {
      if (event) event.preventDefault()
      if (saving || uploading || uploadingLogo) return

      if (!isValidCvUrl(form.cv_url)) {
        pushToast('CV URL must be a relative path (/cv.pdf) or http(s) URL.', 'error')
        return
      }
      const socialFields = [
        ['linkedin_url', 'LinkedIn URL'],
        ['github_url', 'GitHub URL'],
        ['instagram_url', 'Instagram URL'],
        ['x_url', 'X / Twitter URL'],
      ]
      for (const [key, label] of socialFields) {
        if (!isValidOptionalHttpUrl(form[key])) {
          pushToast(`${label} must start with http:// or https://.`, 'error')
          return
        }
      }
      if (!isValidOptionalHttpUrl(form.cms_appearance?.app_icon_url)) {
        pushToast('Custom App Logo URL must start with http:// or https://.', 'error')
        return
      }

      setSaving(true)
      try {
        const previousCv = savedCvUrl
        const saved = await saveSiteSettings(form)
        setForm(saved)
        setSavedCvUrl(saved.cv_url || '')
        setDirty(false)

        if (
          previousCv &&
          previousCv !== saved.cv_url &&
          isManagedDocumentUrl(previousCv)
        ) {
          await deleteManagedDocumentByUrl(previousCv)
        }

        await refreshSettings()
        pushToast('Site settings saved.')
      } catch (err) {
        pushToast(err.message || 'Could not save settings.', 'error')
      } finally {
        setSaving(false)
      }
    },
    [form, pushToast, refreshSettings, savedCvUrl, saving, uploading, uploadingLogo]
  )

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
        event.preventDefault()
        handleSave()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleSave])

  const downloadHref = getCvDownloadUrl(form.cv_url, form.cv_filename)
  const previewHref = form.cv_url?.trim() || '/cv.pdf'
  const appearance = { ...DEFAULT_CMS_APPEARANCE, ...(form.cms_appearance || {}) }

  return (
    <form onSubmit={handleSave} className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Global Settings
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-ink">
            CV &amp; Social Links
          </h1>
          <p className="mt-1 text-sm text-muted">
            Controls the <strong>Download me</strong> CV button, contact email, and social profiles across Home, About, NavBar, Footer, and Command Palette.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {dirty && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              Unsaved
            </span>
          )}
          <button
            type="submit"
            disabled={saving || uploading || uploadingLogo || loading || Boolean(loadError)}
            className="cursor-pointer rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-96 animate-pulse rounded-3xl bg-paper" />
          <div className="h-96 animate-pulse rounded-3xl bg-paper" />
        </div>
      ) : loadError ? (
        <div className="rounded-3xl border border-red-200 bg-red-50/70 p-6">
          <h2 className="text-base font-semibold text-red-900">Could not load settings</h2>
          <p className="mt-1 text-sm text-red-800/85">{loadError}</p>
          <button
            type="button"
            onClick={retryLoad}
            className="mt-4 cursor-pointer rounded-full bg-red-700 px-4 py-2 text-xs font-semibold text-white"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* Left: CV / Resume PDF Upload */}
          <section className="min-w-0 space-y-5 rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6">
            <div>
              <h2 className="text-base font-semibold text-ink">CV / Resume (Download me)</h2>
              <p className="mt-0.5 text-xs text-muted">
                Upload a PDF directly to Supabase Storage (<code className="text-[11px]">portfolio-documents</code>, max 10 MB) or paste a custom URL.
              </p>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => handleUploadCv(e.target.files?.[0])}
            />

            {/* Current CV Card */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/[0.06] bg-surface/60 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-600">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="truncate text-sm font-semibold text-ink">
                      {form.cv_filename || 'CV-Izzul.pdf'}
                    </p>
                    {isManagedDocumentUrl(form.cv_url) ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                        Uploaded PDF
                      </span>
                    ) : form.cv_url === '/cv.pdf' ? (
                      <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-[10px] font-medium text-muted">
                        Local fallback
                      </span>
                    ) : (
                      <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                        External URL
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate font-mono text-[11px] text-muted" title={form.cv_url}>
                    {extractFileLabel(form.cv_url)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href={previewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-black/[0.08] bg-paper px-3 py-1.5 text-xs font-medium text-ink/80 transition hover:text-ink"
                >
                  Preview &#8599;
                </a>
                <a
                  href={downloadHref}
                  download={form.cv_filename || 'CV-Izzul.pdf'}
                  className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-ink/85"
                >
                  Test ↓
                </a>
                {form.cv_url && form.cv_url !== '/cv.pdf' && (
                  <button
                    type="button"
                    onClick={handleClearCv}
                    className="cursor-pointer rounded-full px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* PDF Drag & Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setDragActive(true)
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => {
                e.preventDefault()
                setDragActive(false)
                const file = e.dataTransfer.files?.[0]
                if (file) handleUploadCv(file)
              }}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${dragActive
                ? 'border-accent bg-accent/5'
                : 'border-black/10 bg-surface/40'
                }`}
            >
              <p className="text-sm font-medium text-ink">
                {uploading ? 'Uploading PDF to Supabase Storage...' : 'Drag & drop your CV (PDF) here'}
              </p>
              <p className="mt-1 text-xs text-muted">PDF only · max 10 MB</p>
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 cursor-pointer rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition hover:bg-ink/85 disabled:opacity-50"
              >
                {uploading ? 'Uploading...' : 'Upload PDF'}
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="settings-cv-filename" className={labelBase}>
                  Download Filename
                </label>
                <input
                  id="settings-cv-filename"
                  type="text"
                  value={form.cv_filename}
                  onChange={(e) => updateField('cv_filename', e.target.value)}
                  placeholder="CV-Izzul.pdf"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="settings-cv-url" className={labelBase}>
                  Or Custom CV URL
                </label>
                <input
                  id="settings-cv-url"
                  type="text"
                  value={form.cv_url}
                  onChange={(e) => updateField('cv_url', e.target.value)}
                  placeholder="https://... or /cv.pdf"
                  className={inputBase}
                />
              </div>
            </div>
          </section>

          {/* Right: Contact & Social Media Links */}
          <section className="min-w-0 space-y-5 rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6">
            <div>
              <h2 className="text-base font-semibold text-ink">Contact &amp; Social Media</h2>
              <p className="mt-0.5 text-xs text-muted">
                Leave optional social links blank to hide them from public pages.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="settings-email" className={labelBase}>
                  Contact Email
                </label>
                <input
                  id="settings-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="hi@izzul.dev"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="settings-website" className={labelBase}>
                  Website Label (About Card)
                </label>
                <input
                  id="settings-website"
                  type="text"
                  value={form.website_label}
                  onChange={(e) => updateField('website_label', e.target.value)}
                  placeholder="izzul.dev"
                  className={inputBase}
                />
              </div>

              <div className="border-t border-black/[0.06] pt-4">
                <label htmlFor="settings-linkedin" className={labelBase}>
                  LinkedIn URL
                </label>
                <input
                  id="settings-linkedin"
                  type="url"
                  value={form.linkedin_url}
                  onChange={(e) => updateField('linkedin_url', e.target.value)}
                  placeholder="https://www.linkedin.com/in/username"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="settings-github" className={labelBase}>
                  GitHub URL
                </label>
                <input
                  id="settings-github"
                  type="url"
                  value={form.github_url}
                  onChange={(e) => updateField('github_url', e.target.value)}
                  placeholder="https://github.com/username"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="settings-instagram" className={labelBase}>
                  Instagram URL (optional)
                </label>
                <input
                  id="settings-instagram"
                  type="url"
                  value={form.instagram_url}
                  onChange={(e) => updateField('instagram_url', e.target.value)}
                  placeholder="https://instagram.com/username"
                  className={inputBase}
                />
              </div>

              <div>
                <label htmlFor="settings-x" className={labelBase}>
                  X / Twitter URL (optional)
                </label>
                <input
                  id="settings-x"
                  type="url"
                  value={form.x_url}
                  onChange={(e) => updateField('x_url', e.target.value)}
                  placeholder="https://x.com/username"
                  className={inputBase}
                />
              </div>
            </div>
          </section>

          {/* Bottom full-width: Browser Favicon & CMS Icons */}
          <section className="min-w-0 space-y-6 rounded-3xl border border-black/[0.06] bg-paper p-5 sm:p-6 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Browser Favicon &amp; CMS Icons
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  Updates the browser tab favicon across the entire site and the CMS sidebar icons live.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-t-xl rounded-b-lg border border-black/10 bg-surface px-3 py-2 shadow-xs">
                <img
                  src={buildFaviconHref(appearance)}
                  alt="Browser tab favicon preview"
                  className="h-4 w-4 shrink-0 rounded-[4px] object-cover"
                />
                <span className="max-w-[160px] truncate text-xs font-medium text-ink">
                  Izzul — Portfolio
                </span>
                <span aria-hidden="true" className="ml-1 text-[10px] text-muted">
                  ✕
                </span>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Sidebar Icon Style */}
              <div className="space-y-3">
                <p className={labelBase}>Sidebar Icon Style</p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {SIDEBAR_ICON_STYLES.map((styleOpt) => {
                    const selected = appearance.sidebar_icon_style === styleOpt.id
                    return (
                      <button
                        key={styleOpt.id}
                        type="button"
                        onClick={() => updateAppearance('sidebar_icon_style', styleOpt.id)}
                        className={`flex cursor-pointer flex-col items-start gap-2.5 rounded-2xl border p-3.5 text-left transition ${selected
                          ? 'border-accent bg-accent/[0.05] ring-2 ring-accent/15'
                          : 'border-black/[0.08] bg-surface/40 hover:border-black/15 hover:bg-surface/70'
                          }`}
                      >
                        <div className="flex items-center gap-2">
                          {['projects', 'experience', 'awards', 'settings'].map((iconName) => (
                            <SidebarNavIcon
                              key={iconName}
                              name={iconName}
                              style={styleOpt.id}
                              active={false}
                              collapsed={false}
                            />
                          ))}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-ink">{styleOpt.label}</p>
                          <p className="mt-0.5 text-[11px] leading-snug text-muted">
                            {styleOpt.description}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* System / App Icon & Browser Favicon */}
              <div className="space-y-4">
                <div>
                  <p className={labelBase}>Browser Favicon &amp; App Icon</p>
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {APP_ICON_PRESETS.map((preset) => {
                      const selected = appearance.app_icon_type === preset.id
                      const presetHref = buildFaviconHref({
                        ...appearance,
                        app_icon_type: preset.id,
                      })
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => updateAppearance('app_icon_type', preset.id)}
                          className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center transition ${selected
                            ? 'border-accent bg-accent/[0.05] ring-2 ring-accent/15'
                            : 'border-black/[0.08] bg-surface/40 hover:border-black/15'
                            }`}
                        >
                          {preset.id === 'custom' ? (
                            <CmsAppIcon
                              appearance={{ ...appearance, app_icon_type: 'custom' }}
                              size="md"
                            />
                          ) : (
                            <img
                              src={presetHref}
                              alt={preset.label}
                              className="h-8 w-8 rounded-xl shadow-xs"
                            />
                          )}
                          <span className="text-[11px] font-medium text-ink">
                            {preset.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                {appearance.app_icon_type === 'custom' ? (
                  <div className="space-y-3 rounded-2xl border border-black/[0.06] bg-surface/40 p-3.5">
                    <input
                      ref={logoInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml,image/avif"
                      className="hidden"
                      onChange={(e) => handleUploadBrandLogo(e.target.files?.[0])}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-ink">
                        Upload custom logo (PNG / SVG / WebP)
                      </span>
                      <button
                        type="button"
                        disabled={uploadingLogo}
                        onClick={() => logoInputRef.current?.click()}
                        className="cursor-pointer rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-ink/85 disabled:opacity-50"
                      >
                        {uploadingLogo ? 'Uploading...' : 'Upload Logo'}
                      </button>
                    </div>
                    <input
                      type="url"
                      value={appearance.app_icon_url}
                      onChange={(e) => updateAppearance('app_icon_url', e.target.value)}
                      placeholder="Or paste logo URL (https://...)"
                      className={inputBase}
                    />
                  </div>
                ) : (
                  <div>
                    <p className={labelBase}>App Icon Surface</p>
                    <div className="flex flex-wrap gap-2">
                      {APP_ICON_BG_STYLES.map((bg) => (
                        <button
                          key={bg.id}
                          type="button"
                          onClick={() => updateAppearance('app_icon_style', bg.id)}
                          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition ${appearance.app_icon_style === bg.id
                            ? 'border-ink bg-paper text-ink shadow-xs'
                            : 'border-black/[0.07] bg-surface/50 text-muted hover:text-ink'
                            }`}
                        >
                          <span className={`h-3 w-3 rounded-full ${bg.className}`} />
                          {bg.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="settings-app-name" className={labelBase}>
                      CMS App Name
                    </label>
                    <input
                      id="settings-app-name"
                      type="text"
                      value={appearance.app_name}
                      onChange={(e) => updateAppearance('app_name', e.target.value)}
                      placeholder="Studio CMS"
                      className={inputBase}
                    />
                  </div>
                  <div>
                    <label htmlFor="settings-app-sub" className={labelBase}>
                      Subtitle
                    </label>
                    <input
                      id="settings-app-sub"
                      type="text"
                      value={appearance.app_subtitle}
                      onChange={(e) => updateAppearance('app_subtitle', e.target.value)}
                      placeholder="izzul-story-site"
                      className={inputBase}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </form>
  )
}
